const STORAGE_KEY = "dinnx:visits";
const SENT_KEY = "dinnx:visits:sent";
const DIGITS = 5;
const DWELL_MS = 3000;
const startedAt = Date.now();

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function readStored(): number {
  try {
    const parsed = Number(localStorage.getItem(STORAGE_KEY));
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function writeStored(count: number): void {
  try {
    localStorage.setItem(STORAGE_KEY, String(count));
  } catch {
    return;
  }
}

function alreadySent(): boolean {
  try {
    return localStorage.getItem(SENT_KEY) === today();
  } catch {
    return false;
  }
}

function markSent(): void {
  try {
    localStorage.setItem(SENT_KEY, today());
  } catch {
    return;
  }
}

let current = readStored();
let armed = false;

function format(count: number): string {
  return String(count).padStart(DIGITS, "0");
}

function boxes(count: number): string {
  return format(count)
    .split("")
    .map((digit) => `<span>${digit}</span>`)
    .join("");
}

export function visitDigits(): string {
  return boxes(current);
}

export function visitLabel(count: number = current): string {
  return `visits #${format(count)}`;
}

function paint(): void {
  const html = boxes(current);
  document.querySelectorAll<HTMLElement>("[data-visits]").forEach((node) => {
    node.innerHTML = html;
  });
  const digits = document.getElementById("dg");
  if (digits) digits.innerHTML = html;
  const label = document.getElementById("vis");
  if (label) label.textContent = visitLabel();
}

async function request(method: "GET" | "POST"): Promise<number | null> {
  try {
    const response = await fetch("/api/visits", {
      method,
      credentials: "omit",
      cache: "no-store",
      headers: { accept: "application/json" },
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { count?: number };
    return typeof data.count === "number" ? data.count : null;
  } catch {
    return null;
  }
}

async function sync(method: "GET" | "POST"): Promise<boolean> {
  const count = await request(method);
  if (count === null) return false;
  current = count;
  writeStored(count);
  paint();
  return true;
}

const SIGNALS = ["pointerdown", "keydown", "touchstart"] as const;

export function initVisits(): void {
  if (armed) return;
  armed = true;
  void sync("GET");
  if (alreadySent()) return;
  const fire = (event: Event): void => {
    if (!event.isTrusted) return;
    SIGNALS.forEach((name) => window.removeEventListener(name, fire));
    const wait = Math.max(0, DWELL_MS - (Date.now() - startedAt));
    window.setTimeout(() => {
      if (document.visibilityState !== "visible") return;
      void sync("POST").then((ok) => {
        if (ok) markSent();
      });
    }, wait);
  };
  SIGNALS.forEach((name) => window.addEventListener(name, fire, { passive: true }));
}
