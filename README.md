# front-next

`front-web` 的 Next.js App Router 迁移版本（SSR 入口 + 客户端交互）。

## 启动方式

```bash
npm install
npm run dev
```

默认访问：

- `http://localhost:5173/chat`
- `http://localhost:5173/share/:token`

## 联调后端

`next.config.mjs` 已将 `/api/*` rewrite 到后端（默认 `http://localhost:3000/api/*`），请先启动后端服务。

可通过环境变量覆盖后端地址：

```bash
NEXT_PUBLIC_API_ORIGIN=http://localhost:3000
```

## 资源说明

当前 `public/images` 中的 `logo-256.svg`、`bot-256.svg`、`shan1~shan8.svg` 为占位图（用于保证迁移可运行）。

如果你有原始素材，直接替换为同名路径即可：

- `public/images/logo-256.*`
- `public/images/bot-256.*`
- `public/images/shan1.*` ~ `public/images/shan8.*`
