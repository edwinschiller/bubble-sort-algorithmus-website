'use client';

import { useEffect, useState } from "react";
import LessonFlow from "./components/LessonFlow";
import ExerciseQuiz from "./components/ExerciseQuiz";
import { BookOpen, ClipboardList } from "lucide-react";

type TabId = "lesson" | "exercises";

const TABS: { id: TabId; label: string }[] = [
  { id: "lesson", label: "Lernpfad" },
  { id: "exercises", label: "Übungen" },
];

const ACTIVE_TAB_STORAGE_KEY = "bubble-sort-active-tab";

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>(() => {
    if (typeof window === "undefined") return "lesson";
    const stored = window.localStorage.getItem(ACTIVE_TAB_STORAGE_KEY);
    return stored === "exercises" ? "exercises" : "lesson";
  });

  useEffect(() => {
    window.localStorage.setItem(ACTIVE_TAB_STORAGE_KEY, activeTab);
  }, [activeTab]);

  return (
    <div className="app-theme min-h-screen">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-8">
        <header className="flex flex-col gap-2 border-b border-cyan-400/40 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-cyan-300 sm:text-4xl">
              Bubble Sort – Sortieralgorithmus
            </h1>
            <p className="mt-1 text-base text-slate-200/85">
              Lernseite für den Informatikunterricht (Klasse 11)
            </p>
          </div>
          <p className="mt-2 max-w-md text-sm text-slate-300 sm:mt-0">
            Alles Wichtige ist im Lernpfad gebündelt: Erklärung, Visualisierung, Pseudocode und
            Laufzeit. Übe danach direkt im Bereich Übungen.
          </p>
        </header>

        <main className="retro-shell mt-6 flex flex-1 flex-col gap-4 p-4 md:p-6">
          <nav className="flex flex-wrap gap-3 border-b border-cyan-400/30 pb-3">
            {TABS.map((tab) => {
              const isActive = tab.id === activeTab;
              const Icon = tab.id === "lesson" ? BookOpen : ClipboardList;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={[
                    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-base font-medium transition-colors",
                    isActive
                      ? "border-cyan-300 bg-cyan-400 text-slate-950 shadow-sm"
                      : "border-cyan-400/40 bg-black/40 text-slate-200 hover:bg-cyan-400/10",
                  ].join(" ")}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <section className="mt-1 flex-1">
            <div className={activeTab === "lesson" ? "block" : "hidden"}>
              <LessonFlow onGoToExercises={() => setActiveTab("exercises")} />
            </div>
            <div className={activeTab === "exercises" ? "block" : "hidden"}>
              <ExerciseQuiz />
            </div>
          </section>
        </main>

        <footer className="mt-4 text-sm text-slate-300/70">
          Entwickelt als Lernmaterial für den Informatikunterricht. 
        </footer>
      </div>
    </div>
  );
}

