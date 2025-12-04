"use client";

import { TextContent } from "@/types";

export default function TextContentElement({
  content,
}: {
  content: TextContent;
}) {
  return (
    <div className="w-full h-full bg-white rounded-lg p-4 shadow-sm border border-slate-200">
      <p className="text-slate-600 text-sm">{content.text}</p>
    </div>
  );
}
