import { Fe, Mt, ct, Ri, Vi, kt, C, At, nl, lr, ve, Pt, oi } from './three.js'
import { Do, Ee, No, mr, at, ht, sh, Hl, e0 } from './game.js'
import { Rival } from './world.js'
import { Net, tidyCode } from './net.js'
import { SIGN, signCanvas } from './look.js'

const row = (x, z, axis, n, rot, empty) => ({ x, z, axis, n, rot, empty, step: 3 })
const loop = (r, n) => Array.from({ length: n }, (_, i) => {
  const a = i / n * Math.PI * 2
  return [Math.sin(a) * r, Math.cos(a) * r, r * 4 / n, 0.14, a]
})

export const AD = {
  tr: 'Online Rush', en: 'Online Rush', size: [54, 54], start: [16.5, 17, 180],
  rows: [
    row(-16.5, 23.6, 'x', 12, 0, [1, 4, 5, 8, 10]), row(-16.5, -23.6, 'x', 12, 180, [0, 3, 6, 7, 11]),
    row(23.6, -16.5, 'z', 12, 90, [2, 4, 7, 9]), row(-23.6, -16.5, 'z', 12, -90, [1, 4, 7, 10]),
    row(7.5, 10, 'x', 3, 180, [0, 1, 2]), row(10, -13.5, 'z', 3, -90, [0, 2]),
    row(-13.5, -10, 'x', 3, 0, [0, 1, 2]), row(-10, 7.5, 'z', 3, 90, [0, 2])
  ],
  walls: [[3.2, 10, 5.6, 0.6], [3.6, -10, 6.2, 0.6]],
  pillars: [[0, 16.8], [0, -16.8], [23.6, 23.6], [-23.6, 23.6], [23.6, -23.6], [-23.6, -23.6]],
  cones: [[13.6, -3.4], [13.6, 3.4], [-13.6, -3.4], [-13.6, 3.4], [3.6, 19], [-3.6, 14.6], [3.6, -14.6], [-3.6, -19]],
  movers: [
    { t: 'spin', x: 0, z: 0, l: 12, v: 0.9 },
    { t: 'gate', x: -3, z: 10, w: 6, p: 6, open: 0.55 }, { t: 'gate', x: -2.6, z: -10, w: 6, p: 6, open: 0.55, off: 0.5 },
    { t: 'laser', x: 16.4, z: 0, w: 8.8, p: 3.4, on: 0.45 }, { t: 'laser', x: -16.4, z: 0, w: 8.8, p: 3.4, on: 0.45, off: 0.5 }
  ],
  lines: loop(6.9, 36)
}

const PADS = [[0, 13.4], [0, -13.4], [9.6, 0.6], [-9.6, 0.6], [17.8, 8], [-17.8, -8]]
const SPAWN = [[16.5, 17, 180], [-16.5, -17, 0], [17, -16.5, -90], [-17, 16.5, 90], [19.3, 17, 180], [-19.3, -17, 0], [17, -19.3, -90], [-17, 19.3, 90]]
const MAX = 7, OILS = 16, LENS = [2, 3, 5], KINDS = ['', 'nitroP', 'shockP', 'oilP'], PAY = [200, 120, 60]
const NONE = { dist: 99, ok: false, inside: false, okDir: true }
const r3 = v => Math.round(v * 1000) / 1000
const el = (tag, cls, text) => {
  const d = document.createElement(tag)
  if (cls) d.className = cls
  if (text !== undefined) d.textContent = text
  return d
}
const btn = (a, v, text, cls) => {
  const b = el('button', cls, text)
  b.dataset.a = a
  if (v !== null) b.dataset.v = v
  return b
}

const icon = k => {
  const c = document.createElement('canvas'), x = c.getContext('2d'), col = [0, SIGN.yellow, SIGN.ember, '#b9bec6'][k]
  c.width = c.height = 128
  x.beginPath()
  x.moveTo(28, 6)
  x.lineTo(122, 6)
  x.lineTo(100, 122)
  x.lineTo(6, 122)
  x.closePath()
  x.fillStyle = 'rgba(9,10,13,.86)'
  x.fill()
  x.strokeStyle = x.fillStyle = col
  x.lineWidth = 6
  x.stroke()
  x.lineWidth = 11
  x.beginPath()
  if (k === 1) for (const y of [62, 92]) {
    x.moveTo(38, y)
    x.lineTo(64, y - 28)
    x.lineTo(90, y)
  } else if (k === 2) {
    x.arc(64, 64, 32, 0, 7)
    x.moveTo(74, 64)
    x.arc(64, 64, 10, 0, 7)
  } else {
    x.moveTo(64, 26)
    x.bezierCurveTo(74, 48, 92, 58, 92, 76)
    x.arc(64, 76, 28, 0, Math.PI)
    x.bezierCurveTo(36, 58, 54, 48, 64, 26)
    x.fill()
  }
  x.stroke()
  return c
}

