"use client"

import { FooterContent } from "@/types"

export default function FooterElement({ content }: { content: FooterContent }) {
  return (
    <footer className="w-full h-full bg-slate-900 flex items-center justify-between px-6 border-t border-slate-700">
      <span className="text-slate-400 text-sm">{content.copyright}</span>
      <div className="flex gap-4 text-slate-400 text-sm">
        <span className="hover:text-white cursor-pointer">Gizlilik</span>
        <span className="hover:text-white cursor-pointer">Şartlar</span>
      </div>
    </footer>
  )
}
