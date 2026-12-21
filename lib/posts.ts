import { cacheLife, cacheTag } from "next/cache";
import type { Post } from "./types";

const globalForPosts = globalThis as unknown as { __lab3Posts?: Post[] };

const seedPosts: Post[] = [
  {
    id: "1700000000001",
    slug: "hello",
    title: "我的第一篇博客",
    content: "从 create-vite 到第一个组件，一步一步来。\n\n现在继续走进 Next.js，把实验二的 React 博客升级为全栈应用。",
    category: "技术",
    publishedAt: "2026-10-01",
  },
  {
    id: "1700000000002",
    slug: "frontend-frameworks",
    title: "为什么学前端框架",
    content: "组件化让界面像积木一样拼装。\n\n框架真正带来的，是组织复杂界面的方法，以及团队可以共同遵守的约定。",
    category: "随笔",
    publishedAt: "2026-09-28",
  },
  {
    id: "1700000000003",
    slug: "state-management",
    title: "状态管理小抄",
    content: "组件内 useState，跨组件状态提升，全局状态交给 Zustand。\n\n来到 Next.js 后，还要分清服务端数据与浏览器交互状态的边界。",
    category: "技术",
    publishedAt: "2026-09-24",
  },
  {
    id: "1700000000004",
    slug: "rsc-notes",
    title: "RSC 学习笔记",
    content: "服务端组件直接读取数据，并将渲染结果发送到浏览器，不需要为数据读取代码单独下发 JavaScript。\n\n只有点击、输入和浏览器 API 等交互，才需要下沉为客户端组件。",
    category: "技术",
    publishedAt: "2026-09-20",
  },
  {
    id: "1700000000005",
    slug: "deployment-note",
    title: "部署上线记",
    content: "实验二里，pnpm build 之后把 dist 上传到静态托管。\n\n实验三使用 Server Actions 和缓存更新，因此需要支持 Node.js 运行时的全栈部署。",
    category: "生活",
    publishedAt: "2026-09-15",
  },
  {
    id: "1700000000006",
    slug: "tailwind-notes",
    title: "Tailwind 上手记录",
    content: "原子类写多了，改样式反而更快。\n\n先保证信息层级与响应式布局，再慢慢补齐留白、颜色和细节，页面就能保持清楚而克制。",
    category: "技术",
    publishedAt: "2026-09-10",
  },
];

const posts = globalForPosts.__lab3Posts ?? (globalForPosts.__lab3Posts = seedPosts);

export async function getPosts(category?: string): Promise<Post[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");

  const result = category && category !== "全部"
    ? posts.filter((post) => post.category === category)
    : posts;
  return result.map((post) => ({ ...post }));
}

export async function getPost(slug: string): Promise<Post | undefined> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");

  const post = posts.find((item) => item.slug === slug);
  return post ? { ...post } : undefined;
}

export async function getCategories(): Promise<string[]> {
  const all = await getPosts();
  return ["全部", ...Array.from(new Set(all.map((post) => post.category)))];
}

export async function addPost(input: Omit<Post, "id" | "slug" | "publishedAt">) {
  const now = Date.now();
  const post: Post = {
    ...input,
    id: String(now),
    slug: `post-${now}`,
    publishedAt: new Date().toISOString().slice(0, 10),
  };
  posts.unshift(post);
  return post;
}

export async function updatePost(slug: string, patch: Partial<Post>) {
  const index = posts.findIndex((post) => post.slug === slug);
  if (index >= 0) posts[index] = { ...posts[index], ...patch };
  return posts[index];
}

export async function deletePost(slug: string) {
  const index = posts.findIndex((post) => post.slug === slug);
  if (index >= 0) posts.splice(index, 1);
}
