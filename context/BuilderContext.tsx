"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { CanvasElement, Project, CanvasSettings } from "@/types";

interface BuilderContextType {
  project: Project | null;
  setProject: (p: Project) => void;
  elements: CanvasElement[];
  setElements: (els: CanvasElement[]) => void;
  selectedId: string | null;
  setSelectedId: (id: string | null) => void;
  canvasSettings: CanvasSettings;
  setCanvasSettings: (s: CanvasSettings) => void;
}

const BuilderContext = createContext<BuilderContextType | null>(null);

const defaultSettings: CanvasSettings = {
  width: 1200,
  height: 800,
  gridSize: 10,
  showGrid: true,
  snapToGrid: true,
};

export function BuilderProvider({ children }: { children: ReactNode }) {
  const [project, setProject] = useState<Project | null>(null);
  const [elements, setElements] = useState<CanvasElement[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [canvasSettings, setCanvasSettings] =
    useState<CanvasSettings>(defaultSettings);

  return (
    <BuilderContext.Provider
      value={{
        project,
        setProject,
        elements,
        setElements,
        selectedId,
        setSelectedId,
        canvasSettings,
        setCanvasSettings,
      }}
    >
      {children}
    </BuilderContext.Provider>
  );
}

export function useBuilder() {
  const ctx = useContext(BuilderContext);
  if (!ctx) throw new Error("Context bulunamadi");
  return ctx;
}
