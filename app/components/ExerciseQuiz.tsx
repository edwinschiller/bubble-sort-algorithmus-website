'use client';


import Link from "next/link";
import { useEffect, useState } from "react";
import ReactConfetti from "react-confetti";
import { CircleCheckBig } from "lucide-react";
import { toast } from "sonner";

type Tf = "wahr" | "falsch";
type ExerciseId =
  | "exercise1"
  | "exercise2"
  | "exercise3"
  | "exercise4"
  | "exercise5"
  | "exercise6"
  | "exercise7"
  | "exercise8"
  | "exercise9"
  | "exercise10"
  | "exercise11";

const EXERCISE_SOLVED_STORAGE_KEY = "bubble-sort-exercise-solved";
const EMPTY_SOLVED: Record<ExerciseId, boolean> = {
  exercise1: false,
  exercise2: false,
  exercise3: false,
  exercise4: false,
  exercise5: false,
  exercise6: false,
  exercise7: false,
  exercise8: false,
  exercise9: false,
  exercise10: false,
  exercise11: false,
};

export default function ExerciseQuiz() {
  const [showConfetti, setShowConfetti] = useState(false);

  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 });
  const [solved, setSolved] = useState<Record<ExerciseId, boolean>>(() => {
    if (typeof window === "undefined") return EMPTY_SOLVED;
    const raw = window.localStorage.getItem(EXERCISE_SOLVED_STORAGE_KEY);
    if (!raw) return EMPTY_SOLVED;

    try {
      const parsed = JSON.parse(raw) as Partial<Record<ExerciseId, boolean>>;
      return { ...EMPTY_SOLVED, ...parsed };
    } catch {
      return EMPTY_SOLVED;
    }
  });
  const allAnswered = Object.values(solved).every(Boolean);
  const solvedCount = Object.values(solved).filter(Boolean).length;

  useEffect(() => {
    window.localStorage.setItem(EXERCISE_SOLVED_STORAGE_KEY, JSON.stringify(solved));
  }, [solved]);
  useEffect(() => {
    const updateSize = () => {
      setViewportSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const handleFinish = () => {
    if (!allAnswered) return;
    setShowConfetti(true);
    window.setTimeout(() => {
      setShowConfetti(false);


    }, 3250);
    toast.success(
      <>
        <span>{"Lerneinheit beendet."}</span>{" "}
        <Link
          href="/"
          className="text-primary-500 underline"
          onClick={(e) => {
            e.preventDefault();
            setSolved(EMPTY_SOLVED);
            window.localStorage.setItem(
              EXERCISE_SOLVED_STORAGE_KEY,
              JSON.stringify(EMPTY_SOLVED),
            );
            window.localStorage.setItem("bubble-sort-active-tab", "lesson");
            window.localStorage.setItem(
              "bubble-sort-lesson-flow",
              JSON.stringify({ started: false, stepIndex: 0 }),
            );
            window.location.href = "/";
          }}
        >
          {"Neu starten."}
        </Link>
      </>,
    );
  };

  

  return (
    <div className="space-y-5 text-sm text-slate-200">
      {showConfetti && (
        <div className="pointer-events-none fixed inset-0 z-50">
          <ReactConfetti
            width={viewportSize.width}
            height={viewportSize.height}
            recycle={false}
            numberOfPieces={500}
            gravity={0.22}
            wind={0.02}
            tweenDuration={1000}
            initialVelocityY={18}
            initialVelocityX={8}
            colors={["#e2e8f0", "#06b6d4", "#22d3ee", "#67e8f9"]}
          />
        </div>
      )}

      <header className="space-y-1">
        <h2 className="inline-flex items-center gap-2 text-2xl font-semibold tracking-tight">
          <CircleCheckBig className="h-6 w-6 text-cyan-300" />
          Übungen zu Bubble Sort
        </h2>
        <p className="text-sm text-slate-300">
          Bearbeite die Aufgaben der Reihe nach. Bei Eingabefeldern muss das Array exakt stimmen.
        </p>
        <p className="text-sm text-cyan-300">
          Fortschritt: {solvedCount}/11 korrekt gelöst
        </p>
      </header>

      <div className="space-y-4">
        <Exercise1FirstPass
          alreadySolved={solved.exercise1}
          onSolvedChange={(isSolved) => setSolved((prev) => ({ ...prev, exercise1: isSolved }))}
        />
        <Exercise2NextCompare
          alreadySolved={solved.exercise2}
          onSolvedChange={(isSolved) => setSolved((prev) => ({ ...prev, exercise2: isSolved }))}
        />
        <Exercise3NextStep
          alreadySolved={solved.exercise3}
          onSolvedChange={(isSolved) => setSolved((prev) => ({ ...prev, exercise3: isSolved }))}
        />
        <Exercise4ArrayAfterPass
          alreadySolved={solved.exercise4}
          onSolvedChange={(isSolved) => setSolved((prev) => ({ ...prev, exercise4: isSolved }))}
        />
        <Exercise5FinalSort
          alreadySolved={solved.exercise5}
          onSolvedChange={(isSolved) => setSolved((prev) => ({ ...prev, exercise5: isSolved }))}
        />
        <Exercise6TrueFalse
          alreadySolved={solved.exercise6}
          onSolvedChange={(isSolved) => setSolved((prev) => ({ ...prev, exercise6: isSolved }))}
        />
        <Exercise7RuntimeN
          alreadySolved={solved.exercise7}
          onSolvedChange={(isSolved) => setSolved((prev) => ({ ...prev, exercise7: isSolved }))}
        />
        <Exercise8BestWorst
          alreadySolved={solved.exercise8}
          onSolvedChange={(isSolved) => setSolved((prev) => ({ ...prev, exercise8: isSolved }))}
        />
        <Exercise9PassCount
          alreadySolved={solved.exercise9}
          onSolvedChange={(isSolved) => setSolved((prev) => ({ ...prev, exercise9: isSolved }))}
        />
        <Exercise10EarlyStop
          alreadySolved={solved.exercise10}
          onSolvedChange={(isSolved) => setSolved((prev) => ({ ...prev, exercise10: isSolved }))}
        />
        <Exercise11Order
          alreadySolved={solved.exercise11}
          onSolvedChange={(isSolved) => setSolved((prev) => ({ ...prev, exercise11: isSolved }))}
        />
        <div className="space-y-2">
          {!allAnswered && (
            <p className="text-sm text-slate-400">
              Der Abschluss wird freigeschaltet, sobald alle Aufgaben richtig gelöst sind.
            </p>
          )}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleFinish}
              className="rounded-full bg-cyan-500 px-3 py-1 text-sm font-semibold text-slate-50 disabled:cursor-not-allowed disabled:bg-cyan-800/50"
              disabled={!allAnswered}
            >
              Lerneinheit beenden
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function parseArray(input: string): number[] | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  const normalized = trimmed.replace(/^\[/, "").replace(/\]$/, "");
  const parts = normalized.split(",").map((p) => p.trim());
  if (parts.some((p) => p.length === 0)) return null;
  const numbers = parts.map((p) => Number(p));
  if (numbers.some((n) => Number.isNaN(n))) return null;
  return numbers;
}

function equalArray(a: number[] | null, b: number[]) {
  if (!a || a.length !== b.length) return false;
  return a.every((v, i) => v === b[i]);
}

function Exercise1FirstPass({
  onSolvedChange,
  alreadySolved,
}: {
  onSolvedChange: (solved: boolean) => void;
  alreadySolved: boolean;
}) {
  const [a1, setA1] = useState("");
  const [a2, setA2] = useState("");
  const [a3, setA3] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const ok1 = equalArray(parseArray(a1), [3, 6, 5, 2]);
  const ok2 = equalArray(parseArray(a2), [3, 5, 6, 2]);
  const ok3 = equalArray(parseArray(a3), [3, 5, 2, 6]);
  const allOk = ok1 && ok2 && ok3;
  const isSolved = alreadySolved || (submitted && allOk);

  useEffect(() => {
    if (isSolved) onSolvedChange(true);
  }, [isSolved, onSolvedChange]);

  return (
    <section className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3">
      <h3 className="text-sm font-semibold text-slate-100">Übung 1 – Ersten Durchlauf berechnen</h3>
      <p>Gegeben: <span className="font-mono text-cyan-300">[6, 3, 5, 2]</span></p>
      <p>Führe den ersten kompletten Durchlauf aus und gib nach jedem Vergleich das Array ein.</p>

      <InputRow label="Nach Vergleich (0 & 1)" value={a1} setValue={setA1} />
      <InputRow label="Nach Vergleich (1 & 2)" value={a2} setValue={setA2} />
      <InputRow label="Nach Vergleich (2 & 3)" value={a3} setValue={setA3} />

      <button
        type="button"
        onClick={() => setSubmitted(true)}
        className="rounded-full bg-cyan-500 px-3 py-1 text-sm font-semibold text-slate-50"
      >
        Prüfen
      </button>

      {submitted && (
        <p className={`text-sm ${allOk ? "text-emerald-300" : "text-rose-300"}`}>
          {allOk
            ? "Richtig! Alle drei Zustände stimmen exakt."
            : "Nicht korrekt. Lösung: [3, 6, 5, 2] → [3, 5, 6, 2] → [3, 5, 2, 6]."}
        </p>
      )}
    </section>
  );
}

function Exercise2NextCompare({
  onSolvedChange,
  alreadySolved,
}: {
  onSolvedChange: (solved: boolean) => void;
  alreadySolved: boolean;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const correct = "b";
  const isSolved = alreadySolved || (submitted && selected === correct);

  useEffect(() => {
    if (isSolved) onSolvedChange(true);
  }, [isSolved, onSolvedChange]);

  return (
    <ChoiceBlock
      title="Übung 2 – Nächsten Vergleich bestimmen"
      prompt="Gegeben ist [2, 5, 3, 8]. Im ersten Durchlauf wurden bereits die ersten beiden Elemente verglichen. Welche Positionen (Indizes der Liste) kommen als Nächstes?"
      options={[
        { id: "a", label: "A: 0 und 1" },
        { id: "b", label: "B: 1 und 2" },
        { id: "c", label: "C: 2 und 3" },
      ]}
      selected={selected}
      setSelected={setSelected}
      submitted={submitted}
      setSubmitted={setSubmitted}
      correctId={correct}
      explanation="Richtig ist B."
      onSolvedChange={onSolvedChange}
      alreadySolved={alreadySolved}
    />
  );
}

function Exercise3NextStep({
  onSolvedChange,
  alreadySolved,
}: {
  onSolvedChange: (solved: boolean) => void;
  alreadySolved: boolean;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const isSolved = alreadySolved || (submitted && selected === "b");

  useEffect(() => {
    if (isSolved) onSolvedChange(true);
  }, [isSolved, onSolvedChange]);

  return (
    <ChoiceBlock
      title="Übung 3 – Korrekten nächsten Schritt wählen"
      prompt="Gegeben: [4, 2, 7, 1], nach dem ersten Schritt: [2, 4, 7, 1]. Wie sieht die Liste nach dem nächsten Schritt aus?"
      options={[
        { id: "a", label: "A: [2, 7, 4, 1]" },
        { id: "b", label: "B: [2, 4, 7, 1]" },
        { id: "c", label: "C: [2, 4, 1, 7]" },
      ]}
      selected={selected}
      setSelected={setSelected}
      submitted={submitted}
      setSubmitted={setSubmitted}
      correctId="b"
      explanation="Richtig ist B (4 < 7, also kein Tausch)."
      onSolvedChange={onSolvedChange}
      alreadySolved={alreadySolved}
    />
  );
}

function Exercise4ArrayAfterPass({
  onSolvedChange,
  alreadySolved,
}: {
  onSolvedChange: (solved: boolean) => void;
  alreadySolved: boolean;
}) {
  const [input, setInput] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const ok = equalArray(parseArray(input), [1, 4, 3, 7]);
  const isSolved = alreadySolved || (submitted && ok);

  useEffect(() => {
    if (isSolved) onSolvedChange(true);
  }, [isSolved, onSolvedChange]);

  return (
    <section className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3">
      <h3 className="text-sm font-semibold text-slate-100">Übung 4 – Durchlauf erkennen</h3>
      <p>Gegeben: <span className="font-mono text-cyan-300">[7, 1, 4, 3]</span></p>
      <p>Wie sieht die Liste nach dem ersten vollständigen Durchlauf aus?</p>
      <InputRow label="Eingabe" value={input} setValue={setInput} />
      <button
        type="button"
        onClick={() => setSubmitted(true)}
        className="rounded-full bg-cyan-500 px-3 py-1 text-sm font-semibold text-slate-50"
      >
        Prüfen
      </button>
      {submitted && (
        <p className={`text-sm ${ok ? "text-emerald-300" : "text-rose-300"}`}>
          {ok ? "Richtig!" : "Nicht korrekt. Lösung: [1, 4, 3, 7]."}
        </p>
      )}
    </section>
  );
}

function Exercise5FinalSort({
  onSolvedChange,
  alreadySolved,
}: {
  onSolvedChange: (solved: boolean) => void;
  alreadySolved: boolean;
}) {
  const [input, setInput] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const ok = equalArray(parseArray(input), [1, 2, 5, 8]);
  const isSolved = alreadySolved || (submitted && ok);

  useEffect(() => {
    if (isSolved) onSolvedChange(true);
  }, [isSolved, onSolvedChange]);

  return (
    <section className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3">
      <h3 className="text-sm font-semibold text-slate-100">Übung 5 – Endergebnis</h3>
      <p>Sortiere vollständig: <span className="font-mono text-cyan-300">[5, 2, 8, 1]</span></p>
      <InputRow label="Endergebnis" value={input} setValue={setInput} />
      <button
        type="button"
        onClick={() => setSubmitted(true)}
        className="rounded-full bg-cyan-500 px-3 py-1 text-sm font-semibold text-slate-50"
      >
        Prüfen
      </button>
      {submitted && (
        <p className={`text-sm ${ok ? "text-emerald-300" : "text-rose-300"}`}>
          {ok ? "Richtig!" : "Nicht korrekt. Lösung: [1, 2, 5, 8]."}
        </p>
      )}
    </section>
  );
}

function Exercise6TrueFalse({
  onSolvedChange,
  alreadySolved,
}: {
  onSolvedChange: (solved: boolean) => void;
  alreadySolved: boolean;
}) {
  const [q1, setQ1] = useState<Tf | null>(null);
  const [q2, setQ2] = useState<Tf | null>(null);
  const [q3, setQ3] = useState<Tf | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = q1 && q2 && q3;
  const ok = q1 === "wahr" && q2 === "wahr" && q3 === "falsch";
  const isSolved = alreadySolved || (submitted && ok);

  useEffect(() => {
    if (isSolved) onSolvedChange(true);
  }, [isSolved, onSolvedChange]);

  return (
    <section className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3">
      <h3 className="text-sm font-semibold text-slate-100">Übung 6 – Wahr / Falsch</h3>
      <TfRow
        question="Bubble Sort vergleicht nur benachbarte Elemente."
        value={q1}
        setValue={setQ1}
      />
      <TfRow
        question="Nach jedem Durchlauf ist das größte verbleibende Element korrekt positioniert."
        value={q2}
        setValue={setQ2}
      />
      <TfRow
        question="Bubble Sort ist effizient für große Datenmengen."
        value={q3}
        setValue={setQ3}
      />

      <button
        type="button"
        onClick={() => setSubmitted(true)}
        disabled={!allAnswered}
        className="rounded-full bg-cyan-500 px-3 py-1 text-sm font-semibold text-slate-50 disabled:cursor-not-allowed disabled:bg-cyan-800/50"
      >
        Prüfen
      </button>
      {submitted && (
        <p className={`text-sm ${ok ? "text-emerald-300" : "text-rose-300"}`}>
          {ok ? "Richtig! 1: Wahr, 2: Wahr, 3: Falsch." : "Nicht korrekt. Lösung: Wahr, Wahr, Falsch."}
        </p>
      )}
    </section>
  );
}

function Exercise7RuntimeN({
  onSolvedChange,
  alreadySolved,
}: {
  onSolvedChange: (solved: boolean) => void;
  alreadySolved: boolean;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const isSolved = alreadySolved || (submitted && selected === "b");

  useEffect(() => {
    if (isSolved) onSolvedChange(true);
  }, [isSolved, onSolvedChange]);

  return (
    <ChoiceBlock
      title="Übung 7 – Laufzeit verstehen"
      prompt="Was bedeutet 'n' in der Laufzeit O(n²)?"
      options={[
        { id: "a", label: "A: Anzahl der Durchläufe" },
        { id: "b", label: "B: Anzahl der Elemente in der Liste" },
        { id: "c", label: "C: Anzahl der Vergleiche" },
      ]}
      selected={selected}
      setSelected={setSelected}
      submitted={submitted}
      setSubmitted={setSubmitted}
      correctId="b"
      explanation="Richtig ist B."
      onSolvedChange={onSolvedChange}
      alreadySolved={alreadySolved}
    />
  );
}

function Exercise8BestWorst({
  onSolvedChange,
  alreadySolved,
}: {
  onSolvedChange: (solved: boolean) => void;
  alreadySolved: boolean;
}) {
  const [best, setBest] = useState<string | null>(null);
  const [worst, setWorst] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const allAnswered = !!best && !!worst;
  const ok = best === "b" && worst === "b";
  const isSolved = alreadySolved || (submitted && ok);

  useEffect(() => {
    if (isSolved) onSolvedChange(true);
  }, [isSolved, onSolvedChange]);

  return (
    <section className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3">
      <h3 className="text-sm font-semibold text-slate-100">Übung 8 – Best / Worst Case</h3>
      <p className="text-sm">Wann tritt der Best Case auf?</p>
      <ChoiceRow
        selected={best}
        setSelected={setBest}
        options={[
          { id: "a", label: "A: Liste ist zufällig" },
          { id: "b", label: "B: Liste ist bereits sortiert" },
          { id: "c", label: "C: Liste ist rückwärts sortiert" },
        ]}
      />
      <p className="text-sm">Wann tritt der Worst Case auf?</p>
      <ChoiceRow
        selected={worst}
        setSelected={setWorst}
        options={[
          { id: "a", label: "A: Liste ist bereits sortiert" },
          { id: "b", label: "B: Liste ist rückwärts sortiert" },
          { id: "c", label: "C: Liste hat nur gleiche Zahlen" },
        ]}
      />
      <button
        type="button"
        onClick={() => setSubmitted(true)}
        disabled={!allAnswered}
        className="rounded-full bg-cyan-500 px-3 py-1 text-sm font-semibold text-slate-50 disabled:cursor-not-allowed disabled:bg-cyan-800/50"
      >
        Prüfen
      </button>
      {submitted && (
        <p className={`text-sm ${ok ? "text-emerald-300" : "text-rose-300"}`}>
          {ok ? "Richtig! Best Case: B, Worst Case: B." : "Nicht korrekt. Lösung: Best Case B, Worst Case B."}
        </p>
      )}
    </section>
  );
}

function Exercise9PassCount({
  onSolvedChange,
  alreadySolved,
}: {
  onSolvedChange: (solved: boolean) => void;
  alreadySolved: boolean;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const isSolved = alreadySolved || (submitted && selected === "b");

  useEffect(() => {
    if (isSolved) onSolvedChange(true);
  }, [isSolved, onSolvedChange]);

  return (
    <ChoiceBlock
      title="Übung 9 – Anzahl der Durchläufe"
      prompt="Wie viele Durchläufe braucht Bubble Sort im schlimmsten Fall bei n Elementen?"
      options={[
        { id: "a", label: "A: n" },
        { id: "b", label: "B: n - 1" },
        { id: "c", label: "C: n²" },
      ]}
      selected={selected}
      setSelected={setSelected}
      submitted={submitted}
      setSubmitted={setSubmitted}
      correctId="b"
      explanation="Richtig ist B (n - 1)."
      onSolvedChange={onSolvedChange}
      alreadySolved={alreadySolved}
    />
  );
}

function Exercise10EarlyStop({
  onSolvedChange,
  alreadySolved,
}: {
  onSolvedChange: (solved: boolean) => void;
  alreadySolved: boolean;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const isSolved = alreadySolved || (submitted && selected === "b");

  useEffect(() => {
    if (isSolved) onSolvedChange(true);
  }, [isSolved, onSolvedChange]);

  return (
    <ChoiceBlock
      title="Übung 10 – Algorithmus-Logik"
      prompt="Warum kann Bubble Sort früher stoppen?"
      options={[
        { id: "a", label: "A: Weil alle Elemente verglichen wurden" },
        { id: "b", label: "B: Weil kein Tausch mehr stattfindet" },
        { id: "c", label: "C: Weil die Liste kleiner wird" },
      ]}
      selected={selected}
      setSelected={setSelected}
      submitted={submitted}
      setSubmitted={setSubmitted}
      correctId="b"
      explanation="Richtig ist B."
      onSolvedChange={onSolvedChange}
      alreadySolved={alreadySolved}
    />
  );
}

function Exercise11Order({
  onSolvedChange,
  alreadySolved,
}: {
  onSolvedChange: (solved: boolean) => void;
  alreadySolved: boolean;
}) {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [d, setD] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const ok = a === "1" && c === "2" && b === "3" && d === "4";
  const isSolved = alreadySolved || (submitted && ok);

  useEffect(() => {
    if (isSolved) onSolvedChange(true);
  }, [isSolved, onSolvedChange]);

  return (
    <section className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3">
      <h3 className="text-sm font-semibold text-slate-100">Übung 11 – Reihenfolge</h3>
      <p>Trage die Reihenfolge mit Zahlen 1 bis 4 ein.</p>
      <OrderRow label="A: Vergleiche zwei benachbarte Elemente" value={a} setValue={setA} />
      <OrderRow label="B: Gehe zur nächsten Position" value={b} setValue={setB} />
      <OrderRow label="C: Tausche die Elemente (falls nötig)" value={c} setValue={setC} />
      <OrderRow label="D: Starte neuen Durchlauf" value={d} setValue={setD} />
      <button
        type="button"
        onClick={() => setSubmitted(true)}
        className="rounded-full bg-cyan-500 px-3 py-1 text-sm font-semibold text-slate-50"
      >
        Prüfen
      </button>
      {submitted && (
        <p className={`text-sm ${ok ? "text-emerald-300" : "text-rose-300"}`}>
          {ok ? "Richtig! A=1, B=3, C=2, D=4." : "Nicht korrekt. Lösung: A=1, B=3, C=2, D=4."}
        </p>
      )}
    </section>
  );
}

function ChoiceBlock({
  title,
  prompt,
  options,
  selected,
  setSelected,
  submitted,
  setSubmitted,
  correctId,
  explanation,
  onSolvedChange,
  alreadySolved,
}: {
  title: string;
  prompt: string;
  options: { id: string; label: string }[];
  selected: string | null;
  setSelected: (v: string) => void;
  submitted: boolean;
  setSubmitted: (v: boolean) => void;
  correctId: string;
  explanation: string;
  onSolvedChange?: (solved: boolean) => void;
  alreadySolved?: boolean;
}) {
  const isCorrect = Boolean(alreadySolved) || (submitted && selected === correctId);

  useEffect(() => {
    onSolvedChange?.(isCorrect);
  }, [isCorrect, onSolvedChange]);

  return (
    <section className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3">
      <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
      <p>{prompt}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = selected === opt.id;
          const correct = submitted && opt.id === correctId;
          const wrong = submitted && active && opt.id !== correctId;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelected(opt.id)}
              className={[
                "rounded-full border px-3 py-1 text-sm font-medium transition-colors",
                correct
                  ? "border-emerald-500 bg-emerald-500/10 text-emerald-200"
                  : wrong
                    ? "border-rose-500 bg-rose-500/10 text-rose-200"
                    : active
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
        onClick={() => setSubmitted(true)}
        disabled={!selected}
        className="rounded-full bg-cyan-500 px-3 py-1 text-sm font-semibold text-slate-50 disabled:cursor-not-allowed disabled:bg-cyan-800/50"
      >
        Prüfen
      </button>
      {submitted && (
        <p className={`text-sm ${isCorrect ? "text-emerald-300" : "text-rose-300"}`}>{explanation}</p>
      )}
    </section>
  );
}

function InputRow({
  label,
  value,
  setValue,
}: {
  label: string;
  value: string;
  setValue: (value: string) => void;
}) {
  return (
    <label className="block space-y-1">
      <span className="text-sm text-slate-300">{label}</span>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="z. B: 1, 2, 3, 4"
        className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none ring-cyan-500/40 focus:ring"
      />
    </label>
  );
}

function ChoiceRow({
  selected,
  setSelected,
  options,
}: {
  selected: string | null;
  setSelected: (v: string) => void;
  options: { id: string; label: string }[];
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const active = selected === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => setSelected(opt.id)}
            className={[
              "rounded-full border px-3 py-1 text-sm font-medium transition-colors",
              active
                ? "border-cyan-500 bg-cyan-500/10 text-sky-200"
                : "border-slate-700 bg-slate-900 text-slate-100 hover:bg-slate-800",
            ].join(" ")}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

function TfRow({
  question,
  value,
  setValue,
}: {
  question: string;
  value: Tf | null;
  setValue: (value: Tf) => void;
}) {
  return (
    <div className="space-y-1">
      <p>{question}</p>
      <div className="flex gap-2">
        {(["wahr", "falsch"] as Tf[]).map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => setValue(opt)}
            className={[
              "rounded-full border px-3 py-1 text-sm font-medium",
              value === opt
                ? "border-cyan-500 bg-cyan-500/10 text-sky-200"
                : "border-slate-700 bg-slate-900 text-slate-100",
            ].join(" ")}
          >
            {opt[0].toUpperCase() + opt.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
}

function OrderRow({
  label,
  value,
  setValue,
}: {
  label: string;
  value: string;
  setValue: (value: string) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-3">
      <span className="text-sm">{label}</span>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value.replace(/[^1-4]/g, ""))}
        inputMode="numeric"
        maxLength={1}
        className="w-12 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-center text-sm text-slate-100 outline-none ring-cyan-500/40 focus:ring"
      />
    </label>
  );
}

