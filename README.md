# 网易云音乐沉浸式概念站 · Three.js 3D 滚动体验

一个网易云音乐非官方概念站，用连续滚动和实时 3D 器物，串起 17 个探索歌曲与音乐人的章节。

[![红色唱片开场，Music to feel.，点击进入在线体验](docs/media/opening.jpg)](https://bailu-04.github.io/netease-cloud-music-landing/)

## [▶ 立即在线体验](https://bailu-04.github.io/netease-cloud-music-landing/)

- **跟着滚动进入音乐世界**　全屏画面收拢为唱片，内容随进度展开；向上滚动，也能沿原路径回到开场。
- **走近会转动的 3D 器物**　耳机、磁带机与尤克里里在同一个舞台中旋转、浮动，滚动推动耳机聚焦和黑胶入场，鼠标移动带来轻微视差。
- **从封面继续探索**　16 首华语歌曲、4 个分类和 4 位音乐人的站内介绍，配合唱片切换、封面交互与官方嵌入试听入口。

桌面优先，支持手机浏览。第一次打开可以缓慢向下滚动，也可以用右上角「目录」直接选择章节。

## 真实运行画面

以下截图与短动图均录自[在线网站](https://bailu-04.github.io/netease-cloud-music-landing/)，没有用设计稿替代页面，也没有合成模型动画。动图经过缩小和抽帧，实际交互请打开网站体验。

### 开场与反向滚动

红色主视觉收拢为圆形唱片，进入双栏内容；反向滚动可以退回原来的画面。

![开场滚动实录，展示全屏画面收拢为唱片并反向返回](docs/media/opening-scroll.gif)

### 三幕共用的 3D 舞台

[私人漫游](https://bailu-04.github.io/netease-cloud-music-landing/#roaming)中的物件持续转动，滚动后依次进入[耳机特写](https://bailu-04.github.io/netease-cloud-music-landing/#pulse)和[黑胶唱片](https://bailu-04.github.io/netease-cloud-music-landing/#echo)。

![真实 Three.js 舞台，耳机、磁带机、尤克里里与黑胶同场出现](docs/media/stage-3d.jpg)

![三幕连续滚动实录，从器物群到耳机聚焦、黑胶入场，再反向返回](docs/media/stage-scroll.gif)

### 分类浏览音乐

在[今日灵感](https://bailu-04.github.io/netease-cloud-music-landing/#daily)切换民谣、流行、通勤与现场分类，点击封面查看歌曲信息。还可以进入[音乐人画廊](https://bailu-04.github.io/netease-cloud-music-landing/#artists)，阅读音乐人的介绍。

![音乐浏览实拍，分类导航、歌曲封面与试听入口](docs/media/music-browser.jpg)

试听通过 Spotify 或 Bandcamp 官方播放器在站内弹窗中提供，需要再点击平台播放器的播放按钮。时长与可用性由平台决定，可能受地区、网络和账号策略影响；不保证完整播放，也不提供商业歌曲的离线音频。

## 电脑与手机

桌面可用鼠标视差、滚轮和章节导航。手机使用窄屏布局与触摸滚动，唱片封面支持横向滑动切换；鼠标专属效果和开场 WebGL 图像扰动在手机上简化。系统启用「减少动态效果」时，页面会降低动效，3D 章节回退为静态内容。

2026-10-13 在 Chromium 的 1440 × 900 桌面视口和 390 × 844 手机模拟视口检查了页面，验证手机目录、3D 舞台和唱片横向切换。手机模拟测试不等同于所有手机真机兼容性保证。

<details>
<summary>查看手机 3D 舞台截图</summary>

<img src="docs/media/mobile-stage.jpg" width="300" alt="390 像素宽手机模拟视口中的音乐器物舞台，文案与模型纵向排列">

</details>

## 技术实现

原生 HTML、CSS 与 JavaScript 静态站点，无需构建。当前使用图片与实时动画，未接入分段背景视频。

| 部分 | 实现与入口 |
| --- | --- |
| 3D 场景 | Three.js r180、GLTFLoader、环境光照与程序生成的黑胶几何，见 [music-objects.js](music-objects.js) |
| 连续滚动 | 固定舞台与共享滚动进度驱动三幕，相机和模型姿态平滑插值，见 [scene-scroll.js](scene-scroll.js) |
| 开场与页面动画 | 原生 WebGL / Canvas、CSS、Web Animations API 与 Anime.js 4.5.0，见 [motion.js](motion.js)、[app.js](app.js) |
| 音乐与人物 | 本地曲目数据、分类筛选、站内弹窗，见 [music-catalog.js](music-catalog.js)、[listening.js](listening.js)、[artist-stories.js](artist-stories.js) |
| 加载与降级 | 模型打包为自包含 GLB，三个运行时模型合计约 2.44 MB；限制渲染像素比，离开可视区域时停止绘制，支持 WebGL 不可用时的图片回退 |
| 部署 | 相对资源路径与 GitHub Pages，无需后端；官方试听需联网访问所属平台 |

播放器保留直接音频 `src` 接口，但当前华语曲库使用官方嵌入。`MusicCatalog.canListen(track)` 判断是否有试听入口，`hasAudio(track)` 判断直接音频配置，`getEmbed(track)` 返回嵌入配置。只有取得适用于本站的音频文件及相应授权后，才可接入直接音频。

### 本地运行

在仓库目录启动静态服务器即可，不需要安装前端依赖。

```sh
python3 -m http.server 4173
```

打开 <http://127.0.0.1:4173/>。直接双击 HTML 文件可能导致模型或 ES 模块无法加载，请通过 HTTP 访问。

## 非官方声明、素材与权利

本项目是非官方概念展示，与网易云音乐、音乐人及试听平台没有官方合作或代言关系。仓库公开用于网页展示和查看，**不等于授予代码、文字、图片或商标的复制、改编、再分发许可**。本仓库没有将整站或第三方素材统一授权为 MIT。

- **品牌与图片**　网易云标识、艺人肖像、商业专辑封面和现场照片的权利属于各自权利人，不向访客转授复用权。维护者此前表示取得的原有页面展示授权，不能自动扩展为新增封面或商业录音的授权；新增素材的展示范围仍需分别核对。原创及生成视觉也未另授通用再使用许可。
- **商业录音**　本站未下载、剪辑、缓存或重新分发当前华语曲目的商业录音，也不提取平台播放器的音频直链、不移除平台限制、不用其他音乐冒充原曲。封面展示许可不等于录音传播或再分发授权。官方控件与平台标识保留，嵌入本身不转授录音版权。
- **3D 模型**　耳机来自 nisu / OpenGameArt，磁带机来自 Oday Abuzaeed / Poly Haven，尤克里里来自 Joseph Burgan / Poly Haven，分别按其 CC0 许可使用。黑胶几何由本项目编写。作者、下载地址与转换记录见[模型来源](assets/models/SOURCES.md)。
- **程序库与历史音频**　Anime.js 与 Three.js 各自遵循原有 MIT 许可证。仓库保留的 Kevin MacLeod 历史音频遵循 CC BY 4.0，已退出当前华语曲库，其署名、修改说明与许可仍然有效，不受上述图片素材限制影响。
- **README 展示媒体**　截图和动图记录本网站的实际运行效果，包含的第三方标识、封面等仍受原有权利约束。录屏不会为其中素材增加复用许可。

### 来源与文档导航

| 要查的内容 | 文档 |
| --- | --- |
| 素材权利与展示范围 | [ASSET-RIGHTS.md](ASSET-RIGHTS.md) |
| 原始图片来源 | [asset-sources.json](asset-sources.json) |
| 曲目、封面与逐曲播放来源 | [music-catalog.js](music-catalog.js) |
| 音乐来源与历史音频完整署名 | [MUSIC-CREDITS.md](MUSIC-CREDITS.md) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| 模型作者、许可与转换记录 | [assets/models/SOURCES.md](assets/models/SOURCES.md) |
| 第三方程序库许可 | [Anime.js MIT](vendor/anime-LICENSE.md) · [Three.js MIT](vendor/three/LICENSE) |
| 官方嵌入方式 | [Spotify Embeds](https://developer.spotify.com/documentation/embeds) · [Bandcamp 播放器说明](https://get.bandcamp.help/en/articles/15263071-how-do-i-create-a-bandcamp-embedded-player) |
| 页面素材与参考效果对应 | [在线来源清单](https://bailu-04.github.io/netease-cloud-music-landing/credits.html) · [清单源码](credits.html) |
| 展示媒体的录制方式 | [截图与录屏记录](docs/media/README.md) |
| 迭代、撤回实验与早期设计资料 | [版本记录](CHANGELOG.md) |

视觉与动效参考 [Goodpatch](https://goodpatch.com/ja)、[Monomode 周年页](https://monomode.co.jp/10th/)、[Pinterest World of Ideas](https://xiaopu-ai.github.io/pinterest-world-of-ideas/) 和 [Pinterest Concept Landing](https://xiaopu-ai.github.io/pinterest-concept-landing/)。相关交互独立实现，未复用参考网站的代码或素材。
