import { type AnxietyType, type ResultType } from "@/lib/quiz-data";
import { TYPE_LABELS } from "@/lib/quiz-data";
import { MascotIllustration } from "@/components/mascots/mascot-illustrations";
import { MASCOT_META } from "@/components/mascots/mascot-data";
import { toTypeLabel } from "@/lib/scoring";

interface MascotPanelProps {
  primaryType: ResultType;
  secondaryType: AnxietyType | null;
}

export function MascotPanel({ primaryType, secondaryType }: MascotPanelProps) {
  const mascot = MASCOT_META[primaryType];

  return (
    <section
      className="mt-6 rounded-3xl border border-[color:var(--line)] bg-[color:var(--surface)] p-4 sm:p-5"
      style={{
        backgroundImage: `linear-gradient(160deg, ${mascot.accentSoft} 0%, rgba(255,255,255,0.98) 68%)`,
      }}
      aria-label="Your AI anxiety mascot"
    >
      <div className="grid items-center gap-4 lg:grid-cols-[1.05fr_1fr]">
        <div className="order-2 lg:order-1">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--ink)]">
            Your AI anxiety mascot
          </p>

          <h2 className="mt-2 text-xl font-semibold text-[color:var(--ink-strong)] sm:text-2xl">
            {mascot.displayName}
          </h2>

          <p className="mt-3 text-sm leading-7 text-[color:var(--ink)] sm:text-base">
            {mascot.caption}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-wide text-[color:var(--ink-strong)]"
              style={{ borderColor: mascot.accent, backgroundColor: mascot.accentSoft }}
            >
              Primary: {toTypeLabel(primaryType)}
            </span>
            {secondaryType ? (
              <span className="inline-flex items-center rounded-full border border-[color:var(--line)] bg-white px-3 py-1 text-xs font-medium text-[color:var(--ink)]">
                Secondary vibe: {TYPE_LABELS[secondaryType]}
              </span>
            ) : null}
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <MascotIllustration
            type={primaryType}
            className="mx-auto block w-full max-w-[360px] mascot-card-entrance"
          />
        </div>
      </div>
    </section>
  );
}
