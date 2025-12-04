"use client";

import { useBuilder } from "@/context/BuilderContext";
import { ElementType } from "@/types";
import {
  LayoutTemplate,
  PanelBottom,
  Square,
  Type,
  Images,
  Layers,
  Settings,
} from "lucide-react";

// element listesi
const elementList = [
  {
    type: "header" as ElementType,
    label: "Header",
    icon: LayoutTemplate,
    width: "100%",
    height: 80,
  },
  {
    type: "footer" as ElementType,
    label: "Footer",
    icon: PanelBottom,
    width: "100%",
    height: 60,
  },
  {
    type: "card" as ElementType,
    label: "Card",
    icon: Square,
    width: 300,
    height: 200,
  },
  {
    type: "text-content" as ElementType,
    label: "Text Content",
    icon: Type,
    width: 400,
    height: 100,
  },
  {
    type: "slider" as ElementType,
    label: "Slider",
    icon: Images,
    width: "100%",
    height: 400,
  },
];

export default function Sidebar() {
  const { elements, selectedId } = useBuilder();

  function handleDragStart(e: React.DragEvent, type: ElementType) {
    e.dataTransfer.setData("elementType", type);
  }

  const selectedElement = elements.find((el) => el.id === selectedId);

  return (
    <aside className="w-72 bg-gray-900 border-l border-gray-700 flex flex-col">
      <div className="p-4 border-b border-gray-800">
        <h2 className="text-white font-semibold flex items-center gap-2 text-xl">
          <Layers size={20} className="text-blue-400" />
          Element Listesi
        </h2>
      </div>

      <div className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-2">
          {elementList.map((item) => (
            <div
              key={item.type}
              draggable
              onDragStart={(e) => handleDragStart(e, item.type)}
              className="flex items-center gap-3 p-3 bg-gray-800 border border-gray-700 rounded-lg cursor-grab hover:bg-gray-700 transition-colors"
            >
              <div className="w-9 h-9 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <item.icon size={18} className="text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-white">{item.label}</p>
                <p className="text-xs text-slate-500">
                  {item.width} × {item.height}px
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedElement && (
        <div className="border-t border-gray-800 p-4">
          <h3 className="text-sm text-white font-semibold flex items-center gap-2 mb-3">
            <Settings size={14} />
            Özellikler
          </h3>

          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs text-slate-500">X</label>
                <div className="w-full mt-1 px-2 py-1.5 bg-gray-800 border border-gray-700 rounded text-sm text-slate-400">
                  {Math.round(selectedElement.position.x)}
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-500">Y</label>
                <div className="w-full mt-1 px-2 py-1.5 bg-gray-800 border border-gray-700 rounded text-sm text-slate-400">
                  {Math.round(selectedElement.position.y)}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs text-slate-500">Genişlik</label>
                <div className="w-full mt-1 px-2 py-1.5 bg-gray-800 border border-gray-700 rounded text-sm text-slate-400">
                  {typeof selectedElement.position.width === "number"
                    ? Math.round(selectedElement.position.width)
                    : selectedElement.position.width}
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-500">Yükseklik</label>
                <div className="w-full mt-1 px-2 py-1.5 bg-gray-800 border border-gray-700 rounded text-sm text-slate-400">
                  {typeof selectedElement.position.height === "number"
                    ? Math.round(selectedElement.position.height)
                    : selectedElement.position.height}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
