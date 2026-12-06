interface Env {
  VISITS?: {
    get(key: string): Promise<string | null>;
    put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
  };
}

interface Context {
  request: Request;
  env: Env;
}

const BOT_PATTERN =
  /bot|crawl|spider|slurp|headless|phantom|puppeteer|playwright|selenium|lighthouse|pagespeed|curl|wget|httpclient|python-requests|aiohttp|axios|node-fetch|undici|go-http|okhttp|java\/|scrapy|facebookexternalhit|embedly|preview|monitor|uptime|pingdom|statuscake|ahrefs|semrush|mj12|dotbot|bingpreview|yandex|baidu|duckduck|applebot|gptbot|chatgpt|claude|ccbot|perplexity|bytespider|petalbot|amazonbot|googlebot|bingbot/i;

const START_AT = 26;
const DAY_SECONDS = 86400;
const MAX_PER_IP = 3;

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store, no-cache, must-revalidate",
    },
  });
}

function dayStamp(): string {
  return new Date().toISOString().slice(0, 10);
}

async function hash(value: string, size = 8): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest))
    .slice(0, size)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function readCount(env: Env): Promise<number> {
  if (!env?.VISITS) return START_AT;
  const parsed = Number(await env.VISITS.get("count"));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : START_AT;
}

function looksLikeBrowser(request: Request): boolean {
  const agent = request.headers.get("user-agent") ?? "";
  const language = request.headers.get("accept-language") ?? "";
  const mode = request.headers.get("sec-fetch-mode") ?? "";
  const dest = request.headers.get("sec-fetch-dest") ?? "";
  if (agent.length < 20 || BOT_PATTERN.test(agent)) return false;
  if (language.length === 0) return false;
  if (mode !== "cors" && mode !== "same-origin") return false;
  if (dest !== "empty") return false;
  return true;
}

function fromOwnSite(request: Request): boolean {
  if (request.headers.get("sec-fetch-site") !== "same-origin") return false;
  try {
    const origin = new URL(request.headers.get("origin") ?? "");
    return origin.host === new URL(request.url).host;
  } catch {
    return false;
  }
}

export const onRequestGet = async ({ env }: Context): Promise<Response> => {
  return json({ ok: true, count: await readCount(env) });
};

export const onRequestPost = async ({ request, env }: Context): Promise<Response> => {
  if (!env?.VISITS) {
    return json({ ok: true, counted: false, count: START_AT });
  }
  const address = request.headers.get("cf-connecting-ip") ?? "";
  if (!address || !looksLikeBrowser(request) || !fromOwnSite(request)) {
    return json({ ok: false, counted: false, count: await readCount(env) });
  }

  const agent = request.headers.get("user-agent") ?? "";
  const ipKey = `ip:${dayStamp()}:${await hash(address)}`;
  const agentId = await hash(agent, 6);
  const known = ((await env.VISITS.get(ipKey)) ?? "").split(",").filter(Boolean);

  if (known.includes(agentId) || known.length >= MAX_PER_IP) {
    return json({ ok: true, counted: false, count: await readCount(env) });
  }

  known.push(agentId);
  await env.VISITS.put(ipKey, known.join(","), { expirationTtl: DAY_SECONDS * 2 });

  const next = (await readCount(env)) + 1;
  await env.VISITS.put("count", String(next));

  return json({ ok: true, counted: true, count: next });
};
