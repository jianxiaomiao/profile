# XiaoMiaoJian · Developer Profile

[工程作品集](https://jianxiaomiao.github.io/profile/) · [GitHub 主页](https://github.com/jianxiaomiao) · [Codeville](https://jianxiaomiao.github.io/portal/)

基于 Vue 3、TypeScript 和 Vite 的静态个人主页。字体和插画随站点一起构建，无需启动业务服务。

## 运行与验证

使用 Node.js 24。在项目根目录执行 `npm ci` 和 `npm run dev`，打开终端提示的地址并保留 `/profile/` 前缀。

- `npm run build` 执行类型检查和生产构建。使用 `npm run preview` 预览 `dist/`。
- `npx playwright install chromium --only-shell` 安装冒烟检查所需的浏览器。停止预览后执行 `npm run smoke`。可用 `PROFILE_URL=https://jianxiaomiao.github.io/profile/ npm run smoke` 检查正式站。
- `npm run artwork` 从 Vue 组件生成 GitHub 个人主页的浅色和深色 SVG，输出到本地 `assets/`。该命令不会发布资源。

## 维护

`src/data/` 存放项目、技术和工程案例，`src/components/` 存放图形，`src/sections/` 管理项目切换、系统协作和折叠面板。页面样式在 `src/styles/main.css`。

仓库的 Pages 来源设为 GitHub Actions。推送到 main 后，工作流只部署构建目录。更换项目路径时同步调整 Vite base 和预览地址。
