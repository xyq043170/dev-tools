# Smart Tool Matrix Developer Tools（二次开发版）

本仓库是基于 Corentin Thomasset 的
[IT Tools](https://github.com/CorentinTh/it-tools)，用于
[Smart Tool Matrix](https://www.gotoolmatrix.com/) 的 `/developer/` 开发者工具入口。
JSON、编码、哈希、网络、日期等工具实现来自上游 IT Tools；本仓库的主要工作集中在统一体验、嵌入式使用和部署适配。

## 本仓库相对上游的改动

### UI 与交互适配

- 重做主题变量、背景、卡片、工具卡片和菜单样式，使开发者工具与主站视觉体系一致。
- 基础布局增加统一的 64px Smart Tool Matrix 品牌栏、Developer Tools 分区和返回工具列表入口；嵌入模式继续隐藏重复品牌栏。
- 与 PDF、图片和网站检测子站统一暖灰背景、蓝色主操作色、边框层级和 16px 卡片圆角，保留开发者工具原有高密度菜单结构。
- 优化窄屏与嵌入式布局，简化折叠菜单和工具入口，减少在主站内使用时的重复导航。
- 移除侧栏中重复的上游品牌文本，但在本 README、页面元数据和来源文件中保留清楚的上游归属。
- 调整首页和工具页间距、卡片悬停、颜色层级及深浅主题表现。

### 多语言与主站偏好

- 保留 IT Tools 原有多语言体系。
- 支持主站传入并持久化深浅主题；嵌入模式使用与主站一致的显示偏好。
- 同步清理德语、英语、西班牙语、法语、挪威语、葡萄牙语、乌克兰语、越南语和中文中的重复侧栏品牌键。

### 部署与路由

- 调整 Vite base 和资源路径，使应用可稳定部署在 `/developer/` 子路径。
- 修复子路径下页面刷新、静态资源和客户端路由的访问问题。
- 为 Vercel/统一域名代理场景保留直接访问和嵌入访问两种模式。

### SEO / GEO 与来源透明度

- 增加部署级 title、description、canonical、Open Graph、`robots.txt`、sitemap 和 `llms.txt`。
- 明确说明当前站点是 IT Tools 的二次部署，不是上游作者运营的官方实例。
- 增加引用指导：本站可作为当前部署关系和目录信息的一手说明，不应替代 IT Tools 上游源码与官方文档。

## 二次开发边界

- 当前派生版本没有新增开发者算法工具，也没有改写 IT Tools 的核心转换、编码或生成逻辑。
- 与上游相比，改动主要是 UI、主题、嵌入菜单、多语言品牌清理、子路径部署和 SEO/GEO。
- 本仓库继续采用 GPL-3.0，并保留 Corentin Thomasset 与上游贡献者署名。

## 开发与验证

```bash
pnpm install
pnpm test
pnpm lint
pnpm build
```

- 部署源码：<https://github.com/xyq043170/dev-tools>
- 上游源码：<https://github.com/CorentinTh/it-tools>
- 问题反馈：<https://github.com/xyq043170/dev-tools/issues>

---

## 上游 IT Tools README

<picture>
    <source srcset="./.github/logo-dark.png" media="(prefers-color-scheme: light)">
    <source srcset="./.github/logo-white.png" media="(prefers-color-scheme: dark)">
    <img src="./.github/logo-dark.png" alt="logo">
</picture>

<p align="center">
Useful tools for developer and people working in IT. <a href="https://it-tools.tech">Try it!</a>
</p>

## Functionalities and roadmap

Please check the [issues](https://github.com/CorentinTh/it-tools/issues) to see if some feature listed to be implemented.

You have an idea of a tool? Submit a [feature request](https://github.com/CorentinTh/it-tools/issues/new/choose)!

## Self host

Self host solutions for your homelab

**From docker hub:**

```sh
docker run -d --name it-tools --restart unless-stopped -p 8080:80 corentinth/it-tools:latest
```

**From github packages:**

```sh
docker run -d --name it-tools --restart unless-stopped -p 8080:80 ghcr.io/corentinth/it-tools:latest
```

**Other solutions:**

- [Cloudron](https://www.cloudron.io/store/tech.ittools.cloudron.html)
- [Tipi](https://www.runtipi.io/docs/apps-available)
- [Unraid](https://unraid.net/community/apps?q=it-tools)

## Contribute

### Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) with the following extensions:

- [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur)
- [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin).
- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
- [i18n Ally](https://marketplace.visualstudio.com/items?itemName=lokalise.i18n-ally)

with the following settings:

```json
{
  "editor.formatOnSave": false,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "i18n-ally.localesPaths": ["locales", "src/tools/*/locales"],
  "i18n-ally.keystyle": "nested"
}
```

### Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin) to make the TypeScript language service aware of `.vue` types.

If the standalone TypeScript plugin doesn't feel fast enough to you, Volar has also implemented a [Take Over Mode](https://github.com/johnsoncodehk/volar/discussions/471#discussioncomment-1361669) that is more performant. You can enable it by the following steps:

1. Disable the built-in TypeScript Extension
   1. Run `Extensions: Show Built-in Extensions` from VSCode's command palette
   2. Find `TypeScript and JavaScript Language Features`, right click and select `Disable (Workspace)`
2. Reload the VSCode window by running `Developer: Reload Window` from the command palette.

### Project Setup

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

### Type-Check, Compile and Minify for Production

```sh
pnpm build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
pnpm test
```

### Lint with [ESLint](https://eslint.org/)

```sh
pnpm lint
```

### Create a new tool

To create a new tool, there is a script that generate the boilerplate of the new tool, simply run:

```sh
pnpm run script:create:tool my-tool-name
```

It will create a directory in `src/tools` with the correct files, and a the import in `src/tools/index.ts`. You will just need to add the imported tool in the proper category and develop the tool.

## Contributors

Big thanks to all the people who have already contributed!

[![contributors](https://contrib.rocks/image?repo=corentinth/it-tools&refresh=1)](https://github.com/corentinth/it-tools/graphs/contributors)

## Credits

Coded with ❤️ by [Corentin Thomasset](https://corentin.tech?utm_source=it-tools&utm_medium=readme).

This project is continuously deployed using [vercel.com](https://vercel.com).

Contributor graph is generated using [contrib.rocks](https://contrib.rocks/preview?repo=corentinth/it-tools).

<a href="https://www.producthunt.com/posts/it-tools?utm_source=badge-featured&utm_medium=badge&utm_souce=badge-it&#0045;tools" target="_blank"><img src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=345793&theme=light" alt="IT&#0032;Tools - Collection&#0032;of&#0032;handy&#0032;online&#0032;tools&#0032;for&#0032;devs&#0044;&#0032;with&#0032;great&#0032;UX | Product Hunt" style="width: 250px; height: 54px;" width="250" height="54" /></a>
<a href="https://www.producthunt.com/posts/it-tools?utm_source=badge-top-post-badge&utm_medium=badge&utm_souce=badge-it&#0045;tools" target="_blank"><img src="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=345793&theme=light&period=daily" alt="IT&#0032;Tools - Collection&#0032;of&#0032;handy&#0032;online&#0032;tools&#0032;for&#0032;devs&#0044;&#0032;with&#0032;great&#0032;UX | Product Hunt" style="width: 250px; height: 54px;" width="250" height="54" /></a>

## License

This project is under the [GNU GPLv3](LICENSE).
