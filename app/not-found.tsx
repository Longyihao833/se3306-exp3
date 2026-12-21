import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl rounded-3xl border border-line bg-paper px-6 py-16 text-center paper-shadow sm:py-20">
      <p className="font-mono text-sm tracking-[0.25em] text-brand">404 / NOT FOUND</p>
      <h1 className="mt-5 font-serif text-4xl font-bold">这一页暂时不存在</h1>
      <p className="mx-auto mt-4 max-w-md leading-7 text-muted">链接可能已经改变，或者文章已被删除。回首页继续看看其他内容吧。</p>
      <Link href="/" className="mt-8 inline-flex min-h-11 items-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark">
        返回首页 <span className="ml-2" aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
