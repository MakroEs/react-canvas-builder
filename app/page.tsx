"use client";

import { useState } from "react";
import { BuilderProvider } from "@/context/BuilderContext";
import Canvas from "@/components/Canvas";
import Sidebar from "@/components/Sidebar";
import { Project } from "@/types";
import { ChevronLeft } from "lucide-react";

export default function Home() {
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [project, setProject] = useState<Project | null>(null);

  function startProject() {
    const newProject: Project = {
      name: projectName || "Yeni Proje",
      version: "1.0",
      created: new Date().toISOString(),
      lastModified: new Date().toISOString(),
    };

    setProject(newProject);
    setIsBuilderOpen(true);
  }

  function goBack() {
    setProjectName("");
    setIsBuilderOpen(false);
    setProject(null);
  }

  if (isBuilderOpen) {
    return (
      <BuilderProvider>
        <div className="flex min-h-screen bg-zinc-950">
          <button
            onClick={goBack}
            className="fixed top-4 left-4 z-50 flex items-center gap-2 px-3 py-2 bg-zinc-800 text-slate-300 rounded-lg hover:bg-zinc-700"
          >
            <ChevronLeft size={18} />
            Çıkış
          </button>

          <Canvas project={project} />
          <Sidebar />
        </div>
      </BuilderProvider>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950">
      <div className="absolute inset-0 opacity-30 bg-linear-to-br from-blue-400 to-purple-700 " />

      <div className="relative z-10 flex flex-col items-center gap-8 p-8">
        <div className="flex items-center gap-3">
          <h1 className="text-4xl font-bold text-center text-white">
            Drag & Drop Page Builder
          </h1>
        </div>

        <div className="flex flex-col gap-4 w-full max-w-sm">
          <div>
            <label className="text-sm text-slate-400 block mb-2">
              Proje Adı
            </label>
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="Örn: Ana Sayfa Tasarımı"
              className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
              onKeyDown={(e) => e.key === "Enter" && startProject()}
            />
          </div>

          <button
            onClick={startProject}
            className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-colors"
          >
            {"Proje Oluştur"}
          </button>
        </div>
      </div>
    </div>
  );
}
