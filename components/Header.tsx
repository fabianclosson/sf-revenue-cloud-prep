import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "/theory", label: "Theory" },
  { href: "/exams", label: "Mock exams" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-sm text-white">
            RC
          </span>
          <span className="hidden sm:inline">Rev-Con-201 Prep</span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1.5 text-sm font-medium text-ink-muted hover:bg-muted hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
