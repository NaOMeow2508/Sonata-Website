# Surprise from Sonata

一个德语个人作品集网站，使用纯 HTML、CSS 和少量 JavaScript。无需安装依赖、无需构建，也无需联网。所有文件都在当前文件夹中；本次没有发布网站、购买服务、修改域名或删除现有文件。

## 1. 本地预览

在 Windows 文件资源管理器中找到此文件夹，双击 `index.html`，用 Edge、Chrome 或 Firefox 打开即可。也可以右键 → 打开方式 → 选择浏览器。

修改文件并保存后，在浏览器按 `Ctrl + R` 刷新。如果样式没有更新，按 `Ctrl + F5`。不要只移动 `index.html`，请保留全部 HTML 文件和 `assets` 文件夹的相对位置。

## 2. 文件与内容

| 文件 | 用途 |
| --- | --- |
| `index.html` | Startseite：首页、研究兴趣、项目概览、Sonata 品牌介绍 |
| `ueber-mich.html` | Über mich：个人背景和待补充的履历 |
| `projekte.html` | 三个项目的目录 |
| `projekt-sonata.html` | 移民母亲与 3–7 岁儿童双轨游戏化学习 App 概念 |
| `projekt-bildungsmobilitaet.html` | 数字技术、社会关系与日常学习空间的数字学习生态研究 |
| `projekt-schule.html` | 社会再生产与政治主体形成研究 |
| `writing.html` | 论文、文章、创意写作的空状态 |
| `kontakt.html` | 邮箱与简历预留位置 |
| `impressum.html` | 待完善的法律信息 |
| `datenschutz.html` | 待完善的隐私说明 |
| `assets/styles.css` | 共享配色、字体、布局、移动端样式 |
| `assets/main.js` | 移动端菜单开关和 Escape 关闭 |
| `assets/sonata-logo.png` | 用户提供的正式 Sonata Logo，用于页眉、首页和浏览器图标 |
| `assets/brand-placeholder.svg` | 已停用的旧占位图，保留备份 |

所有正文直接写在相应 HTML 中，无需修改 JavaScript。文件请保存为 UTF-8，避免德语变音字母乱码。可以用 VS Code 或其他文本编辑器打开。页面头尾导航有意保留在每个文件里，以便直接打开 HTML；如果更改品牌、导航或页脚，请同步修改全部 10 个页面。

## 3. 常见修改

### 修改文字与项目状态

在 HTML 中搜索当前显示的德语句子并替换。保持周围的 `<p>`、`<h1>`、`<h2>`、`<a>` 等标签完整。三个项目页已经包含问题、方法、个人贡献、当前阶段与未来计划。

项目的方法与下一步是明确标注的拟议内容，不代表已开展的方法、已经完成的贡献或已验证成果。请按真实经历更新；姓名、学历、学校、时间、语言能力均未编造。

### 修改颜色和字体

打开 `assets/styles.css`，优先修改开头的 `:root` 变量：`--paper` 是暖白背景，`--ink` 是深咖啡文字，`--blue-dark` 是蓝色重点色。字体使用系统自带的 Georgia 和 Arial，不请求外部字体。文件末尾的 `@media` 控制平板和手机布局。

### 更新 Sonata Logo

正式 Logo 已复制到 `assets/sonata-logo.png`，原始图片未修改。全部页面的页眉和浏览器图标，以及首页主视觉均使用这张图片；通过 CSS 等比例展示，不裁切 Logo 内容。

以后更换图片时，可以替换此 PNG 文件，或更新各 HTML 中的图片路径。若更换图片格式，请同步修改 `<link rel="icon">` 的 MIME 类型。首页图片的替代文字也应与新图片内容一致。

### 添加邮箱

在 `kontakt.html` 将“Kontaktadresse folgt”的状态元素替换为真实链接，例如下面的结构，并把示例地址替换为你自己的地址：

```html
<a class="button" href="mailto:DEINE-ADRESSE@example.com">E-Mail schreiben ↗</a>
```

同时更新页面中“暂未提供联系方式”的说明。邮箱链接会调用访客的邮件应用；本网站不发送或存储邮件。

### 添加简历

将真实 PDF 放到 `assets/lebenslauf.pdf`，把“Download noch nicht verfügbar”替换为：

```html
<a class="button" href="assets/lebenslauf.pdf" download>Lebenslauf herunterladen (PDF) ↓</a>
```

只在 PDF 文件存在后添加链接。发布前确认 PDF 中的信息适合公开展示。

### 添加 Writing 文章

复制一个现有页面并使用新的文件名，例如 `writing-mein-essay.html`。更新 `<title>`、主标题和正文；让导航里的 Writing 链接保留 `aria-current="page"`，再在 `writing.html` 添加指向新页面的链接。删除对应的“还没有文章”提示。所有路径使用 `assets/...` 或 `datei.html`，不要用 `/assets/...`，这样在 GitHub Pages 项目子路径下也能使用。

## 4. 日后部署到 GitHub Pages

下面仅为操作说明；本次没有执行部署。确认内容后再操作：

1. 补全真实个人资料、邮箱和简历，核实项目描述，并完善 Impressum 与 Datenschutzerklärung。它们现在只是占位内容，不是可直接发布的法律文本。
2. 在 GitHub 新建仓库，例如 `surprise-from-sonata`。免费个人账户可以使用公开仓库托管 Pages；上传前确认这些文件可以公开。
3. 通过 **Add file → Upload files** 上传全部网页和 `assets` 文件夹。确保 `index.html` 在仓库根目录，不要再套一层项目文件夹。
4. 在仓库 **Settings → Pages → Build and deployment** 里选择 **Deploy from a branch**，分支选择 `main`，目录选择 `/ (root)`，保存。
5. 等待部署完成，通过 Pages 设置里的 **Visit site** 打开站点。典型地址为 `https://你的用户名.github.io/surprise-from-sonata/`。无需购买域名。
6. 后续提交到该分支的修改会触发重新发布。检查手机布局、每个项目链接、邮箱以及 PDF 下载。

官方参考：[创建 GitHub Pages 站点](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)。GitHub 界面可能变化，以官方文档为准。

## 5. 检查记录与后续检查

首版已通过 JavaScript 语法检查及 10 个页面共 162 处本地资源、页面链接和锚点引用检查。没有外部依赖、追踪代码或 Cookie。

当前工具的浏览器安全策略不允许访问 `file://`，因此没有完成浏览器截图或实际移动端视觉验收。请双击 `index.html` 后检查以下内容：

- 五个主导航栏目和三个项目详情页是否正常打开。
- 缩窄窗口至手机宽度，点击“Menü”及“Schließen”，确认导航可以开合；Escape 键也能关闭。
- 使用 Tab 键检查焦点；第一个焦点“Zum Inhalt”可跳到正文。
- 禁用 JavaScript 后，正文和导航仍可阅读和使用。
- 添加真实资料后再检查简历、邮箱和法律页面。
