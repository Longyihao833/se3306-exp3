export default function Loading() {
  return (
    <div className="mx-auto max-w-4xl animate-pulse" aria-label="文章加载中">
      <div className="h-5 w-28 rounded bg-line" />
      <div className="mt-5 rounded-3xl border border-line bg-paper p-6 sm:p-10">
        <div className="h-6 w-20 rounded-full bg-line" />
        <div className="mt-7 h-12 w-4/5 rounded bg-line" />
        <div className="mt-4 h-4 w-36 rounded bg-line" />
        <div className="mt-12 space-y-4 border-t border-line pt-10">
          <div className="h-5 w-full rounded bg-line" />
          <div className="h-5 w-full rounded bg-line" />
          <div className="h-5 w-3/4 rounded bg-line" />
        </div>
      </div>
      <p className="sr-only" role="status">文章加载中，请稍候。</p>
    </div>
  );
}
