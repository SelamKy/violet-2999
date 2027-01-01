import { tidyWheels } from './wheels.js'
import { Vi, kt, Fe, Mt, ct } from './three.js'
import { Il, Do, Xn, Lo, mr, jm, sh, ht, Qt, fr, Ee, No, at } from './game.js'
import { Net, tidyCode } from './net.js'
import { Race } from './race.js'
import { fence, wall, BOUND } from './ring.js'
import { scrape } from './dev.js'

export const THEMES = ['sky', 'neon', 'orbit']

const gaps = (n, s) => Array.from({ length: n }, (_, i) => i).filter(i => (i * 7 + s * 3) % 5 > 1)
const row = (x, z, axis, n, rot, s) => ({ x, z, axis, n, rot, empty: gaps(n, s), step: 3 })
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i))
const ring = (x, z, r, n) => range(n, i => [x + Math.sin(i / n * Math.PI * 2) * r, z + Math.cos(i / n * Math.PI * 2) * r])
const lot = (x, z, s) => [row(x - 16.5, z - 2.8, 'x', 12, 0, s), row(x - 16.5, z + 2.8, 'x', 12, 180, s + 1), row(x - 16.5, z - 18, 'x', 12, 180, s + 2), row(x - 16.5, z + 18, 'x', 12, 0, s + 3)]
const quad = (x, z, h) => [[-13, -13], [13, -13], [-13, 13], [13, 13]].map(([a, b], i) => [x + a, z + b, 17, 17, h[i]])
const roads = [-96, -32, 32, 96], half = 132
const cabs = (h, c, d, n, x = 0) => range(n, i => ({ t: 'cab', h, c, d, off: (i + 0.3 * h % 1 + x / 2) / n, kind: (i * 5 + Math.round(h) + x) % 6, v: 8.5, x }))
const plant = (x, z) => {
  const out = [], tower = x === 64 && z === 0, plaza = !x && !z, yard = x === -64 && !z, slalom = x === -64 && z === 64
  for (const s of tower ? [-7, 7] : slalom ? [-17, 17] : [-17, -8.5, 8.5, 17]) out.push([x + s, z - 23.1], [x + s, z + 23.1])
  if (!plaza) for (const s of tower ? [-7, 7] : yard ? [-19, -5, 5, 19] : [-17, -8.5, 8.5, 17]) out.push([x - 23.1, z + s], [x + 23.1, z + s])
  return out
}

