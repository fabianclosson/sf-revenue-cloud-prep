import Image from "next/image";
import Link from "next/link";
import { withBasePath } from "@/lib/site";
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
          <Image
            src={withBasePath("/badge.png")}
            alt="Salesforce Certified Revenue Management Consultant badge"
            width={40}
            height={40}
            className="h-10 w-10"
            priority
          />
          <span className="hidden sm:inline">Revenue Management Consultant</span>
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
