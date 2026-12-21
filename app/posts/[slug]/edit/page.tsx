import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { editPost } from "@/app/actions";
import { getCategories, getPost } from "@/lib/posts";

export const instant = false;

export const metadata: Metadata = {
  title: "编辑文章",
  description: "修改博客文章的标题、分类与正文。",
};

export default async function EditPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const categories = await getCategories();
  const options = categories.filter((category) => category !== "全部");

  return (
    <div className="mx-auto max-w-3xl">
      <Link href={`/posts/${post.slug}`} className="inline-flex min-h-10 items-center text-sm text-muted hover:text-brand">
        <span className="mr-2" aria-hidden="true">←</span> 返回文章
      </Link>
      <header className="mb-7 mt-4">
        <p className="mb-3 font-mono text-xs tracking-[0.2em] text-brand">EDIT STORY</p>
        <h1 className="font-serif text-4xl font-bold">编辑文章</h1>
        <p className="mt-3 text-sm text-muted">保存后会自动返回首页，文章详情缓存也会同步更新。</p>
      </header>
      <form action={editPost} className="rounded-3xl border border-line bg-paper p-6 paper-shadow sm:p-9">
        <input type="hidden" name="slug" value={post.slug} />
        <div className="space-y-6">
          <div>
            <label htmlFor="title" className="mb-2 block text-sm font-semibold">文章标题</label>
            <input
              id="title"
              name="title"
              defaultValue={post.title}
              required
              maxLength={80}
              className="w-full rounded-xl border border-line bg-background px-4 py-3 text-lg outline-none focus:border-brand"
            />
          </div>
          <div>
            <label htmlFor="category" className="mb-2 block text-sm font-semibold">文章分类</label>
            <select
              id="category"
              name="category"
              defaultValue={post.category}
              className="w-full cursor-pointer rounded-xl border border-line bg-background px-4 py-3 outline-none focus:border-brand"
            >
              {options.map((category) => <option key={category} value={category}>{category}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="content" className="mb-2 block text-sm font-semibold">文章正文</label>
            <textarea
              id="content"
              name="content"
              defaultValue={post.content}
              required
              rows={12}
              className="w-full resize-y rounded-xl border border-line bg-background px-4 py-3 leading-7 outline-none focus:border-brand"
            />
          </div>
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-line pt-6">
          <button type="submit" className="min-h-11 cursor-pointer rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark">
            保存修改
          </button>
          <Link href={`/posts/${post.slug}`} className="rounded-full px-4 py-3 text-sm text-muted hover:text-brand">取消</Link>
        </div>
      </form>
    </div>
  );
}
