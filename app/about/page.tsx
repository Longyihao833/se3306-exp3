import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "关于",
  description: "了解这个 Next.js 全栈博客的技术架构与学习目标。",
};

const layers = [
  ["外壳层", "layout.tsx 统一导航、页脚与站点 metadata。"],
  ["页面层", "page.tsx 组合文章数据与界面，负责列表、详情和表单页面。"],
  ["数据层", "lib/posts.ts 提供增删改查，类型集中定义在 lib/types.ts。"],
  ["动作层", "Server Actions 负责服务端校验、写入、缓存更新与跳转。"],
  ["接口层", "/api/posts 为 TanStack Query 提供只读分类数据。"],
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-10">
      <header className="rounded-3xl bg-brand px-6 py-10 text-white sm:px-10 sm:py-12">
        <p className="mb-4 font-mono text-xs tracking-[0.2em] text-white/70">ABOUT THIS BLOG</p>
        <h1 className="font-serif text-4xl font-bold">一个正在生长的学习博客</h1>
        <p className="mt-5 max-w-2xl leading-8 text-white/80">
          它从实验二的 React 博客演进而来：保留分类、列表、表单与文章管理逻辑，用 Next.js App Router 重新划分服务端和浏览器端的职责。
        </p>
      </header>

      <section aria-labelledby="architecture-heading">
        <p className="mb-2 font-mono text-xs tracking-[0.18em] text-brand">FIVE LAYERS</p>
        <h2 id="architecture-heading" className="font-serif text-3xl font-bold">五层分工</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {layers.map(([name, description], index) => (
            <div key={name} className="rounded-2xl border border-line bg-paper p-5">
              <p className="font-mono text-xs text-brand">0{index + 1}</p>
              <h3 className="mt-2 font-serif text-xl font-bold">{name}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
            </div>
          ))}
          <div className="flex flex-col justify-center rounded-2xl border border-dashed border-brand/40 bg-accent-soft p-5">
            <h3 className="font-serif text-xl font-bold text-brand">边界清楚，才容易替换</h3>
            <p className="mt-2 text-sm leading-6 text-muted">未来接入 Prisma 时只需替换数据层实现，页面与表单无需跟着重写。</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-paper p-6 sm:p-8" aria-labelledby="rendering-heading">
        <h2 id="rendering-heading" className="font-serif text-2xl font-bold">渲染与数据流</h2>
        <div className="mt-5 grid gap-6 text-sm leading-7 text-muted sm:grid-cols-2">
          <p><strong className="block text-foreground">读数据</strong>首屏列表与详情由服务端组件直接读取；切换分类时，TanStack Query 在浏览器请求内置 API。</p>
          <p><strong className="block text-foreground">写数据</strong>发布、编辑和删除统一经过 Server Actions，完成服务端校验后更新数据与缓存。</p>
        </div>
      </section>
    </div>
  );
}
