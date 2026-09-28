#!/usr/bin/env python3
"""Prepare credited 32-second listening excerpts from Incompetech originals.

Requires ffmpeg (pass --ffmpeg if it is not on PATH). Original downloads stay in
a temporary directory and are not added to the repository. Excerpt selection
compares decoded one-second RMS energy in the middle/later part of each track;
it is a repeatable selection heuristic, not a claim to identify a chorus.
"""

import argparse
from array import array
from concurrent.futures import ThreadPoolExecutor
import json
import math
from pathlib import Path
import subprocess
import sys
import tempfile
from urllib.parse import quote
from urllib.request import Request, urlopen


TRACKS = [
    ("cipher", "Cipher", "Cipher2.mp3"),
    ("wallpaper", "Wallpaper", "Wallpaper.mp3"),
    ("dreams-become-real", "Dreams Become Real", "Dreams Become Real.mp3"),
    ("carefree", "Carefree", "Carefree.mp3"),
    ("bossa-antigua", "Bossa Antigua", "Bossa Antigua.mp3"),
    ("local-forecast", "Local Forecast", "Local Forecast.mp3"),
    ("cool-vibes", "Cool Vibes", "Cool Vibes.mp3"),
    ("acid-trumpet", "Acid Trumpet", "AcidJazz.mp3"),
    ("night-on-the-docks", "Night on the Docks - Sax", "Night on the Docks - Sax.mp3"),
    ("shades-of-spring", "Shades of Spring", "Shades of Spring.mp3"),
    ("funkorama", "Funkorama", "Funkorama.mp3"),
    ("aurea-carmina", "Aurea Carmina", "Aurea Carmina.mp3"),
    ("sunday-dub", "Sunday Dub", "Sunday Dub.mp3"),
    ("slow-burn", "Slow Burn", "Slow Burn.mp3"),
    ("beachfront-celebration", "Beachfront Celebration", "Beachfront Celebration.mp3"),
    ("future-gladiator", "Future Gladiator", "Future Gladiator.mp3"),
]
BASE_URL = "https://incompetech.com/music/royalty-free/mp3-royaltyfree/"
RATE = 8000
DURATION = 32


def run(ffmpeg, *args):
    result = subprocess.run([ffmpeg, "-hide_banner", "-loglevel", "error", *args],
                            check=True, capture_output=True)
    return result.stdout


def decode(ffmpeg, path):
    raw = run(ffmpeg, "-i", str(path), "-vn", "-ac", "1", "-ar", str(RATE),
              "-f", "f32le", "pipe:1")
    samples = array("f")
    samples.frombytes(raw)
    if sys.byteorder != "little":
        samples.byteswap()
    return samples


def rms(samples):
    return math.sqrt(sum(sample * sample for sample in samples) / len(samples))


def select_excerpt(samples):
    seconds = len(samples) // RATE
    energy = [rms(samples[i * RATE:(i + 1) * RATE]) for i in range(seconds)]
    # Avoid introductions and final fades, then prefer a sustained energetic
    # passage instead of a single loud transient.
    first = max(40, int(seconds * .30))
    last = min(seconds - DURATION - 8, int(seconds * .82))
    candidates = range(first, last + 1)
    def score(start):
        window = energy[start:start + DURATION]
        mean = sum(window) / DURATION
        quiet = sorted(window)[DURATION // 4]
        return .65 * mean + .35 * quiet
    return max(candidates, key=score)


def prepare(track, ffmpeg, cache_dir, output_dir):
    slug, title, filename = track
    source = BASE_URL + quote(filename)
    original = cache_dir / filename
    if not original.exists():
        request = Request(source, headers={"User-Agent": "MusicConceptAudioPreparation/1.0"})
        with urlopen(request, timeout=90) as response, original.open("wb") as target:
            while chunk := response.read(1024 * 1024):
                target.write(chunk)
    decoded = decode(ffmpeg, original)
    start = select_excerpt(decoded)
    target = output_dir / f"{slug}.mp3"
    run(ffmpeg, "-y", "-ss", str(start), "-i", str(original), "-t", str(DURATION),
        "-vn", "-af", "loudnorm=I=-18:TP=-2:LRA=11,afade=t=in:st=0:d=0.35,afade=t=out:st=30.9:d=1.1",
        "-codec:a", "libmp3lame", "-b:a", "128k", "-ar", "44100", "-ac", "2",
        "-map_metadata", "-1", "-metadata", f"title={title}",
        "-metadata", "artist=Kevin MacLeod", "-metadata",
        "comment=CC BY 4.0; excerpt, loudness normalization and fades; source: incompetech.com", str(target))
    excerpt = decode(ffmpeg, target)
    duration = len(excerpt) / RATE
    level = rms(excerpt)
    if abs(duration - DURATION) > .05 or level < .001:
        raise ValueError(f"Invalid excerpt {slug}: duration={duration}, RMS={level}")
    print(f"Prepared {title}: {start}s–{start + DURATION}s", file=sys.stderr)
    return {"id": slug, "title": title, "excerptStart": start,
            "duration": duration, "source": source, "bytes": target.stat().st_size,
            "rmsDb": round(20 * math.log10(level), 2),
            "peak": round(max(abs(value) for value in excerpt), 5)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--ffmpeg", default="ffmpeg")
    parser.add_argument("--output-dir", type=Path,
                        default=Path(__file__).resolve().parents[1] / "assets" / "audio")
    args = parser.parse_args()
    args.output_dir.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="music-originals-") as temp:
        cache_dir = Path(temp)
        with ThreadPoolExecutor(max_workers=4) as pool:
            results = list(pool.map(lambda track: prepare(track, args.ffmpeg, cache_dir,
                                                          args.output_dir), TRACKS))
    print(json.dumps({"tracks": results, "totalBytes": sum(x["bytes"] for x in results)},
                     indent=2))


if __name__ == "__main__":
    main()
