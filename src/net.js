import { Peer } from 'peerjs'
import { BOUND } from './ring.js'
import { tidyWheels } from './wheels.js'

const PROTO = 11, MAX = 8, PRE = 'valet2099-oda-', ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
const rnd = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => ABC[b % ABC.length]).join('')

export const tidyCode = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5)

const LIM = [...BOUND, 7, 160, 3, 63, 160, 160, 9999, 9999, 1e11], EXT = [30, 1, 1, 1, 1], ALL = [...LIM, ...EXT]
const int = (v, a, b) => Number.isInteger(v) && v >= a && v <= b
const near = (v, a, b) => Number.isFinite(v) && v >= a && v <= b

export const cleanRace = d => {
  if (!d || typeof d !== 'object' || !int(d.n, 1, 1e6) || !int(d.t, 0, 1) || !Array.isArray(d.p) || !d.p.length || d.p.length > MAX) return null
  if (!d.p.every(i => int(i, 0, 1e6)) || new Set(d.p).size !== d.p.length) return null
  return { n: d.n, t: d.t, q: String(d.q ?? '').slice(0, 12), p: d.p.slice(), e: near(d.e, -10, 1200) ? d.e : 0 }
}

export const cleanTrap = l => Array.isArray(l) ? l.slice(0, 32).filter(o => Array.isArray(o) && int(o[0], 0, 1e6) && near(o[2], 1, 600)).map(o => [o[0], String(o[1] ?? '').replace(/\s+/g, ' ').trim().slice(0, 14) || 'VALE', o[2]]) : []

export const cleanMatch = d => {
  const rows = (l, max, ok) => Array.isArray(l) && l.length <= max && l.every(r => Array.isArray(r) && ok(r))
  if (!d || typeof d !== 'object' || !int(d.s, 0, 2) || !int(d.n, 0, 1e6) || ![2, 3, 5].includes(d.l) || !near(d.z, -1e7, 1e7)) return null
  if (!rows(d.b, MAX, r => int(r[0], 1, 1e6) && int(r[1], 0, 199) && int(r[2], 0, 1))) return null
  if (!rows(d.i, 12, r => int(r[0], 0, 11) && int(r[1], 1, 3))) return null
  if (!rows(d.o, 16, r => int(r[0], 1, 1e6) && near(r[1], -40, 40) && near(r[2], -40, 40) && int(r[3], 0, 1e6))) return null
  if (!rows(d.p, MAX, r => int(r[0], 0, 1e6) && int(r[1], 0, 9999) && int(r[2], 0, 9999) && int(r[3], 0, 9999) && int(r[4], 0, 3) && int(r[5], 0, 1))) return null
  return { s: d.s, n: d.n, l: d.l, z: d.z, b: d.b.map(r => r.slice(0, 3)), i: d.i.map(r => r.slice(0, 2)), o: d.o.map(r => r.slice(0, 4)), p: d.p.map(r => r.slice(0, 6)) }
}

const cleanProf = d => d && typeof d === 'object' ? { n: String(d.n ?? '').slice(0, 14), c: String(d.c ?? '').slice(0, 12), p: int(d.p, 0, 99) ? d.p : 0, e: int(d.e, 0, 99) ? d.e : 0, l: String(d.l ?? '').slice(0, 9), w: tidyWheels(d.w) } : null

export const clean = m => {
  if (!m || typeof m !== 'object') return null
  if (m.k === 's') return Array.isArray(m.d) && [LIM.length, ALL.length].includes(m.d.length) && m.d.every((v, i) => near(v, -ALL[i], ALL[i])) ? { k: 's', d: m.d } : null
  if (m.k === 'c') {
    const d = String(m.d ?? '').replace(/\s+/g, ' ').trim().slice(0, 80)
    return d ? { k: 'c', d } : null
  }
  if (m.k === 'e') return Number.isInteger(m.d) && m.d >= 0 && m.d < 4 ? { k: 'e', d: m.d } : null
  if (m.k === 'g') {
    const d = cleanRace(m.d)
    return d && { k: 'g', d }
  }
  if (m.k === 'f') return Array.isArray(m.d) && m.d.length === 3 && int(m.d[0], 1, 1e6) && near(m.d[1], 1, 3600) && near(m.d[2], 0, 600) ? { k: 'f', d: m.d.slice() } : null
  if (m.k === 'q') return int(m.d, 1, 1e6) ? { k: 'q', d: m.d } : null
  if (m.k === 'v') return near(m.d, 1, 600) ? { k: 'v', d: m.d } : null
  if (m.k === 'm') {
    const d = cleanMatch(m.d)
    return d && { k: 'm', d }
  }
  if (m.k === 'x') return Array.isArray(m.d) && m.d.length > 1 && m.d.length < 7 && int(m.d[0], 1, 4) && int(m.d[1], 0, 1e6) && m.d.every(v => near(v, -1e6, 1e6)) ? { k: 'x', d: m.d.slice() } : null
  if (m.k === 'p') {
    const d = cleanProf(m.d)
    return d && { k: 'p', d }
  }
  if (m.k === 'b') return int(m.d, 1, 1e6) ? { k: 'b', d: m.d } : null
  if (m.k === 'y') return int(m.d, 0, 1) ? { k: 'y', d: m.d } : null
  if (m.k === 'u') return { k: 'u' }
  return null
}

