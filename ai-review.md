# AI 审查记录

## 一、需求与实现对照

| 指导书任务             | 实现证据                                                          | 状态  |
| ----------------- | ------------------------------------------------------------- | --- |
| 任务一：Next.js 16 工程 | Next.js 16.5.2、React 19、TypeScript、Tailwind、Turbopack、pnpm    | 完成  |
| 任务二：文件路由          | `/about`、`/posts/[slug]`、博客区子布局、根级 `not-found.tsx`            | 完成  |
| 任务三：全站外壳          | 共享导航、页脚、title、description 与 OG metadata                       | 完成  |
| 任务四：组件边界          | 默认服务端组件；仅交互组件使用 `use client`                                  | 完成  |
| 任务五：三种取数          | 服务端直连、`use cache` + `cacheLife`、TanStack Query + `/api/posts` | 完成  |
| 任务六：表单写入          | 发布、编辑、删除 Server Actions；服务端校验；缓存更新；提交状态                       | 完成  |
| 任务七：体验优化          | 详情加载骨架、可重试错误边界、Comments Suspense、精确缓存标签                       | 完成  |
| 任务八：部署            | 提供云服务器或平台凭据，本地生产模式已验证                                         | 部署  |
| 任务九至十一：选做扩展       | 未加入分页、搜索、持久化评论、Prisma                                         | 未实现 |

## 二、关键差异（实验二 → 实验三）

| 实验二                     | 实验三                                  | 原因                              |
| ----------------------- | ------------------------------------ | ------------------------------- |
| Vite 单页 Tab 切换          | App Router 文件路由与嵌套布局                 | 获得独立 URL、404、loading 和 error 约定 |
| Zustand persist 保存浏览器文章 | `globalThis` 服务端内存数据模块               | 让页面、API 与 Server Actions 共享数据源  |
| React 表单 `onSubmit`     | `<form action>` + Server Actions     | 减少客户端写 API 样板，确保服务端校验           |
| 客户端 mockRequest 模拟 CRUD | `lib/posts.ts` 独立数据层                 | 数据访问与 JSX 分离，便于替换数据库            |
| 本地/远程两套文章列表             | 首页唯一 RemotePosts 列表                  | 避免重复列表与状态不一致                    |
| 客户端分类过滤                 | 首屏服务端数据 + 分类切换 Query                 | 同时保留 SEO 与交互缓存                  |
| 无文章级 head               | 详情 `generateMetadata`                | 每篇文章具备独立标题、摘要和 OG 信息            |
| 无路由级状态页                 | loading、error、not-found、空态与 Query 重试 | 避免等待或异常时白屏                      |

本次项目以 Create Next App 初始提交 `8d4873a` 为差异基线。实际 `git diff --stat`（不含新增未跟踪文件）如下：

```text
README.md       | 112 ++++++++++++++++++++++++++++++++++++++++++++++----------
app/globals.css |  48 +++++++++++++++++-------
app/layout.tsx  |  65 ++++++++++++++++++++++++++++++--
app/page.tsx    |  87 +++++++++++++------------------------------
package.json    |   1 +
pnpm-lock.yaml  |  24 ++++++++++++
6 files changed, 239 insertions(+), 98 deletions(-)
```

此外新增了 `app/Providers.tsx`、`app/about/`、`app/actions.ts`、`app/api/`、`app/new/`、`app/posts/`、`components/`、`lib/`、本审查记录与 AI 使用声明。

## 三、运行验证

### 静态检查与构建

- `pnpm lint`：通过，无 ESLint 输出。
- `pnpm build`：通过，TypeScript 检查成功，15 个静态页面生成完成。
- 首页 `/`：`○`，Revalidate `1m`，Expire `1h`。
- `/api/posts`：`ƒ`，按请求分类参数返回 JSON。
- 6 个种子文章详情均进入 `/posts/[slug]` 预生成路径，缓存为 `1m / 1h`。
- 动态详情回退与编辑页使用 `◐` Partial Prerender。

### 浏览器交互

- 分类过滤：全部 6 篇；技术 4 篇；随笔 1 篇；生活 1 篇，结果正确。
- 发布：测试文章发布成功并出现在首页第一位，总数从 6 变为 7。
- 编辑：标题与正文回填正确；保存后自动回首页，列表显示新内容。
- 点赞：详情页按钮在未点赞/已点赞之间切换，`aria-pressed` 同步变化。
- 删除：删除后自动回首页，测试文章消失，恢复为 6 篇种子文章。
- 校验：发布页空表单显示“标题和正文不能为空”。
- 页面状态：关于页可访问；未知路径返回 HTTP 404 并显示自定义页面。
- SEO：首页具备 title、description、og:title、og:description、og:type，服务端 HTML 含文章标题。
- 控制台：上述流程无错误或警告。

### 窄屏检查

通过 Edge DevTools Protocol 模拟 375 × 900 设备并等待页面加载完成：

```text
innerWidth = 375
clientWidth = 375
scrollWidth = 375
bodyScrollWidth = 375
```

页面没有横向滚动。元素边界检查只报告英雄区右侧的装饰圆环，该元素由父容器 `overflow-hidden` 有意裁剪；导航、按钮、标题和正文均在视口内。

## 当前边界

- 文章与点赞不是跨重启持久化数据，符合任务五、任务十之前的演示范围。
- 尚未提供线上部署链接；完整功能部署需要 Node.js 运行时，不能使用纯静态托管。
- 分页、搜索、排序、浏览量、持久化评论与 Prisma 属于选做任务，本次未扩展。
