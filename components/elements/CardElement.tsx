"use client";

import { CardContent } from "@/types";
import { ImageIcon } from "lucide-react";

export default function CardElement({ content }: { content: CardContent }) {
  return (
    <div className="w-full h-full bg-white rounded-xl shadow-lg overflow-hidden flex flex-col">
      <div className="flex-1 bg-slate-100 flex items-center justify-center">
        {content.image ? (
          <img
            src={content.image}
            alt={content.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-slate-400 flex flex-col items-center gap-2">
            <ImageIcon size={32} />
            <span className="text-xs">Görsel Yok</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-slate-800 mb-1">{content.title}</h3>
        <p className="text-slate-500 text-sm">{content.description}</p>
      </div>
    </div>
  );
}
