import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import Providers from "./Providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // 部署时设置 NEXT_PUBLIC_SITE_URL 为正式域名；本地默认 localhost
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "我的博客 | Next.js 全栈博客",
    template: "%s | 我的博客",
  },
  description: "记录前端学习、技术思考与校园生活的 Next.js 全栈博客。",
  openGraph: {
    title: "我的博客",
    description: "记录前端学习、技术思考与校园生活。",
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only z-50 bg-brand px-4 py-2 text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
        >
          跳到正文
        </a>
        <header className="sticky top-0 z-40 border-b border-line bg-background/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <Link href="/" className="group flex items-center gap-3" aria-label="我的博客首页">
              <span className="grid size-10 place-items-center rounded-xl bg-brand font-serif text-xl font-bold text-white transition-transform group-hover:-rotate-3">
                博
              </span>
              <span>
                <span className="block font-serif text-lg font-bold tracking-wide">我的博客</span>
                <span className="block font-mono text-[10px] tracking-[0.2em] text-muted">NEXT.JS NOTES</span>
              </span>
            </Link>
            <nav className="flex w-full items-center justify-between gap-1 text-sm font-medium sm:w-auto sm:justify-start" aria-label="主导航">
              <Link className="rounded-full px-3 py-2 transition-colors hover:bg-paper hover:text-brand" href="/">
                首页
              </Link>
              <Link className="rounded-full px-3 py-2 transition-colors hover:bg-paper hover:text-brand" href="/about">
                关于
              </Link>
              <Link
                className="ml-1 rounded-full bg-brand px-4 py-2.5 text-white shadow-sm transition-colors hover:bg-brand-dark"
                href="/new"
              >
                写文章 <span aria-hidden="true">↗</span>
              </Link>
            </nav>
          </div>
        </header>
        <Providers>
          <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
            {children}
          </main>
        </Providers>
        <footer className="border-t border-line">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p>© 2026 我的博客 · 把学习写成文章</p>
            <p className="font-mono tracking-wide">APP ROUTER / SERVER ACTIONS</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
