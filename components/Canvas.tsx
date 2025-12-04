"use client";

import { useRef, useEffect, useState } from "react";
import { useBuilder } from "@/context/BuilderContext";
import { CanvasElement, ElementType, Project } from "@/types";
import HeaderElement from "./elements/HeaderElement";
import FooterElement from "./elements/FooterElement";
import CardElement from "./elements/CardElement";
import TextContentElement from "./elements/TextContentElement";
import SliderElement from "./elements/SliderElement";
import { CloudAlert, Copy, Check, Grid3X3, Trash2 } from "lucide-react";

const defaultContents: Record<ElementType, any> = {
  header: { text: "Site Başlığı" },
  footer: { copyright: "© 2024 Test Builder" },
  card: {
    title: "Card Başlığı",
    description: "Card açıklaması buraya gelecek.",
    image: null,
  },
  "text-content": { text: "Metin içeriği buraya gelecek." },
  slider: { images: [] },
};

const defaultSizes: Record<
  ElementType,
  { width: number | string; height: number }
> = {
  header: { width: "100%", height: 80 },
  footer: { width: "100%", height: 60 },
  card: { width: 300, height: 200 },
  "text-content": { width: 400, height: 100 },
  slider: { width: "100%", height: 400 },
};

interface CanvasProps {
  project: Project | null;
}

