const STORAGE_KEY = "dinnx:visits";
const DIGITS = 4;

interface Cached {
  day: string;
  count: number;
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function readCache(): Cached | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Cached;
    return typeof parsed?.count === "number" ? parsed : null;
  } catch {
    return null;
  }
}

function writeCache(count: number): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ day: today(), count }));
  } catch {
    return;
  }
}

function format(count: number): string {
  return String(count).padStart(DIGITS, "0");
}

export function visitDigits(): string {
  const cached = readCache();
  return format(cached ? cached.count : 0);
}

export function visitLabel(...args: unknown[]): string {
  const numeric = args.find((value) => typeof value === "number") as number | undefined;
  const count = typeof numeric === "number" ? numeric : Number(visitDigits());
  return `visits #${format(Number.isFinite(count) ? count : 0)}`;
}

export async function reportVisit(): Promise<number> {
  const cached = readCache();
  if (cached && cached.day === today()) return cached.count;
  try {
    const response = await fetch("/api/visits", {
      method: "POST",
      credentials: "omit",
      headers: { accept: "application/json" },
    });
    if (!response.ok) return cached ? cached.count : 0;
    const data = (await response.json()) as { count?: number };
    const count = typeof data.count === "number" ? data.count : cached ? cached.count : 0;
    writeCache(count);
    return count;
  } catch {
    return cached ? cached.count : 0;
  }
}

function paint(count: number): void {
  const text = format(count);
  document.querySelectorAll<HTMLElement>("[data-visits]").forEach((node) => {
    node.textContent = text;
  });
  const target = document.getElementById("dg");
  if (target) target.textContent = text;
}

let armed = false;

export function armVisitCounter(): void {
  if (armed) return;
  armed = true;
  const fire = (): void => {
    window.removeEventListener("pointerdown", fire);
    window.removeEventListener("keydown", fire);
    window.removeEventListener("scroll", fire);
    window.removeEventListener("touchstart", fire);
    void reportVisit().then(paint);
  };
  window.addEventListener("pointerdown", fire, { once: true, passive: true });
  window.addEventListener("keydown", fire, { once: true });
  window.addEventListener("scroll", fire, { once: true, passive: true });
  window.addEventListener("touchstart", fire, { once: true, passive: true });
}

export function initVisits(..._args: unknown[]): void {
  armVisitCounter();
}

if (typeof window !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", armVisitCounter, { once: true });
  } else {
    armVisitCounter();
  }
}
