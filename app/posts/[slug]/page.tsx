import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { removePost } from "@/app/actions";
import Comments from "@/components/Comments";
import LikeButton from "@/components/LikeButton";
import { getPost, getPosts } from "@/lib/posts";

export const instant = false;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "文章不存在" };

  return {
    title: post.title,
    description: post.content.slice(0, 100),
    openGraph: {
      title: post.title,
      description: post.content.slice(0, 100),
      type: "article",
      publishedTime: post.publishedAt,
    },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <div className="mx-auto max-w-4xl">
      <Link href="/" className="inline-flex min-h-10 items-center text-sm text-muted hover:text-brand">
        <span className="mr-2" aria-hidden="true">←</span> 返回文章列表
      </Link>
      <article className="mt-5 overflow-hidden rounded-3xl border border-line bg-paper paper-shadow">
        <header className="border-b border-line px-6 py-9 sm:px-10 sm:py-12">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-brand">{post.category}</span>
            <time dateTime={post.publishedAt} className="font-mono text-xs text-muted">发布于 {post.publishedAt}</time>
          </div>
          <h1 className="mt-6 break-words font-serif text-3xl font-bold leading-tight sm:text-5xl">{post.title}</h1>
          <p className="mt-5 text-sm leading-6 text-muted">我的博客 · 学习与创作记录</p>
        </header>
        <div className="px-6 py-9 sm:px-10 sm:py-12">
          <div className="whitespace-pre-wrap font-serif text-lg leading-9 text-foreground/90">{post.content}</div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <LikeButton slug={post.slug} />
            <p className="text-xs text-muted">点赞状态仅保留在当前页面，刷新后重置。</p>
          </div>
        </div>
      </article>

      <div className="my-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-paper px-5 py-4">
        <Link href={`/posts/${post.slug}/edit`} className="inline-flex min-h-10 items-center rounded-full bg-brand px-5 py-2 text-sm font-medium text-white hover:bg-brand-dark">
          编辑本文
        </Link>
        <form action={removePost}>
          <input type="hidden" name="slug" value={post.slug} />
          <button type="submit" className="min-h-10 cursor-pointer rounded-full px-4 py-2 text-sm text-red-700 transition-colors hover:bg-red-50">
            删除本文
          </button>
        </form>
      </div>

      <Suspense fallback={<div className="animate-pulse rounded-2xl border border-line bg-paper p-5 text-sm text-muted">评论加载中……</div>}>
        <Comments />
      </Suspense>
    </div>
  );
}
