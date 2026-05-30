import { type ResultType } from "@/lib/quiz-data";
import { typeColorClass } from "@/lib/result-helpers";
import { toTypeLabel } from "@/lib/scoring";

interface TypeChipProps {
  type: ResultType;
}

export function TypeChip({ type }: TypeChipProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${typeColorClass(
        type
      )}`}
    >
      {toTypeLabel(type)}
    </span>
  );
}