export const WD = {
  tr: 'Açık dünya', en: 'Open world', ring: true, size: [half * 2, half * 2], start: [0, -13, 0],
  rows: [
    row(21.3, -15, 'z', 11, 90, 1), row(-21.3, -15, 'z', 11, -90, 2),
    ...lot(0, -64, 1), ...lot(64, 64, 3),
    row(129, -72, 'z', 14, 90, 1), row(129, 40, 'z', 12, 90, 4), row(-129, -72, 'z', 14, -90, 2), row(-129, 40, 'z', 12, -90, 3),
    row(-72, 129, 'x', 12, 0, 3), row(34, 129, 'x', 14, 0, 2), row(-72, -129, 'x', 14, 180, 4), row(40, -129, 'x', 12, 180, 1)
  ],
  blds: [
    ...quad(-64, -64, [34, 22, 46, 28]), ...quad(0, 64, [26, 40, 30, 20]),
    [64, 0, 26, 26, 62], [44, -20, 7, 7, 14], [84, -20, 7, 7, 18], [44, 20, 7, 7, 18], [84, 20, 7, 7, 14],
    [121, 121, 16, 16, 38], [-121, 121, 16, 16, 30], [121, -121, 16, 16, 26], [-121, -121, 16, 16, 44],
    [121, 0, 12, 34, 16], [-121, 0, 12, 34, 20], [0, 121, 34, 12, 18], [0, -121, 34, 12, 24]
  ],
  walls: [[-76.3, 0, 0.6, 44], [-51.7, 0, 0.6, 44], [-71.8, -12, 9, 0.6], [-56.2, -12, 9, 0.6]],
  pillars: [[0, 0], [64, -64]],
  cones: [...ring(64, -64, 12, 12), ...ring(64, -64, 22, 18), ...[-76, -64, -52].flatMap((x, c) => range(6, i => [x, 44 + i * 8 + (c % 2) * 4]))],
  movers: [
    { t: 'gate', x: -64, z: -12, w: 6.4, p: 6, open: 0.55 },
    { t: 'laser', x: -64, z: 0, w: 23.4, p: 3.4, on: 0.5 },
    { t: 'spin', x: -64, z: 12.5, l: 15, v: 0.7 },
    ...cabs(28.5, 5, 1, 3), ...cabs(35.5, 9, -1, 4), ...cabs(92.5, 5, 1, 6), ...cabs(99.5, 9, -1, 6),
    ...cabs(28.5, 5, 1, 3, 1), ...cabs(35.5, 9, -1, 4, 1), ...cabs(92.5, 5, 1, 6, 1), ...cabs(99.5, 9, -1, 6, 1)
  ],
  lines: [
    ...ring(0, 0, 9, 40).map(([x, z], i) => [x, z, 1.1, 0.14, i / 40 * Math.PI * 2]),
    ...ring(64, -64, 17, 60).map(([x, z], i) => [x, z, 1.5, 0.14, i / 60 * Math.PI * 2])
  ],
  lamps: [-64, 0, 64].flatMap(x => [-64, 0, 64].flatMap(z => [[x - 24.3, z - 24.3, -Math.PI * 3 / 4], [x + 24.3, z + 24.3, Math.PI / 4], [x + 24.3, z - 24.3, Math.PI * 3 / 4], [x - 24.3, z + 24.3, -Math.PI / 4]])),
  trees: [
    ...[-64, 0, 64].flatMap(x => [-64, 0, 64].flatMap(z => plant(x, z))),
    ...[-78, -50, -14, 14, 50, 78].flatMap(s => [[s, 105], [s, -105], [105, s], [-105, s]])
  ],
  chips: [
    ...roads.flatMap(x => roads.map(z => [x, z])), [-64, -64], [0, 64], [-64, -18], [-64, 6], [-64, 20],
    [64, -52], [64, -76], [52, -64], [76, -64], [-70, 60], [-58, 68], [-70, 80], [0, -72], [0, -56], [64, 56], [64, 72], [46, 0], [82, 0], [0, 110], [110, 0], [-110, 0], [0, -110]
  ]
}

const SPAWN = [[0, -13], [6, -13], [-6, -13], [12, -13], [-12, -13], [3, -20], [-3, -20], [9, -20]]
const EMO = ['👋', '😂', '🔥', '👍']
const r3 = v => Math.round(v * 1000) / 1000

export class Tag {
  constructor(name) {
    this.name = name
    this.cv = document.createElement('canvas')
    this.cv.width = 640
    this.cv.height = 160
    this.tex = new Vi(this.cv)
    this.tex.colorSpace = kt
    this.mesh = new Fe(new Mt(4.8, 1.2), new ct({ map: this.tex, transparent: true, depthWrite: false, fog: false }))
    this.mesh.layers.set(1)
    this.mesh.renderOrder = 11
    this.draw()
  }
  say(t, big) {
    this.text = t
    this.big = big
    this.end = performance.now() + (big ? 3000 : 6000)
    this.draw()
  }
  draw() {
    const x = this.cv.getContext('2d')
    x.clearRect(0, 0, 640, 160)
    x.textAlign = 'center'
    x.textBaseline = 'middle'
    const line = (t, font, y, h, bg, fg) => {
      x.font = font
      const w = Math.min(620, x.measureText(t).width + 32)
      x.fillStyle = bg
      x.fillRect(320 - w / 2, y - h / 2, w, h)
      x.fillStyle = fg
      x.fillText(t, 320, y + 2, 590)
    }
    line(this.name, '700 38px Saira, sans-serif', 130, 52, 'rgba(9,10,13,.84)', '#f5f2ee')
    if (this.text && this.big) {
      x.font = '80px sans-serif'
      x.fillStyle = '#fff'
      x.fillText(this.text, 320, 52)
    } else if (this.text) line(this.text, '600 36px Saira, sans-serif', 66, 56, '#ff5426', '#160500')
    this.tex.needsUpdate = true
  }
  tick(x, y, z, cam) {
    if (this.text && performance.now() > this.end) {
      this.text = ''
      this.draw()
    }
    this.mesh.position.set(x, y, z)
    this.mesh.quaternion.copy(cam.quaternion)
    this.mesh.scale.setScalar(ht(cam.position.distanceTo(this.mesh.position) / 13, 0.8, 4))
  }
  dispose() {
    this.mesh.removeFromParent()
    this.mesh.geometry.dispose()
    this.mesh.material.dispose()
    this.tex.dispose()
  }
}

