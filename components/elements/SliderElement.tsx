"use client";

import { useState, useEffect } from "react";
import { SliderContent } from "@/types";
import { ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";

export default function SliderElement({ content }: { content: SliderContent }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (content.images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % content.images.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [content.images.length]);

  if (content.images.length === 0) {
    return (
      <div className="w-full h-full bg-slate-700 rounded-xl flex flex-col items-center justify-center gap-4">
        <ImageIcon size={48} className="text-slate-500" />
        <span className="text-slate-400">Slider</span>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative overflow-hidden rounded-xl bg-slate-800">
      <div
        className="flex h-full transition-transform duration-500"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {content.images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt=""
            className="w-full h-full object-cover flex-shrink-0"
          />
        ))}
      </div>

      {content.images.length > 1 && (
        <>
          <button
            onClick={() =>
              setCurrent((prev) =>
                prev === 0 ? content.images.length - 1 : prev - 1
              )
            }
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() =>
              setCurrent((prev) => (prev + 1) % content.images.length)
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}

      {content.images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {content.images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full ${
                i === current ? "bg-white" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
