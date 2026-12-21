import type { Metadata } from "next";
import NewPostForm from "./NewPostForm";
import { getCategories } from "@/lib/posts";

export const metadata: Metadata = {
  title: "写文章",
  description: "发布一篇新的博客文章。",
};

export default async function NewPostPage() {
  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-3xl">
      <header className="mb-8">
        <p className="mb-3 font-mono text-xs tracking-[0.2em] text-brand">NEW STORY</p>
        <h1 className="font-serif text-4xl font-bold">写一篇新文章</h1>
        <p className="mt-3 leading-7 text-muted">文章将由 Server Action 校验并写入服务端数据层。</p>
      </header>
      <NewPostForm categories={categories} />
    </div>
  );
}