export class Arena {
  constructor(g) {
    this.g = g
    this.room = 'r-'
    this.theme = 'neon'
    this.on = false
    this.net = null
    this.me = 0
    this.ps = new Map()
    this.rivals = new Map()
    this.pos = new Map()
    this.meta = new Map()
    this.oilT = new Map()
    this.padT = new Map()
    this.st = null
    this.n = 0
    this.seq = 1
    this.sent = 0
    this.sendT = 0
    this.t0 = performance.now()
    this.text = ''
    this.tmp = null
    setInterval(() => this.pump(), 250)
    addEventListener('pagehide', () => this.net?.close())
  }
  get host() {
    return !!this.net?.host
  }
  get el() {
    return this.st ? this.clock() - this.st.z : 0
  }
  get left() {
    return Math.max(0, this.st.l * 60 - Math.max(0, this.el))
  }
  get run() {
    return !!this.st && this.st.s === 1 && this.el >= 0 && this.left > 0
  }
  get held() {
    return !this.run
  }
  get mine() {
    return this.st?.p.find(p => p[0] === this.me)
  }
  get mass() {
    return this.g.spec.stats.mass
  }
  clock() {
    return (performance.now() - this.t0) / 1000
  }
  self() {
    return this.g.world.self()
  }
  prof(p) {
    return this.g.world.prof(p)
  }
  raceInfo() {
    return null
  }
  trapInfo() {
    return []
  }
  match() {
    return this.st
  }
  name(id) {
    return id === this.me ? this.self().n : this.ps.get(id)?.n || 'VALE'
  }
  car(id) {
    return id === this.me ? this.g.spec : Do(this.ps.get(id)?.c)
  }
  act(e, v) {
    const g = this.g, s = this.st
    if (e === 'a-solo') g.start('rush')
    else if (e === 'a-host' || e === 'a-join') {
      const code = tidyCode(at('#rcode')?.value)
      if (e === 'a-join' && code.length !== 5) return this.note(Ee('e-code'), true)
      this.quit()
      this.note(Ee('wait'))
      this.net = new Net(this)
      e === 'a-host' ? this.net.create() : this.net.join(code)
    } else if (e === 'a-leave') {
      this.quit()
      g.state === 'menu' ? g.ui.show('rush') : g.menu('rush')
    } else if (e === 'a-copy') {
      g.copy(this.net?.code || '')
      const b = at('#lobby .cd')
      if (b) b.textContent = Ee('copied')
      setTimeout(() => {
        this.key1 = ''
        this.render()
      }, 1200)
    } else if (!s) return
    else if (e === 'a-ready' && !this.host && this.mine) {
      this.mine[5] = this.mine[5] ? 0 : 1
      this.net?.send({ k: 'y', d: this.mine[5] })
      this.render()
    } else if (e === 'a-len' && this.host && LENS.includes(+v)) {
      s.l = +v
      this.push()
    } else if (e === 'a-car') this.pick(v)
    else if (e === 'a-go' && this.host) this.launch()
    else if (e === 'a-lobby' && this.host) {
      s.s = 0
      for (const p of s.p) p[5] = p[0] ? 0 : 1
      this.push()
      this.pump()
    } else if (e === 'a-use') this.use()
  }
  pick(id) {
    const g = this.g
    if (!g.save.owned.includes(id) || this.on) return
    g.save.car = id
    g.spec = g.view = Do(id)
    g.store()
    g.setCar(g.spec)
    g.wallText()
    clearTimeout(this.pickT)
    this.pickT = setTimeout(() => this.net?.send({ k: 'p', d: this.self() }), 300)
    this.render()
  }
  ready(id, ps, th, t, rc, tv, ar) {
    this.me = id
    this.t0 = performance.now() - (t || 0) * 1000
    this.ps.clear()
    for (const o of ps) if (Number.isInteger(o?.id) && o.id !== id) this.ps.set(o.id, this.prof(o.p))
    this.n = 0
    this.st = ar || { s: 0, n: 0, l: 3, z: 0, b: [], i: [], o: [], p: [[id, 0, 0, 0, 0, id ? 0 : 1]] }
    this.note('')
    this.g.ui.show('lobby')
    this.pump()
  }
  fail(r) {
    this.net = null
    this.note(Ee(['peer-unavailable', 'full', 'ver', 'timeout'].includes(r) ? 'e-' + r : 'e-net'), true)
  }
  lost() {
    this.net = null
    this.gone = true
    if (this.st) this.st = { ...this.st, s: 2, b: [], i: [], o: [] }
    if (this.on && !this.done) this.podium()
    else if (this.on) this.results()
    for (const r of this.rivals.values()) r.dispose()
    this.rivals.clear()
    this.pump()
  }
  note(t, bad) {
    this.text = t
    this.bad = bad
    const e = at('#rmsg')
    if (!e) return
    e.textContent = t
    e.classList.toggle('bad', !!bad)
  }
  msg(m) {
    const s = this.st, { id, d } = m
    if (!s) return
    if (m.k === 's') {
      this.pos.set(id, d)
      return this.rivals.get(id)?.push(d)
    }
    if (m.k === 'in') {
      if (id === this.me) return
      this.ps.set(id, this.prof(m.p))
      if (this.on) {
        this.add(id)
        this.g.ui.pop(`${this.name(id)} ${Ee('joined')}`)
      }
      this.g.audio.chip()
      if (this.host) {
        s.p.push([id, 0, 0, 0, 0, 0])
        this.push()
      } else this.render()
    } else if (m.k === 'out') {
      if (!this.ps.has(id)) return
      if (this.on) this.g.ui.pop(`${this.name(id)} ${Ee('left')}`)
      this.rivals.get(id)?.dispose()
      for (const l of [this.rivals, this.ps, this.pos, this.meta]) l.delete(id)
      s.p = s.p.filter(p => p[0] !== id)
      this.host ? this.push() : this.render()
    } else if (m.k === 'p' && this.ps.has(id)) {
      const was = this.ps.get(id).c
      this.ps.set(id, this.prof(d))
      if (this.on && was !== this.ps.get(id).c) this.add(id)
      this.render()
    } else if (m.k === 'x') this.effect(d)
    else if (m.k === 'm' && !this.host) {
      this.st = d
      this.render()
      this.pump()
    } else if (!this.host) return
    else if (m.k === 'b') this.claim(id, d)
    else if (m.k === 'u') this.spend(id)
    else if (m.k === 'y') {
      const p = s.p.find(o => o[0] === id)
      if (!p || s.s === 1) return
      p[5] = d
      this.push()
    }
  }
  pump() {
    const g = this.g, s = this.st
    if (!s || !this.net && !this.gone) return
    this.think()
    if (g.busy) return
    if (this.gone && !g.duel) {
      this.quit()
      g.ui.show('rush')
      return this.note(Ee('lostR'), true)
    }
    if (s.s === 1 && this.n !== s.n) {
      this.n = s.n
      g.duel && this.on ? this.begin() : g.start('duel')
    } else if (s.s === 0 && g.duel) g.menu('lobby')
    else if (s.s === 2 && this.on && !this.done) this.podium()
  }
  launch() {
    const s = this.st
    if (s.s === 1 || s.p.length < 2 || s.s === 0 && s.p.some(p => !p[5])) return this.g.audio.deny()
    Object.assign(s, { s: 1, n: s.n + 1, z: r3(this.clock() + (this.on ? 4.2 : 6.5)), b: [], i: [], o: [] })
    for (const p of s.p) p.splice(1, 4, 0, 0, 0, 0)
    this.meta.clear()
    this.oilT.clear()
    this.padT.clear()
    this.push()
    this.pump()
  }
  push() {
    this.sent = performance.now()
    this.net?.send({ k: 'm', d: this.st })
    this.render()
  }
  poses() {
    const v = this.g.v, out = this.on ? [[this.me, v.x, v.z]] : []
    for (const [id, d] of this.pos) if (this.ps.has(id)) out.push([id, d[0], d[1]])
    return out
  }
  think() {
    const s = this.st, now = performance.now()
    if (!this.host || !s) return
    if (s.s !== 1) {
      if (now - this.sent > 2000) this.push()
      return
    }
    const e = this.el
    if (s.p.length < 2 || e >= s.l * 60) {
      Object.assign(s, { s: 2, b: [], i: [], o: [] })
      this.push()
      return
    }
    let dirty = now - this.sent > 1000
    if (this.on && e > -1) {
      const n = s.p.length, want = Math.max(1, Math.min(n - 1, MAX, Math.ceil(n * 0.6))), cars = this.poses()
      const old = s.b.filter(b => now - (this.padT.get('b' + b[0]) || now) > 40000)
      if (old.length) {
        s.b = s.b.filter(b => !old.includes(b))
        dirty = true
      }
      while (s.b.length > want) {
        s.b.pop()
        dirty = true
      }
      while (s.b.length < want && this.light(cars, now)) dirty = true
      if (e >= 0) PADS.forEach(([x, z], i) => {
        const k = s.i.findIndex(o => o[0] === i)
        if (k < 0) {
          if (!this.padT.has(i)) this.padT.set(i, now + i * 900)
          else if (now > this.padT.get(i)) {
            s.i.push([i, 1 + Math.floor(Math.random() * 3)])
            dirty = true
          }
          return
        }
        const c = cars.find(o => Math.hypot(o[1] - x, o[2] - z) < 2.1 && s.p.some(p => p[0] === o[0] && !p[4]))
        if (!c) return
        const kind = s.i.splice(k, 1)[0][1]
        s.p.find(p => p[0] === c[0])[4] = kind
        this.padT.set(i, now + 9000)
        this.fire([2, c[0], kind])
        dirty = true
      })
      const live = s.o.filter(o => now < (this.oilT.get(o[0]) || 0))
      if (live.length < s.o.length) {
        s.o = live
        dirty = true
      }
    }
    if (dirty) this.push()
  }
  light(cars, now) {
    const s = this.st, bays = this.g.lay.bays
    const open = bays.map((b, i) => i).filter(i => bays[i].free && i !== this.lastBay && !s.b.some(b => Math.hypot(bays[b[1]].x - bays[i].x, bays[b[1]].z - bays[i].z) < 8) && !cars.some(c => Math.hypot(c[1] - bays[i].x, c[2] - bays[i].z) < 5))
    if (!open.length) return false
    const i = open[Math.floor(Math.random() * open.length)], id = this.seq++
    s.b.push([id, i, !s.b.some(b => b[2]) && Math.random() < 0.12 ? 1 : 0])
    this.padT.set('b' + id, now)
    return true
  }
  claim(id, seq) {
    const s = this.st, k = s.b.findIndex(b => b[0] === seq), p = s.p.find(o => o[0] === id)
    if (!this.run || !this.on || k < 0 || !p) return
    const bay = this.g.lay.bays[s.b[k][1]], c = this.car(id), v = this.g.v, d = id === this.me ? [v.x, v.z, v.r, v.speed] : this.pos.get(id)
    if (!d || Math.abs(d[3]) > 2.5) return
    const q = e0({ x: d[0], z: d[1], r: d[2], hl: c.L / 2 - 0.04, hw: c.W / 2 - 0.03 }, { ...bay, mode: 'any' })
    if (!q.ok) return
    const now = performance.now(), m = this.meta.get(id), chain = m && now - m.t < 20000 ? m.n + 1 : 1, gold = s.b[k][2], fine = q.precision >= 0.8 ? 1 : 0, back = q.flip ? 1 : 0
    const pts = (gold ? 3 : 1) + fine + back + Math.min(chain - 1, 3)
    this.meta.set(id, { t: now, n: chain })
    p[1] += pts
    p[2]++
    p[3] = chain
    this.lastBay = s.b[k][1]
    s.b.splice(k, 1)
    this.fire([1, id, this.lastBay, pts, gold + fine * 2 + back * 4, chain])
    this.think()
    this.push()
  }
  spend(id) {
    const s = this.st, p = s.p.find(o => o[0] === id)
    if (!this.run || !p?.[4]) return
    const v = this.g.v, d = id === this.me ? [v.x, v.z, v.r] : this.pos.get(id), k = p[4]
    if (!d) return
    p[4] = 0
    if (k === 1) this.fire([4, id])
    else if (k === 2) this.fire([3, id, r3(d[0]), r3(d[1])])
    else {
      const b = this.car(id).L / 2 + 1.7, o = this.seq++
      if (s.o.length >= OILS) s.o.shift()
      s.o.push([o, r3(ht(d[0] - Math.sin(d[2]) * b, -27, 27)), r3(ht(d[1] - Math.cos(d[2]) * b, -27, 27)), id])
      this.oilT.set(o, performance.now() + 14000)
    }
    this.push()
  }
  fire(d) {
    this.net?.send({ k: 'x', d })
    this.effect(d)
  }
  use() {
    if (!this.on || !this.run || !this.mine?.[4]) return
    if (this.host) return this.spend(this.me)
    this.pose()
    this.net?.send({ k: 'u' })
  }
  effect([t, id, a, b, c, n]) {
    if (!this.on) return
    const g = this.g, me = id === this.me
    if (t === 1) {
      const bay = g.lay.bays[a]
      if (!bay) return
      if (!me) return g.ui.pop(`${this.name(id)} +${b}`)
      const more = [c & 1 && Ee('goldB'), c & 2 && Ee('fineB'), c & 4 && Ee('backB'), n > 1 && `${Ee('combo')} x${n}`].filter(Boolean).join(', ')
      g.fx.burst(bay.x, bay.z, g.car.neonC)
      g.gfx.final.uniforms.flash.value = 0.12
      g.audio.star(Math.min(2, n - 1))
      g.audio.chip()
      g.ui.pop(`+${b}`, 'g')
      if (more) g.ui.pop(more, 'c')
      this.hold = 0
    } else if (t === 2) {
      if (!me) return
      g.ui.pop(Ee(KINDS[a]) || '', 'c')
      g.audio.coin()
    } else if (t === 3) {
      const w = this.waves.find(o => o.k >= 1) || this.waves[0], v = g.v, dx = v.x - a, dz = v.z - b, q = Math.hypot(dx, dz)
      w.k = 0
      w.m.position.set(a, 0.25, b)
      g.audio.burst(900, 0.5, ht(0.7 - q / 60, 0.1, 0.7))
      g.audio.tone(90, 0.5, 'sine', ht(0.6 - q / 70, 0.1, 0.6), 0, 34)
      if (me || q > 12 || q < 0.01) return
      const j = (4 + 9 * (1 - q / 12)) / Math.pow(this.mass, 0.7)
      v.vx += dx / q * j
      v.vz += dz / q * j
      v.w = ht(v.w + (Math.random() - 0.5) * 4, -4, 4)
      g.rig.shake = 1.2
      this.hold = 0
    } else if (t === 4 && me) {
      this.boostT = 1.7
      g.v.nitro = 1
      g.audio.burst(1600, 0.7, 0.3)
    }
  }
  enter() {
    const g = this.g, ic = this.icons ||= [0, 1, 2, 3].map(k => k ? icon(k) : null)
    this.on = true
    this.tmp ||= new C()
    this.root = new At()
    g.scene.add(this.root)
    this.tex = ic.map(c => {
      if (!c) return null
      const t = new Vi(c)
      t.colorSpace = kt
      return t
    })
    this.gold = new Vi(signCanvas(256, SIGN.yellow))
    this.gold.colorSpace = kt
    this.marks = Array.from({ length: MAX }, () => {
      const m = new Hl(g.time)
      m.iconM.map = g.target.iconM.map
      m.group.visible = false
      this.root.add(m.group)
      return m
    })
    const flat = new nl(1, 1.2, 40).rotateX(-Math.PI / 2), face = new Mt(1.3, 1.3)
    this.padM = new ct({ color: new ve(1.7, 0.55, 0.22), transparent: true, side: Pt, depthWrite: false })
    this.pads = PADS.map(([x, z]) => {
      const base = new Fe(flat, this.padM), m = new Fe(face, new ct({ map: this.tex[1], transparent: true, side: Pt, fog: false }))
      base.position.set(x, 0.022, z)
      base.layers.set(1)
      m.position.set(x, 1.3, z)
      m.visible = false
      this.root.add(base, m)
      return m
    })
    const pool = new lr(1.75, 30).rotateX(-Math.PI / 2), slick = new Ri({ color: 0x050608, roughness: 0.06, metalness: 0.75, transparent: true, opacity: 0.9, depthWrite: false })
    this.oils = Array.from({ length: OILS }, (_, i) => {
      const m = new Fe(pool, slick)
      m.rotation.y = i
      m.scale.set(1, 1, 0.82 + i % 3 * 0.1)
      m.layers.set(1)
      m.renderOrder = 2
      m.visible = false
      this.root.add(m)
      return m
    })
    const wave = new nl(0.88, 1, 64).rotateX(-Math.PI / 2)
    this.waves = [0, 1, 2].map(() => {
      const m = new Fe(wave, new ct({ color: new ve(4, 1.3, 0.5), transparent: true, blending: oi, side: Pt, depthWrite: false }))
      m.visible = false
      this.root.add(m)
      return { m, k: 1 }
    })
    for (const id of this.ps.keys()) this.add(id)
    this.begin()
  }
  add(id) {
    this.rivals.get(id)?.dispose()
    const r = new Rival(this.g, this.ps.get(id))
    Object.assign(r, { ox: 0, oz: 0, ux: 0, uz: 0 })
    this.rivals.set(id, r)
  }
  begin() {
    const g = this.g
    Object.assign(this, { hold: 0, done: false, beep: 99, go: this.el > 1 ? 2 : 0, boostT: 0, oilS: 0, hitT: 0, askT: 0, homeT: 0, aim: 0 })
    if (this.st?.s === 1) this.paid = false
    for (const o of this.waves) o.k = 1
    at('#res').classList.remove('on')
    at('#res').replaceChildren()
    this.count('')
    this.home()
    g.v.setSpec(g.spec)
    g.fx.clear()
    g.shield = 100
    g.level.coneData.forEach((c, i) => Object.assign(c, { ...g.lay.cones[i], y: 0, ax: 0, az: 0, hit: false, live: false }))
    g.level.syncCones()
    this.dress()
    this.render()
    if (this.st?.s === 2) this.podium()
  }
  dress() {
    at('#hud').classList.toggle('dl', this.on)
    at('#duel .ars').replaceChildren(...this.on ? Array.from({ length: MAX }, () => {
      const e = el('div')
      e.append(el('i'), el('span', 'num'))
      return e
    }) : [])
  }
  redraw() {
    this.dress()
    this.render()
    if (this.done) this.results()
  }
  home() {
    const g = this.g, k = Math.max(0, this.st?.p.findIndex(p => p[0] === this.me) ?? 0), cars = this.poses().filter(c => c[0] !== this.me)
    const from = this.el > 0 ? SPAWN.map((_, i) => (i + k) % 8).find(i => !cars.some(c => Math.hypot(c[1] - SPAWN[i][0], c[2] - SPAWN[i][1]) < 5)) ?? k % 8 : k % 8
    const [x, z, a] = SPAWN[from], r = a * Math.PI / 180
    g.v.reset(x, z, r)
    g.prev = { x, z, r }
    g.rig.snap(g.v)
  }
  leave() {
    if (!this.on) return
    this.on = false
    for (const r of this.rivals.values()) r.dispose()
    this.rivals.clear()
    this.pos.clear()
    this.root.traverse(o => {
      o.geometry?.dispose()
      o.material?.dispose()
    })
    this.root.removeFromParent()
    this.gold.dispose()
    for (const t of this.tex) t?.dispose()
    this.g.tg = null
    this.count('')
    at('#res')?.classList.remove('on')
    at('#res')?.replaceChildren()
    this.dress()
  }
  quit() {
    clearTimeout(this.pickT)
    this.net?.close()
    this.net = null
    this.gone = false
    this.st = null
    this.me = this.n = 0
    for (const l of [this.ps, this.pos, this.meta, this.oilT, this.padT]) l.clear()
    this.leave()
    for (const r of this.rivals.values()) r.dispose()
    this.rivals.clear()
  }
  grip(k) {
    return this.oilS > 0 ? k * 0.18 : k
  }
  zap() {
    const v = this.g.v
    v.vx *= 0.35
    v.vz *= 0.35
    this.hold = 0
  }
  contact(v) {
    const g = this.g, a = this.mass
    for (const r of this.rivals.values()) {
      if (!r.seen) continue
      const s = sh(v, r.box)
      if (!s.hit) continue
      const { nx, nz, d, px, pz } = s, b = r.spec.stats.mass, k = b / (a + b)
      v.x += nx * d * k
      v.z += nz * d * k
      r.ox -= nx * d * (1 - k)
      r.oz -= nz * d * (1 - k)
      r.box.x -= nx * d * (1 - k)
      r.box.z -= nz * d * (1 - k)
      const ex = px - v.x, ez = pz - v.z, c = (v.vx + v.w * ez - r.vx - r.ux) * nx + (v.vz - v.w * ex - r.vz - r.uz) * nz
      if (c >= 0) continue
      const h = v.inertia * 1.3, f = ez * nx - ex * nz, j = -1.25 * c / (1 / a + 1 / b + f * f / (h * a))
      v.vx += j / a * nx
      v.vz += j / a * nz
      v.w = ht(v.w + f * j / (a * h), -4, 4)
      r.ux -= j / b * nx
      r.uz -= j / b * nz
      if (c > -0.8 || this.hitT > 0) continue
      this.hitT = 0.3
      this.hold = 0
      g.rig.shake = Math.min(1.2, g.rig.shake - c * 0.1)
      g.audio.hit(Math.min(9, -c))
      g.fx.sparks(px, pz, nx, nz, Math.min(26, 6 - c * 3))
    }
  }
  boxes() {
    return [...this.rivals.values()].filter(r => r.seen).map(r => r.box)
  }
  key(c) {
    if (c === 'KeyE') this.use()
    else if (c === 'KeyR') {
      if (this.homeT > 0 || !this.run || this.g.v.speed > 3) this.g.audio.deny()
      else {
        this.homeT = 8
        this.hold = 0
        this.home()
      }
    } else return false
    return true
  }
  play(e, p) {
    const g = this.g, v = g.v
    if (!this.st || !this.on) return
    g.shield = 100
    this.hitT -= e
    this.homeT -= e
    this.oilS -= e
    if (this.boostT > 0) {
      this.boostT -= e
      if (this.run) {
        v.vx += Math.sin(v.r) * 17 * e
        v.vz += Math.cos(v.r) * 17 * e
        v.boost = 1
      }
    }
    if (this.run && this.oilS <= 0 && v.speed > 2.5) for (const o of this.st.o) if (Math.hypot(o[1] - v.x, o[2] - v.z) < 1.9 && !(o[3] === this.me && performance.now() < (this.safe || 0))) {
      this.oilS = 1.2
      v.w = ht(v.w + (v.w < 0 ? -1 : 1) * 2.6, -4, 4)
      this.hold = 0
      g.audio.burst(2400, 0.5, 0.25, 3, 'bandpass')
      g.ui.pop(Ee('oilP'), 'b')
    }
    let best = null, x = NONE
    for (const m of this.marks) if (m.bay) {
      const q = m.q = e0(v, m.bay)
      if (q.dist < x.dist) {
        x = q
        best = m
      }
    }
    if ((best?.bay.seq || 0) !== this.aim) {
      this.aim = best?.bay.seq || 0
      this.hold = 0
    }
    g.tg = best?.bay || null
    g.st = x
    const good = x.ok && v.speed < 1.1 && this.run
    this.hold = ht(this.hold + (good ? e / 0.7 : -e * 3), 0, 1)
    for (const m of this.marks) if (m.bay) m.update(e, g.rig.cam, g.time.value, m === best && x.ok ? 1 : 0, m === best ? this.hold : 0, m.q.dist)
    this.askT -= e
    if (this.hold >= 1 && this.askT <= 0) {
      this.askT = 0.5
      if (this.host) this.claim(this.me, this.aim)
      else {
        this.pose()
        this.net?.send({ k: 'b', d: this.aim })
      }
    }
    g.guide.update(p, !!g.save.set.guide && x.dist < 14 && v.speed < 9, false)
    g.hudT = (g.hudT || 0) - e
    if (g.hudT <= 0) {
      g.hudT = 1 / 32
      this.hud(x)
    }
  }
  pose() {
    const v = this.g.v, fl = (v.braking ? 1 : 0) | (v.boost > 0.3 ? 2 : 0) | (v.hand ? 4 : 0) | (v.slip > 1.5 ? 8 : 0) | (this.g.hornOn ? 16 : 0)
    this.net?.send({ k: 's', d: [v.x, v.z, v.r, v.vf, v.steer, fl, v.vx, v.vz, v.lat, v.lon, performance.now()].map(r3) })
  }
  tick(dt) {
    if (!this.on || !this.st) return
    const g = this.g, now = performance.now(), t = this.clock(), cam = g.rig.cam
    g.movers.t = t
    for (const m of g.movers.items) if (m.t === 'spin') m.a = 0.4 + m.v * t
    this.sendT -= dt
    if (this.sendT <= 0) {
      this.sendT = 1 / 18
      this.pose()
    }
    const k = Math.exp(-4 * dt), u = Math.exp(-6 * dt)
    for (const r of this.rivals.values()) {
      r.tick(dt, now)
      if (!r.seen) continue
      r.ox = (r.ox + r.ux * dt) * k
      r.oz = (r.oz + r.uz * dt) * k
      r.ux *= u
      r.uz *= u
      r.box.x += r.ox
      r.box.z += r.oz
      r.car.root.position.x += r.ox
      r.car.root.position.z += r.oz
    }
    this.pads.forEach((m, i) => {
      if (!m.visible) return
      m.position.y = 1.3 + Math.sin(g.time.value * 2.4 + i) * 0.12
      m.rotation.y = Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z)
    })
    for (const w of this.waves) {
      w.k = Math.min(1, w.k + dt * 1.9)
      w.m.visible = w.k < 1
      w.m.scale.setScalar(1 + 11 * (1 - (1 - w.k) * (1 - w.k)))
      w.m.material.opacity = 1 - w.k
    }
    this.beat()
    this.arrows()
    this.pump()
  }
  beat() {
    const g = this.g, e = this.el
    if (this.st.s !== 1 || this.done || this.n !== this.st.n) return
    if (e < 0) {
      const n = Math.ceil(-e)
      if (n !== this.beep) {
        this.count(n > 3 ? Ee('ready2') : String(n), n > 3)
        if (n < 4) g.audio.tone(523, 0.16, 'square', 0.12)
      }
      this.beep = n
      return
    }
    if (!this.go) {
      this.go = 1
      this.count(Ee('go2'))
      g.audio.tone(1046, 0.5, 'square', 0.14)
    } else if (this.go === 1 && e > 0.9) {
      this.go = 2
      this.count('')
    }
    const l = Math.ceil(this.left)
    if (l <= 10 && l > 0 && l !== this.beep) {
      this.beep = l
      g.audio.beep(l < 4 ? 1560 : 1180)
    }
  }
  count(t, small) {
    const e = at('#hud .cnt')
    if (!e) return
    e.textContent = t
    e.classList.toggle('on', !!t)
    e.classList.toggle('sm', !!small)
  }
  arrows() {
    const g = this.g, cam = g.rig.cam, list = at('#duel .ars').children, v = this.tmp, f = Math.tan(cam.fov * Math.PI / 360)
    this.marks.forEach((m, i) => {
      const e = list[i]
      if (!e) return
      let on = false
      if (m.bay && !this.done) {
        v.set(m.bay.x, 1, m.bay.z).applyMatrix4(cam.matrixWorldInverse)
        on = v.z > -0.5 || Math.abs(v.x / (v.z * f * cam.aspect)) > 0.94 || Math.abs(v.y / (v.z * f)) > 0.9
        if (on) {
          const a = Math.atan2(v.y, v.x)
          e.style.left = 50 + Math.cos(a) * 42 + '%'
          e.style.top = 50 - Math.sin(a) * 35 + '%'
          e.firstChild.style.transform = `rotate(${-a}rad)`
          const d = `${Math.round(Math.hypot(m.bay.x - g.v.x, m.bay.z - g.v.z))} m`
          if (e.lastChild.textContent !== d) e.lastChild.textContent = d
        }
      }
      e.classList.toggle('on', on)
      e.classList.toggle('gd', !!m.bay?.gold)
    })
  }
  order() {
    return [...this.st.p].sort((a, b) => b[1] - a[1] || b[2] - a[2] || a[0] - b[0])
  }
  hud(x) {
    const g = this.g, v = g.v, p = this.mine || [this.me, 0, 0, 0, 0, 0], t = Math.ceil(this.left), cam = v.gear < 0 && g.rig.mode < 2 && Math.abs(v.vf) > 0.05
    g.showCam = cam
    g.ui.hud({
      num: p[1], title: Ee('rushO'), sub: `${Ee('rank')} ${this.order().findIndex(o => o[0] === this.me) + 1}/${this.st.p.length}`, warn: false,
      clock: `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`, csub: `${Ee('parks')} ${p[2]}`, coin: false, low: t <= 15,
      kmh: Math.round(Math.abs(v.vf) * 3.6), gear: Math.abs(v.vf) < 0.1 && !v.throttle ? 'P' : v.gear < 0 ? 'R' : 'D', nitro: v.nitro, shield: 100, cam,
      hold: x.ok && this.run ? Ee(v.speed < 1.1 ? 'hold' : 'stop') : '', prog: this.hold, hint: ''
    })
    g.ui.mapDraw(v, g.tg, g.movers.items, Math.sin(g.time.value * 6) > 0)
    g.ui.padDraw(v, g.tg, x, g.sens)
  }
  map(s, c) {
    const k = this.g.ui.mk.k
    for (const { bay: b } of this.marks) if (b) {
      s.save()
      s.translate(...c(b.x, b.z))
      s.rotate(-b.r)
      s.fillStyle = b.gold ? SIGN.yellow : SIGN.green
      s.fillRect(-1.4 * k, -2.7 * k, 2.8 * k, 5.4 * k)
      s.restore()
    }
    s.font = '700 11px Saira, sans-serif'
    s.textAlign = 'center'
    for (const [i] of this.st?.i || []) {
      const [x, y] = c(...PADS[i])
      s.fillStyle = SIGN.yellow
      s.fillRect(x - 2.5, y - 2.5, 5, 5)
    }
    for (const r of this.rivals.values()) if (r.seen) {
      const [x, y] = c(r.box.x, r.box.z)
      s.fillStyle = SIGN.ember
      s.beginPath()
      s.arc(x, y, 4, 0, 7)
      s.fill()
      s.fillText(r.p.n, x, y - 7)
    }
  }
  sync() {
    const g = this.g, s = this.st
    for (const m of this.marks) if (m.bay && !s.b.some(b => b[0] === m.bay.seq)) {
      m.bay = null
      m.group.visible = false
    }
    for (const [seq, i, gold] of s.b) {
      const b = g.lay.bays[i]
      if (!b || this.marks.some(m => m.bay?.seq === seq)) continue
      const m = this.marks.find(o => !o.bay)
      if (!m) break
      m.bay = { x: b.x, z: b.z, r: b.r, w: b.w, l: b.l, mode: 'any', seq, gold }
      m.iconM.map = gold ? this.gold : g.target.iconM.map
      m.iconM.needsUpdate = true
      gold ? m.u.col.value.set(1.3, 0.72, 0.08) : m.u.col.value.set(0.1, 0.95, 0.46)
      gold ? m.u.ok.value.set(1.3, 1, 0.5) : m.u.ok.value.set(0.5, 1, 0.72)
      m.place(m.bay)
      if (gold) g.ui.pop(Ee('goldB'), 'g')
    }
    this.pads.forEach((m, i) => {
      const o = s.i.find(a => a[0] === i)
      m.visible = !!o
      if (o) m.material.map = this.tex[o[1]]
    })
    if (s.o.some(o => o[3] === this.me && !this.oils.some(m => m.visible && m.seq === o[0]))) this.safe = performance.now() + 1500
    this.oils.forEach((m, i) => {
      const o = s.o[i]
      m.visible = !!o
      m.seq = o?.[0]
      if (o) m.position.set(o[1], 0.02 + i * 2e-4, o[2])
    })
  }
  render() {
    if (!this.st) return
    if (this.g.ui.cur === 'lobby') this.lobby()
    if (!this.on) return
    this.sync()
    at('#duel .sb').replaceChildren(...this.order().map((p, i) => {
      const d = el('div', p[0] === this.me ? 'me' : '')
      d.append(el('i', 'num', i + 1), el('span', '', this.name(p[0])), el('em', 'num', p[3] > 1 ? `x${p[3]}` : ''), el('b', 'num', p[1]))
      return d
    }))
    const k = this.mine?.[4] || 0, it = at('#duel .it')
    it.classList.toggle('on', k > 0 && !this.done)
    if (k && it.dataset.k !== String(k)) {
      it.dataset.k = k
      const im = el('img')
      im.src = this.icons[k].toDataURL()
      im.alt = ''
      it.replaceChildren(im, el('span', '', Ee(KINDS[k])), el('b', '', 'E'))
    }
    if (this.done) this.results()
  }
  podium() {
    const g = this.g
    this.done = true
    this.hold = 0
    this.count('')
    this.final = this.order().map(p => ({ id: p[0], n: this.name(p[0]), s: p[1], k: p[2] }))
    const i = this.final.findIndex(p => p.id === this.me), me = this.final[i]
    this.earned = 0
    if (me && !this.paid) {
      this.paid = true
      this.earned = me.s * 30 + (me.s ? PAY[i] || 0 : 0)
      g.save.credits += this.earned
      g.store()
    }
    i === 0 && me?.s ? g.audio.win() : g.audio.star(1)
    this.sync()
    at('#duel .it').classList.remove('on')
    this.results()
  }
  results() {
    const e = at('#res'), l = this.final
    if (!l || !e || !this.st) return
    const key = JSON.stringify([l, this.host, this.gone, this.st.p.length, this.earned, No()])
    if (key === this.key2 && e.childNodes.length) return
    this.key2 = key
    const pd = el('div', 'pd'), tb = el('div', 'tb'), b = el('div', 'bt')
    for (const i of [1, 0, 2]) {
      const p = l[i]
      if (!p) continue
      const d = el('div', `p${i + 1}${p.id === this.me ? ' me' : ''}`), box = el('div')
      box.append(el('b', 'num', i + 1))
      d.append(el('span', '', p.n), el('em', 'num', p.s), box)
      pd.append(d)
    }
    tb.append(el('span', '', Ee('rank')), el('span', '', Ee('driver')), el('span', '', Ee('parks')), el('span', '', Ee('score')))
    l.forEach((p, i) => {
      const k = p.id === this.me ? 'me' : ''
      tb.append(el('b', k + ' num', i + 1), el('b', k, p.n), el('b', k + ' num', p.k), el('b', k + ' num', p.s))
    })
    if (this.host) {
      const go = btn('a-go', null, Ee('rematch'), 'go')
      go.disabled = this.st.p.length < 2
      b.append(go, btn('a-lobby', null, Ee('toLobby')))
    }
    b.append(btn('a-leave', null, Ee('leaveR')))
    e.replaceChildren(el('h2', '', Ee('results')), pd, tb)
    if (this.earned) e.append(el('p', '', `+${this.earned} ${Ee('credits')}`))
    if (!this.host) e.append(el('p', 'lab', Ee(this.gone ? 'lostR' : 'waitH')))
    else if (this.st.p.length < 2) e.append(el('p', 'lab', Ee('needP')))
    e.append(b)
    e.classList.add('on')
  }
  menu() {
    const s = this.g.save, e = at('#rush .cols')
    e.innerHTML = `<div class="panel"><h2>${Ee('solo2')}</h2><p class="lab">${Ee('rushS')}</p><div class="pb"><div>${Ee('record1')}<b class="num">${s.rush || '-'}</b></div></div><button class="cta" data-a="a-solo">${Ee('play')}</button></div>
<div class="panel"><h2>${Ee('online')}</h2><p class="lab">${Ee('onlineS')}</p>
<div class="opt"><label for="rname">${Ee('driver')}</label><input id="rname" class="txt" maxlength="14" autocomplete="off" spellcheck="false"></div>
<button class="cta" data-a="a-host">${Ee('host')}</button>
<label class="lab" for="rcode">${Ee('joinS')}</label><div class="jn"><input id="rcode" class="txt" maxlength="5" autocomplete="off" spellcheck="false" placeholder="ABCDE"><button class="cta alt" data-a="a-join">${Ee('join')}</button></div>
<p id="rmsg"></p></div>`
    const n = at('#rname')
    n.value = s.name
    n.placeholder = s.plate
    n.addEventListener('input', () => {
      s.name = n.value.trim()
      this.g.store()
    })
    at('#rcode').addEventListener('keydown', k => k.key === 'Enter' && this.g.action('a-join'))
    this.note(this.text, this.bad)
  }
  lobby() {
    const s = this.st, e = at('#lobby .panel')
    if (!s) return
    const key = JSON.stringify([s.s, s.l, s.p, [...this.ps.values()], this.g.spec.id, this.host, this.net?.code, No()])
    if (key === this.key1 && e.childNodes.length) return
    this.key1 = key
    const head = el('div', 'hd'), list = el('div', 'pl'), len = el('div', 'seg'), cars = el('div', 'seg cr'), b = el('div', 'bt')
    head.append(btn('a-copy', null, `${Ee('room')} ${this.net?.code || ''}`, 'cd'), el('span', 'lab', `${s.p.length}/8`))
    for (const p of s.p) {
      const d = el('div', p[0] === this.me ? 'me' : '')
      d.append(el('b', '', this.name(p[0])), el('span', '', this.car(p[0]).name), el('em', p[0] && !p[5] ? '' : 'ok', Ee(p[0] ? p[5] ? 'readyY' : 'readyN' : 'hostN')))
      list.append(d)
    }
    for (const l of LENS) {
      const o = btn('a-len', l, `${l} ${Ee('minute')}`, s.l === l ? 'on' : '')
      o.disabled = !this.host
      len.append(o)
    }
    for (const c of mr) if (this.g.save.owned.includes(c.id)) cars.append(btn('a-car', c.id, c.name, this.g.spec === c ? 'on' : ''))
    const opt = (k, n) => {
      const d = el('div', 'opt')
      d.append(el('span', '', Ee(k)), n)
      return d
    }
    const all = s.p.every(p => p[5]), enough = s.p.length > 1
    if (this.host) {
      const go = btn('a-go', null, Ee('startM'), 'cta')
      go.disabled = !all || !enough
      b.append(go)
    } else b.append(btn('a-ready', null, Ee(this.mine?.[5] ? 'unready' : 'readyB'), this.mine?.[5] ? 'cta alt' : 'cta'))
    b.append(btn('settings', null, Ee('settings'), 'cta alt'))
    const why = s.s ? 'matchOn' : !enough ? 'needP' : this.host ? all ? '' : 'waitR' : 'waitH'
    e.replaceChildren(head, list, opt('carT', cars), opt('lenT', len), el('p', 'lab', why ? Ee(why) : Ee('allR')), b)
  }
}
