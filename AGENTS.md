# MeIcons 维护指南

使用简体中文交流和编写项目文档。

## 目录

- `icons/` 保存 SVG 源文件。
- `scripts/generate.mjs` 从 SVG 生成 React 组件。临时源代码位于 `.generated/`。
- `dist/` 保存 ESM 组件和类型声明。私有 Git 依赖从这里直接读取构建产物。
- `test/` 验证组件渲染和原始 SVG 的包导出。
- `README.md` 面向使用图标的项目，说明安装和导入方式。

## 新增与更新图标

1. 将 SVG 保存到 `icons/`，使用小写短横线命名，例如 `arrow-left.svg`。这会生成导出名 `ArrowLeftIcon`。
2. 通用 UI 图标使用 `viewBox="0 0 24 24"`，用 `currentColor` 设置需要跟随前景色的描边或填充。保留必要的 `fill="none"`。品牌和多色图标可以保留设计规定的配色。
3. SVG 源文件仅包含有权分发的内容。避免脚本、事件属性、外部资源和嵌入位图。
4. 运行 `pnpm install --frozen-lockfile` 和 `pnpm test`。检查生成组件、已删除图标的产物清理以及 `git diff --check`。
5. 修改 SVG 源文件和生成脚本后，重新生成并提交 `dist/`。通过源文件修正图形。

现有图标文件名和组件导出名是公共接口。新增图标使用次版本，修复图形使用补丁版本，删除或重命名导出使用主版本。预发布阶段也应记录破坏性变更。

## 发布新版本

1. 更新 `package.json` 中的版本，并运行 `pnpm test`。
2. 将版本变更和对应的 `dist/` 一起提交。在提交上创建同名版本标签，例如 `git tag -a v0.2.0 -m "Release v0.2.0"`。
3. 推送分支和该标签。保持 GitHub 仓库为私有，已经被使用的标签保持固定。
4. 使用方更新 Git 依赖中的标签，重新安装并提交自己的锁文件。使用方通过 GitHub SSH 权限访问仓库。
