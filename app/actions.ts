"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { addPost, deletePost, updatePost } from "@/lib/posts";

export type CreateState = { ok: boolean; error: string };

export async function createPost(
  _prevState: CreateState,
  formData: FormData,
): Promise<CreateState> {
  const title = String(formData.get("title") || "").trim();
  const content = String(formData.get("content") || "").trim();
  const category = String(formData.get("category") || "").trim();

  if (!title || !content) return { ok: false, error: "标题和正文不能为空" };
  if (title.length > 80) return { ok: false, error: "标题不能超过 80 个字符" };
  if (!category) return { ok: false, error: "请选择文章分类" };

  const post = await addPost({ title, content, category });
  revalidatePath("/");
  revalidatePath(`/posts/${post.slug}`);
  updateTag("posts");
  return { ok: true, error: "" };
}

export async function editPost(formData: FormData) {
  const slug = String(formData.get("slug") || "");
  const title = String(formData.get("title") || "").trim();
  const content = String(formData.get("content") || "").trim();
  const category = String(formData.get("category") || "").trim();

  if (!title || !content) throw new Error("标题和正文不能为空");
  if (title.length > 80) throw new Error("标题不能超过 80 个字符");
  if (!category) throw new Error("请选择文章分类");

  const post = await updatePost(slug, { title, content, category });
  if (!post) throw new Error("文章不存在");

  revalidatePath("/");
  revalidatePath(`/posts/${slug}`);
  updateTag("posts");
  redirect("/");
}

export async function removePost(formData: FormData) {
  const slug = String(formData.get("slug") || "");
  if (!slug) throw new Error("缺少文章标识");

  await deletePost(slug);
  revalidatePath("/");
  revalidatePath(`/posts/${slug}`);
  updateTag("posts");
  redirect("/");
}
