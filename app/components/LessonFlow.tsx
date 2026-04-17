'use client';

import { useEffect, useMemo, useState } from "react";
import BubbleSortPlayground from "./BubbleSortController";
import { Download, Flag, Sparkles } from "lucide-react";

type LessonStepId =
  | "intro"
  | "lernziele"
  | "grundprinzip"
  | "schrittFuerSchritt"
  | "visualisierung"
  | "pseudocode"
  | "quellcode"
  | "allgemein"
  | "laufzeit"
  | "vorteile"
  | "anwendungsbezug";

interface LessonStepMeta {
  id: LessonStepId;
  title: string;
  subtitle: string;
  kind: "info" | "visual";
}

const LESSON_STEPS: LessonStepMeta[] = [
  {
    id: "intro",
    title: "Bubble Sort – Sortieralgorithmus",
    subtitle: "Was ist ein Sortieralgorithmus? Und warum sortiert man überhaupt?",
    kind: "info",
  },
  {
    id: "lernziele",
    title: "Lernziele und Begriffe",
    subtitle: "Was du nach dem Lernpfad sicher können solltest.",
    kind: "info",
  },
  {
    id: "grundprinzip",
    title: "Grundprinzip: Nachbarn vergleichen",
    subtitle: "Vergleichen, tauschen – bis die Liste sortiert ist.",
    kind: "info",
  },
  {
    id: "schrittFuerSchritt",
    title: "Schritt-für-Schritt: Beispiel anschauen",
    subtitle: "Durchläufe an ` [5, 3, 8, 4] ` (ohne Code, aber mit Zuständen).",
    kind: "info",
  },
  {
    id: "visualisierung",
    title: "Visualisierung: Vergleiche & Tausche sehen",
    subtitle: "Steuere den Ablauf wie in einer kleinen App.",
    kind: "info",
  },
  {
    id: "pseudocode",
    title: "Pseudocode: Struktur ohne Programmiersprache",
    subtitle: "Die Logik als klarer Ablauf in einfachen Schritten.",
    kind: "info",
  },
  {
    id: "quellcode",
    title: "Quellcode + Erklärung",
    subtitle: "Schleifen, Vergleiche, Tausch – in einfachen Worten.",
    kind: "info",
  },
  {
    id: "allgemein",
    title: "Wie funktioniert der Algorithmus allgemein?",
    subtitle: "Mehrere Durchläufe – und warum ein Abbruch möglich ist.",
    kind: "info",
  },
  {
    id: "laufzeit",
    title: "Laufzeit & Effizienz",
    subtitle: "Best Case `O(n)` – Worst Case `O(n²)` (ohne komplizierte Mathematik).",
    kind: "info",
  },
  {
    id: "vorteile",
    title: "Vorteile und Nachteile",
    subtitle: "Einfach zu lernen, aber oft ineffizient.",
    kind: "info",
  },
  {
    id: "anwendungsbezug",
    title: "Anwendungsbezug",
    subtitle: "Wo Sortieren gebraucht wird – und warum Bubble Sort meistens nur zum Lernen da ist.",
    kind: "info",
  },
];

const PYTHON_DOWNLOAD_FILE_NAME = "bubble_sort.py";

const PYTHON_BUBBLE_SORT_SOURCE = `
from typing import List
import time


def bubble_sort(values: List[int]) -> List[int]:
    arr = values.copy()

    for i in range(len(arr) - 1):
        swapped = False

        # Durchlauf durch die Liste
        for index in range(len(arr) - 1 - i):
            # Vergleich der benachbarten Elemente
            if arr[index] > arr[index + 1]:
                # Tausch der benachbarten Elemente
                arr[index], arr[index + 1] = arr[index + 1], arr[index]
                swapped = True
            time.sleep(1) # Pause einer Sekunde für angenehmere Visualisierung
            print(arr) # Ausgabe des aktuellen Zustands der Liste

        if not swapped:
            # Liste ist bereits sortiert
            break

    return arr


if __name__ == "__main__":
    demo_values = [5, 3, 8, 4]
    print("Unsortiert:", demo_values)
    print("Sortiert:  ", bubble_sort(demo_values))
`;

interface LessonFlowProps {
  onGoToExercises?: () => void;
}

const LESSON_FLOW_STORAGE_KEY = "bubble-sort-lesson-flow";

