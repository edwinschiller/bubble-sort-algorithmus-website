'use client';

import { useEffect, useMemo, useState } from "react";
import SortingBars from "./SortingBars";
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import {
  BubbleSortStep,
  ExtendedStartArrayPreset,
  createStartArray,
  generateBubbleSortSteps,
} from "../../lib/bubbleSort";

type PlayState = "idle" | "playing" | "paused" | "finished";

const SPEED_PRESETS: { label: string; ms: number }[] = [
  { label: "Langsam", ms: 1200 },
  { label: "Mittel", ms: 700 },
  { label: "Schnell", ms: 350 },
];

const PRESET_OPTIONS: {
  id: ExtendedStartArrayPreset;
  label: string;
  description: string;
}[] = [
  {
    id: "teachingExample",
    label: "Beispiel [5, 3, 8, 4]",
    description: "Passt genau zum Tutorial-Beispiel",
  },
  {
    id: "random",
    label: "Zufällig",
    description: "Zahlen in zufälliger Reihenfolge",
  },
  {
    id: "sorted",
    label: "Schon sortiert",
    description: "Zeigt den Best-Case (fast keine Arbeit)",
  },
  {
    id: "reversed",
    label: "Umgekehrt",
    description: "Schlechtester Fall: alles falsch herum",
  },
  {
    id: "nearlySorted",
    label: "Fast sortiert",
    description: "Nur wenige Elemente stehen falsch",
  },
];

