'use strict';
// One audio element serves every listening entry point on the page.
(() => {
  const tracks = window.MUSIC_TRACKS || [];
  if (!tracks.length) return;
  const trackById = new Map(tracks.map(track => [track.id, track]));
  const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7Z" fill="currentColor"/></svg>';
  const pauseIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zm6 0h4v14h-4z" fill="currentColor"/></svg>';
  const nextIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 6 10 6-10 6zm12 0h2v12h-2z" fill="currentColor"/></svg>';
  const cover = track => track.cover;
  const canPlay = track => typeof track?.src === 'string' && track.src.trim().length > 0;
  const getEmbed = track => window.MusicCatalog?.getEmbed(track) || null;
  const canListen = track => canPlay(track) || !!getEmbed(track);
  const formatTime = seconds => `${Math.floor((seconds || 0) / 60)}:${String(Math.floor((seconds || 0) % 60)).padStart(2, '0')}`;
  let selectedId = null;
  let queue = tracks.map(track => track.id);
  let requestId = 0;
  let lastVolume = .7;
  let returnFocus = null;
  let embedTrackId = null, embedLoadTimer = null;
  const audio = document.createElement('audio');
  audio.id = 'siteAudio';
  audio.preload = 'none';
  audio.volume = lastVolume;
  document.body.append(audio);

  const dock = document.createElement('section');
  dock.className = 'listening-dock';
  dock.setAttribute('aria-label', '站内音乐播放器');
  dock.hidden = true;
  dock.innerHTML = `<div class="listening-identity"><img id="playerCover" alt=""><div><span class="listening-kicker">NOW PLAYING <i aria-hidden="true"></i></span><strong id="playerTitle"></strong><span id="playerArtist"></span></div></div>
    <div class="listening-transport"><button class="player-step player-previous" aria-label="上一首">${nextIcon}</button><button class="player-toggle" aria-label="播放音乐">${playIcon}</button><button class="player-step player-next" aria-label="下一首">${nextIcon}</button></div>
    <div class="listening-timeline"><div class="listening-time"><time id="playerElapsed">0:00</time><span id="playerState" role="status" aria-live="polite">试听片段</span><time id="playerDuration">0:00</time></div><input id="playerSeek" type="range" min="0" max="1" step="0.1" value="0" aria-label="播放进度" aria-valuetext="尚未播放"></div>
    <div class="listening-extras"><button class="player-mute" aria-label="静音" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor"/><path d="M16 8c3 2 3 6 0 8m3-11c5 4 5 10 0 14" stroke="currentColor" stroke-width="1.5" fill="none"/></svg></button><input id="playerVolume" type="range" min="0" max="1" step="0.05" value="0.7" aria-label="音量"><button class="player-queue" aria-label="查看播放列表" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h11" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="19" cy="18" r="2" fill="currentColor"/></svg></button></div>`;
  document.body.append(dock);

  const playlistDialog = document.createElement('dialog');
  playlistDialog.className = 'listening-dialog playlist-dialog';
  playlistDialog.setAttribute('aria-labelledby', 'playlistTitle');
  playlistDialog.innerHTML = '<button class="listening-dialog-close" aria-label="关闭播放列表">×</button><p class="eyebrow">YOUR SOUNDTRACK</p><h2 id="playlistTitle">下一首，什么心情。</h2><p class="playlist-subtitle"></p><div class="listening-queue-list"></div><button class="music-credit-link" data-music-credits>曲目与音频说明 ↗</button>';
  document.body.append(playlistDialog);

  const creditsDialog = document.createElement('dialog');
  creditsDialog.className = 'listening-dialog music-credits-dialog';
  creditsDialog.setAttribute('aria-labelledby', 'musicCreditsTitle');
  creditsDialog.innerHTML = `<button class="listening-dialog-close" aria-label="关闭音乐来源">×</button><p class="eyebrow">THE PEOPLE BEHIND THE SOUND</p><h2 id="musicCreditsTitle">每首歌，都有出处。</h2><p>这里展示真实中文歌曲及对应专辑封面，版权归各权利人所有。已为 ${tracks.filter(canListen).length} 首歌曲接入站内试听入口。</p><p>官方音频由 Spotify 或发行方的 Bandcamp 播放器提供，保留其完整控件与来源标识；没有提取、下载或重新托管这些商业录音。试听时长、次数和地区可用性由平台决定。未接入的曲目不会用其他音乐替代。</p><ol class="music-source-list">${tracks.map(track => `<li><div><strong>${track.title}</strong><span>${track.artist} · ${track.album}</span></div><a href="${getEmbed(track)?.sourcePage || track.sourcePage}" target="_blank" rel="noopener" aria-label="核对 ${track.title} 的官方来源">官方来源 ↗</a><small>${getEmbed(track) ? `${getEmbed(track).provider} 官方站内试听` : canPlay(track) ? '已接入音频' : '试听音频待接入'}</small></li>`).join('')}</ol>`;
  document.body.append(creditsDialog);
  const trackDialog = document.createElement('dialog');
  trackDialog.className = 'listening-dialog track-detail-dialog';
  trackDialog.setAttribute('aria-labelledby', 'trackDetailTitle');
  trackDialog.innerHTML = '<button class="listening-dialog-close" aria-label="关闭歌曲详情">×</button><p class="eyebrow">THE SONG BEHIND THE COVER</p><div class="track-detail-identity"><img id="trackDetailCover" alt=""><div><h2 id="trackDetailTitle"></h2><p id="trackDetailArtist"></p><p id="trackDetailAlbum"></p></div></div><p id="trackDetailDescription"></p><div class="track-audio-notice"><strong>试听音频待接入</strong><p>当前仅展示曲目与封面，尚未接入这首歌的音频。不会播放其他音乐，也不需要跳转登录。</p></div><section class="official-listening" hidden aria-label="官方站内试听"><div class="official-listening-heading"><strong>就在这里，听一段。</strong><span id="officialProvider"></span></div><div id="officialPlayerMount"></div><p id="officialPlayerStatus" role="status" aria-live="polite"></p><p id="officialPlayerNote"></p><div class="official-listening-actions"><button type="button" id="officialPrevious" aria-label="上一首可试听歌曲">← 上一首</button><button type="button" id="officialRetry">重新加载</button><button type="button" id="officialNext" aria-label="下一首可试听歌曲">下一首 →</button></div></section>';
  document.body.append(trackDialog);
  const dialogs = [playlistDialog, creditsDialog, trackDialog];
  const seek = dock.querySelector('#playerSeek');
  const state = dock.querySelector('#playerState');
  const playButton = dock.querySelector('.player-toggle');
  const volume = dock.querySelector('#playerVolume');
  const mute = dock.querySelector('.player-mute');
  const embedPanel = trackDialog.querySelector('.official-listening');
  const embedMount = trackDialog.querySelector('#officialPlayerMount');
  const embedStatus = trackDialog.querySelector('#officialPlayerStatus');

  function destroyEmbed() {
    clearTimeout(embedLoadTimer);
    embedMount.replaceChildren();
    embedTrackId = null;
  }
  function mountEmbed(track) {
    destroyEmbed();
    const source = getEmbed(track);
    if (!source) return;
    embedTrackId = track.id;
    trackDialog.querySelector('#officialProvider').textContent = `${source.provider} / 官方音源`;
    trackDialog.querySelector('#officialPlayerNote').textContent = source.note;
    embedStatus.textContent = '正在载入官方播放器…';
    const frame = document.createElement('iframe');
    frame.src = source.url;
    frame.title = `${track.title} · ${source.provider} 官方试听播放器`;
    frame.height = String(source.height);
    frame.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.addEventListener('load', () => {
      if (!frame.isConnected) return;
      clearTimeout(embedLoadTimer);
      // A frame load is not evidence of playback; the provider owns its state.
      embedStatus.textContent = '点击播放器内的 ▶ 开始试听，无需离开本站。';
    }, { once: true });
    embedLoadTimer = setTimeout(() => {
      if (frame.isConnected) embedStatus.textContent = '播放器仍在加载。若长时间空白，请检查网络或点“重新加载”。';
    }, 12000);
    embedMount.append(frame);
  }

  function showDialog(dialog) {
    if (!document.activeElement?.closest('.listening-dialog')) returnFocus = document.activeElement;
    dialogs.forEach(item => {
      if (item !== dialog && item.open) {
        if (item === trackDialog) destroyEmbed();
        item.close();
      }
    });
    if (!dialog.open) dialog.showModal();
    dialog.querySelector('button').focus({ preventScroll: true });
  }
  dialogs.forEach(dialog => {
    dialog.querySelector('.listening-dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      const bounds = dialog.getBoundingClientRect();
      if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
    });
    dialog.addEventListener('close', () => {
      if (dialog === trackDialog && !dialog.open) { destroyEmbed(); sync(); }
      if (!dialogs.some(item => item.open) && returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
    });
  });

  function renderQueue() {
    const list = playlistDialog.querySelector('.listening-queue-list');
    const focusedTrack = list.contains(document.activeElement) ? document.activeElement.dataset.playTrack : null;
    const available = queue.filter(id => canListen(trackById.get(id))).length;
    playlistDialog.querySelector('.playlist-subtitle').textContent = `${queue.length} 首中文歌曲 · ${available ? `${available} 首可试听` : '试听音频待接入'}`;
    list.innerHTML = queue.map((id, index) => {
      const track = trackById.get(id);
      return `<button class="queue-track${id === (embedTrackId || selectedId) ? ' is-current-track' : ''}${id === selectedId && !audio.paused ? ' is-playing' : ''}" data-play-track="${id}" aria-pressed="${id === selectedId && !audio.paused}"><span class="queue-number">${String(index + 1).padStart(2, '0')}</span><img src="${cover(track)}" alt=""><span class="queue-track-copy"><strong>${track.title}</strong><small>${track.artist} · ${track.genre}</small></span><span class="queue-duration">${getEmbed(track) ? '官方试听' : canPlay(track)?formatTime(track.duration):'试听待接入'}</span><span class="queue-play" aria-hidden="true">${canListen(track)?'▶':'＋'}</span></button>`;
    }).join('');
    if (focusedTrack) list.querySelector(`[data-play-track="${focusedTrack}"]`)?.focus({ preventScroll: true });
  }
  function sync() {
    const playing = !!selectedId && !audio.paused && !audio.ended;
    dock.classList.toggle('is-playing', playing);
    document.body.classList.toggle('music-is-playing', playing);
    playButton.innerHTML = playing ? pauseIcon : playIcon;
    playButton.setAttribute('aria-label', playing ? '暂停音乐' : '播放音乐');
    document.querySelectorAll('[data-play-track]').forEach(button => {
      const current = button.dataset.playTrack === (embedTrackId || selectedId);
      button.classList.toggle('is-current-track', current);
      button.classList.toggle('is-playing', current && playing);
      button.setAttribute('aria-pressed', String(current && playing));
    });
  }
  function updateTime() {
    const duration = Number.isFinite(audio.duration) ? audio.duration : (trackById.get(selectedId)?.duration || 0);
    seek.max = Math.max(1, duration);
    seek.value = audio.currentTime;
    seek.style.setProperty('--played', `${duration > 0 ? Math.min(100, audio.currentTime / duration * 100) : 0}%`);
    seek.setAttribute('aria-valuetext', `${formatTime(audio.currentTime)}，共 ${formatTime(duration)}`);
    dock.querySelector('#playerElapsed').textContent = formatTime(audio.currentTime);
    dock.querySelector('#playerDuration').textContent = formatTime(duration);
  }
  async function playTrack(id, nextQueue) {
    const track = trackById.get(id);
    if (!track) return;
    if (nextQueue?.length) queue = [...nextQueue];
    else if (!queue.includes(id)) queue = tracks.map(item => item.id);
    destroyEmbed();
    if (!canPlay(track)) {
      ++requestId;
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      selectedId = null;
      dock.hidden = true;
      document.body.classList.remove('player-open');
      trackDialog.querySelector('#trackDetailCover').src = cover(track);
      trackDialog.querySelector('#trackDetailCover').alt = `${track.album} 专辑封面`;
      trackDialog.querySelector('#trackDetailTitle').textContent = track.title;
      trackDialog.querySelector('#trackDetailArtist').textContent = `${track.artist} · ${track.genre}`;
      trackDialog.querySelector('#trackDetailAlbum').textContent = `专辑《${track.album}》`;
      trackDialog.querySelector('#trackDetailDescription').textContent = track.description;
      const source = getEmbed(track);
      trackDialog.querySelector('.track-audio-notice').hidden = !!source;
      embedPanel.hidden = !source;
      showDialog(trackDialog);
      if (source) mountEmbed(track);
      sync();
      return;
    }
    if (trackDialog.open) trackDialog.close();
    if (selectedId === id) {
      if (!audio.paused) { audio.pause(); return; }
      if (audio.error) audio.load();
      if (audio.ended) audio.currentTime = 0;
    } else {
      audio.pause();
      selectedId = id;
      audio.src = track.src;
      audio.load();
      dock.querySelector('#playerCover').src = cover(track);
      dock.querySelector('#playerCover').alt = `${track.album} 专辑封面`;
      dock.querySelector('#playerTitle').textContent = track.title;
      dock.querySelector('#playerArtist').textContent = `${track.artist} · ${track.genre}`;
      updateTime();
    }
    dock.hidden = false;
    document.body.classList.add('player-open');
    state.textContent = '正在准备音乐…';
    renderQueue();
    const thisRequest = ++requestId;
    try {
      await audio.play();
      if (thisRequest !== requestId) return;
      state.textContent = '正在试听';
      if ('mediaSession' in navigator && 'MediaMetadata' in window) {
        navigator.mediaSession.metadata = new MediaMetadata({ title: track.title, artist: track.artist, album: track.album });
      }
    } catch (error) {
      if (thisRequest !== requestId || error.name === 'AbortError') return;
      state.textContent = error.name === 'NotAllowedError' ? '点播放，开始听' : '加载失败，点播放重试';
    }
    sync();
  }
  function playMood(mood) {
    const matching = tracks.filter(track => mood === 'all' || track.moods.includes(mood));
    const available = matching.filter(canListen);
    const ids = (available.length ? available : matching).map(track => track.id);
    if (!ids.length) return;
    const current = ids.indexOf(embedTrackId || selectedId);
    playTrack(ids[current < 0 ? 0 : (current + 1) % ids.length], ids);
  }
  function step(direction) {
    const index = Math.max(0, queue.indexOf(embedTrackId || selectedId));
    for (let distance = 1; distance <= queue.length; distance++) {
      const nextId = queue[(index + direction * distance + queue.length) % queue.length];
      if (canListen(trackById.get(nextId))) { playTrack(nextId); return; }
    }
    audio.pause();
  }
  document.addEventListener('click', event => {
    const trackButton = event.target.closest('[data-play-track]');
    const moodButton = event.target.closest('[data-play-mood]');
    if (trackButton) { event.preventDefault(); playTrack(trackButton.dataset.playTrack); }
    else if (moodButton) { event.preventDefault(); playMood(moodButton.dataset.playMood); }
    if (event.target.closest('[data-music-credits]')) showDialog(creditsDialog);
  });
  document.addEventListener('albums:rendered', sync);
  document.addEventListener('music:selection-changed', sync);
  playButton.addEventListener('click', () => playTrack(selectedId || tracks[0].id));
  dock.querySelector('.player-previous').addEventListener('click', () => step(-1));
  dock.querySelector('.player-next').addEventListener('click', () => step(1));
  trackDialog.querySelector('#officialPrevious').addEventListener('click', () => step(-1));
  trackDialog.querySelector('#officialNext').addEventListener('click', () => step(1));
  trackDialog.querySelector('#officialRetry').addEventListener('click', () => {
    const track = trackById.get(embedTrackId);
    if (track) mountEmbed(track);
  });
  dock.querySelector('.player-queue').addEventListener('click', () => { renderQueue(); showDialog(playlistDialog); });
  seek.addEventListener('input', () => { if (audio.readyState >= 1) audio.currentTime = Number(seek.value); updateTime(); });
  function setVolume(value) {
    audio.volume = value;
    audio.muted = value === 0;
    volume.value = value;
    mute.setAttribute('aria-pressed', String(value === 0));
    mute.setAttribute('aria-label', value === 0 ? '恢复声音' : '静音');
    if (value > 0) lastVolume = value;
  }
  volume.addEventListener('input', () => setVolume(Number(volume.value)));
  mute.addEventListener('click', () => setVolume(audio.muted || audio.volume === 0 ? lastVolume : 0));
  audio.addEventListener('timeupdate', updateTime);
  audio.addEventListener('loadedmetadata', updateTime);
  audio.addEventListener('play', sync);
  audio.addEventListener('playing', () => { state.textContent = '正在试听'; sync(); });
  audio.addEventListener('pause', () => { if (!audio.ended) state.textContent = '已暂停'; sync(); });
  audio.addEventListener('waiting', () => { state.textContent = '正在加载…'; });
  audio.addEventListener('ended', () => step(1));
  audio.addEventListener('error', () => { state.textContent = '加载失败，点播放重试'; sync(); });
  function pauseAll() {
    audio.pause();
    destroyEmbed();
    if (trackDialog.open) trackDialog.close();
    sync();
  }
  window.addEventListener('pagehide', pauseAll);
  if ('mediaSession' in navigator) {
    navigator.mediaSession.setActionHandler('play', () => { if (!embedTrackId && audio.paused) playTrack(selectedId || tracks[0].id); });
    navigator.mediaSession.setActionHandler('pause', pauseAll);
    navigator.mediaSession.setActionHandler('previoustrack', () => step(-1));
    navigator.mediaSession.setActionHandler('nexttrack', () => step(1));
  }
  window.MusicPlayer = Object.freeze({ play: playTrack, playMood, pause: pauseAll, getState: () => ({ selectedId, playing: !audio.paused, currentTime: audio.currentTime, embedTrackId, embedOpen: !!embedTrackId, queue: [...queue] }) });
  sync();
})();