export default function LessonFlow({ onGoToExercises }: LessonFlowProps) {
  const [started, setStarted] = useState(() => {
    if (typeof window === "undefined") return false;
    const raw = window.localStorage.getItem(LESSON_FLOW_STORAGE_KEY);
    if (!raw) return false;
    try {
      const parsed = JSON.parse(raw) as { started?: boolean };
      return Boolean(parsed.started);
    } catch {
      return false;
    }
  });
  const [stepIndex, setStepIndex] = useState(() => {
    if (typeof window === "undefined") return 0;
    const raw = window.localStorage.getItem(LESSON_FLOW_STORAGE_KEY);
    if (!raw) return 0;
    try {
      const parsed = JSON.parse(raw) as { stepIndex?: number };
      if (typeof parsed.stepIndex !== "number") return 0;
      return Math.min(Math.max(parsed.stepIndex, 0), LESSON_STEPS.length - 1);
    } catch {
      return 0;
    }
  });

  const totalSteps = LESSON_STEPS.length;
  const currentStep = LESSON_STEPS[stepIndex];
  const progressPercent = useMemo(
    () => ((stepIndex + 1) / totalSteps) * 100,
    [stepIndex, totalSteps],
  );

  useEffect(() => {
    window.localStorage.setItem(
      LESSON_FLOW_STORAGE_KEY,
      JSON.stringify({ started, stepIndex }),
    );
  }, [started, stepIndex]);

  const handleStart = () => {
    setStarted(true);
    setStepIndex(0);
  };

  const handleNext = () => {
    if (isLast) {
      onGoToExercises?.();
      return;
    }
    setStepIndex((prev) => Math.min(prev + 1, totalSteps - 1));
  };

  const handlePrev = () => {
    setStepIndex((prev) => Math.max(prev - 1, 0));
  };

  if (!started) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="max-w-xl space-y-4 rounded-2xl border border-cyan-400/60 bg-black/70 p-6 text-sm text-slate-100 shadow-[0_0_25px_rgba(99,102,241,0.35)]">
          <h2 className="inline-flex items-center gap-2 text-2xl font-semibold tracking-tight text-cyan-300">
            <Sparkles className="h-5 w-5" />
            Starte deine Bubble-Sort-Mission
          </h2>
          <p>
            In dieser geführten Lektion lernst du Bubble Sort in kleinen,
            leicht verdaulichen Schritten kennen – ähnlich wie in einer
            Sprachlern-App.
          </p>
          <ul className="list-disc space-y-1 pl-5 text-slate-100">
            <li>Kurze Info-Happen statt langer Textwände.</li>
            <li>Interaktive Visualisierung mit animierten Balken.</li>
            <li>Am Ende mehrere Übungen mit direkt sichtbarem Fortschritt.</li>
          </ul>
          <p className="text-sm text-cyan-300/70">
            Du kannst die Erklärungen jederzeit überspringen und direkt zu den
            Übungen springen.
          </p>
          <div className="flex flex-wrap justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={handleStart}
              className="inline-flex items-center rounded-full bg-cyan-400 px-5 py-2 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-cyan-300"
            >
              Lektion starten
            </button>
            {/* <button
              type="button"
              onClick={goToVisualization}
              className="inline-flex items-center rounded-full border border-cyan-400/60 bg-black/60 px-4 py-1.5 text-sm font-medium text-slate-100 transition hover:bg-cyan-400/20"
            >
              Direkt zur Visualisierung
            </button> */}
          </div>
        </div>
      </div>
    );
  }

  const isFirst = stepIndex === 0;
  const isLast = stepIndex === totalSteps - 1;

  return (
    <div className="flex h-full flex-col gap-4">
      <header className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cyan-400/60 bg-black/70 px-4 py-3 text-sm text-slate-100 shadow-[0_0_20px_rgba(99,102,241,0.25)]">
        <div className="space-y-1">
          <p className="inline-flex items-center gap-2 font-semibold text-cyan-300">
            <Flag className="h-4 w-4" />
            Lernpfad: Bubble Sort
          </p>
          <p className="text-[11px] text-cyan-300/80">
            Schritt {stepIndex + 1} von {totalSteps} · aktuelles Ziel:{" "}
            <span className="font-medium text-cyan-200">
              {currentStep.title}
            </span>
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-[11px] text-cyan-300/80">Fortschritt</span>
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-32 overflow-hidden rounded-full bg-cyan-500/20">
                <div
                  className="h-full rounded-full bg-cyan-400 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="text-[11px] text-cyan-200">
                {Math.round(progressPercent)}%
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 rounded-2xl border border-cyan-400/60 bg-black/70 p-4 text-sm text-slate-100">
        <LessonStepView
          meta={currentStep}
          onPrev={handlePrev}
          onNext={handleNext}
          isFirst={isFirst}
          isLast={isLast}
        />
      </main>
    </div>
  );
}

interface LessonStepViewProps {
  meta: LessonStepMeta;
  onPrev: () => void;
  onNext: () => void;
  isFirst: boolean;
  isLast: boolean;
}