export class Rival {
  constructor(g, p) {
    this.g = g
    this.p = p
    this.buf = []
    this.seen = false
    const s = this.spec = Do(p.c), c = this.car = new Il(s, false, p.w)
    c.setPaint(Xn[p.p])
    c.setNeon(Lo[p.e])
    c.setPlate(p.l)
    c.on = g.car.on
    c.spot.removeFromParent()
    c.spot.target.removeFromParent()
    c.root.visible = false
    this.tag = new Tag(p.n)
    this.tag.mesh.visible = false
    this.box = { x: 0, z: 1e4, r: 0, hx: s.W / 2 - 0.03, hz: s.L / 2 - 0.04 }
    this.vx = this.vz = this.y = this.peak = 0
    this.h = [0, 0, 0, 0]
    this.top = Math.max(2.3, Math.max(...s.ct.map(p => p[1])) + 0.8)
    g.scene.add(c.root, this.tag.mesh)
  }
  push(d) {
    const now = performance.now(), lag = now - d[10]
    this.lag = this.lag === undefined || Math.abs(lag - this.lag) > 1500 ? lag : Math.min(this.lag + 0.15, lag)
    this.buf.push({ t: Math.max(this.lag + d[10], (this.buf.at(-1)?.t ?? -1e9) + 1), d: [ht(d[0], -BOUND[0], BOUND[0]), ht(d[1], -BOUND[1], BOUND[1]), ...d.slice(2)] })
    if (this.buf.length > 20) this.buf.shift()
  }
  tick(dt, now) {
    const b = this.buf, T = now - 130
    while (b.length > 2 && b[1].t <= T) b.shift()
    const a = b[0], c = b[1]
    if (!a) return
    let [x, z, r, , , fl, vx, vz, lat, lon] = a.d
    const dev = !!this.g.free, K = c ? ht((T - a.t) / Math.max(1, c.t - a.t), 0, 1) : 0, X = i => dev ? (a.d[i] || 0) + (((c || a).d[i] || 0) - (a.d[i] || 0)) * K : 0, h = this.h
    const y = this.y = ht(X(11), 0, 30)
    for (let i = 0; i < 4; i++) h[i] = ht(X(12 + i), -0.04, 0.56)
    if (c) {
      const far = Math.hypot(c.d[0] - x, c.d[1] - z) > 110, k = far ? 1 : ht((T - a.t) / Math.max(1, c.t - a.t), 0, 1), m = i => a.d[i] + (c.d[i] - a.d[i]) * k
      x = m(0)
      z = m(1)
      r += fr(c.d[2] - r) * k
      fl = c.d[5]
      vx = m(6)
      vz = m(7)
      lat = m(8)
      lon = m(9)
    }
    const e = ht((T - (c ? Math.max(c.t, a.t) : a.t)) / 1000, 0, 0.4)
    x += vx * e
    z += vz * e
    if (e >= 0.4) vx = vz = 0
    const p = this.pose
    if (!p || Math.hypot(x - p.x, z - p.z) > Math.max(25, Math.hypot(vx, vz) * 0.7)) this.pose = { x, z, r, v: 0, steer: 0 }
    else if (dt > 0) {
      const q = 1 - Math.exp(-16 * dt), px = p.x, pz = p.z, pr = p.r
      p.x += vx * dt
      p.z += vz * dt
      p.x += (x - p.x) * q
      p.z += (z - p.z) * q
      p.r = fr(pr + fr(r - pr) * q)
      const go = (p.x - px) * Math.sin(p.r) + (p.z - pz) * Math.cos(p.r)
      p.v = go / dt
      if (Math.abs(p.v) > 0.4) p.steer = Qt(p.steer, ht(Math.atan(fr(p.r - pr) / go * (this.spec.zf - this.spec.zr)), -0.65, 0.65), 9, dt)
    }
    const { v, steer } = this.pose
    ;({ x, z, r } = this.pose)
    Object.assign(this.box, { x, z, r })
    this.vx = vx
    this.vz = vz
    this.car.root.position.set(x, y, z)
    this.car.root.rotation.y = r
    const nose = (h[0] + h[1]) / 2 + y
    if (this.peak > 0.16 && nose < 0.02) {
      if (this.seen) scrape(this.g.fx, x, z, r, this.spec, 1, ht(this.peak * 2, 0.3, 1))
      this.peak = 0
    } else this.peak = nose > this.peak ? nose : Math.max(0, this.peak - dt * 0.35)
    if (dev && fl & 32) {
      this.lit = true
      this.car.hue(now * 22e-5 % 1)
    } else if (this.lit) {
      this.lit = false
      this.car.setNeon(Lo[this.p.e])
    }
    this.honk = !!(fl & 16)
    this.car.update(dt, { brake: !!(fl & 1), boost: fl & 2 ? 1 : 0, hand: false, lat, lon, steer, v: dt > 0 ? v : 0, y, h: h.some(Boolean) ? h : null })
    if (fl & 8 && Math.random() < dt * 40) {
      const s = Math.random() < 0.5 ? 1 : -1, sx = Math.cos(r) * s * this.spec.W * 0.4, sz = -Math.sin(r) * s * this.spec.W * 0.4
      this.g.fx.smoke(x + sx + Math.sin(r) * this.spec.zr, z + sz + Math.cos(r) * this.spec.zr, vx, vz, 0.7)
    }
    this.seen = true
    this.car.root.visible = this.tag.mesh.visible = Math.hypot(x - this.g.rig.cam.position.x, z - this.g.rig.cam.position.z) < 1300
    this.tag.tick(x, this.top + y + Math.max(0, ...h), z, this.g.rig.cam)
  }
  dispose() {
    this.car.root.removeFromParent()
    this.car.dispose()
    this.tag.dispose()
  }
}

