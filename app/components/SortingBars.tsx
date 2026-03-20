
'use client';

interface SortingBarsProps {
  values: number[];
  activeIndices?: [number, number] | null;
  stepType?: "compare" | "swap" | "done";
}

export default function SortingBars({
  values,
  activeIndices,
  stepType,
}: SortingBarsProps) {
  const [a, b] = activeIndices ?? [-1, -1];
  const max = values.length > 0 ? Math.max(...values) : 1;
  const count = values.length;
  const widthPercent = count > 0 ? 100 / count : 0;

  return (
    <div className="relative flex h-64 w-full items-end overflow-hidden rounded-xl border border-slate-800 bg-slate-950/60 p-3">
      {values.map((value, index) => {
        const heightPercent = (value / max) * 100;
        const isActive = index === a || index === b;
        const isDone = stepType === "done";

        let baseColor = "bg-cyan-500";
        if (isDone) {
          baseColor = "bg-emerald-500";
        } else if (isActive && stepType === "swap") {
          baseColor = "bg-rose-500";
        } else if (isActive && stepType === "compare") {
          baseColor = "bg-amber-400";
        }

        const translateX = index * 100;

        return (
          <div
            key={value}
            className="absolute bottom-0 flex items-end justify-center"
            style={{
              width: `${widthPercent}%`,
              transform: `translateX(${translateX}%)`,
              transition: "transform 0.4s ease, background-color 0.2s ease",
            }}
          >
            <div
              className={[
                "mx-auto flex w-[70%] max-w-10 min-w-3 items-end justify-center rounded-t-md transition-all duration-300",
                baseColor,
              ].join(" ")}
              style={{ height: `${Math.max(10, heightPercent)}%` }}
            >
              <span className="mb-1 text-sm font-medium text-slate-950/90">
                {value}
              </span>
            </div>
          </div>
        );
      })}
      {values.length === 0 && (
        <p className="w-full text-center text-sm text-slate-400">
          Noch keine Werte vorhanden.
        </p>
      )}
    </div>
  );
}

