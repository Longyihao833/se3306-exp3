"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { createPost, type CreateState } from "../actions";

const initialState: CreateState = { ok: false, error: "" };

export default function NewPostForm({ categories }: { categories: string[] }) {
  const [state, formAction, isPending] = useActionState(createPost, initialState);
  const queryClient = useQueryClient();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const existingCategories = categories.filter((category) => category !== "全部");
  const options = existingCategories.length > 0 ? existingCategories : ["技术"];

  useEffect(() => {
    if (!state.ok) return;
    formRef.current?.reset();
    queryClient.invalidateQueries({ queryKey: ["posts"], refetchType: "all" });
    router.refresh();
  }, [state, queryClient, router]);

  return (
    <form ref={formRef} action={formAction} className="rounded-3xl border border-line bg-paper p-6 paper-shadow sm:p-9">
      <div className="space-y-6">
        <div>
          <label htmlFor="title" className="mb-2 block text-sm font-semibold">文章标题</label>
          <input
            id="title"
            name="title"
            placeholder="一个清楚、具体的标题"
            maxLength={80}
            aria-describedby="title-hint"
            className="w-full rounded-xl border border-line bg-background px-4 py-3 text-lg outline-none transition-colors placeholder:text-muted/70 focus:border-brand"
          />
          <p id="title-hint" className="mt-2 text-xs text-muted">最多 80 个字符</p>
        </div>
        <div>
          <label htmlFor="category" className="mb-2 block text-sm font-semibold">文章分类</label>
          <select
            id="category"
            name="category"
            defaultValue={options[0]}
            className="w-full cursor-pointer rounded-xl border border-line bg-background px-4 py-3 outline-none focus:border-brand"
          >
            {options.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="content" className="mb-2 block text-sm font-semibold">文章正文</label>
          <textarea
            id="content"
            name="content"
            placeholder="记录你的思路、过程和收获……"
            rows={12}
            className="w-full resize-y rounded-xl border border-line bg-background px-4 py-3 leading-7 outline-none transition-colors placeholder:text-muted/70 focus:border-brand"
          />
        </div>
      </div>

      <div aria-live="polite">
        {state.error && <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{state.error}</p>}
        {state.ok && <p className="mt-5 rounded-xl bg-accent-soft px-4 py-3 text-sm text-brand" role="status">发布成功，返回首页即可查看新文章。</p>}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-line pt-6">
        <button
          type="submit"
          disabled={isPending}
          className="min-h-11 cursor-pointer rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? "发布中……" : "发布文章"}
        </button>
        <Link href="/" className="rounded-full px-4 py-3 text-sm text-muted hover:text-brand">取消</Link>
      </div>
    </form>
  );
}
