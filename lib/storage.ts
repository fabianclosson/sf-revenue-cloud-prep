import type { AttemptState, HistoryEntry } from "./types";

const ATTEMPT_PREFIX = "revcon.attempt.";
const HISTORY_KEY = "revcon.history";
const THEME_KEY = "revcon.theme";

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadAttempt(examId: number): AttemptState | null {
  if (!canUseStorage()) return null;
  try {
    const raw = window.localStorage.getItem(`${ATTEMPT_PREFIX}${examId}`);
    if (!raw) return null;
    return JSON.parse(raw) as AttemptState;
  } catch {
    return null;
  }
}

export function saveAttempt(attempt: AttemptState): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(
    `${ATTEMPT_PREFIX}${attempt.examId}`,
    JSON.stringify(attempt),
  );
}

export function clearAttempt(examId: number): void {
  if (!canUseStorage()) return;
  window.localStorage.removeItem(`${ATTEMPT_PREFIX}${examId}`);
}

export function loadHistory(): HistoryEntry[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as HistoryEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveHistoryEntry(entry: HistoryEntry): void {
  if (!canUseStorage()) return;
  const history = loadHistory().filter((item) => item.id !== entry.id);
  history.unshift(entry);
  window.localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 40)));
}

export function loadTheme(): "light" | "dark" | null {
  if (!canUseStorage()) return null;
  const value = window.localStorage.getItem(THEME_KEY);
  return value === "light" || value === "dark" ? value : null;
}

export function saveTheme(theme: "light" | "dark"): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(THEME_KEY, theme);
}

export const THEME_STORAGE_KEY = THEME_KEY;