export class World {
  constructor(g) {
    this.g = g
    this.on = false
    this.net = null
    this.me = 0
    this.ps = new Map()
    this.rivals = new Map()
    this.t0 = performance.now()
    this.sendT = 0
    this.zoom = 1
    this.msgText = ''
    this.race = new Race(this)
    addEventListener('pagehide', () => this.net?.close())
  }
  get theme() {
    return this.roomTheme || this.g.save.set.world
  }
  get out() {
    const { x, z } = this.g.v
    return Math.max(Math.abs(x), Math.abs(z)) > 140
  }
  get held() {
    return this.on && this.race.held
  }
  grip(k) {
    const { x, z } = this.g.v
    return k + (Math.max(k, 1.6) - k) * ht((Math.max(Math.abs(x), Math.abs(z)) - half) / 40, 0, 1)
  }
  fence(dt) {
    const g = this.g, h = fence(g.v, dt)
    if (!h) return
    g.damage(h.v * 0.32, h.px, h.pz, h.nx, h.nz, 'wall')
    g.scrape(dt, h)
  }
  raceInfo() {
    return this.race.info()
  }
  trapInfo() {
    return this.race.trapInfo()
  }
  redo() {
    this.race.redo()
  }
  clock() {
    return (performance.now() - this.t0) / 1000
  }
  self() {
    const s = this.g.save
    return this.prof({ n: s.name || s.plate, c: s.car, p: this.g.paintOf(this.g.spec), e: s.neon, l: s.plate, w: this.g.rims.of(s.car) })
  }
  prof(p) {
    p = p && typeof p === 'object' ? p : {}
    const n = String(p.n || '').replace(/\s+/g, ' ').trim().slice(0, 14)
    return { n: n || 'VALE', c: mr.some(m => m.id === p.c) ? p.c : 'kite', p: Xn[p.p] ? p.p : 0, e: Lo[p.e] ? p.e : 0, l: String(p.l || 'VLT-2099').slice(0, 9), w: tidyWheels(p.w) }
  }
  act(e, v) {
    const g = this.g
    if (e === 'w-theme') {
      g.save.set.world = v
      g.store()
      this.menu()
    } else if (e === 'w-solo') {
      this.quit()
      g.start('world')
    } else if (e === 'w-host' || e === 'w-join') {
      const code = tidyCode(at('#wcode')?.value)
      if (e === 'w-join' && code.length !== 5) return this.note(Ee('e-code'), true)
      this.quit()
      this.note(Ee('wait'))
      this.net = new Net(this)
      e === 'w-host' ? this.net.create() : this.net.join(code)
    } else if (e === 'w-copy') {
      g.copy(this.net?.code || '')
      g.ui.pop(Ee('copied'), 'g')
    } else if (e === 'w-emo') this.emote(+v)
    else if (e === 'w-say') this.chat()
    else if (e === 'w-tp') this.teleport(+v)
    else this.race.act(e, v)
  }
  ready(id, ps, th, t, rc = null, tv = []) {
    this.me = id
    this.race.load(rc, tv)
    this.t0 = performance.now() - (t || 0) * 1000
    this.roomTheme = THEMES.includes(th) ? th : this.g.save.set.world
    this.ps.clear()
    for (const o of ps) if (Number.isInteger(o?.id) && o.id !== id) this.ps.set(o.id, this.prof(o.p))
    this.note('')
    this.g.start('world')
  }
  fail(r) {
    this.net = null
    this.note(Ee(['peer-unavailable', 'full', 'ver', 'timeout'].includes(r) ? 'e-' + r : 'e-net'), true)
  }
  lost() {
    this.net = null
    for (const id of [...this.ps.keys()]) {
      this.remove(id)
      this.race.left(id)
    }
    if (!this.on) return
    this.g.ui.pop(Ee('lost'), 'b')
    this.panel()
    this.race.bar()
  }
  note(t, bad) {
    this.msgText = t
    this.msgBad = bad
    const el = at('#wmsg')
    if (el) {
      el.textContent = t
      el.classList.toggle('bad', !!bad)
    }
  }
  menu() {
    const s = this.g.save, el = at('#world .cols')
    el.innerHTML = `<div class="panel">
<div class="opt"><label for="wname">${Ee('driver')}</label><input id="wname" class="txt" maxlength="14" autocomplete="off" spellcheck="false"></div>
<div class="opt"><span>${Ee('worldT')}</span><div class="seg">${THEMES.map(t => `<button data-a="w-theme" data-v="${t}" class="${s.set.world === t ? 'on' : ''}">${Ee(t + 'D')}</button>`).join('')}</div></div>
<button class="cta" data-a="w-solo">${Ee('solo')}</button></div>
<div class="panel"><p class="lab">${Ee('hostS')}</p><button class="cta alt" data-a="w-host">${Ee('host')}</button>
<label class="lab" for="wcode">${Ee('joinS')}</label><div class="jn"><input id="wcode" class="txt" maxlength="5" autocomplete="off" spellcheck="false" placeholder="ABCDE"><button class="cta alt" data-a="w-join">${Ee('join')}</button></div>
<p id="wmsg"></p></div>${this.race.menu()}`
    const n = at('#wname')
    n.value = s.name
    n.placeholder = s.plate
    n.addEventListener('input', () => {
      s.name = n.value.trim()
      this.g.store()
    })
    at('#wcode').addEventListener('keydown', e => e.key === 'Enter' && this.g.action('w-join'))
    this.note(this.msgText, this.msgBad)
  }
  enter() {
    this.on = true
    this.home()
    for (const [id, p] of this.ps) this.add(id, p)
    this.blds = this.g.boxes.filter(b => b.kind === 'bld')
    at('#soc .log').replaceChildren()
    at('#soc').classList.add('on')
    this.panel()
    this.race.enter()
  }
  leave() {
    if (!this.on) return
    this.race.clear()
    this.g.dev.clear()
    this.on = false
    for (const r of this.rivals.values()) r.dispose()
    this.rivals.clear()
    this.chatOff()
    at('#soc')?.classList.remove('on')
  }
  redraw() {
    at('#soc').classList.add('on')
    this.panel()
    this.race.bar()
    this.race.list()
    this.race.results()
  }
  quit() {
    this.net?.close()
    this.net = null
    this.me = 0
    this.ps.clear()
    this.roomTheme = null
    this.leave()
    this.race.reset()
  }
  add(id, p) {
    this.rivals.get(id)?.dispose()
    this.rivals.set(id, new Rival(this.g, p))
  }
  change(id, was, p) {
    this.ps.set(id, p)
    if (!this.on || JSON.stringify(was) === JSON.stringify(p)) return
    const a = this.rivals.get(id), b = new Rival(this.g, p)
    if (a) {
      const { buf, lag, pose, seen, ghost, vx, vz } = a, { x, z, r } = a.box
      Object.assign(b, { buf, lag, pose, seen, ghost, vx, vz })
      Object.assign(b.box, { x, z, r })
      Object.assign(b.tag, { text: a.tag.text, big: a.tag.big, end: a.tag.end })
      b.tag.draw()
      a.dispose()
    }
    this.rivals.set(id, b)
    this.panel()
  }
  share() {
    clearTimeout(this.shareT)
    const now = performance.now(), d = 900 - (now - (this.shareA || 0))
    if (d > 0) return this.shareT = setTimeout(() => this.share(), d)
    this.shareA = now
    this.net?.send({ k: 'p', d: this.self() })
  }
  remove(id) {
    this.rivals.get(id)?.dispose()
    this.rivals.delete(id)
    this.ps.delete(id)
  }
  msg(m) {
    const r = this.rivals.get(m.id)
    if (m.k === 's') return r?.push(m.d)
    if ('gfqv'.includes(m.k)) return this.race.msg(m)
    if (m.k === 'in') {
      if (m.id === this.me) return
      const p = this.prof(m.p)
      this.ps.set(m.id, p)
      if (!this.on) return
      this.add(m.id, p)
      this.line(p.n, Ee('joined'))
      this.g.audio.chip()
      return this.panel()
    }
    const p = this.ps.get(m.id)
    if (!p) return
    if (m.k === 'p') return this.change(m.id, p, this.prof(m.d))
    if (m.k === 'out') {
      this.remove(m.id)
      this.race.left(m.id)
      if (this.on) {
        this.line(p.n, Ee('left'))
        this.panel()
      }
    } else if (!this.on) return
    else if (m.k === 'c') {
      r?.tag.say(m.d)
      this.line(p.n, m.d)
      this.g.audio.click()
    } else if (m.k === 'e') r?.tag.say(EMO[m.d], true)
  }
  key(c) {
    if (c === 'KeyT') this.chat()
    else if (c === 'KeyF') {
      if (!this.race.mine) this.race.start()
    } else if (/^Digit[1-4]$/.test(c)) this.emote(+c[5] - 1)
    else return this.g.dev.key(c)
    return true
  }
  emote(i) {
    if (!EMO[i]) return
    this.g.ui.pop(EMO[i])
    this.net?.send({ k: 'e', d: i })
  }
  chat() {
    const i = at('#say')
    i.classList.add('on')
    if (this.g.mob.on) i.focus()
    setTimeout(() => i.focus(), 0)
  }
  chatOff() {
    const i = at('#say')
    if (!i) return
    i.value = ''
    i.classList.remove('on')
    i.blur()
  }
  bind() {
    const i = at('#say')
    i.addEventListener('keydown', e => {
      e.stopPropagation()
      if (e.key === 'Escape') this.chatOff()
      if (e.key !== 'Enter') return
      const t = i.value.replace(/\s+/g, ' ').trim().slice(0, 80)
      if (t) {
        this.line(this.self().n, t)
        this.net?.send({ k: 'c', d: t })
      }
      this.chatOff()
    })
    i.addEventListener('blur', () => i.classList.remove('on'))
  }
  line(n, t) {
    const l = at('#soc .log'), d = document.createElement('div'), b = document.createElement('b')
    b.textContent = n
    d.append(b, ' ' + t)
    l.append(d)
    while (l.children.length > 6) l.firstChild.remove()
    setTimeout(() => d.remove(), 14000)
  }
  panel() {
    const el = at('#soc .room'), on = !!this.net
    el.replaceChildren()
    at('#soc').classList.toggle('net', on)
    if (!on) return
    const b = (a, v, t, title) => {
      const x = document.createElement('button')
      x.dataset.a = a
      if (v !== null) x.dataset.v = v
      if (title) x.title = title
      x.textContent = t
      el.append(x)
      return x
    }
    b('w-copy', null, `${Ee('room')} ${this.net.code}`, Ee('copy')).className = 'cd'
    const me = document.createElement('span')
    me.textContent = `${this.self().n} (${Ee('you')})`
    el.append(me)
    for (const [id, p] of this.ps) b('w-tp', id, p.n, `${Ee('tp')}: ${p.n}`)
  }
  boxes() {
    return [...this.rivals.values()].filter(r => r.seen && !r.ghost).map(r => r.box)
  }
  place(x, z, r) {
    const g = this.g
    g.v.reset(x, z, r)
    g.prev = { x, z, r }
    g.rig.snap(g.v)
    this.zoom = 1
  }
  spawn() {
    return SPAWN[this.me % SPAWN.length]
  }
  home() {
    const [x, z] = this.spawn()
    this.place(x, z, 0)
  }
  clear(x, z, r) {
    const g = this.g, c = { x, z, r, hl: g.v.hl + 0.3, hw: g.v.hw + 0.3 }
    const a = Math.max(Math.abs(x), Math.abs(z)), gap = a > half - 3 && a < half + 6
    return !gap && ![[-2.6, -2.6], [2.6, -2.6], [-2.6, 2.6], [2.6, 2.6]].some(([i, j]) => wall(x + i, z + j)) && ![...g.boxes, ...this.boxes()].some(b => sh(c, b).hit) && !g.circles.some(o => Math.hypot(o.x - x, o.z - z) < 3.4)
  }
  teleport(id) {
    const o = this.rivals.get(id)
    if (!o?.seen || this.race.mine) return
    const { x, z, r } = o.box, s = Math.sin(r), c = Math.cos(r)
    for (const [a, b] of [[3.2, 0], [-3.2, 0], [0, -6.5], [0, 6.5], [6, -6], [-6, -6]]) {
      const px = x + a * c + b * s, pz = z - a * s + b * c
      if (this.clear(px, pz, r)) return this.place(px, pz, r)
    }
  }
  pay(n) {
    this.g.save.credits += n
    this.g.store()
  }
  parked(x) {
    const g = this.g, i = g.tg, n = Math.round(120 + x.precision * 120 + (i.mode === 'out' ? 80 : 0))
    g.parks++
    this.pay(n)
    g.audio.star(g.parks % 3)
    g.audio.chip()
    g.fx.burst(i.x, i.z, g.car.neonC)
    g.gfx.final.uniforms.flash.value = 0.12
    g.hold = 0
    g.shield = Math.min(100, g.shield + 20)
    g.tg = g.pick()
    g.target.place(g.tg)
    g.ui.pop(`+${n} ${Ee('credits')}`, 'g')
  }
  wreck() {
    this.g.shield = 100
    this.home()
    this.g.ui.pop(Ee('towed'), 'b')
  }
  tick(dt) {
    if (!this.on) return
    const g = this.g, v = g.v, now = performance.now(), live = g.state === 'play'
    if (g.cool <= 0) g.shield = Math.min(100, g.shield + dt * 3)
    for (const c of g.chips) if (c.got) {
      if (!c.back) {
        c.back = now + 40000
        this.pay(45)
      } else if (now > c.back) {
        c.back = 0
        c.got = false
      }
    }
    if (this.net) {
      const t = this.clock()
      g.movers.t = t
      for (const m of g.movers.items) if (m.t === 'spin') m.a = 0.4 + m.v * t
      this.sendT -= dt
      if (this.sendT <= 0) {
        this.sendT = 1 / 18
        const fl = (v.braking ? 1 : 0) | (v.boost > 0.3 ? 2 : 0) | (v.hand ? 4 : 0) | (v.slip > 1.5 ? 8 : 0) | (g.hornOn ? 16 : 0) | (g.dev.lit ? 32 : 0)
        this.net.send({ k: 's', d: [v.x, v.z, v.r, live ? v.vf : 0, v.steer, fl, live ? v.vx : 0, live ? v.vz : 0, v.lat, v.lon, now, ...g.dev.wire()].map(r3) })
      }
    }
    for (const r of this.rivals.values()) {
      r.tick(dt, now)
      r.ghost = this.race.on || !!r.ghost && Math.hypot(r.box.x - v.x, r.box.z - v.z) < 6.5
    }
    this.race.tick(dt, now, live)
    g.swap.tick()
    g.dev.idle()
    if (live && g.rig.mode < 2) this.unblock(dt)
  }
  unblock(dt) {
    const g = this.g, c = g.rig.cam, { x, z } = g.v, d = Math.hypot(c.position.x - x, c.position.z - z)
    if (d < 0.5) return
    const dx = (c.position.x - x) / d, dz = (c.position.z - z) / d
    let m = d
    for (const b of this.blds) m = Math.min(m, jm(x, z, dx, dz, b, m))
    const k = m < d ? Math.max(1.5, m - 0.6) / d : 1
    this.zoom = k < this.zoom ? k : Qt(this.zoom, k, 3, dt)
    if (this.zoom > 0.995) return
    c.position.set(x + dx * d * this.zoom, c.position.y + (1 - this.zoom) * 2.2, z + dz * d * this.zoom)
    c.lookAt(g.rig.lk)
  }
  hud(e) {
    if (this.race.mine) return this.race.hud()
    const g = this.g, v = g.v, cam = v.gear < 0 && g.rig.mode < 2 && Math.abs(v.vf) > 0.05, warn = e.dist < 6 && e.inside && !e.okDir
    g.showCam = cam
    g.ui.hud({ num: g.parks, title: Ee('world'), sub: warn ? Ee('turn') : Ee(g.tg.mode === 'out' ? 'jobOut' : 'jobAny'), warn, clock: g.save.credits.toLocaleString(No() === 'tr' ? 'tr-TR' : 'en-US'), csub: Ee('credits'), coin: true, low: false, kmh: Math.round(Math.abs(v.vf) * 3.6), gear: Math.abs(v.vf) < 0.1 && !g.input.k.KeyW && !v.throttle ? 'P' : v.gear < 0 ? 'R' : 'D', nitro: v.nitro, shield: g.shield, cam, hold: e.ok ? Ee(v.speed < 0.5 ? 'hold' : 'stop') : '', prog: ht(g.hold, 0, 1), hint: this.race.hint() })
    g.ui.mapDraw(v, g.tg, g.movers.items, Math.sin(g.time.value * 6) > 0)
    g.ui.padDraw(v, g.tg, e, g.sens)
  }
  map(s, c) {
    this.race.map(s, c)
    s.font = '700 11px Saira, sans-serif'
    s.textAlign = 'center'
    for (const r of this.rivals.values()) if (r.seen) {
      const [x, y] = c(r.box.x, r.box.z)
      s.fillStyle = '#35e6ff'
      s.beginPath()
      s.arc(x, y, 4, 0, 7)
      s.fill()
      s.fillText(r.p.n, x, y - 7)
    }
  }
}
