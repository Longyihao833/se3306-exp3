# 我的博客：Next.js 全栈博客

基于 Next.js 16 App Router、TypeScript、Tailwind CSS 和 TanStack Query 的实验三项目。文章数据与 CRUD 行为参考实验二 `se3306-exp2/lab2-blog`，并按照实验三要求重新划分服务端与客户端边界。

## 运行环境

- Node.js 20 或更高版本
- pnpm 10 或更高版本

## 本地运行

```bash
pnpm install
pnpm dev
```

打开 http://localhost:3000。

```bash
# 代码规范检查
pnpm lint

# 生产构建与启动
pnpm build
pnpm start
```

## 已实现功能

- 首页服务端渲染文章列表，首屏 HTML 包含文章标题与正文摘要
- 分类过滤使用 TanStack Query 请求 `/api/posts`，包含加载、错误、重试和空态
- 文章详情动态路由、独立 metadata、静态参数预生成与 ISR 缓存
- Server Actions 完成发布、编辑、删除，写后执行 `revalidatePath` 与 `updateTag`
- 发布表单使用 `useActionState` 展示服务端校验错误，并在提交中禁用按钮
- 点赞按钮按文章独立切换状态
- 关于页、博客区子布局、加载骨架、错误重试和全站 404
- 详情页使用 Suspense 单独加载慢组件
- 响应式布局、键盘焦点、语义化标签和 OG 元信息

## 路由

| 地址 | 功能 |
| --- | --- |
| `/` | 首页文章列表与分类过滤 |
| `/about` | 项目与架构说明 |
| `/posts/[slug]` | 文章详情、点赞、编辑和删除入口 |
| `/posts/[slug]/edit` | 编辑文章 |
| `/new` | 发布文章 |
| `/api/posts?category=技术` | 只读文章 JSON 接口 |

## 五层结构

```text
app/
├── layout.tsx                 # 外壳层：导航、页脚、metadata
├── page.tsx                   # 页面层：首页
├── actions.ts                 # 动作层：发布、编辑、删除
├── api/posts/route.ts         # 接口层：只读 GET
├── about/page.tsx
├── new/page.tsx
└── posts/[slug]/
    ├── page.tsx
    ├── edit/page.tsx
    ├── loading.tsx
    └── error.tsx
components/
├── RemotePosts.tsx            # 客户端分类过滤与 Query
├── LikeButton.tsx             # 客户端点赞交互
└── Comments.tsx               # Suspense 慢组件
lib/
├── types.ts                   # 统一 Post 类型
└── posts.ts                   # 数据层与缓存策略
```

### 读数据

1. 首屏列表与详情：服务端组件直接调用 `lib/posts.ts`。
2. 分类切换：浏览器中的 TanStack Query 请求 Route Handler，再读取同一数据层。
3. `getPosts` 与 `getPost` 使用 `use cache`、`cacheLife("minutes")` 和 `cacheTag("posts")`。

### 写数据

表单提交到 Server Action，在服务端校验并修改数据，然后调用 `revalidatePath` 与 `updateTag("posts")` 更新页面和数据缓存。发布成功后，表单同时使浏览器中的 Query 缓存失效。

## 数据说明

当前采用指导书 A 档的内存数据模块。数据挂在 `globalThis`，避免页面、Route Handler 和 Server Action 使用不同模块实例时读不到新文章。

- 刷新页面后，新文章仍在。
- 重启开发或生产服务器后，文章恢复为 6 篇种子数据。
- 点赞用于演示客户端组件边界，刷新详情页后重置。
- 后续接入 Prisma/SQLite 时，只需替换 `lib/posts.ts` 的数据实现，页面与动作层函数调用保持不变。

## 部署

**正式部署地址（线上可访问）：**

> https://exp3-324520-11-1501609385.sh.run.tcloudbase.com

部署在腾讯云 CloudBase 云托管，服务名 `exp3`，环境 ID `lab1-ssr-d5gwfvek882b25667`，区域 `ap-shanghai`。2026-12-21 全量部署完成，流量 100%，首页 / 关于 / 详情 / 发布 / API 均验证可访问。这是本次实验要提交的部署链接。

本项目启用了 Server Actions、Cache Components 和 Partial Prerendering，不能用纯静态导出承载完整功能，必须部署到支持 Node.js 运行时的全栈环境。仓库已附带 `Dockerfile`，构建产物由它自动完成。

### 部署到腾讯云 CloudBase 云托管（从 GitHub 仓库）

环境 ID：`lab1-ssr-d5gwfvek882b25667`

1. 打开云开发控制台 → 云托管 → 新建服务，选择「通过 Git 仓库部署」。
2. 授权 GitHub 后选择仓库 `Longyihao833/se3306-exp3`。**注意：该仓库是 public（公开），请选择「公开仓库」而不是「私有仓库」**，否则会拉取失败。
3. 分支选 `main`，构建方式选「Dockerfile」（仓库根目录已有），平台会自动执行 `pnpm install` 和 `pnpm build`。
4. 端口填 `3000`（与 `Dockerfile` 的 `EXPOSE 3000`、`PORT=3000` 一致）。
5. **环境变量**：新增 `NEXT_PUBLIC_SITE_URL`，值填部署成功后分配给你的默认域名（形如 `https://xxx.ap-shanghai.app.tcloudbase.com`）；用于生成正确的 metadata / OG 链接。不加也能跑，只是分享链接的 OG 地址会指向 localhost。
6. 开启「公网访问」，点击创建，等待构建完成（约几分钟）。
7. 部署成功后，在「云托管 → 服务 → 你的服务名」页面拿到默认域名，这就是要提交的部署链接。

> 为什么不能用 EdgeOne Pages / 静态托管：本项目用了 Next 16 的 Cache Components 与 PPR，静态托管没有 Node 进程，Server Actions 和真 ISR 都跑不起来，构建或功能会失败。

### 本地验证生产构建

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

打开 http://localhost:3000 确认功能正常后再部署。

## 交付说明

实验过程使用 AI 辅助，具体范围见 `AI使用声明.md`；需求对照、关键差异与验证记录见 `ai-review.md`。
