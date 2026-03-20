export type BubbleSortStepType = "compare" | "swap" | "done";

export interface BubbleSortStep {
  type: BubbleSortStepType;
  indices: [number, number];
  arrayState: number[];
}

export type StartArrayPreset = "random" | "sorted" | "reversed" | "nearlySorted";

// Teaching/presentation preset: klein genug, um die Schritte gut zu erklären.
export const TEACHING_EXAMPLE = [5, 3, 8, 4] as const;
export type TeachingExamplePreset = "teachingExample";

export type ExtendedStartArrayPreset =
  | StartArrayPreset
  | TeachingExamplePreset;

export function createStartArray(
  preset: ExtendedStartArrayPreset,
  length = 8,
): number[] {
  const base = Array.from({ length }, (_, i) => i + 1);

  switch (preset) {
    case "teachingExample":
      return [...TEACHING_EXAMPLE];
    case "sorted":
      return base;
    case "reversed":
      return [...base].reverse();
    case "nearlySorted": {
      const arr = [...base];
      if (arr.length > 3) {
        const i = Math.floor(arr.length / 2) - 1;
        const j = i + 1;
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }
    case "random":
    default: {
      const arr = [...base];
      for (let i = arr.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }
  }
}

export function generateBubbleSortSteps(input: number[]): BubbleSortStep[] {
  const arr = [...input];
  const steps: BubbleSortStep[] = [];
  const n = arr.length;

  if (n <= 1) {
    steps.push({
      type: "done",
      indices: [0, 0],
      arrayState: [...arr],
    });
    return steps;
  }

  for (let i = 0; i < n - 1; i += 1) {
    let swappedInThisPass = false;

    for (let j = 0; j < n - 1 - i; j += 1) {
      const k = j + 1;

      steps.push({
        type: "compare",
        indices: [j, k],
        arrayState: [...arr],
      });

      if (arr[j] > arr[k]) {
        [arr[j], arr[k]] = [arr[k], arr[j]];
        swappedInThisPass = true;

        steps.push({
          type: "swap",
          indices: [j, k],
          arrayState: [...arr],
        });
      }
    }

    if (!swappedInThisPass) {
      break;
    }
  }

  steps.push({
    type: "done",
    indices: [0, 0],
    arrayState: [...arr],
  });

  return steps;
}

