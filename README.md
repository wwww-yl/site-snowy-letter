# 雪夜来信 · 圣诞贺卡（线上版）

一张手机优先的圣诞互动贺卡：打开页面 → 轻点礼物 → 拆开祝福信；右上角可播放原创八音盒音乐。

## 文件

| 文件 | 说明 |
|---|---|
| `index.html` | 页面结构与祝福语正文（改文案只改这里） |
| `style.css` | 画面、雪花、礼物、信纸样式 |
| `app.js` | 拆礼物 / 重播 / 关闭 / 音乐控制 |
| `assets/snowy-scene.jpg` | 雪夜插画背景（1024×1536，214 KB） |
| `assets/music.mp3` | 原创八音盒旋律（96 kbps 单声道，24.5 秒，288 KB） |

## 本版相对原始部署包做的优化

1. **背景图 PNG → JPEG**：3.0 MB → 214 KB。
2. **音乐 WAV → MP3 96 kbps**：2.1 MB → 288 KB。整站从约 5.0 MB 降到约 0.51 MB，手机流量打开快约 10 倍。
3. **去掉 Google Fonts 的 `@import`**：`fonts.googleapis.com` 在中国大陆不可达，外链字体会阻塞整张样式表渲染（首屏白屏几秒到几十秒）。改为系统衬线字体栈（iOS 宋体 / Android 思源宋体 / 回退 Georgia），观感基本一致，零请求。
4. **补 `100vh` 兜底**：旧版微信 X5 内核不认 `svh`，原来只写 `100svh` 会导致整屏高度塌掉。现在 `100vh` + `100svh` 双写。
5. 加了 `og:` 标签、背景图 `preload`、`.nojekyll`（GitHub Pages 用，跳过 Jekyll 构建）。

## 部署

纯静态站点，把这几个文件原样上传到任意静态托管即可，无需构建。

- GitHub Pages：仓库 Settings → Pages → Source 选 `Deploy from a branch` / `main` / `/ (root)`。
- 腾讯云 EdgeOne Pages、Cloudflare Pages、Netlify 等：直接拖整个文件夹或上传 zip。

## 微信里的注意点

- 音乐必须在微信里**手动点右上角「播放音乐」**才会响——iOS/微信禁止自动播放，这是浏览器策略，不是 bug。
- 页面用 HTTPS 打开最稳；微信对 `http` 链接偶有拦截提示。
- 若好友反馈打不开，多半是该托管域名在国内被墙，换国内节点托管（需备案域名）或直接发截图版。
