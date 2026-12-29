import { Disclaimer } from "./Disclaimer";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-elevated">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8">
        <p className="text-sm font-medium text-ink">
          Unofficial Salesforce Certified Revenue Management Consultant study site
        </p>
        <Disclaimer compact />
      </div>
    </footer>
  );
}
