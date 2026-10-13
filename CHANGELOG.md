# 更新记录

历史条目依据仓库提交、当时的 README 和保留的设计说明整理。素材使用范围继续以 [素材说明](ASSET-RIGHTS.md)、[音乐署名](MUSIC-CREDITS.md) 和 [页面来源清单](credits.html) 为准。

## 2026-10-13 · 仓库展示更新

- 本次更新范围包括 README、网站实拍截图与动图，以及 GitHub About 和 Topics。
- 网站运行功能保持不变，桌面和手机适配说明统一为「桌面优先，支持手机浏览」。
- 将早期迭代说明集中到本文件，保留原有设计、素材和署名文档。

## 2026-09-28 · 实时 3D 与官方嵌入试听版本

对应提交 [e2105a0](https://github.com/BAILU-04/netease-cloud-music-landing/commit/e2105a09cc2c3cc7b316057842de0d0038872f20)。

- 保留 17 个章节的开场及其他版式，重建「私人漫游」「此刻的节拍」「留下来的歌」。三幕共用 Three.js 全屏舞台，滚动驱动物件散开、主角聚焦、镜头推进与唱片移位，支持反向滚动，替换这三幕重复的圆形遮罩转场。
- 曲库调整为 16 首华语歌曲的资料与对应封面。已核对来源的曲目接入 Spotify 或 Bandcamp 官方嵌入播放器，其余显示待接入。加入曲目与音乐人的站内介绍，歌曲区保留分类，移除「全部灵感」总览。
- 移除页面及唱片的动效开关，动效默认开启，继续尊重系统的 `prefers-reduced-motion` 设置。此版本仍使用图片与实时动效，未接入分段视频。
- 上一预览版的 16 段 Kevin MacLeod 音频与原创 SVG 封面退出当前曲库，文件和署名继续保留。音频每段 32 秒，经过截取、响度处理及淡入淡出，沿用 CC BY 4.0，不作为华语歌曲的替代录音。逐曲来源、截取区间与修改说明见 [MUSIC-CREDITS.md](MUSIC-CREDITS.md)。
- 舞台使用 nisu / OpenGameArt 的耳机、Oday Abuzaeed / Poly Haven 的磁带机和 Joseph Burgan / Poly Haven 的尤克里里三个 CC0 模型，搭配项目编写的黑胶几何。三个模型合计约 2.44 MB。旧 BoomBox 模型与海报保留归档，不再加载，来源与转换记录见 [模型说明](assets/models/SOURCES.md)。
- 本次发布未包含已撤回的两首开放原创音频实验。

## 2026-09-25 · 章节扩展与交互调整

- 初次提交 14 章节桌面概念页，随后整理 GitHub Pages 的公开说明。对应 [49358bf](https://github.com/BAILU-04/netease-cloud-music-landing/commit/49358bfccf49cf6f814120cd9f2f9b72d99cc886) 与 [a22ca4f](https://github.com/BAILU-04/netease-cloud-music-landing/commit/a22ca4f2f85164a3aeb819a3cbf5df7f17f3d359)。
- 加入参考 Monomode 滚动节奏的场景与响应式布局，章节由 14 个扩展到 17 个。Git 历史保留了[首次加入](https://github.com/BAILU-04/netease-cloud-music-landing/commit/0ffaf5d6531c9babed0f0cce7f6a38c6f57f5a3c)、[撤回](https://github.com/BAILU-04/netease-cloud-music-landing/commit/f59b64a5336c9aa787a0cb49882b8f1fe22c6b87)和[再次加入](https://github.com/BAILU-04/netease-cloud-music-landing/commit/4d6daf8cc0c9d6da1127815c9e80351990346ce2)的记录。
- 调整连续可逆的开场滚动，加入参考 Goodpatch 的游走封面、跑马文字与径向色场等交互，随后优化手机动效与触控。对应 [b98f862](https://github.com/BAILU-04/netease-cloud-music-landing/commit/b98f8629ee50c491aa2edde26a8fe2530bfac9da) 与 [c141fc0](https://github.com/BAILU-04/netease-cloud-music-landing/commit/c141fc0bb947768db1157283e840d32744a1de9f)。这两个节点的 README 将其标为尚未发布的本地修改版。

## 早期设计记录

- [EXPANSION.md](EXPANSION.md) 保留 14 章节版本的内容、滚动方式和范围说明。
- [GOODPATCH-REVISION.md](GOODPATCH-REVISION.md) 保留早期桌面版改动及主视觉生成提示词，参考页面的视觉核对日期为 2026-09-24。
- [ARTWORK-PROMPTS.md](ARTWORK-PROMPTS.md) 保留黑胶唱片与烟云过渡图的生成提示词。

这些文件记录当时的实现。当前页面能力和预览方式见 [README.md](README.md)。
