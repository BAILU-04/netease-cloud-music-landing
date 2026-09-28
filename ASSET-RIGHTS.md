# 素材使用说明

本仓库公开的目的，是让网页可在 GitHub Pages 上被访问和查看。仓库公开不代表网站代码、文字、图片或商标自动获得开源或再利用授权。下文对各类素材分别说明；已有明确开放许可的音频与程序库，继续遵循各自许可。

2026-09-28 发布版本包含 17 个章节、三幕共用的 Three.js 实时 3D 全屏舞台、站内音乐人与曲目介绍。部分华语曲目已接入官方嵌入播放器，实际试听受所属平台的可用性限制。网页动效默认开启且不提供页面开关，仍尊重系统“减少动态效果”设置。

以下品牌及图片素材仅作为当前非官方概念页面的展示内容；原有权利仍归各自权利人。请勿因为它们出现在公开仓库中，就把它们复制到其他项目、修改、销售或作为自己的素材再发布：

- 网易云音乐官方应用图标与页头字标：`assets/netease-logo.jpg`、`assets/netease-topbar.png`。
- 音乐人肖像：`assets/chen-li.jpg`、`assets/mao-buyi.jpg`、`assets/landlords-cat.jpg`、`assets/chen-hongyu.jpg`。
- 专辑封面：`assets/album-xiaomeng.jpg`、`assets/album-xiaowang.jpg`、`assets/album-soft.jpg`、`assets/album-poetry-radio.jpg`。
- 当前 16 首华语曲目的对应封面：`assets/covers/chinese/*.jpg`；原始封面网址、歌曲及专辑信息见 `music-catalog.js` 中的 `coverUrl`、`sourcePage` 等字段。
- 历史演出现场照片：`assets/festival-live.jpg`。

原有素材的完整来源链接见 [`asset-sources.json`](asset-sources.json)，本轮新增歌曲封面的来源见 [`music-catalog.js`](music-catalog.js)。来源标注是为了透明，并不代替使用许可。项目维护者此前表示已取得原有页面素材的公开展示授权；该说明不能自动视为本轮新增封面或商业录音的授权。新增封面在再次公开发布前仍需核对展示范围；本仓库不向浏览者转授第三方素材的权利。

`assets/music-hero-red.png`、`assets/vinyl-crimson.png`、`assets/cloud-transition.png` 与 `assets/sound-world.png` 是本概念页制作或生成的视觉素材。`assets/covers/*.svg` 是上一预览版的原创 SVG 概念封面，已退出当前曲库，不是华语歌曲的官方专辑封面。这些视觉素材没有在本仓库中另行授予通用再使用许可。

## 当前华语曲目：官方嵌入试听

当前展示 16 首华语流行、民谣与摇滚歌曲的资料及对应封面。已核对来源的曲目在本站弹窗内加载 Spotify 或 Bandcamp 官方 iframe 播放器，保留平台控件及标识；无可用来源的曲目继续显示待接入。逐曲来源与嵌入配置见 [`music-catalog.js`](music-catalog.js)，当前接入数量由界面动态统计，不表示每首歌在所有地区或账号状态下均可播放。

嵌入依据为 [Spotify Embeds 文档](https://developer.spotify.com/documentation/embeds) 和 [Bandcamp 嵌入播放器说明](https://get.bandcamp.help/en/articles/15263071-how-do-i-create-a-bandcamp-embedded-player)。录音由相应平台提供，本站未下载、剪辑、缓存或再分发这些商业录音，也不提取播放器内的音频直链、不移除平台限制、不以历史 BGM 代替原曲。试听时长、网络访问、地区及账号要求由所属平台控制。

使用官方嵌入不转授录音版权，也不表示平台、音乐人与本站或网易云音乐存在合作或代言关系。播放器保留直接 `src` 音频能力，但取得可用于该网站的音频及相应授权后才能接入本地文件；短片段与封面展示许可均不自动授予录音下载或再分发权。

## 历史音频：CC BY 4.0（不属于当前曲库）

`assets/audio/*.mp3` 保留上一预览版的 16 首 Kevin MacLeod 作品片段，每首 32 秒、总大小约 8.21 MB，来源为 [Incompetech 官方曲库](https://incompetech.com/music/royalty-free/music.html)。这些文件已退出当前曲库，但原有 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可和署名继续有效；本页对其他素材的限制不限制该许可已经授予的权利。

录音由 Kevin MacLeod 创作并录制；本站进行了截取、响度处理与淡入淡出。完整曲名、作者、ISRC、原曲地址及截取区间见 [MUSIC-CREDITS.md](MUSIC-CREDITS.md)。再利用这些录音时，应遵循其原许可，保留适当署名、许可链接及修改说明，不暗示作者参与或认可本项目。官方说明见 [许可页面](https://incompetech.com/music/royalty-free/licenses/) 和 [FAQ](https://incompetech.com/music/royalty-free/faq.html)。

历史录音不归于当前曲库中的华语歌手，也不代表他们的商业歌曲。音乐人与曲目介绍可在本站阅读；图片与歌曲的原始来源另行保留供核对。

## 3D 模型：CC0

舞台实际加载 `assets/models/headphones.glb`（nisu，OpenGameArt）、`cassette-player.glb`（Oday Abuzaeed，Poly Haven）与 `ukulele.glb`（Joseph Burgan，Poly Haven），均为明确的 CC0 资产，合计 2,442,004 字节（约 2.44 MB）。贴图最大 1024 像素，已打包为本地自包含 GLB；耳机由原始 OBJ 与 PBR 贴图转换，原始几何保留。旧 `boombox.glb` 及 `boombox-poster.jpg`（Microsoft，Khronos glTF Sample Assets，CC0）仅留档，不再加载。具体许可、官方来源、转换操作及校验值见 [`assets/models/SOURCES.md`](assets/models/SOURCES.md)。黑胶几何由本项目编写；未复制参考网站的模型文件或应用代码。

## 程序库

网页使用的 Anime.js 与 Three.js（含 GLTFLoader、RoomEnvironment 等附加模块）分别遵循其原有 MIT 许可证，见 [`vendor/anime-LICENSE.md`](vendor/anime-LICENSE.md) 和 [`vendor/three/LICENSE`](vendor/three/LICENSE)。
