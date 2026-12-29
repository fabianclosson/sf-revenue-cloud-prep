import { DOMAINS } from "@/lib/domains";

export function DomainBars() {
  return (
    <ul className="space-y-3">
      {DOMAINS.map((domain) => (
        <li key={domain.name}>
          <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
            <span className="font-medium text-ink">{domain.name}</span>
            <span className="tabular-nums text-ink-muted">
              {domain.weight}% · {domain.questionsPerExam} Qs
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-accent"
              style={{ width: `${domain.weight * 4.5}%` }}
              aria-hidden="true"
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
