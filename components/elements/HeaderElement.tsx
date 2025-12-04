"use client";

import { HeaderContent } from "@/types";

export default function HeaderElement({ content }: { content: HeaderContent }) {
  return (
    <header className="w-full h-full bg-slate-800 flex items-center px-6 border-b border-slate-600">
      <div className="flex items-center gap-3">
        <h1 className="text-white font-semibold">{content.text}</h1>
      </div>
      <nav className="ml-auto flex gap-6 text-slate-300 text-sm">
        <span className="hover:text-white cursor-pointer">Anasayfa</span>
        <span className="hover:text-white cursor-pointer">Hakkımızda</span>
        <span className="hover:text-white cursor-pointer">İletişim</span>
      </nav>
    </header>
  );
}
