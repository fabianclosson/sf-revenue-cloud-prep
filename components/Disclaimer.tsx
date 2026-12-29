import { DISCLAIMER } from "@/lib/site";

export function Disclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <p
      className={
        compact
          ? "text-sm leading-6 text-ink-muted"
          : "rounded-2xl border border-line bg-elevated px-4 py-3 text-sm leading-6 text-ink-muted"
      }
    >
      {DISCLAIMER}
    </p>
  );
}
