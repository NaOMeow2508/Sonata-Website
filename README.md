# Surprise from Sonata

德语个人作品集网站（sonalume.org）。手账风格，使用 React 19、Tailwind v4 和 [Looseleaf](https://github.com/kevintngo/looseleaf) 组件，构建时把每一页生成为静态 HTML。

## 本地运行

需要 Node 24（见 `.node-version`）。

```powershell
npm ci
```

```powershell
npm run dev
```

```powershell
npm run build
```

```powershell
npm run check
```

```powershell
npm run preview
```

`check` 在构建之后运行：核对生成页面与源内容的文字、链接一致，且没有断链。不能再直接双击 HTML 预览。

## 修改文字

| 位置 | 内容 |
| --- | --- |
| `content/*.html`、`content/mein-weg/index.html` | 所有页面的文字、标题、描述和链接 |
| `src/Home.tsx` | 首页另有一份文字，改首页时要和 `content/index.html` 同步 |
| `src/Header.tsx` | 主导航 |

内页按 HTML 的 class 名套用组件（见 `src/Page.tsx`），修改时保留现有 class。首页两处不一致时 `npm run check` 会报错。

参考资料（标题、机构、说明、链接、页数、日期）集中在 `content/documents.json`，页面里用 `{{dossier.title}}` 这样的占位符引用；换新版 PDF 时把文件放进 `public/assets/documents/`，只改这一个 JSON。

首页的 Writing 预览取自 `content/writing.html`：给条目加 `data-featured`（结构照现有条目）即出现在首页，最多三篇。

新增页面：在 `content/` 放一个同样结构的 `.html` 文件，构建时自动生成同名网址。

## 其他文件

| 位置 | 用途 |
| --- | --- |
| `src/notebook.css` | 配色、字体和布局 |
| `src/components/`、`src/lib/ink/`、`src/hooks/` | Looseleaf 组件源码（从官方注册表复制） |
| `public/assets/` | Sonata Logo 等品牌素材 |
| `public/fonts/` | 本地托管的 Kevin Sans 字体 |
| `public/THIRD_PARTY_LICENSES.txt` | 随网站发布的第三方许可证 |

## 部署（Cloudflare Pages）

连接本仓库，生产分支 `main`。本版本需要的构建设置：

| 设置 | 值 |
| --- | --- |
| 构建命令 | `npm run build` |
| 构建输出目录 | `dist` |
| 根目录 | `/` |

旧的纯静态版本使用“无构建命令、输出目录 `/`”。回退时要改回。

## 待办

`impressum.html` 和 `datenschutz.html` 仍是占位内容，不是可用的法律文本。
