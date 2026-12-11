# MeIcons

个人私有 SVG 图标库。React 项目可以导入组件，其他框架和原生项目可以使用 `icons/` 中的 SVG 文件。图标随产品打包，运行时支持离线使用。

## 图标一览

[![MeIcons 图标网格](docs/icon-grid.svg)](icons/)

## 安装

开发机或 CI 需要具有 `tojayon/MeIcons` 仓库的读取权限。使用 GitHub SSH 认证后，可按标签安装。

```bash
pnpm add "git+ssh://git@github.com/tojayon/MeIcons.git#v0.1.0"
```

React 项目使用 React 18 或 19。组件采用 ESM，并支持标准 SVG 属性。

```tsx
import { PlayIcon } from "@tojayon/meicons";

export function PlayButton() {
  return (
    <button type="button" aria-label="播放">
      <PlayIcon width={20} height={20} />
    </button>
  );
}
```

图标默认按 `1em` 显示，并通过 `currentColor` 跟随父元素的文字颜色。按钮的无障碍名称由文字或 `aria-label` 提供。

非 React 项目可以从包的 `icons/` 目录取用原始 SVG。支持 SVG 资源导入的构建工具可以从 `@tojayon/meicons/icons/play.svg` 加载。将 SVG 用作外部图片时，图片内的颜色与宿主页面的文字颜色独立。

## 维护

使用 Node.js 22 或更高版本和 pnpm 10。从 `icons/` 添加或修改 SVG，执行以下命令。

```bash
pnpm install --frozen-lockfile
pnpm test
git diff --check
```

`pnpm test` 会重新生成 `dist/` 和上方的图标网格，并验证包的组件和 SVG 导出。提交图标时，一并暂存 `icons/` 和 `dist/` 的变更。

每次克隆后，可以运行 `git config --local core.hooksPath .githooks` 启用本地提交钩子。在 macOS 或 Linux 上，可用 `chmod +x .githooks/pre-commit` 确保钩子可执行。提交时，钩子从 Git 暂存区读取 SVG，并将更新后的 `docs/icon-grid.svg` 加入同一次提交。后续版本维护说明见 [AGENTS.md](AGENTS.md)。
