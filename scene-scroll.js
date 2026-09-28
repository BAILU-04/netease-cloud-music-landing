/* A shared scroll clock for real 3D objects, without circular page masks. */
(() => {
  'use strict';
  const page = document.querySelector('#page');
  const panels = ['roaming', 'pulse', 'echo'].map(id => document.getElementById(id));
  if (!page || panels.some(panel => !panel)) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const track = document.createElement('div'), stage = document.createElement('div');
  track.className = 'scene-story';
  stage.className = 'scene-story-stage';
  stage.innerHTML = '<div class="object-scene-fallback" aria-hidden="true"><img src="assets/models/headphones-poster.svg" alt=""></div><canvas id="musicObjectCanvas" aria-hidden="true"></canvas><div class="object-scene-floor" aria-hidden="true"></div><div class="object-scene-caption" aria-hidden="true"><span>SOUND OBJECTS / 001—003</span><span>SCROLL TO EXPLORE</span></div>';
  panels[0].before(track); track.append(stage);
  panels.forEach(panel => { panel.classList.add('scene-story-panel'); stage.append(panel); });
  panels[1].querySelector('.pulse-curtain')?.remove();
  const clamp = value => Math.max(0, Math.min(1, value));
  const smooth = value => { const t = clamp(value); return t * t * (3 - 2 * t); };
  const travel = 4.25, stops = [0, 1.72, 3.7];
  let height = 1, start = 0, currentId = null, progress = 0, queued = false;
  function measure() {
    height = Math.max(1, page.clientHeight);
    start = track.getBoundingClientRect().top - page.getBoundingClientRect().top + page.scrollTop;
    track.style.setProperty('--scene-story-height', `${height}px`);
    track.style.setProperty('--scene-story-travel', `${height * (travel + 1)}px`);
    track.classList.toggle('scene-story-reduced', reduced.matches);
  }
  function update() {
    queued = false; progress = (page.scrollTop - start) / height;
    if (reduced.matches) {
      currentId = null;
      panels.forEach(panel => {
        panel.inert = false; panel.removeAttribute('aria-hidden'); panel.removeAttribute('data-scene-visible');
        panel.style.setProperty('--story-copy-opacity', '1'); panel.style.setProperty('--story-copy-lift', '0px');
      });
      return;
    }
    const activeIndex = progress < 1.25 ? 0 : progress < 3 ? 1 : 2;
    currentId = progress >= 0 && progress < travel + .56 ? panels[activeIndex].id : null;
    const opacity = [1 - smooth((progress - .55) / .65), smooth((progress - 1.14) / .47) * (1 - smooth((progress - 2.6) / .47)), smooth((progress - 3.05) / .55)];
    panels.forEach((panel, index) => {
      const inactive = index !== activeIndex;
      panel.inert = inactive; panel.setAttribute('aria-hidden', String(inactive));
      panel.dataset.sceneVisible = opacity[index] > .005 ? 'true' : 'false';
      panel.classList.toggle('scene-story-current', !inactive);
      panel.style.setProperty('--story-copy-opacity', String(opacity[index]));
      panel.style.setProperty('--story-copy-lift', `${(1 - opacity[index]) * (index === 0 ? -18 : 18)}px`);
    });
    track.dataset.objectChapter = String(activeIndex);
    window.musicObjectScene?.setProgress(progress);
  }
  function refresh() { measure(); update(); }
  window.sceneStory = {
    topFor(section) { const index = panels.indexOf(section); if (index < 0) return null; return reduced.matches ? section.getBoundingClientRect().top - page.getBoundingClientRect().top + page.scrollTop : start + stops[index] * height; },
    activeId: () => currentId, progress: () => progress, update, refresh
  };
  page.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', refresh); window.addEventListener('load', refresh, { once: true }); reduced.addEventListener('change', refresh);
  if ('ResizeObserver' in window) new ResizeObserver(refresh).observe(page);
  refresh();
})();
