import { getStore } from '@netlify/blobs'

const MIN = 60000, SPAN = 3, KEEP = 5, FRESH = 10000, LIMIT = 128, SWEEP = 300
const seen = { t: 0, m: new Map(), swept: 0 }
const reply = (body, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } })

async function count(store, now) {
  const lists = await Promise.all(Array.from({ length: SPAN }, (_, i) => store.list({ prefix: `${now - i}/` })))
  const m = new Map()
  for (const { blobs } of lists) {
    const part = new Map()
    for (const { key } of blobs) {
      const [id, p] = key.slice(key.indexOf('/') + 1).split('.')
      part.set(id, part.get(id) || p === '1')
    }
    for (const [id, p] of part) if (!m.has(id)) m.set(id, p)
  }
  return m
}

async function sweep(store, now) {
  const { directories } = await store.list({ directories: true })
  const old = directories.filter(d => parseInt(d, 10) < now - KEEP).slice(0, 20)
  const keys = (await Promise.all(old.map(d => store.list({ prefix: `${parseInt(d, 10)}/` })))).flatMap(l => l.blobs.map(b => b.key)).slice(0, SWEEP)
  for (let i = 0; i < keys.length; i += 25) await Promise.all(keys.slice(i, i + 25).map(k => store.delete(k)))
}

export default async (req, context) => {
  if (req.method !== 'POST') return reply({}, 405)
  const site = req.headers.get('sec-fetch-site')
  if (site && site !== 'same-origin') return reply({}, 403)
  if (+(req.headers.get('content-length') || 0) > LIMIT) return reply({}, 413)
  let id, p
  try {
    const body = await req.text()
    if (body.length > LIMIT) return reply({}, 413)
    ;({ id, p } = JSON.parse(body))
  } catch {
    return reply({}, 400)
  }
  if (typeof id !== 'string' || !/^[0-9a-f]{32}$/.test(id) || p !== 0 && p !== 1) return reply({}, 400)
  try {
    const store = getStore({ name: 'live', consistency: 'strong' }), t = Date.now(), now = Math.floor(t / MIN)
    await store.set(`${now}/${id}.${p}`, '1')
    if (t - seen.t > FRESH) {
      seen.m = await count(store, now)
      seen.t = t
    }
    seen.m.set(id, p === 1)
    if (now - seen.swept >= KEEP) {
      seen.swept = now
      context.waitUntil(sweep(store, now).catch(() => {}))
    }
    return reply({ n: seen.m.size, p: [...seen.m.values()].filter(Boolean).length })
  } catch {
    return reply({})
  }
}

export const config = { path: '/api/live', rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] } }
