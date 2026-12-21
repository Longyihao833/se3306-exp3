"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto max-w-2xl rounded-3xl border border-red-200 bg-red-50 px-6 py-14 text-center" role="alert">
      <p className="font-mono text-xs tracking-[0.2em] text-red-700">SOMETHING WENT WRONG</p>
      <h1 className="mt-4 font-serif text-3xl font-bold text-red-900">文章加载失败</h1>
      <p className="mt-3 text-sm leading-6 text-red-700">服务端暂时无法提供这篇文章，请重试或返回首页。</p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 min-h-11 cursor-pointer rounded-full bg-red-700 px-6 py-3 text-sm font-semibold text-white hover:bg-red-800"
      >
        重试
      </button>
    </div>
  );
}