export class Net {
  constructor(h) {
    this.h = h
    this.pre = PRE + (h.room || '')
    this.conns = new Map()
    this.next = 1
    this.me = null
    this.host = false
    this.dead = false
    this.beat = setInterval(() => this.pulse(), 3000)
  }
  create() {
    this.host = true
    const go = n => {
      const code = rnd(5), p = this.peer = new Peer(this.pre + code)
      p.on('open', () => {
        if (this.me !== null || this.dead) return
        this.code = code
        this.me = 0
        this.h.ready(0, [])
      })
      p.on('connection', c => this.accept(c))
      p.on('error', e => {
        if (e.type === 'unavailable-id' && this.me === null && n < 4) {
          p.destroy()
          go(n + 1)
        } else if (this.me === null) this.fail(e.type)
      })
      p.on('disconnected', () => setTimeout(() => {
        if (!this.dead && !p.destroyed && p.disconnected) p.reconnect()
      }, 3000))
    }
    go(0)
  }
  join(code) {
    this.code = code
    const p = this.peer = new Peer(PRE + 'c-' + rnd(14))
    p.on('open', () => {
      if (this.up || this.dead) return
      const c = this.up = p.connect(this.pre + code, { serialization: 'json', reliable: true })
      c.on('open', () => c.send({ k: 'hi', v: PROTO, p: this.h.self() }))
      c.on('data', m => this.fromHost(m))
      c.on('close', () => this.lost())
    })
    p.on('error', e => this.me === null && this.fail(e.type))
    this.wait = setTimeout(() => this.me === null && this.fail('timeout'), 25000)
  }
  accept(c) {
    if (this.dead) return c.close()
    c.seen = performance.now()
    c.on('data', m => this.fromClient(c, m))
    c.on('close', () => this.drop(c))
    c.on('error', () => this.drop(c))
  }
  deny(c, r) {
    c.send({ k: 'no', r })
    setTimeout(() => c.close(), 600)
  }
  fromClient(c, m) {
    const now = performance.now()
    c.seen = now
    if (!m || typeof m !== 'object') return
    if (!c.pid) {
      if (m.k !== 'hi') return
      if (m.v !== PROTO) return this.deny(c, 'ver')
      if (this.conns.size >= MAX - 1) return this.deny(c, 'full')
      c.pid = this.next++
      c.prof = this.h.prof(m.p)
      c.send({ k: 'wel', id: c.pid, th: this.h.theme, t: this.h.clock(), rc: this.h.raceInfo(), tv: this.h.trapInfo(), ar: this.h.match?.() ?? null, ps: [{ id: 0, p: this.h.self() }, ...[...this.conns.values()].map(o => ({ id: o.pid, p: o.prof }))] })
      this.conns.set(c.pid, c)
      const o = { k: 'in', id: c.pid, p: c.prof }
      this.cast(o, c.pid)
      this.h.msg(o)
      return
    }
    const o = clean(m)
    if (!o || 'gmx'.includes(o.k)) return
    if (o.k !== 's') {
      const last = c.last ||= {}
      if (now - (last[o.k] || 0) < 250) return
      last[o.k] = now
    }
    o.id = c.pid
    if (o.k === 'p') c.prof = this.h.prof(o.d)
    if (!'byu'.includes(o.k)) this.cast(o, c.pid)
    this.h.msg(o)
  }
  fromHost(m) {
    this.up.seen = performance.now()
    if (!m || typeof m !== 'object') return
    if (this.me === null) {
      if (m.k === 'no') return this.fail(m.r)
      if (m.k !== 'wel' || !Number.isInteger(m.id)) return
      clearTimeout(this.wait)
      this.me = m.id
      this.h.ready(m.id, Array.isArray(m.ps) ? m.ps.slice(0, MAX) : [], m.th, +m.t || 0, cleanRace(m.rc), cleanTrap(m.tv), cleanMatch(m.ar))
      return
    }
    if (!Number.isInteger(m.id)) return
    if (m.k === 'in' || m.k === 'out') return this.h.msg(m)
    const o = clean(m)
    if (o && (!'gmx'.includes(o.k) || m.id === 0)) this.h.msg({ ...o, id: m.id })
  }
  drop(c) {
    if (!c.pid || this.conns.get(c.pid) !== c) return
    this.conns.delete(c.pid)
    const o = { k: 'out', id: c.pid }
    this.cast(o)
    this.h.msg(o)
  }
  put(c, m) {
    if (!c?.open || m.k === 's' && c.dataChannel?.bufferedAmount > 60000) return
    c.send(m)
  }
  cast(m, not) {
    for (const [id, c] of this.conns) if (id !== not) this.put(c, m)
  }
  send(m) {
    if (this.me === null || this.dead) return
    this.host ? this.cast({ ...m, id: 0 }) : this.put(this.up, m)
  }
  pulse() {
    if (this.dead || this.me === null) return
    const now = performance.now()
    if (this.host) {
      for (const c of [...this.conns.values()]) if (now - c.seen > 20000) {
        this.drop(c)
        c.close()
      }
      this.cast({ k: 'k' })
    } else {
      this.put(this.up, { k: 'k' })
      if (now - this.up.seen > 20000) this.lost()
    }
  }
  fail(r) {
    if (this.dead) return
    this.close()
    this.h.fail(r)
  }
  lost() {
    if (this.dead) return
    const was = this.me !== null
    this.close()
    was ? this.h.lost() : this.h.fail('timeout')
  }
  close() {
    this.dead = true
    clearInterval(this.beat)
    clearTimeout(this.wait)
    this.peer?.destroy()
  }
}