export default function Canvas({ project }: CanvasProps) {
  const {
    elements,
    setElements,
    selectedId,
    setSelectedId,
    canvasSettings,
    setCanvasSettings,
    setProject,
  } = useBuilder();

  const canvasRef = useRef<HTMLDivElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isDraggingElement, setIsDraggingElement] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [resizeStart, setResizeStart] = useState({
    width: 0,
    height: 0,
    mouseX: 0,
    mouseY: 0,
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (project) setProject(project);
  }, [project, setProject]);

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragOver(false);

    const elementType = e.dataTransfer.getData("elementType") as ElementType;
    if (!elementType || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;

    if (canvasSettings.snapToGrid) {
      x = Math.round(x / canvasSettings.gridSize) * canvasSettings.gridSize;
      y = Math.round(y / canvasSettings.gridSize) * canvasSettings.gridSize;
    }

    const newElement: CanvasElement = {
      id: `${elementType}_${Date.now()}`,
      type: elementType,
      content: defaultContents[elementType],
      position: {
        x,
        y,
        width: defaultSizes[elementType].width,
        height: defaultSizes[elementType].height,
        zIndex: elements.length + 1,
      },
    };

    const newElements = [...elements, newElement];
    setElements(newElements);
  }

  function handleElementMouseDown(e: React.MouseEvent, elementId: string) {
    e.stopPropagation();
    setSelectedId(elementId);

    const element = elements.find((el) => el.id === elementId);
    if (!element) return;

    setIsDraggingElement(true);
    setDragOffset({
      x: e.clientX - element.position.x,
      y: e.clientY - element.position.y,
    });
  }

  function handleResizeMouseDown(e: React.MouseEvent, elementId: string) {
    e.stopPropagation();
    e.preventDefault();

    const element = elements.find((el) => el.id === elementId);
    if (!element) return;

    const width = getSize(element.position.width, canvasSettings.width);
    const height = getSize(element.position.height, canvasSettings.height);

    setIsResizing(true);
    setResizeStart({
      width,
      height,
      mouseX: e.clientX,
      mouseY: e.clientY,
    });
  }

  function handleMouseMove(e: React.MouseEvent) {
    if (isResizing && selectedId) {
      const deltaX = e.clientX - resizeStart.mouseX;
      const deltaY = e.clientY - resizeStart.mouseY;

      let newWidth = Math.max(50, resizeStart.width + deltaX);
      let newHeight = Math.max(50, resizeStart.height + deltaY);

      if (canvasSettings.snapToGrid) {
        newWidth =
          Math.round(newWidth / canvasSettings.gridSize) *
          canvasSettings.gridSize;
        newHeight =
          Math.round(newHeight / canvasSettings.gridSize) *
          canvasSettings.gridSize;
      }

      const updated = elements.map((el) => {
        if (el.id === selectedId) {
          return {
            ...el,
            position: { ...el.position, width: newWidth, height: newHeight },
          };
        }
        return el;
      });
      setElements(updated);
      return;
    }

    if (!isDraggingElement || !selectedId || !canvasRef.current) return;

    let newX = e.clientX - dragOffset.x;
    let newY = e.clientY - dragOffset.y;

    if (canvasSettings.snapToGrid) {
      newX =
        Math.round(newX / canvasSettings.gridSize) * canvasSettings.gridSize;
      newY =
        Math.round(newY / canvasSettings.gridSize) * canvasSettings.gridSize;
    }

    const updated = elements.map((el) => {
      if (el.id === selectedId) {
        return { ...el, position: { ...el.position, x: newX, y: newY } };
      }
      return el;
    });
    setElements(updated);
  }

  function handleMouseUp() {
    if (isDraggingElement || isResizing) {
      setIsDraggingElement(false);
      setIsResizing(false);
    }
  }

  function renderElement(element: CanvasElement) {
    switch (element.type) {
      case "header":
        return <HeaderElement content={element.content as any} />;
      case "footer":
        return <FooterElement content={element.content as any} />;
      case "card":
        return <CardElement content={element.content as any} />;
      case "text-content":
        return <TextContentElement content={element.content as any} />;
      case "slider":
        return <SliderElement content={element.content as any} />;
    }
  }

  function getSize(value: number | string, total: number) {
    if (typeof value === "number") return value;
    if (value === "100%") return total;
    return 300;
  }

  function getJsonData() {
    return {
      project,
      canvas: canvasSettings,
      elements,
      metadata: {
        totalElements: elements.length,
        exportDate: new Date().toISOString(),
      },
    };
  }

  function copyJson() {
    const jsonStr = JSON.stringify(getJsonData(), null, 2);
    navigator.clipboard.writeText(jsonStr);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Delete" && selectedId) {
        const newElements = elements.filter((el) => el.id !== selectedId);
        setElements(newElements);
        setSelectedId(null);
      }
      if (e.key === "Escape") {
        setSelectedId(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedId, elements]);

  return (
    <div className="flex-1 flex flex-col p-4 gap-4">
      <div className="flex items-center justify-end">
        <div className="flex items-center gap-1 bg-zinc-800 p-1 rounded-lg">
          <button
            onClick={() =>
              setCanvasSettings({
                ...canvasSettings,
                showGrid: !canvasSettings.showGrid,
              })
            }
            className={`p-2 rounded ${
              canvasSettings.showGrid
                ? "bg-blue-600 text-white"
                : "text-slate-400 hover:text-white"
            }`}
            title="Grid"
          >
            <Grid3X3 size={16} />
          </button>
          <button
            onClick={() =>
              setCanvasSettings({
                ...canvasSettings,
                snapToGrid: !canvasSettings.snapToGrid,
              })
            }
            className={`p-2 px-3 text-xs rounded ${
              canvasSettings.snapToGrid
                ? "bg-blue-600 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Snap
          </button>
          <span className="text-sm text-slate-500">
            Grid Boyutu:{" "}
            {canvasSettings.showGrid
              ? `${canvasSettings.gridSize}px`
              : "Kapalı"}
          </span>
          <div className="w-px h-6 bg-zinc-700 mx-1" />

          {selectedId && (
            <button
              onClick={() => {
                const newElements = elements.filter(
                  (el) => el.id !== selectedId
                );
                setElements(newElements);
                setSelectedId(null);
              }}
              className="p-2 text-red-400 hover:text-red-300"
              title="Sil"
            >
              <Trash2 size={18} />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center bg-zinc-900 rounded-xl p-8 overflow-auto">
        <div
          ref={canvasRef}
          className={`relative bg-slate-800 rounded-lg shadow-2xl ${
            isDragOver ? "ring-4 ring-blue-500/50" : ""
          }`}
          style={{
            width: canvasSettings.width,
            height: canvasSettings.height,
            minWidth: canvasSettings.width,
            minHeight: canvasSettings.height,
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onClick={() => setSelectedId(null)}
        >
          {canvasSettings.showGrid && (
            <svg
              className="absolute inset-0 pointer-events-none"
              width="100%"
              height="100%"
            >
              <defs>
                <pattern
                  id="grid"
                  width={canvasSettings.gridSize}
                  height={canvasSettings.gridSize}
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d={`M ${canvasSettings.gridSize} 0 L 0 0 0 ${canvasSettings.gridSize}`}
                    fill="none"
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="0.5"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          )}

          {elements.map((element) => {
            const isSelected = selectedId === element.id;
            const width = getSize(element.position.width, canvasSettings.width);
            const height = getSize(
              element.position.height,
              canvasSettings.height
            );

            return (
              <div
                key={element.id}
                className={`absolute rounded-lg overflow-visible ${
                  isSelected ? "ring-2 ring-blue-500" : ""
                } ${
                  isDraggingElement && isSelected
                    ? "cursor-grabbing"
                    : "cursor-grab"
                }`}
                style={{
                  left: element.position.x,
                  top: element.position.y,
                  width,
                  height,
                  zIndex: element.position.zIndex,
                }}
                onMouseDown={(e) => handleElementMouseDown(e, element.id)}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="w-full h-full overflow-hidden rounded-lg">
                  {renderElement(element)}
                </div>

                {isSelected && (
                  <>
                    <div className="absolute -top-6 left-0 px-2 py-0.5 bg-blue-500 text-white text-xs rounded-t">
                      {element.type}
                    </div>

                    <div
                      className="absolute -bottom-2 -right-2 w-4 h-4 bg-blue-500 border-2 border-white rounded-sm cursor-se-resize hover:bg-blue-600 z-50"
                      onMouseDown={(e) => handleResizeMouseDown(e, element.id)}
                    />
                  </>
                )}
              </div>
            );
          })}

          {elements.length === 0 && !isDragOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500">
              <div className="w-16 h-16 mb-4 rounded-full bg-slate-700/50 flex items-center justify-center text-2xl">
                <CloudAlert size={32} />
              </div>
              <p className="text-lg">Canvas Boş</p>
            </div>
          )}

          {isDragOver && (
            <div className="absolute inset-0 bg-blue-500/10 border-2 border-dashed border-blue-500/50 rounded-lg flex items-center justify-center pointer-events-none">
              <div className="px-4 py-2  text-white rounded-lg">
                Buraya sürükleyip bırakın
              </div>
            </div>
          )}
        </div>
      </div>

      {/* JSON Output */}
      <div className="bg-zinc-900 rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-slate-400">JSON Çıktısı</span>
          <button
            onClick={copyJson}
            className="flex items-center gap-1 px-3 py-1 bg-zinc-800 hover:bg-zinc-700 text-slate-300 text-sm rounded transition-colors"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? "Kopyalandı" : "Kopyala"}
          </button>
        </div>
        <pre className="bg-zinc-950 p-4 rounded-lg text-xs text-slate-300 overflow-auto max-h-48 font-mono">
          {JSON.stringify(getJsonData(), null, 2)}
        </pre>
      </div>
    </div>
  );
}
