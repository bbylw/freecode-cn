# freecode 中文站

面向中文读者的 freecode 介绍站：免费 AI 编程智能体，无需 API Key 与信用卡，浏览器 + 桌面双端，支持实时预览、一键发布和自定义域名。

- 技术栈：Vite+（vite-plus）+ pnpm + TypeScript，原生 HTML / CSS / TS，无运行时框架依赖
- 目标域名：`freecode.ndjp.net`
- 内容以 [freecode.sh](https://freecode.sh/) 官网与 [官方文档](https://freecode.sh/docs) 为准

## 本地开发

```bash
pnpm install
pnpm dev      # vp dev
pnpm build    # vp build，产物在 dist/
pnpm preview  # vp preview
```

## 目录

- `index.html`：页面结构（导航、Hero 工作台演示、能力、流程、模型与额度、桌面版、FAQ、CTA、页脚）
- `src/style.css`：视觉与响应式样式
- `src/main.ts`：打字机示例轮播、打包清单演示、模型切换与额度条、滚动显现
- `vite.config.ts`：Vite+ 配置
- `public/CNAME`：GitHub Pages 自定义域名 `freecode.ndjp.net`
- `.github/workflows/deploy.yml`：GitHub Actions 自动构建并发布到 GitHub Pages

## 部署到 GitHub Pages（GitHub Actions）

1. 仓库包含 `.github/workflows/deploy.yml`，推送到 `main` 会自动触发 `Deploy to GitHub Pages`。若仓库中还没有该文件，可在 GitHub 网页的 **Add file → Create new file** 中按本地同名文件内容创建。
2. 在仓库 **Settings → Pages → Build and deployment** 中，把 **Source** 设为 **GitHub Actions**。
3. 推送后等待 Actions 运行完成，站点发布到 `https://freecode.ndjp.net/`。
4. 在 DNS 服务商为 `freecode.ndjp.net` 添加记录：
   - DNS 托管在 Cloudflare 等支持 CNAME 接入的服务：`CNAME` 记录，主机名 `freecode`，目标 `bbylw.github.io`（Cloudflare 关闭代理）；
   - 否则使用 A 记录：`185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`，主机名 `freecode`。
5. DNS 生效后，在 GitHub Pages 设置里确认 Custom domain 为 `freecode.ndjp.net`，勾选 **Enforce HTTPS**。
