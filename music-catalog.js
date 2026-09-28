// Chinese song metadata and official, provider-hosted listening embeds.
// These are full official players, not extracted or re-hosted audio files.
const officialSpotifyTracks = {
  'xiaoban': '3QxWTqyIT4O9bokIZlNDpo',
  'qimiao-nenglige': '3mI8CEKN4jBiq41WHaOPOg',
  'yunyan-chengyu': '77ISXDULTIOiUoKGyY1hFb',
  'xiangwo-zheyangderen': '3IwOmUrUvT83ZZC8cb8bGK',
  'chengdu': '6HJDyUKe5pzL04Uixim6Ug',
  'pingfan-zhilu': '3YFGh5Kga1K40yUhuCVffM',
  'qifengle': '4eri8mPNKHdNyggRKawdo9',
  'youhe-buke': '5rXBmcYNJYMYdhwxlMLh0s',
  'qingtian': '5pIcwtJYNJx93l420oR2Vm',
  'yekong-zhongzuiliangdexing': '7mP4bBFQgt6B3sJfqkIzt2',
  'juejiang': '1HvAJPhhs2LnNViKxQ7APT',
  'guangnian-zhiwai': '1bkvGbgK4HU8B7Ue4k7O7I',
  'yiran-yibaozha': '3OWTiOvc1numNmjqpKfq3V',
  'xuni': '5l9sg05BhpfsdLfRvjGsAf',
  'nanshan-nan': '2cLDcQZ9ahJsYIcawKHezi'
};
const officialMusicEmbeds = Object.fromEntries(Object.entries(officialSpotifyTracks).map(([id, spotifyId]) => [id, Object.freeze({
  provider: 'Spotify',
  url: `https://open.spotify.com/embed/track/${spotifyId}`,
  sourcePage: `https://open.spotify.com/track/${spotifyId}`,
  height: 152,
  note: `${id === 'nanshan-nan' ? '试听来源为《孤岛》专辑收录版本。' : id === 'qifengle' ? '官方播放器以英文名 The Wind 标示《起风了》。' : ''}Spotify 官方试听片段。时长与可用性由平台决定，受网络、地区和账号状态影响。`
})]));
officialMusicEmbeds['lixiang-sanxun'] = Object.freeze({
  provider: 'Bandcamp',
  url: 'https://bandcamp.com/EmbeddedPlayer/v=2/track=4039758143/size=large/tracklist=false/artwork=small/',
  sourcePage: 'https://chykanjian.bandcamp.com/track/--6',
  height: 120,
  note: '陈鸿宇发行方提供的 Bandcamp 官方试听。平台可能限制免费试听次数，本站不绕过其提示。'
});
Object.freeze(officialMusicEmbeds);
window.MUSIC_TRACKS = Object.freeze([
  {
    "id": "xiaoban",
    "neteaseId": 421423806,
    "title": "小半",
    "artist": "陈粒",
    "album": "小梦大半",
    "coverUrl": "https://p2.music.126.net/HQxTggMCB7AHUXN-ZFEtmA==/1371091013186741.jpg",
    "sourcePage": "https://music.163.com/song?id=421423806",
    "genre": "华语流行",
    "moods": [
      "night"
    ],
    "description": "轻声开场，情绪一层层展开。适合把夜晚留给自己。",
    "cover": "assets/covers/chinese/xiaoban.jpg",
    "src": null,
    "audioStatus": "pending",
    "duration": 0
  },
  {
    "id": "qimiao-nenglige",
    "neteaseId": 30431366,
    "title": "奇妙能力歌",
    "artist": "陈粒",
    "album": "如也",
    "coverUrl": "https://p2.music.126.net/VuJFMbXzpAProbJPoXLv7g==/7721870161993398.jpg",
    "sourcePage": "https://music.163.com/song?id=30431366",
    "genre": "独立民谣",
    "moods": [
      "quiet"
    ],
    "description": "以简单的伴奏托住鲜明的人声，在安静里听见想象力。",
    "cover": "assets/covers/chinese/qimiao-nenglige.jpg",
    "src": null,
    "audioStatus": "pending",
    "duration": 0
  },
  {
    "id": "yunyan-chengyu",
    "neteaseId": 513360721,
    "title": "云烟成雨",
    "artist": "房东的猫",
    "album": "云烟成雨",
    "coverUrl": "https://p2.music.126.net/DSTg1dR7yKsyGq4IK3NL8A==/109951163046050093.jpg",
    "sourcePage": "https://music.163.com/song?id=513360721",
    "genre": "华语民谣",
    "moods": [
      "quiet",
      "night"
    ],
    "description": "清澈的声线与柔软的旋律，适合一个放慢脚步的傍晚。",
    "cover": "assets/covers/chinese/yunyan-chengyu.jpg",
    "src": null,
    "audioStatus": "pending",
    "duration": 0
  },
  {
    "id": "lixiang-sanxun",
    "neteaseId": 31445772,
    "title": "理想三旬",
    "artist": "陈鸿宇",
    "album": "浓烟下的诗歌电台",
    "coverUrl": "https://p2.music.126.net/ryk8Gu64rOhlYn0pc2Q8Ww==/109951168090271827.jpg",
    "sourcePage": "https://music.163.com/song?id=31445772",
    "genre": "华语民谣",
    "moods": [
      "quiet",
      "road"
    ],
    "description": "低沉的人声和吉他，让旅途里的回忆慢慢浮现。",
    "cover": "assets/covers/chinese/lixiang-sanxun.jpg",
    "src": null,
    "audioStatus": "pending",
    "duration": 0
  },
  {
    "id": "xiangwo-zheyangderen",
    "neteaseId": 569213220,
    "title": "像我这样的人",
    "artist": "毛不易",
    "album": "平凡的一天",
    "coverUrl": "https://p2.music.126.net/vmCcDvD1H04e9gm97xsCqg==/109951163350929740.jpg",
    "sourcePage": "https://music.163.com/song?id=569213220",
    "genre": "华语流行",
    "moods": [
      "night"
    ],
    "description": "把平凡的困惑唱得真诚。给独处的时刻一份温柔的陪伴。",
    "cover": "assets/covers/chinese/xiangwo-zheyangderen.jpg",
    "src": null,
    "audioStatus": "pending",
    "duration": 0
  },
  {
    "id": "chengdu",
    "neteaseId": 436514312,
    "title": "成都",
    "artist": "赵雷",
    "album": "成都",
    "coverUrl": "https://p2.music.126.net/34YW1QtKxJ_3YnX9ZzKhzw==/2946691234868155.jpg",
    "sourcePage": "https://music.163.com/song?id=436514312",
    "genre": "华语民谣",
    "moods": [
      "quiet",
      "road"
    ],
    "description": "一座城市的记忆，藏在缓缓前行的旋律里。",
    "cover": "assets/covers/chinese/chengdu.jpg",
    "src": null,
    "audioStatus": "pending",
    "duration": 0
  },
  {
    "id": "pingfan-zhilu",
    "neteaseId": 28815250,
    "title": "平凡之路",
    "artist": "朴树",
    "album": "猎户星座",
    "coverUrl": "https://p2.music.126.net/W_5XiCv3rGS1-J7EXpHSCQ==/18885211718782327.jpg",
    "sourcePage": "https://music.163.com/song?id=28815250",
    "genre": "华语流行",
    "moods": [
      "road"
    ],
    "description": "从克制到开阔，让熟悉的旋律陪你继续向前。",
    "cover": "assets/covers/chinese/pingfan-zhilu.jpg",
    "src": null,
    "audioStatus": "pending",
    "duration": 0
  },
  {
    "id": "qifengle",
    "neteaseId": 1330348068,
    "title": "起风了",
    "artist": "冯沁苑（买辣椒也用券）",
    "album": "起风了",
    "coverUrl": "https://p2.music.126.net/diGAyEmpymX8G7JcnElncQ==/109951163699673355.jpg",
    "sourcePage": "https://music.163.com/song?id=1330348068",
    "genre": "华语流行",
    "moods": [
      "road"
    ],
    "description": "轻盈的开场逐渐走向明亮，适合旅途中望向窗外。",
    "cover": "assets/covers/chinese/qifengle.jpg",
    "src": null,
    "audioStatus": "pending",
    "duration": 0
  },
  {
    "id": "youhe-buke",
    "neteaseId": 167876,
    "title": "有何不可",
    "artist": "许嵩",
    "album": "自定义",
    "coverUrl": "https://p2.music.126.net/Zg4XDfsiRi5vawjSWPP8Ng==/109951172899966259.jpg",
    "sourcePage": "https://music.163.com/song?id=167876",
    "genre": "华语流行",
    "moods": [
      "road"
    ],
    "description": "轻快的节奏与熟悉的旋律，为日常加一点好心情。",
    "cover": "assets/covers/chinese/youhe-buke.jpg",
    "src": null,
    "audioStatus": "pending",
    "duration": 0
  },
  {
    "id": "qingtian",
    "neteaseId": 186016,
    "title": "晴天",
    "artist": "周杰伦",
    "album": "叶惠美",
    "coverUrl": "https://p2.music.126.net/ZGffiDQZrGj5s_hnR1CNbg==/109951165566379710.jpg",
    "sourcePage": "https://music.163.com/song?id=186016",
    "genre": "华语流行",
    "moods": [
      "road",
      "night"
    ],
    "description": "从吉他前奏开始，把青春的片段重新放映一遍。",
    "cover": "assets/covers/chinese/qingtian.jpg",
    "src": null,
    "audioStatus": "pending",
    "duration": 0
  },
  {
    "id": "yekong-zhongzuiliangdexing",
    "neteaseId": 25706282,
    "title": "夜空中最亮的星",
    "artist": "逃跑计划",
    "album": "世界",
    "coverUrl": "https://p1.music.126.net/625-tE8OzdM-rWO37PgqlQ==/109951168111472442.jpg",
    "sourcePage": "https://music.163.com/song?id=25706282",
    "genre": "华语摇滚",
    "moods": [
      "pulse",
      "road"
    ],
    "description": "舒展的吉他与合唱感旋律，让情绪在夜色中打开。",
    "cover": "assets/covers/chinese/yekong-zhongzuiliangdexing.jpg",
    "src": null,
    "audioStatus": "pending",
    "duration": 0
  },
  {
    "id": "juejiang",
    "neteaseId": 386175,
    "title": "倔强",
    "artist": "五月天",
    "album": "神的孩子都在跳舞",
    "coverUrl": "https://p1.music.126.net/6BGLm69kJGI_NPaezIPihA==/109951172136049624.jpg",
    "sourcePage": "https://music.163.com/song?id=386175",
    "genre": "华语摇滚",
    "moods": [
      "pulse"
    ],
    "description": "有力的鼓点和明亮的吉他，适合把音量和心情一起打开。",
    "cover": "assets/covers/chinese/juejiang.jpg",
    "src": null,
    "audioStatus": "pending",
    "duration": 0
  },
  {
    "id": "guangnian-zhiwai",
    "neteaseId": 449818741,
    "title": "光年之外",
    "artist": "G.E.M.邓紫棋",
    "album": "光年之外",
    "coverUrl": "https://p2.music.126.net/fkqFqMaEt0CzxYS-0NpCog==/18587244069235039.jpg",
    "sourcePage": "https://music.163.com/song?id=449818741",
    "genre": "华语流行",
    "moods": [
      "pulse",
      "night"
    ],
    "description": "充满张力的人声，在广阔的编曲里拉开情绪的距离。",
    "cover": "assets/covers/chinese/guangnian-zhiwai.jpg",
    "src": null,
    "audioStatus": "pending",
    "duration": 0
  },
  {
    "id": "yiran-yibaozha",
    "neteaseId": 30431376,
    "title": "易燃易爆炸",
    "artist": "陈粒",
    "album": "如也",
    "coverUrl": "https://p2.music.126.net/VuJFMbXzpAProbJPoXLv7g==/7721870161993398.jpg",
    "sourcePage": "https://music.163.com/song?id=30431376",
    "genre": "独立流行",
    "moods": [
      "pulse"
    ],
    "description": "鲜明的咬字和富有戏剧感的节奏，让每个转折都有力量。",
    "cover": "assets/covers/chinese/yiran-yibaozha.jpg",
    "src": null,
    "audioStatus": "pending",
    "duration": 0
  },
  {
    "id": "xuni",
    "neteaseId": 421423808,
    "title": "虚拟",
    "artist": "陈粒",
    "album": "小梦大半",
    "coverUrl": "https://p1.music.126.net/HQxTggMCB7AHUXN-ZFEtmA==/1371091013186741.jpg",
    "sourcePage": "https://music.163.com/song?id=421423808",
    "genre": "独立流行",
    "moods": [
      "night"
    ],
    "description": "细腻的人声与留白，让思绪在旋律中缓缓游走。",
    "cover": "assets/covers/chinese/xuni.jpg",
    "src": null,
    "audioStatus": "pending",
    "duration": 0
  },
  {
    "id": "nanshan-nan",
    "neteaseId": 29436904,
    "title": "南山南",
    "artist": "马頔",
    "album": "南山南",
    "coverUrl": "https://p1.music.126.net/WkzQgHTnH1Yf4BXQVgktOg==/6648746813825382.jpg",
    "sourcePage": "https://music.163.com/song?id=29436904",
    "genre": "华语民谣",
    "moods": [
      "night",
      "quiet"
    ],
    "description": "沉静的叙事和木吉他，适合一段不急着结束的独处时间。",
    "cover": "assets/covers/chinese/nanshan-nan.jpg",
    "src": null,
    "audioStatus": "pending",
    "duration": 0
  }
].map(track => Object.freeze({ ...track, embed: officialMusicEmbeds[track.id] || null, audioStatus: officialMusicEmbeds[track.id] ? 'official-embed' : track.audioStatus })));
window.MusicCatalog = Object.freeze({
  hasAudio: track => typeof track?.src === 'string' && track.src.trim().length > 0,
  getEmbed: track => track?.embed || null,
  canListen: track => !!(track?.src || track?.embed)
});
