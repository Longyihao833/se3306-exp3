"use client";

import { useState } from "react";

export default function LikeButton({ slug }: { slug: string }) {
  const [liked, setLiked] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setLiked((value) => !value)}
      aria-label={`给文章 ${slug} 点赞`}
      aria-pressed={liked}
      className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-5 py-2 text-sm font-medium transition-colors ${
        liked
          ? "border-brand bg-accent-soft text-brand"
          : "border-line bg-paper text-foreground hover:border-brand hover:text-brand"
      }`}
    >
      <span aria-hidden="true" className={`size-2 rounded-full ${liked ? "bg-brand" : "bg-line"}`} />
      {liked ? "已点赞" : "点赞"}
    </button>
  );
}
