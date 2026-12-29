import { Disclaimer } from "./Disclaimer";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-elevated">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8">
        <p className="text-sm font-medium text-ink">
          Unofficial Salesforce Certified Revenue Management Consultant study site
        </p>
        <Disclaimer compact />
        <p className="text-xs text-ink-muted">
          <a
            href="https://www.transforma.ca"
            className="underline-offset-2 hover:text-ink hover:underline"
          >
            by Transforma
          </a>
        </p>
      </div>
    </footer>
  );
}