function LessonStepView({
  meta,
  onPrev,
  onNext,
  isFirst,
  isLast,
}: LessonStepViewProps) {
  return (
    <div className="flex h-full flex-col gap-4">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold tracking-tight text-slate-50">
          {meta.title}
        </h2>
        <p className="text-sm text-slate-400">{meta.subtitle}</p>
      </div>

      <div className="flex-1">
        {meta.id === "intro" && <IntroStep />}
        {meta.id === "lernziele" && <LernzieleStep />}
        {meta.id === "grundprinzip" && <GrundprinzipStep />}
        {meta.id === "schrittFuerSchritt" && <SchrittFuerSchrittStep />}
        {meta.id === "visualisierung" && (
          <TryVisualizationStep hint="Bitte wähle oben: Beispiel [5, 3, 8, 4]." />
        )}
        {meta.id === "pseudocode" && <PseudocodeStep />}
        {meta.id === "quellcode" && <QuellcodeStep />}
        {meta.id === "allgemein" && <AllgemeinStep />}
        {meta.id === "laufzeit" && <LaufzeitStep />}
        {meta.id === "vorteile" && <VorteileStep />}
        {meta.id === "anwendungsbezug" && <AnwendungsbezugStep />}
      </div>

      <div className="flex items-center justify-between pt-2 text-sm">
        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst}
          className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 font-medium text-slate-100 disabled:cursor-not-allowed disabled:opacity-40 hover:bg-slate-800"
        >
          Zurück
        </button>
        <button
          type="button"
          onClick={onNext}
          className="rounded-full bg-cyan-500 px-4 py-1.5 text-sm font-semibold text-slate-50 hover:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLast ? "Zu den Übungen" : "Weiter"}
        </button>
      </div>
    </div>
  );
}

function IntroStep() {
  return (
    <div className="space-y-3 text-sm">
      <p>
        Ein <span className="font-semibold">Sortieralgorithmus</span> ordnet Daten um – zum
        Beispiel Zahlen von klein nach groß. Das brauchst du überall, wo Dinge nach einer
        Regel sortiert werden sollen.
      </p>
      <p>
        Warum ist Sortieren wichtig? Beispiele: Suchmaschinen zeigen Treffer sortiert an, Apps
        sortieren Kontaktlisten oder Listen nach Datum, und Datenbanken müssen Ergebnisse
        häufig geordnet liefern.
      </p>
      <p>
        <span className="font-semibold text-cyan-300">Bubble Sort</span> ist einer der einfachsten
        Algorithmen, den man zum Lernen gut verstehen kann: Er vergleicht Nachbarn und tauscht,
        wenn sie in falscher Reihenfolge sind.
      </p>
      <p>
        Stell es dir wie das Sortieren von Spielkarten vor: Du gehst wiederholt von links nach rechts
        und tauschst Karten, die falsch herum stehen.
      </p>
      <div className="rounded-xl border border-cyan-400/30 bg-black/30 p-3 text-sm text-slate-100">
        <p className="text-sm uppercase tracking-wide text-cyan-300/80">
          Mini-Beispiel (nur zum Anfangen)
        </p>
        <p className="mt-1">
          Start: <span className="font-mono text-cyan-300">[5, 1, 4, 2]</span> → Ziel:
          <span className="font-mono text-emerald-300"> [1, 2, 4, 5]</span>.
        </p>
      </div>
    </div>
  );
}

