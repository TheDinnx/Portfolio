interface KvStore {
  get(key: string): Promise<string | null>
  put(key: string, value: string): Promise<void>
}

interface Context {
  env: { VISITS?: KvStore }
}

const headers = { 'content-type': 'application/json', 'cache-control': 'no-store' }

function reply(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers })
}

async function readCount(store: KvStore): Promise<number> {
  return parseInt((await store.get('count')) ?? '', 10) || 0
}

export async function onRequestGet({ env }: Context): Promise<Response> {
  if (!env.VISITS) return reply({ error: 'storage not configured' }, 503)
  return reply({ count: await readCount(env.VISITS) })
}

export async function onRequestPost({ env }: Context): Promise<Response> {
  if (!env.VISITS) return reply({ error: 'storage not configured' }, 503)
  const count = (await readCount(env.VISITS)) + 1
  await env.VISITS.put('count', String(count))
  return reply({ count })
}
