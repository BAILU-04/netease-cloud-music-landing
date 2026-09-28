'use strict';
// A new chapter layer, assembled before app.js indexes the page.
(() => {
  const roaming = document.querySelector('#roaming');
  const live = document.querySelector('#live');
  if (!roaming || !live) return;
  const canListenTrack = track => window.MusicCatalog?.canListen?.(track) ?? Boolean(track?.src);

  roaming.insertAdjacentHTML('afterend', `
    <section class="chapter full-screen pulse-scene" id="pulse" data-name="此刻的节拍">
      <div class="scene-top pulse-top"><span>04 / CLOSE TO THE SOUND</span><span>听见，声音里的细节。</span></div>
      <div class="pulse-copy"><p class="eyebrow">ONE SECOND. ALL YOURS.</p><h2>靠近一点。<br>听见<span>细节。</span></h2><p class="scene-description">拨动心弦的，也许只是一个音符。<br>让熟悉的旋律，重新带你进入音乐。</p><button class="split-cta" data-play-mood="pulse"><span>播放此刻的心情</span><i>▶</i></button><p class="object-note"><span aria-hidden="true">＋</span> 滚动，让声音的另一面转向你。</p></div>
      <a class="scene-next" href="#echo" aria-label="进入下一幕：留下来的歌">留住这段旋律 <span>↓</span></a>
    </section>
    <section class="chapter full-screen echo-scene" id="echo" data-name="留下来的歌">
      <div class="scene-top echo-top"><span>05 / THE SONG THAT STAYS</span><span>一张唱片，一段记忆</span></div>
      <div class="echo-content"><div class="echo-copy"><p class="eyebrow">KEEP A LITTLE OF THIS MOMENT</p><h2>有些旋律，<br>一听<span>就想起。</span></h2></div><div class="echo-record-row"><div class="echo-cover-wrap"><img id="echoCover" src="assets/covers/chinese/xiaoban.jpg" alt="小梦大半 专辑封面"></div><div class="echo-record-info"><p class="echo-record-label">ON REPEAT / 值得重听</p><p class="echo-track-name" id="echoTrackName"></p><p id="echoDescription" aria-live="polite">把喜欢的一刻，留在这首歌里。</p></div></div><div class="echo-actions"><div class="echo-controls"><button id="echoPrevious" aria-label="上一张唱片">←</button><span id="echoCounter">01 / 16</span><button id="echoNext" aria-label="下一张唱片">→</button></div><button class="echo-listen" id="echoPlay" data-play-track="xiaoban">查看曲目 <span aria-hidden="true">＋</span></button></div></div>
      <a class="scene-next" href="#daily">发现更多好歌 <span>↓</span></a>
    </section>`);

  live.insertAdjacentHTML('afterend', `
    <section class="chapter encore-scene" id="encore" data-name="散场之后">
      <div class="scene-top encore-top"><span>13 / AFTER THE SHOW</span><span>演出结束，音乐没有结束</span></div>
      <div class="encore-heading"><p class="eyebrow">THE ENCORE IS YOURS</p><h2>散场以后，<br><em>回响还在。</em></h2><p>灯光暗下，喜欢的声音仍会陪你走过回家的路。把今晚记住，也把下一首留给明天。</p></div>
      <div class="encore-gallery" aria-label="散场后的三张推荐唱片">
        ${(window.MUSIC_TRACKS||[]).filter((_,index)=>[4,6,11].includes(index)).map((track,index)=>`<article><button data-play-track="${track.id}" aria-label="${canListenTrack(track)?'站内试听':'查看'} ${track.title}"><img src="${track.cover}" alt="${track.album} 专辑封面" loading="lazy"><span>0${index+1} / ${track.title}</span></button></article>`).join('')}
      </div>
      <div class="encore-bottom"><span>THE MUSIC GOES ON — 2026</span><a href="#community">去遇见同频的人 ↗</a></div>
    </section>`);

  const sections = [...document.querySelectorAll('.chapter')];
  sections.forEach((section, index) => {
    const label = section.querySelector('.section-top > span:first-child, .collection-intro > .eyebrow, .roaming-copy > .eyebrow, .feature-copy > .eyebrow, .live-copy > .eyebrow, .scene-top > span:first-child');
    if (label && /^\d{2}\s*\//.test(label.textContent)) {
      label.textContent = label.textContent.replace(/^\d{2}/, String(index + 1).padStart(2, '0'));
    }
  });
  document.querySelector('#chapterMenu > p').textContent = `${sections.length} 个章节，一次音乐旅程。`;
  document.querySelector('.chapter-rail > span:last-child').textContent = String(sections.length);
  const referenceNote = document.querySelector('#creditsDialog p:nth-of-type(4)');
  if (referenceNote) referenceNote.textContent = '原开场与后续版式保持不变。音乐器物三幕参考 Pinterest 概念页的固定 3D 舞台与物件聚焦逻辑，使用 Three.js、CC0 模型和独立编写的镜头运动，不使用页面圆形遮罩。';
  const roamingNext = document.querySelector('.roaming .scroll-prompt');
  roamingNext.href = '#pulse';
  roamingNext.innerHTML = '进入下一幕 <span>↓</span>';

  const echoSlides = window.MUSIC_TRACKS || [];
  let echoIndex = 0;
  function changeEcho(delta) {
    if (!echoSlides.length) return;
    echoIndex = (echoIndex + delta + echoSlides.length) % echoSlides.length;
    const { id, title, description, artist, cover: artwork } = echoSlides[echoIndex];
    const cover = document.querySelector('#echoCover');
    cover.src = artwork || `assets/covers/${id}.svg`;
    cover.alt = `${title} · ${artist} 歌曲封面`;
    document.querySelector('#echoTrackName').textContent = `${title} · ${artist}`;
    document.querySelector('#echoPlay').dataset.playTrack = id;
    document.querySelector('#echoPlay').innerHTML = canListenTrack(echoSlides[echoIndex]) ? '站内试听 <span aria-hidden="true">▶</span>' : '查看曲目 <span aria-hidden="true">＋</span>';
    document.querySelector('#echoDescription').textContent = description;
    document.querySelector('#echoCounter').textContent = `${String(echoIndex + 1).padStart(2, '0')} / ${echoSlides.length}`;
    document.dispatchEvent(new CustomEvent('music:selection-changed'));
    if (delta && !matchMedia('(prefers-reduced-motion: reduce)').matches && !document.body.classList.contains('motion-paused')) {
      cover.animate([{ opacity: .3, transform: `translateX(${delta * 28}px) rotate(${delta * 3}deg)` }, { opacity: 1, transform: 'translateX(0) rotate(0)' }], { duration: 550, easing: 'cubic-bezier(.16,1,.3,1)' });
    }
  }
  document.querySelector('#echoPrevious').addEventListener('click', () => changeEcho(-1));
  document.querySelector('#echoNext').addEventListener('click', () => changeEcho(1));
  changeEcho(0);
  // Horizontal swipes change the record without taking over vertical page scroll.
  let echoSwipeStart = null;
  const echoCoverWrap = document.querySelector('.echo-cover-wrap');
  echoCoverWrap.addEventListener('touchstart', event => {
    if (event.touches.length !== 1) return;
    echoSwipeStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  }, { passive: true });
  echoCoverWrap.addEventListener('touchend', event => {
    if (!echoSwipeStart || !event.changedTouches.length) return;
    const dx = event.changedTouches[0].clientX - echoSwipeStart.x;
    const dy = event.changedTouches[0].clientY - echoSwipeStart.y;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.35) changeEcho(dx < 0 ? 1 : -1);
    echoSwipeStart = null;
  }, { passive: true });
  echoCoverWrap.addEventListener('touchcancel', () => { echoSwipeStart = null; }, { passive: true });

  const page = document.querySelector('#page');
  const scenes = [document.querySelector('#pulse'), document.querySelector('#echo'), document.querySelector('#encore')];
  let frame = 0;
  function updateScenes() {
    frame = 0;
    const height = page.clientHeight;
    for (const scene of scenes) {
      const rect = scene.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (height - rect.top) / (height + rect.height)));
      scene.style.setProperty('--scene-progress', progress.toFixed(3));
      scene.style.setProperty('--scene-drift', `${Math.round((progress - .5) * -90)}px`);
      scene.style.setProperty('--scene-image-drift', `${Math.round((progress - .5) * -35)}px`);
    }
  }
  page.addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(updateScenes); }, { passive: true });
  window.addEventListener('resize', updateScenes);
  updateScenes();
})();
