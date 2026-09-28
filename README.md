# 网易云音乐 · 沉浸式概念落地页

[在线访问](https://bailu-04.github.io/netease-cloud-music-landing/)

2026-09-28 发布版本：保留已确认的页面、3D 模型动效与 16 首歌曲的官方嵌入试听方式，不包含已撤回的两首开放原创音频实验。

非官方概念作品，适配电脑与手机。这个公开仓库主要用于 GitHub Pages 网页展示；公开可查看不等于授予复制、改编或再分发许可。

网站由 17 个章节组成。原有开场及后续其他页面版式保留。本轮只重建「私人漫游」「此刻的节拍」「留下来的歌」区域，并调整歌曲内容：三幕共用一个 Three.js 实时 3D 全屏舞台，滚动连续驱动物件散开、主角聚焦、镜头推进与唱片移位，支持反向滑动，不再用重复的页面圆形遮罩转场。后续可自由浏览分类曲目、音乐人、现场、黑胶与日常时刻。

交互包含鼠标视差、游走封面、跑马大字、径向色场、卡片入场、情绪分类、曲目与音乐人站内详情、黑胶旋转、时段预览和章节导航。页面动效默认开启，已移除页面及唱片的动效开关，同时尊重系统“减少动态效果”（`prefers-reduced-motion`）设置。歌曲区仅保留分类，不再提供“全部灵感”总览。

当前曲库为 16 首华语流行、民谣与摇滚歌曲，配有对应的本地专辑封面。曲目名称、歌手、专辑及原始来源记录在 [music-catalog.js](music-catalog.js)。已核对来源的曲目通过 **Spotify 或 Bandcamp 官方嵌入播放器**在本站弹窗内试听，保留平台控件和品牌标识；具体已接入数量由曲库动态显示，无可用来源的曲目仍显示待接入。本站未下载、剪辑或重新分发这些商业录音，也不以其他音乐冒充原曲。

官方播放器的试听时长与可用性由对应平台控制，可能受地区、网络及账号策略影响，不保证所有访客都能播放完整歌曲。平台可能在其控件内显示登录或外链入口，本站不会把点击歌曲直接改成外站跳转。封面的展示授权不等于录音的传播或再分发授权。实现依据为 [Spotify Embeds 文档](https://developer.spotify.com/documentation/embeds) 与 [Bandcamp 嵌入播放器说明](https://get.bandcamp.help/en/articles/15263071-how-do-i-create-a-bandcamp-embedded-player)。

播放器仍保留原生 `src` 音频支持；只有取得适用于本站的音频文件及相应授权时才可填入。`MusicCatalog.canListen(track)` 判断是否具有站内试听入口，`hasAudio(track)` 判断是否配置直接音频，`getEmbed(track)` 返回官方嵌入配置。直接音频与官方嵌入不是同一种分发方式。

上一预览版的 Kevin MacLeod 片段与原创 SVG 封面仍保留在仓库中，但已退出当前曲库，不作为华语歌曲的替代音频。[MUSIC-CREDITS.md](MUSIC-CREDITS.md) 记录当前官方嵌入方式及这批历史音频的署名，原有 CC BY 4.0 许可继续有效。

3D 舞台使用 nisu / OpenGameArt 的头戴耳机，以及 Poly Haven 的磁带机、尤克里里三个 CC0 模型，搭配本项目编写的黑胶几何。实际加载的模型自包含、贴图最大 1024 像素，合计约 2.44 MB；旧 BoomBox 模型与海报仅留档，不再加载。来源与转换记录见 [模型来源](assets/models/SOURCES.md)。

目前是图片与实时动效版本，尚未接入分段视频。布局与动效参考 [Goodpatch](https://goodpatch.com/ja)、[Monomode 周年页](https://monomode.co.jp/10th/)、[Pinterest World of Ideas](https://xiaopu-ai.github.io/pinterest-world-of-ideas/) 和 [Pinterest Concept Landing](https://xiaopu-ai.github.io/pinterest-concept-landing/)，未复用其代码或素材。

## 本地预览

无需安装依赖。在仓库目录运行：

```sh
python3 -m http.server 4173
```

然后打开 `http://127.0.0.1:4173/`。主页是 `index.html`，本地资源使用相对路径，由 GitHub Pages 托管。官方试听播放器需要联网访问其所属平台，不是随仓库附带的离线音频。

## 权利与来源

这不是网易云音乐官方项目。品牌标识、艺人肖像、商业专辑封面及现场照片不对外提供复用授权；请参阅 [素材说明](ASSET-RIGHTS.md) 和 [页面来源清单](credits.html)。历史 Kevin MacLeod 音频保留其 [CC BY 4.0 许可](https://creativecommons.org/licenses/by/4.0/)，不受上述图片素材限制影响。Anime.js 与 Three.js 分别按其 [Anime.js MIT 许可证](vendor/anime-LICENSE.md) 和 [Three.js MIT 许可证](vendor/three/LICENSE) 使用；三个外部 3D 模型按各自 CC0 许可使用。
