import { useState } from "react";
import { Link } from "react-router-dom";
 // 任意（Tailwind を使わない場合）

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-slate-900 text-white sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* サイトタイトル */}
          <Link to="/" className="flex items-center gap-3 no-underline">
            <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center font-bold">
              P
            </span>
            <div className="leading-tight">
              <div className="text-sm font-semibold">ポケモン英語変換サイト</div>
              <div className="text-xs text-slate-300"></div>
            </div>
          </Link>

          {/* デスクトップナビ */}
          <nav className="hidden sm:flex items-center gap-3" aria-label="メインナビゲーション">
            <Link
              to="/"
              className="px-3 py-2 rounded-md text-sm font-medium border border-white/20 hover:bg-white/5"
            >
              ホーム
            </Link>
            <a
              href="/about"
              className="px-3 py-2 rounded-md text-sm font-semibold bg-cyan-400 text-slate-900 hover:brightness-95"
            >
              About
            </a>
          </nav>

          {/* モバイルメニュー開閉ボタン */}
          <button
            onClick={() => setOpen(!open)}
            className="sm:hidden inline-flex items-center justify-center p-2 rounded-md focus:ring-2 focus:ring-cyan-300"
            aria-expanded={open}
            aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          >
            <svg
              className="h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* モバイルメニュー */}
      {open && (
        <div className="sm:hidden px-4 pt-2 pb-4 space-y-1">
          <a
            href="/login"
            className="block px-3 py-2 rounded-md text-base font-medium border border-white/10"
          >
            ログイン
          </a>
          <a
            href="/signup"
            className="block px-3 py-2 rounded-md text-base font-semibold bg-cyan-400 text-slate-900"
          >
            新規登録
          </a>
        </div>
      )}
    </header>
  );
}
