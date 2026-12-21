import RemotePosts from "@/components/RemotePosts";
import { getCategories, getPosts } from "@/lib/posts";

export const instant = false;

export default async function HomePage() {
  const posts = await getPosts();
  const categories = await getCategories();
  const listKey = posts.map((post) => post.id).join("-");

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-3xl border border-line bg-paper px-6 py-10 paper-shadow sm:px-10 sm:py-14">
        <div className="absolute -right-12 -top-16 size-56 rounded-full border-[36px] border-accent-soft" aria-hidden="true" />
        <div className="relative max-w-3xl">
          <p className="mb-5 font-mono text-xs font-semibold tracking-[0.22em] text-brand">LEARN · BUILD · SHARE</p>
          <h1 className="break-words font-serif text-[32px] font-bold leading-tight tracking-tight sm:text-5xl">
            <span className="block">把学习写成文章，</span>
            <span className="block">把想法留在网上。</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            从实验二的 React 与 Zustand，到实验三的 Next.js 全栈架构。这里记录每一次理解、实践与改进。
          </p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
            <p><strong className="mr-2 font-serif text-2xl text-foreground">{posts.length}</strong>篇文章</p>
            <p><strong className="mr-2 font-serif text-2xl text-foreground">{categories.length - 1}</strong>个分类</p>
            <p><strong className="mr-2 font-serif text-2xl text-foreground">SSR</strong>首屏直出</p>
          </div>
        </div>
      </section>
      <RemotePosts key={listKey} categories={categories} initialPosts={posts} />
    </div>
  );
}