function LernzieleStep() {
  return (
    <div className="space-y-3 text-sm">
      <p>Nach diesem Lernpfad solltest du Folgendes sicher beherrschen:</p>
      <ul className="list-disc space-y-1 pl-5">
        <li>Du kannst den Ablauf von Bubble Sort in eigenen Worten erklären.</li>
        <li>Du erkennst, welche Nachbarn als Nächstes verglichen werden.</li>
        <li>Du verstehst, wann getauscht wird und wann nicht.</li>
        <li>Du kennst Best Case <span className="font-mono">O(n)</span> und Worst Case <span className="font-mono">O(n²)</span>.</li>
      </ul>
      <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3">
        <p className="text-sm uppercase tracking-wide text-slate-400">Wichtige Begriffe</p>
        <dl className="mt-2 space-y-1">
          <div>
            <dt className="font-semibold text-slate-100">Iteration</dt>
            <dd className="text-slate-300">Ein kompletter Durchlauf durch die innere Schleife.</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-100">Vergleich</dt>
            <dd className="text-slate-300">Prüfen, ob links größer als rechts ist.</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-100">Tausch</dt>
            <dd className="text-slate-300">Zwei benachbarte Elemente wechseln ihre Position.</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

function AnwendungsbezugStep() {
  return (
    <div className="space-y-3 text-sm">
      <p>Sortieren begegnet dir an vielen Stellen im Alltag, zum Beispiel:</p>
      <ul className="list-disc space-y-1 pl-5">
        <li>Musik- oder Videolisten nach Datum oder Beliebtheit sortiert.</li>
        <li>Kontaktlisten im Handy alphabetisch geordnet.</li>
        <li>Suchergebnisse, die nach Relevanz sortiert werden.</li>
      </ul>
      <p>
        Bubble Sort wird meist <span className="font-semibold">nur zum Lernen</span> verwendet.
        In echten Programmen nimmt man normalerweise schnellere Sortierverfahren – aber Bubble
        Sort hilft dir, das Grundprinzip sehr gut zu verstehen.
      </p>
    </div>
  );
}

function GrundprinzipStep() {
  return (
    <div className="space-y-3 text-sm">
      <p>
        Bubble Sort läuft immer wieder durch die Liste und schaut sich dabei zwei <span className="font-semibold">benachbarte</span> Elemente an.
      </p>
      <p>
        Wenn das linke Element <span className="font-semibold">größer</span> ist als das rechte,
        werden die beiden <span className="font-semibold">getauscht</span>.
      </p>
      <p>
        So „blubbern“ die größeren Werte nach und nach nach <span className="font-semibold">rechts</span> –
        am Ende eines Durchlaufs steht das größte noch unsortierte Element an der richtigen Stelle.
      </p>
      <p>
        Dieses Wiederholen passiert, bis kein Tausch mehr nötig ist.
      </p>
    </div>
  );
}

function SchrittFuerSchrittStep() {
  type CompareMoment = {
    pass: number;
    compareIndices: [number, number];
    before: number[];
    after: number[];
    swap: boolean;
  };

  const moments: CompareMoment[] = [
    { pass: 1, compareIndices: [0, 1], before: [5, 3, 8, 4], after: [3, 5, 8, 4], swap: true },
    { pass: 1, compareIndices: [1, 2], before: [3, 5, 8, 4], after: [3, 5, 8, 4], swap: false },
    { pass: 1, compareIndices: [2, 3], before: [3, 5, 8, 4], after: [3, 5, 4, 8], swap: true },
    { pass: 2, compareIndices: [0, 1], before: [3, 5, 4, 8], after: [3, 5, 4, 8], swap: false },
    { pass: 2, compareIndices: [1, 2], before: [3, 5, 4, 8], after: [3, 4, 5, 8], swap: true },
    { pass: 2, compareIndices: [2, 3], before: [3, 4, 5, 8], after: [3, 4, 5, 8], swap: false },
    { pass: 3, compareIndices: [0, 1], before: [3, 4, 5, 8], after: [3, 4, 5, 8], swap: false },
    { pass: 3, compareIndices: [1, 2], before: [3, 4, 5, 8], after: [3, 4, 5, 8], swap: false },
    { pass: 3, compareIndices: [2, 3], before: [3, 4, 5, 8], after: [3, 4, 5, 8], swap: false },
  ];

  const renderArray = (values: number[], highlight: Set<number>) => (
    <span className="font-mono text-slate-100">
      [
      {values.map((v, idx) => {
        const isHighlighted = highlight.has(idx);
        return (
          <span
            key={`${v}-${idx}`}
            className={
              isHighlighted
                ? "inline-block rounded bg-amber-400/20 px-1 text-amber-200"
                : "inline-block px-1 text-slate-200"
            }
          >
            {idx === 0 ? "" : ", "}
            {v}
          </span>
        );
      })}
      ]
    </span>
  );

  return (
    <div className="space-y-3 text-sm">
      <p>
        Wichtigster Teil: Bubble Sort vergleicht immer <span className="font-semibold">benachbarte</span> Elemente
        und tauscht, wenn links größer ist. Klicke &quot;Weiter&quot; für die Visualisierung.
      </p>

      <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
        <p className="text-sm uppercase tracking-wide text-slate-400">
          Beispiel-Liste
        </p>
        <p className="mt-1 font-mono text-cyan-300">[5, 3, 8, 4]</p>
      </div>

      <div className="space-y-3">
        {[1, 2, 3].map((pass) => {
          const passMoments = moments.filter((m) => m.pass === pass);
          const passAfter = passMoments[passMoments.length - 1]?.after ?? passMoments[0]!.before;
          return (
            <div key={pass} className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/40 p-3">
              <h3 className="text-sm font-semibold text-slate-50">Durchlauf {pass}</h3>
              {passMoments.map((m, idx) => {
                const highlight = new Set<number>(m.compareIndices);
                const [li, ri] = m.compareIndices;
                return (
                  <div key={`${pass}-${idx}`} className="space-y-1 rounded-lg border border-slate-900/60 bg-black/20 p-2">
                    <p className="text-sm text-slate-300">
                      Vergleich Position {li} ({m.before[li]}) ↔ {ri} ({m.before[ri]}):{' '}
                      {m.swap ? (
                        <span className="font-semibold text-rose-300">Tausch</span>
                      ) : (
                        <span className="font-semibold text-emerald-300">kein Tausch</span>
                      )}
                    </p>
                    <p className="text-sm text-slate-300">
                      Zustand vor dem Vergleich: {renderArray(m.before, highlight)}
                    </p>
                    <p className="text-sm text-slate-300">
                      Zustand danach:{" "}
                      <span className="font-mono text-slate-100">
                        [{m.after.join(", ")}]
                      </span>
                    </p>
                  </div>
                );
              })}
              <p className="text-sm text-slate-400">
                Nach Durchlauf {pass} ist der größte noch unsortierte Wert an der richtigen Stelle.
                Aktueller Zustand: <span className="font-mono text-slate-200">{`[${passAfter.join(", ")}]`}</span>
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TryVisualizationStep({ hint }: { hint?: string }) {
  return (
    <div className="space-y-3 text-sm">
      {hint && (
        <div className="rounded-xl border border-sky-400/30 bg-cyan-500/10 p-2 text-sm text-sky-100">
          {hint}
        </div>
      )}
      <p>
        Spiele jetzt selbst mit der Visualisierung. Achte darauf, welche zwei Werte gerade
        verglichen sind – und wann ein Tausch passiert.
      </p>
      <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
        <BubbleSortPlayground initialPreset="teachingExample" />
      </div>
      <p className="text-sm text-slate-400">
        Tipp: Starte mit <span className="font-semibold">„Nächster Schritt“</span>, damit du jeden
        Vergleich nacheinander siehst.
      </p>
    </div>
  );
}

function PseudocodeStep() {
  return (
    <div className="space-y-3 text-sm">
      <p>
        Hier siehst du den Algorithmus als Pseudocode. So erkennst du die Logik, auch ohne eine
        konkrete Programmiersprache.
      </p>
      <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
          Pseudocode
        </h3>
        <pre className="mt-2 overflow-x-auto rounded-lg bg-slate-900 p-3 text-sm leading-relaxed text-slate-100">
{`wiederhole:
  swapped = false
  fuer i von 0 bis n - 2:
    wenn arr[i] > arr[i + 1]:
      tausche arr[i] und arr[i + 1]
      swapped = true
bis swapped == false`}
        </pre>
      </div>
      <p className="text-sm text-slate-400">
        Sobald in einem kompletten Durchlauf kein Tausch mehr passiert, ist die Liste sortiert.
      </p>
    </div>
  );
}

function QuellcodeStep() {
  const handleDownloadPythonCode = () => {
    const blob = new Blob([PYTHON_BUBBLE_SORT_SOURCE], {
      type: "text/x-python;charset=utf-8",
    });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = PYTHON_DOWNLOAD_FILE_NAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-3 text-sm">
      <p>
        Hier ist ein <span className="font-semibold">Bubble-Sort-Beispielcode</span>
        (Python). Darunter erklären wir die wichtigen Zeilen – damit du ihn ohne
        Programmierpraxis verstehen kannst.
      </p>

      <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
            Beispielcode (Python)
          </h3>
          <button
            type="button"
            onClick={handleDownloadPythonCode}
            className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/60 bg-black/50 px-3 py-1 text-xs font-medium text-cyan-200 transition hover:bg-cyan-500/20"
          >
            <Download className="h-3.5 w-3.5" />
            Download .py
          </button>
        </div>
        <pre className="mt-2 overflow-x-auto rounded-lg bg-slate-900 p-3 text-sm leading-relaxed text-slate-100">
          {PYTHON_BUBBLE_SORT_SOURCE}
        </pre>
      </div>

      <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/60 p-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
          Wichtige Zeilen, einfach erklärt
        </h3>
        <ul className="list-disc space-y-1 pl-5 text-sm text-slate-200">
          <li>
            <span className="font-mono">def bubble_sort(values: List[int]) -&gt; List[int]:</span>{" "}
            definiert die Funktion: Sie bekommt eine Liste von Zahlen und gibt eine sortierte
            Liste zurück.
          </li>
          <li>
            <span className="font-mono">arr = values.copy()</span> erstellt eine Kopie, damit die
            ursprüngliche Eingabeliste unverändert bleibt.
          </li>
          <li>
            <span className="font-mono">for i in range(len(arr) - 1):</span> ist die äußere
            Schleife für die Durchläufe. Nach jedem Durchlauf sitzt rechts mindestens ein weiteres
            Element korrekt.
          </li>
          <li>
            <span className="font-mono">swapped = False</span> merkt sich, ob in diesem Durchlauf
            ein Tausch passiert ist.
          </li>
          <li>
            <span className="font-mono">for index in range(len(arr) - 1 - i):</span> läuft durch den
            noch unsortierten Teil der Liste. Das <span className="font-mono">- i</span> spart
            unnötige Vergleiche am Ende.
          </li>
          <li>
            <span className="font-mono">if arr[index] &gt; arr[index + 1]</span> prüft: Steht links
            eine größere Zahl als rechts? Wenn ja, ist die Reihenfolge falsch.
          </li>
          <li>
            <span className="font-mono">arr[index], arr[index + 1] = arr[index + 1], arr[index]</span>{" "}
            tauscht die beiden Nachbarn in einer Zeile.
          </li>
          <li>
            <span className="font-mono">if not swapped: break</span> beendet früh, wenn in einem
            ganzen Durchlauf nichts getauscht wurde (Liste schon sortiert).
          </li>
          <li>
            <span className="font-mono">return arr</span> gibt die fertig sortierte Kopie zurück.
          </li>
          <li>
            <span className="font-mono">if __name__ == &quot;__main__&quot;:</span> startet nur beim direkten
            Ausführen der Datei ein kleines Demo-Beispiel mit <span className="font-mono">print</span>.
          </li>
        </ul>
      </div>
    </div>
  );
}

function AllgemeinStep() {
  return (
    <div className="space-y-3 text-sm">
      <p>
        Bubble Sort funktioniert allgemein so: Du wiederholst den Vergleich von Nachbarn, bis
        die Liste vollständig sortiert ist.
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          In jedem <span className="font-semibold">Durchlauf</span> „wandert“ das jeweils größte noch unsortierte
          Element nach <span className="font-semibold">rechts</span>.
        </li>
        <li>
          Darum wird nach jedem Durchlauf am rechten Rand ein Element fertig: Es muss in den nächsten Durchläufen
          nicht mehr verglichen werden.
        </li>
        <li>
          Idee zur Optimierung: Wenn in einem kompletten Durchlauf <span className="font-semibold">kein Tausch</span> passiert,
          ist die Liste schon sortiert und du kannst abbrechen.
        </li>
      </ul>
    </div>
  );
}

function LaufzeitStep() {
  return (
    <div className="space-y-3 text-sm">
      <p>
        Jetzt zur Laufzeit – ohne komplizierte Mathematik. Bubble Sort hat zwei Gründe für den Aufwand:
        Es gibt mehrere Durchläufe, und in jedem Durchlauf werden viele Paare verglichen.
      </p>

      <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/60 p-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Kurz & verständlich</h3>
        <p className="text-sm text-slate-400">
          n steht für die Länge der Liste.
        </p>
        <ul className="list-disc space-y-1 pl-5 text-sm text-slate-200">
          <li>
            <span className="font-semibold">Best Case:</span> <span className="font-mono">O(n)</span>.
            <ul className="list-disc space-y-1 pl-5 text-sm text-slate-200">
              <li>Liste ist bereits sortiert</li>
              <li>nur ein Durchlauf erforderlich</li>
              <li>Anzahl Vergleiche: n - 1</li>
              <li>Anzahl Tausche: 0</li>
            </ul>
          </li>
          <li>
            <span className="font-semibold">Worst Case:</span> <span className="font-mono">O(n²)</span>.
            <ul className="list-disc space-y-1 pl-5 text-sm text-slate-200">
              <li>Liste ist in umgekehrter Reihenfolge</li>
              <li>viele Durchläufe erforderlich</li>
              <li>Anzahl Vergleiche: n * (n - 1) / 2</li>
              <li>Anzahl Tausche: n * (n - 1) / 2</li>
            </ul>
          </li>
        </ul>
      </div>

      <p className="text-sm text-slate-400">
        Merksatz: Bubble Sort ist einfach – aber für große Listen oft zu langsam.
      </p>
    </div>
  );
}

function VorteileStep() {
  return (
    <div className="space-y-3 text-sm">
      <p>Vorteile und Nachteile – damit du Bubble Sort besser einordnen kannst.</p>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-400/5 p-3">
          <h3 className="text-sm font-semibold text-emerald-200">Vorteile</h3>
          <ul className="list-disc space-y-1 pl-5 text-sm text-emerald-100">
            <li>Sehr einfach zu verstehen und zu erklären.</li>
            <li>Gut geeignet für Einsteiger (und genau deshalb als Lernalgorithmus).</li>
            <li>Die Visualisierung zeigt Vergleiche und Tausche sehr anschaulich.</li>
          </ul>
        </div>
        <div className="rounded-xl border border-rose-400/30 bg-rose-400/5 p-3">
          <h3 className="text-sm font-semibold text-rose-200">Nachteile</h3>
          <ul className="list-disc space-y-1 pl-5 text-sm text-rose-100">
            <li>Ineffizient: im Worst Case sehr langsam (<span className="font-mono">O(n²)</span>).</li>
            <li>Viele unnötige Vergleiche, auch wenn die Liste schon fast sortiert ist.</li>
            <li>In echten Projekten selten direkt verwendet.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

interface QuizStepProps {
  awardPoints: (amount: number) => void;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function QuizPredictionStep({ awardPoints }: QuizStepProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [scoreGiven, setScoreGiven] = useState(false);

  const options = [
    { id: "a", label: "Position 0 und 1", correct: true },
    { id: "b", label: "Position 1 und 2", correct: false },
    { id: "c", label: "Position 2 und 3", correct: false },
  ];

  const correctId = "a";

  const handleSubmit = () => {
    if (!selected) return;
    setSubmitted(true);
    if (selected === correctId && !scoreGiven) {
      awardPoints(10);
      setScoreGiven(true);
    }
  };

  return (
    <div className="space-y-3 text-sm">
      <p>
        Gegeben sei die Liste{" "}
        <span className="font-mono text-cyan-300">[5, 2, 7, 1]</span>. Bubble
        Sort startet ganz links. Welche beiden Positionen (Indizes) werden als Nächstes
        verglichen?
      </p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const isActive = selected === opt.id;
          const isCorrect = submitted && opt.correct;
          const isWrong = submitted && isActive && !opt.correct;

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelected(opt.id)}
              className={[
                "rounded-full border px-3 py-1 text-sm font-medium transition-colors",
                isCorrect
                  ? "border-emerald-500 bg-emerald-500/10 text-emerald-200"
                  : isWrong
                    ? "border-rose-500 bg-rose-500/10 text-rose-200"
                    : isActive
                      ? "border-cyan-500 bg-cyan-500/10 text-sky-200"
                      : "border-slate-700 bg-slate-900 text-slate-100 hover:bg-slate-800",
              ].join(" ")}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={handleSubmit}
        disabled={!selected}
        className="rounded-full bg-cyan-500 px-4 py-1.5 text-sm font-semibold text-slate-50 disabled:cursor-not-allowed disabled:bg-cyan-800/50"
      >
        Antwort prüfen
      </button>
      {submitted && (
        <p
          className={`text-sm ${
            selected === correctId ? "text-emerald-300" : "text-rose-300"
          }`}
        >
          {selected === correctId
            ? "Richtig! Bubble Sort beginnt immer mit dem Vergleich der ersten beiden Elemente."
            : "Nicht ganz. Bubble Sort startet immer am linken Rand und vergleicht zuerst Position 0 und 1."}
        </p>
      )}
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function QuizComplexityStep({ awardPoints }: QuizStepProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [scoreGiven, setScoreGiven] = useState(false);

  const options = [
    {
      id: "a",
      label: "Sie verdoppelt sich ungefähr.",
      correct: false,
    },
    {
      id: "b",
      label: "Sie vervierfacht sich ungefähr.",
      correct: true,
    },
    {
      id: "c",
      label: "Sie bleibt gleich.",
      correct: false,
    },
  ];

  const correctId = "b";

  const handleSubmit = () => {
    if (!selected) return;
    setSubmitted(true);
    if (selected === correctId && !scoreGiven) {
      awardPoints(10);
      setScoreGiven(true);
    }
  };

  const correctOption = options.find((o) => o.correct);

  return (
    <div className="space-y-3 text-sm">
      <p>
        Wie verändert sich grob die Laufzeit von Bubble Sort, wenn du die
        Länge der Liste verdoppelst?
      </p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const isActive = selected === opt.id;
          const isCorrect = submitted && opt.correct;
          const isWrong = submitted && isActive && !opt.correct;

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelected(opt.id)}
              className={[
                "rounded-full border px-3 py-1 text-sm font-medium transition-colors",
                isCorrect
                  ? "border-emerald-500 bg-emerald-500/10 text-emerald-200"
                  : isWrong
                    ? "border-rose-500 bg-rose-500/10 text-rose-200"
                    : isActive
                      ? "border-cyan-500 bg-cyan-500/10 text-sky-200"
                      : "border-slate-700 bg-slate-900 text-slate-100 hover:bg-slate-800",
              ].join(" ")}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={handleSubmit}
        disabled={!selected}
        className="rounded-full bg-cyan-500 px-4 py-1.5 text-sm font-semibold text-slate-50 disabled:cursor-not-allowed disabled:bg-cyan-800/50"
      >
        Antwort prüfen
      </button>
      {submitted && correctOption && (
        <p
          className={`text-sm ${
            selected === correctId ? "text-emerald-300" : "text-rose-300"
          }`}
        >
          Die richtige Antwort ist:{" "}
          <span className="font-semibold">{correctOption.label}</span>. Bubble
          Sort hat eine quadratische Laufzeit (O(n²)), darum vervierfacht sich
          der Aufwand ungefähr, wenn du die Listenlänge verdoppelst.
        </p>
      )}
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function QuizPseudocodeStep({ awardPoints }: QuizStepProps) {
  const steps = [
    "Setze eine Variable „getauscht“ auf falsch.",
    "Gehe mit i von 0 bis n - 2 durch die Liste.",
    "Vergleiche element[i] mit element[i+1].",
    "Wenn element[i] > element[i+1], vertausche sie und setze „getauscht“ auf wahr.",
    "Wenn im Durchlauf kein Tausch stattgefunden hat, beende die äußere Schleife.",
  ];

  const correctOrder = [0, 1, 2, 3, 4];

  const [clickedOrder, setClickedOrder] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [scoreGiven, setScoreGiven] = useState(false);

  const handleClick = (index: number) => {
    setChecked(false);
    setClickedOrder((prev) => {
      if (prev.includes(index)) return prev;
      return [...prev, index];
    });
  };

  const isComplete = clickedOrder.length === steps.length;
  const isCorrect =
    isComplete &&
    clickedOrder.every((index, pos) => index === correctOrder[pos]);

  const handleCheck = () => {
    setChecked(true);
    if (isCorrect && !scoreGiven) {
      awardPoints(15);
      setScoreGiven(true);
    }
  };

  const getStepLabel = (index: number) =>
    String.fromCharCode("A".charCodeAt(0) + index);

  return (
    <div className="space-y-3 text-sm">
      <p>
        Klicke die Schritte in der Reihenfolge an, in der sie im Pseudocode
        stehen sollten. Jeder Schritt bekommt dann eine kleine Nummer.
      </p>
      <div className="space-y-2">
        {steps.map((step, index) => {
          const alreadyClickedIndex = clickedOrder.indexOf(index);
          const isSelected = alreadyClickedIndex !== -1;

          return (
            <button
              key={step}
              type="button"
              onClick={() => handleClick(index)}
              className={[
                "flex w-full items-start gap-2 rounded-lg border px-3 py-2 text-left text-sm transition-colors",
                isSelected
                  ? "border-cyan-500 bg-cyan-500/10"
                  : "border-slate-700 bg-slate-900 hover:bg-slate-800",
              ].join(" ")}
            >
              <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-800 text-[10px] font-semibold text-slate-100">
                {getStepLabel(index)}
              </span>
              <span className="flex-1 text-slate-100">{step}</span>
              {isSelected && (
                <span className="text-[10px] font-semibold text-cyan-300">
                  {alreadyClickedIndex + 1}.
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleCheck}
          disabled={!isComplete}
          className="rounded-full bg-cyan-500 px-4 py-1.5 text-sm font-semibold text-slate-50 disabled:cursor-not-allowed disabled:bg-cyan-800/50"
        >
          Reihenfolge prüfen
        </button>
        <button
          type="button"
          onClick={() => {
            setClickedOrder([]);
            setChecked(false);
          }}
          className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-sm font-medium text-slate-100 hover:bg-slate-800"
        >
          Zurücksetzen
        </button>
      </div>
      {checked && (
        <p
          className={`text-sm ${
            isCorrect ? "text-emerald-300" : "text-rose-300"
          }`}
        >
          {isCorrect
            ? "Sehr gut! Du hast die Schritte in eine sinnvolle Reihenfolge gebracht und damit die Struktur des Algorithmus verstanden."
            : "Nicht ganz. Überlege noch einmal, welche Anweisungen am Anfang stehen müssen, bevor die Schleife durch die Liste laufen kann."}
        </p>
      )}
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function FinishStep() {
  return (
    <div className="space-y-3 text-sm">
      <p className="text-base font-semibold text-emerald-300">
        Glückwunsch – du hast die Bubble-Sort-Lektion abgeschlossen!
      </p>
      <p>
        Du hast die Idee dahinter verstanden, die Visualisierung genutzt und
        mehrere Übungen gelöst. Nutze jetzt gerne den Reiter „Visualisierung“
        und „Übungen“, um weiter zu experimentieren oder dein Wissen zu
        vertiefen.
      </p>
    </div>
  );
}

