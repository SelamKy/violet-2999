import { getStore } from '@netlify/blobs'

const ALIVE = 40000, LEFT = 60000, LIMIT = 128, SWEEP = 300
const ENTRY = /^on\/([0-9a-f]{32})\.([0-9a-f]{8})\.([01x])\.(\d{13})$/
const reply = (body, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } })

function tally(blobs, own, now) {
  const tabs = new Map([[`${own.id}.${own.t}`, { id: own.id, p: own.p, at: now }]]), left = new Set(), old = []
  for (const { key } of blobs) {
    const [, id, t, s, ts] = ENTRY.exec(key) || [], at = +ts, tab = `${id}.${t}`
    if (!id || now - at > (s === 'x' ? LEFT : ALIVE)) {
      old.push(key)
      continue
    }
    if (s === 'x') {
      left.add(tab)
      continue
    }
    if (id === own.id && t === own.t && at < now) old.push(key)
    const e = tabs.get(tab)
    if (!e || at > e.at) tabs.set(tab, { id, p: +s, at })
  }
  const players = new Map()
  for (const [tab, e] of tabs) if (!left.has(tab)) players.set(e.id, players.get(e.id) || e.p === 1)
  return { n: players.size, p: [...players.values()].filter(Boolean).length, old }
}

async function sweep(store, keys) {
  for (let i = 0; i < Math.min(keys.length, SWEEP); i += 25) await Promise.all(keys.slice(i, Math.min(i + 25, SWEEP)).map(k => store.delete(k)))
}

export default async (req, context) => {
  if (req.method !== 'POST') return reply({}, 405)
  const site = req.headers.get('sec-fetch-site')
  if (site && site !== 'same-origin') return reply({}, 403)
  if (+(req.headers.get('content-length') || 0) > LIMIT) return reply({}, 413)
  let id, t, p, leave
  try {
    const body = await req.text()
    if (body.length > LIMIT) return reply({}, 413)
    ;({ id, t, p, leave } = JSON.parse(body))
  } catch {
    return reply({}, 400)
  }
  if (typeof id !== 'string' || !/^[0-9a-f]{32}$/.test(id) || typeof t !== 'string' || !/^[0-9a-f]{8}$/.test(t)) return reply({}, 400)
  if (leave !== 1 && p !== 0 && p !== 1) return reply({}, 400)
  try {
    const store = getStore({ name: 'live', consistency: 'strong' }), now = Date.now()
    if (leave === 1) {
      await store.set(`on/${id}.${t}.x.${now}`, '1')
      return reply({})
    }
    const [{ blobs }] = await Promise.all([store.list(), store.set(`on/${id}.${t}.${p}.${now}`, '1')])
    const { n, p: playing, old } = tally(blobs, { id, t, p }, now)
    if (old.length) context.waitUntil(sweep(store, old).catch(() => {}))
    return reply({ n, p: playing })
  } catch {
    return reply({})
  }
}

export const config = { path: '/api/live', rateLimit: { windowLimit: 240, windowSize: 60, aggregateBy: ['ip', 'domain'] } }
