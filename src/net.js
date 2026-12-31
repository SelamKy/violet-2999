import { Peer } from 'peerjs'

const PROTO = 3, MAX = 8, PRE = 'valet2099-oda-', ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
const rnd = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => ABC[b % ABC.length]).join('')

export const tidyCode = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5)

export const clean = m => {
  if (!m || typeof m !== 'object') return null
  if (m.k === 's') return Array.isArray(m.d) && m.d.length === 10 && m.d.every(Number.isFinite) ? { k: 's', d: m.d } : null
  if (m.k === 'c') {
    const d = String(m.d ?? '').replace(/\s+/g, ' ').trim().slice(0, 80)
    return d ? { k: 'c', d } : null
  }
  if (m.k === 'e') return Number.isInteger(m.d) && m.d >= 0 && m.d < 4 ? { k: 'e', d: m.d } : null
  return m.k === 'h' ? { k: 'h' } : null
}

export class Net {
  constructor(h) {
    this.h = h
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
      const code = rnd(5), p = this.peer = new Peer(PRE + code)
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
      const c = this.up = p.connect(PRE + code, { serialization: 'json', reliable: true })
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
      c.send({ k: 'wel', id: c.pid, th: this.h.theme, t: this.h.clock(), ps: [{ id: 0, p: this.h.self() }, ...[...this.conns.values()].map(o => ({ id: o.pid, p: o.prof }))] })
      this.conns.set(c.pid, c)
      const o = { k: 'in', id: c.pid, p: c.prof }
      this.cast(o, c.pid)
      this.h.msg(o)
      return
    }
    const o = clean(m)
    if (!o) return
    if (o.k !== 's') {
      if (now - (c.last || 0) < 250) return
      c.last = now
    }
    o.id = c.pid
    this.cast(o, c.pid)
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
      this.h.ready(m.id, Array.isArray(m.ps) ? m.ps.slice(0, MAX) : [], m.th, +m.t || 0)
      return
    }
    if (!Number.isInteger(m.id)) return
    if (m.k === 'in' || m.k === 'out') return this.h.msg(m)
    const o = clean(m)
    if (o) this.h.msg({ ...o, id: m.id })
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