export default function BubbleSortPlayground({
  initialPreset = "random",
}: {
  initialPreset?: ExtendedStartArrayPreset;
}) {
  const [preset, setPreset] = useState<ExtendedStartArrayPreset>(initialPreset);
  const [speedIndex, setSpeedIndex] = useState(1);
  const [baseArray, setBaseArray] = useState<number[]>(() =>
    createStartArray(initialPreset),
  );

  const steps = useMemo<BubbleSortStep[]>(() => {
    return generateBubbleSortSteps(baseArray);
  }, [baseArray]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [playState, setPlayState] = useState<PlayState>("idle");

  const currentStep = steps[currentIndex] ?? steps[steps.length - 1];
  const isFinished = currentIndex >= steps.length - 1;

  useEffect(() => {
    if (playState !== "playing") return;

    const delay = SPEED_PRESETS[speedIndex]?.ms ?? SPEED_PRESETS[1]!.ms;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev >= steps.length - 1) {
          setPlayState("finished");
          return prev;
        }
        return prev + 1;
      });
    }, delay);

    return () => clearInterval(interval);
  }, [playState, speedIndex, steps.length]);

  const handleNewArray = (newPreset: ExtendedStartArrayPreset) => {
    setPreset(newPreset);
    const freshArray = createStartArray(newPreset);
    setBaseArray(freshArray);
    setCurrentIndex(0);
    setPlayState("idle");
  };

  const handleNextStep = () => {
    setPlayState("paused");
    setCurrentIndex((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handlePreviousStep = () => {
    setPlayState("paused");
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleTogglePlay = () => {
    if (playState === "playing") {
      setPlayState("paused");
      return;
    }

    if (isFinished) {
      setCurrentIndex(0);
      setPlayState("playing");
      return;
    }

    setPlayState("playing");
  };

  const handleReset = () => {
    setPlayState("idle");
    setCurrentIndex(0);
  };

  const currentArray = currentStep?.arrayState ?? baseArray;

  return (
    <div className="grid gap-6 md:grid-cols-[3fr,2fr] md:items-start">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold tracking-tight">
            Visualisierung von Bubble Sort
          </h2>
          <span className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300">
            Schritt {Math.min(currentIndex + 1, steps.length)} von {steps.length}

          </span>
        </div>

        <SortingBars
          values={currentArray}
          activeIndices={currentStep?.indices ?? null}
          stepType={currentStep?.type}
        />

        <ControlsRow
          playState={playState}
          isFinished={isFinished}
          onNext={handleNextStep}
          onPrevious={handlePreviousStep}
          onTogglePlay={handleTogglePlay}
          onReset={handleReset}
          speedIndex={speedIndex}
          onSpeedChange={setSpeedIndex}
        />
      </div>

      <aside className="space-y-4 rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-sm text-slate-200">
        <PresetSelector preset={preset} onChange={handleNewArray} />
        <StepExplanation step={currentStep} />
      </aside>
    </div>
  );
}

interface ControlsRowProps {
  playState: PlayState;
  isFinished: boolean;
  onNext: () => void;
  onPrevious: () => void;
  onTogglePlay: () => void;
  onReset: () => void;
  speedIndex: number;
  onSpeedChange: (index: number) => void;
}

function ControlsRow({
  playState,
  isFinished,
  onNext,
  onPrevious,
  onTogglePlay,
  onReset,
  speedIndex,
  onSpeedChange,
}: ControlsRowProps) {
  const isPlaying = playState === "playing";

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-sm sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onPrevious}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-sm font-medium text-slate-100 hover:bg-slate-800"
        >
          <SkipBack className="h-4 w-4" />
          Schritt zurück
        </button>
        <button
          type="button"
          onClick={onTogglePlay}
          className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500 px-4 py-1.5 text-sm font-semibold text-slate-50 shadow hover:bg-cyan-600"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {isFinished ? "Nochmal abspielen" : isPlaying ? "Pause" : "Abspielen"}
        </button>
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-sm font-medium text-slate-100 hover:bg-slate-800"
        >
          <SkipForward className="h-4 w-4" />
          Nächster Schritt
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-sm font-medium text-slate-100 hover:bg-slate-800"
        >
          <RotateCcw className="h-4 w-4" />
          Zurück zum Anfang
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-slate-400">Geschwindigkeit:</span>
        <div className="inline-flex rounded-full bg-slate-900 p-1">
          {SPEED_PRESETS.map((presetOption, index) => {
            const isActive = index === speedIndex;
            return (
              <button
                key={presetOption.label}
                type="button"
                onClick={() => onSpeedChange(index)}
                className={[
                  "rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                  isActive
                    ? "bg-cyan-500 text-slate-50"
                    : "text-slate-300 hover:bg-slate-800",
                ].join(" ")}
              >
                {presetOption.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface PresetSelectorProps {
  preset: ExtendedStartArrayPreset;
  onChange: (preset: ExtendedStartArrayPreset) => void;
}

function PresetSelector({ preset, onChange }: PresetSelectorProps) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
        Startliste auswählen
      </h3>
      <div className="grid gap-2">
        {PRESET_OPTIONS.map((option) => {
          const isActive = option.id === preset;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onChange(option.id)}
              className={[
                "flex flex-col items-start rounded-lg border px-3 py-2 text-left transition-colors",
                isActive
                  ? "border-cyan-500 bg-cyan-500/10"
                  : "border-slate-700 bg-slate-900 hover:bg-slate-800",
              ].join(" ")}
            >
              <span className="text-sm font-semibold text-slate-100">
                {option.label}
              </span>
              <span className="text-[11px] text-slate-400">
                {option.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface StepExplanationProps {
  step?: BubbleSortStep;
}

function StepExplanation({ step }: StepExplanationProps) {
  if (!step) {
    return (
      <div className="text-sm text-slate-300">
        Wähle eine Startliste und starte die Visualisierung, um die Schritte des Algorithmus zu
        sehen.
      </div>
    );
  }

  const [i, j] = step.indices;

  if (step.type === "done") {
    return (
      <div className="space-y-2 text-sm text-slate-200">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-400">
          Fertig!
        </h3>
        <p>
          Die Liste ist vollständig sortiert. Keine benachbarten Elemente sind mehr in der falschen
          Reihenfolge.
        </p>
      </div>
    );
  }

  if (step.type === "compare") {
    return (
      <div className="space-y-2 text-sm text-slate-200">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-amber-300">
          Vergleich zweier Nachbarn
        </h3>
        <p>
          Der Algorithmus vergleicht gerade die Elemente an Position{" "}
          <span className="font-semibold">{i}</span> und{" "}
          <span className="font-semibold">{j}</span>. Wenn das linke Element größer ist als das
          rechte, werden sie im nächsten Schritt vertauscht.
        </p>
      </div>
    );
  }

  if (step.type === "swap") {
    return (
      <div className="space-y-2 text-sm text-slate-200">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-rose-400">
          Tausch
        </h3>
        <p>
          Die Elemente an Position <span className="font-semibold">{i}</span> und{" "}
          <span className="font-semibold">{j}</span> waren in der falschen Reihenfolge und wurden
          deshalb vertauscht.
        </p>
        <p>
          So „wandert“ das jeweils größte noch unsortierte Element Schritt für Schritt nach rechts
          ans Ende der Liste.
        </p>
      </div>
    );
  }

  return null;
}

