export default async function Comments() {
  await new Promise((resolve) => setTimeout(resolve, 1200));

  return (
    <div className="rounded-2xl border border-line bg-paper p-5 text-sm text-muted">
      <p className="font-medium text-foreground">评论区</p>
      <p className="mt-2">评论功能将在后续扩展中实现，这里演示 Suspense 的独立加载。</p>
    </div>
  );
}
