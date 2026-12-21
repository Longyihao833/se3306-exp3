"use client";

import Link from "next/link";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Post } from "@/lib/types";

export default function RemotePosts({
  categories,
  initialPosts,
}: {
  categories: string[];
  initialPosts: Post[];
}) {
  const [category, setCategory] = useState("全部");
  const { data, isPending, isError, refetch } = useQuery<Post[]>({
    queryKey: ["posts", category],
    queryFn: async () => {
      const response = await fetch(`/api/posts?category=${encodeURIComponent(category)}`);
      if (!response.ok) throw new Error("文章加载失败");
      return response.json();
    },
    enabled: category !== "全部",
  });

  const posts = category === "全部" ? initialPosts : (data ?? []);

  return (
    <section aria-labelledby="posts-heading">
      <div className="mb-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 font-mono text-xs tracking-[0.18em] text-brand">ARTICLE ARCHIVE</p>
          <h2 id="posts-heading" className="font-serif text-3xl font-bold">最新文章</h2>
        </div>
        <p className="text-sm text-muted" aria-live="polite">
          {category === "全部" ? "全部文章" : `${category}分类`} · {posts.length} 篇
        </p>
      </div>

      <div className="mb-7 flex flex-wrap gap-2" role="group" aria-label="按分类筛选文章">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            aria-pressed={item === category}
            className={`min-h-10 cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              item === category
                ? "border-brand bg-brand text-white"
                : "border-line bg-paper text-muted hover:border-brand hover:text-brand"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {category !== "全部" && isPending ? (
        <div className="space-y-4" aria-label="文章加载中">
          {[1, 2].map((item) => (
            <div key={item} className="animate-pulse rounded-2xl border border-line bg-paper p-6">
              <div className="h-4 w-20 rounded bg-line" />
              <div className="mt-5 h-7 w-2/3 rounded bg-line" />
              <div className="mt-4 h-4 w-full rounded bg-line" />
            </div>
          ))}
        </div>
      ) : category !== "全部" && isError ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center" role="alert">
          <p className="font-medium text-red-700">文章加载失败，请检查网络后重试。</p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-4 min-h-10 cursor-pointer rounded-full bg-red-700 px-5 py-2 text-sm text-white"
          >
            重新加载
          </button>
        </div>
      ) : posts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line bg-paper px-6 py-16 text-center">
          <p className="font-serif text-2xl font-bold">这个分类还没有文章</p>
          <p className="mt-3 text-muted">写下第一篇，让这个分类丰富起来。</p>
          <Link href="/new" className="mt-6 inline-block rounded-full bg-brand px-5 py-3 text-sm text-white">
            开始写作
          </Link>
        </div>
      ) : (
        <ul className="grid gap-5 lg:grid-cols-2">
          {posts.map((post) => (
            <li key={post.id}>
              <article className="flex h-full flex-col rounded-2xl border border-line bg-paper p-6 transition-all hover:-translate-y-0.5 hover:border-brand/40 paper-shadow sm:p-7">
                <div className="flex items-center justify-between gap-4 text-xs">
                  <span className="rounded-full bg-accent-soft px-3 py-1 font-medium text-brand">{post.category}</span>
                  <time dateTime={post.publishedAt} className="font-mono text-muted">{post.publishedAt}</time>
                </div>
                <h3 className="mt-5 break-words font-serif text-2xl font-bold leading-snug">
                  <Link href={`/posts/${post.slug}`} className="transition-colors hover:text-brand">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-3 flex-1 leading-7 text-muted">{post.content.slice(0, 88)}</p>
                <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-sm">
                  <Link href={`/posts/${post.slug}`} className="font-medium text-brand hover:underline">
                    阅读全文 <span aria-hidden="true">→</span>
                  </Link>
                  <Link href={`/posts/${post.slug}/edit`} className="px-2 py-1 text-muted hover:text-brand hover:underline">
                    编辑
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
