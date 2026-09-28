(() => {
  'use strict';

  // Editorial summaries are original. Discography was checked against the
  // linked Apple Music artist selections; works below are reading references.
  const profiles = [
    {
      name: '陈粒', english: 'CHEN LI', image: 'chen-li.jpg', color: '#b7463c',
      category: '独立唱作 / 不设边界', headline: '让想象，\n长出自己的形状。',
      intro: '从《如也》到《小梦大半》，陈粒的音乐很难被一种风格概括。木吉他、钢琴与更丰富的编曲，容纳着她时而轻盈、时而锋利的表达。',
      story: '初次认识她，可以从《奇妙能力歌》的细腻出发，再走向《小半》与《虚拟》。听她的声音如何改变一首歌的重心，也听那些没有被情绪立刻填满的留白。',
      keywords: ['想象力', '鲜明人声', '自由表达'],
      works: [['奇妙能力歌', '如也'], ['小半', '小梦大半'], ['虚拟', '小梦大半'], ['走马', '如也']],
      source: 'https://music.apple.com/us/playlist/chen-li-essentials/pl.444a175c134e47ad87344f15fdd914ac?l=zh-Hans-CN'
    },
    {
      name: '毛不易', english: 'MAO BUYI', image: 'mao-buyi.jpg', color: '#856744',
      category: '生活叙事 / 普通人的诗', headline: '把平凡的日子，\n认真唱给你听。',
      intro: '毛不易以《消愁》《像我这样的人》等原创作品被更多听众认识。在《平凡的一天》和《小王》里，他继续把目光留给具体的人、细小的心事与日常生活。',
      story: '他的歌常常不急着给出答案。一段缓缓展开的旋律，几件熟悉的小事，便能让人想起某个人、某顿饭，或某个回家的傍晚。适合一个人听，也适合分享给牵挂的人。',
      keywords: ['温暖叙事', '日常切片', '内心独白'],
      works: [['消愁', '平凡的一天'], ['像我这样的人', '平凡的一天'], ['一荤一素', '平凡的一天'], ['一程山路', '小王']],
      source: 'https://music.apple.com/cn/playlist/%E6%AF%9B%E4%B8%8D%E6%98%93%E4%BB%A3%E8%A1%A8%E4%BD%9C/pl.18bc0b408d8048f4a76e7b6da7c2f923'
    },
    {
      name: '房东的猫', english: 'THE LANDLORD’S CATS', image: 'landlords-cat.jpg', color: '#5e785e',
      category: '双人民谣 / 温柔日常', headline: '两个人的声音，\n一整片柔软日常。',
      intro: '由王心怡与吴佩岭组成的房东的猫，从校园里的相遇走向更宽广的舞台。人声与吉他是她们熟悉的起点，作品也逐渐向更丰富的声音延伸。',
      story: '从《美好事物》的轻快，到《云烟成雨》的思念，她们擅长把不经意的瞬间留在旋律里。给自己一小段不赶路的时间，或许就能重新听见日常里那些微小的美好。',
      keywords: ['双人默契', '清澈人声', '生活感'],
      works: [['美好事物', '房东的猫'], ['云烟成雨', '云烟成雨'], ['秋酿', '房东的猫'], ['柔软', '柔软']],
      source: 'https://music.apple.com/tw/playlist/%E6%88%BF%E6%9D%B1%E7%9A%84%E8%B2%93%E4%BB%A3%E8%A1%A8%E4%BD%9C/pl.7e88da44e7554de7940588aedf1f1272'
    },
    {
      name: '陈鸿宇', english: 'CHEN HONGYU', image: 'chen-hongyu.jpg', color: '#817059',
      category: '民谣创作 / 路途与故乡', headline: '循着低回的声音，\n走进更辽阔的地方。',
      intro: '陈鸿宇来自内蒙古额尔古纳。低沉的人声与吉他，让《浓烟下的诗歌电台》里的故事有了清晰的质感；故乡、路途与成长，也一直是理解他作品的重要线索。',
      story: '《理想三旬》可以是这段旅程的第一站，再听《一如年少模样》《额尔古纳》。他的音乐并未停在民谣的边界，之后的创作也继续尝试乐队编制和不同的声音表达。',
      keywords: ['低回声线', '故乡与远方', '诗意叙事'],
      works: [['理想三旬', '浓烟下的诗歌电台'], ['一如年少模样', '一如年少模样'], ['额尔古纳', '一如年少模样'], ['行歌', '一如年少模样']],
      source: 'https://music.apple.com/us/playlist/chen-hong-yu-essentials/pl.cbdc13f356c24986b5890010d9a32935?l=zh-Hans-CN'
    }
  ];

  const dialog = document.getElementById('artistDialog');
  if (!dialog) return;
  let current = 0;
  let returnFocus = null;
  let navigating = false;
  let backdropStart = false;
  dialog.classList.add('artist-story-dialog');
  dialog.setAttribute('aria-labelledby', 'artistStoryName');
  dialog.setAttribute('aria-describedby', 'artistStoryIntro');

  function render(index) {
    current = ((Number(index) || 0) % profiles.length + profiles.length) % profiles.length;
    const artist = profiles[current];
    dialog.style.setProperty('--artist-story-accent', artist.color);
    dialog.innerHTML = `
      <button class="artist-story-close" type="button" aria-label="关闭音乐人介绍"><span aria-hidden="true">×</span></button>
      <div class="artist-story-layout">
        <figure class="artist-story-poster">
          <img src="assets/${artist.image}" alt="${artist.name}音乐人肖像">
          <figcaption><span>ARTIST PORTRAIT / 0${current + 1}</span><strong>${artist.english}</strong></figcaption>
        </figure>
        <div class="artist-story-content">
          <p class="artist-story-kicker">声音背后 / ${artist.category}</p>
          <h2 id="artistStoryName">${artist.name}</h2>
          <p class="artist-story-headline">${artist.headline.replace('\n', '<br>')}</p>
          <div class="artist-story-tags">${artist.keywords.map(word => `<span>${word}</span>`).join('')}</div>
          <div class="artist-story-prose"><p id="artistStoryIntro">${artist.intro}</p><p>${artist.story}</p></div>
          <section class="artist-story-works" aria-labelledby="artistStoryWorks"><h3 id="artistStoryWorks">从这几首认识 TA <span>SELECTED WORKS</span></h3><ol>${artist.works.map(([title, album], index) => `<li><span class="artist-story-track-number">0${index + 1}</span><strong>${title}</strong><span class="artist-story-album">${album}</span></li>`).join('')}</ol></section>
          <a class="artist-story-listen" href="#daily"><span>探索站内试听</span><i aria-hidden="true">↗</i></a>
          <div class="artist-story-footer"><a href="${artist.source}" target="_blank" rel="noopener noreferrer">资料来源 ↗</a><div class="artist-story-paging"><button type="button" data-artist-step="-1" aria-label="上一位音乐人">←</button><span aria-label="第 ${current + 1} 位，共 4 位">0${current + 1} / 04</span><button type="button" data-artist-step="1" aria-label="下一位音乐人">→</button></div></div>
        </div>
      </div>`;
    dialog.scrollTop = 0;
  }

  window.openArtistProfile = (index = 0) => {
    if (!dialog.open) returnFocus = document.activeElement;
    navigating = false;
    render(index);
    if (!dialog.open) dialog.showModal();
    dialog.querySelector('.artist-story-close').focus({ preventScroll: true });
  };

  const outsideDialog = event => {
    if (event.target !== dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  };
  dialog.addEventListener('pointerdown', event => { backdropStart = outsideDialog(event); });
  dialog.addEventListener('click', event => {
    if (event.target.closest('.artist-story-close') || (backdropStart && outsideDialog(event))) {
      dialog.close();
      return;
    }
    const step = event.target.closest('[data-artist-step]');
    if (step) {
      const direction = step.dataset.artistStep;
      render(current + Number(direction));
      dialog.querySelector(`[data-artist-step="${direction}"]`).focus({ preventScroll: true });
    }
    if (event.target.closest('.artist-story-listen')) {
      navigating = true;
      dialog.close();
      // Keep the anchor event bubbling: the main site's delegated navigation
      // performs the same smooth chapter transition used by its menu links.
    }
    backdropStart = false;
  });
  dialog.addEventListener('close', () => {
    if (!navigating && returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
    returnFocus = null;
  });
})();
