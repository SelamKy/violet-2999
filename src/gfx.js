import { C, ve } from './three.js'
import { Ee, at, grit, neonK } from './game.js'
import { live, still } from './city.js'

const OPT = [
  { k: 'scale', g: 0, r: [50, 200, 10], u: '%', c: v => v < 80 ? 1 : v <= 100 ? 2 : v <= 130 ? 3 : 4 },
  { k: 'up', g: 0, v: [0, 1, 2, 3], l: ['off', 'gvQual', 'gvBal', 'gvPerf'], c: v => v ? 1 : 0 },
  { k: 'sharp', g: 0, r: [0, 1, 0.05], c: () => 0 },
  { k: 'aa', g: 0, v: [0, 1, 2, 4, 8], l: ['off', 'FXAA', 'MSAA 2x', 'MSAA 4x', 'MSAA 8x'], c: v => [0, 1, 2, 0, 3, 0, 0, 0, 4][v] },
  { k: 'fps', g: 0, v: [0, 30, 60, 120], l: ['gvFree', '30', '60', '120'], c: () => 0 },
  { k: 'adapt', g: 0, v: [1, 0], l: ['on', 'off'], c: () => 0 },
  { k: 'count', g: 0, v: [1, 0], l: ['on', 'off'], c: () => 0 },
  { k: 'shadow', g: 1, v: [0, 1024, 1536, 2048, 4096], l: ['off', 'low', 'medium', 'high', 'ultra'], c: v => v && Math.min(4, Math.round(v / 1024)) },
  { k: 'sdist', g: 1, v: [0, 1, 2], l: ['gvNear', 'gvNorm', 'gvFar'], c: v => v },
  { k: 'soft', g: 1, v: [0, 1, 2], l: ['gvHard', 'gvSoft', 'gvSofter'], c: () => 0 },
  { k: 'ao', g: 1, v: [0, 8, 12, 20], l: ['off', 'low', 'high', 'ultra'], c: v => Math.ceil(v / 8) },
  { k: 'refl', g: 1, v: [0, 1, 2, 3, 4], l: ['off', 'gvProbe', 'gvPlane', 'gvSsr', 'gvBoth'], c: v => [0, 1, 3, 3, 4][v] },
  { k: 'rq', g: 1, v: [1, 2, 3], l: ['low', 'medium', 'high'], c: v => v },
  { k: 'bloom', g: 1, r: [0, 2, 0.1], c: v => v ? 1 : 0 },
  { k: 'beams', g: 1, v: [0, 1, 2], l: ['off', 'low', 'high'], c: v => v },
  { k: 'neon', g: 1, v: [1, 0], l: ['on', 'off'], c: v => v },
  { k: 'tone', g: 1, v: [0, 1], l: ['gvNorm', 'cine'], c: () => 0 },
  { k: 'mblur', g: 2, v: [0, 1, 2], l: ['off', 'gvLight', 'gvFull'], c: v => [0, 1, 3][v] },
  { k: 'dof', g: 2, v: [1, 0], l: ['on', 'off'], c: v => v * 2 },
  { k: 'flare', g: 2, v: [1, 0], l: ['on', 'off'], c: v => v },
  { k: 'grain', g: 2, r: [0, 1, 0.05], c: () => 0 },
  { k: 'vig', g: 2, r: [0, 1, 0.05], c: () => 0 },
  { k: 'parts', g: 2, v: [0.4, 1, 1.8], l: ['gvFew', 'gvNorm', 'gvMany'], c: v => v > 1 ? 1 : 0 },
  { k: 'aniso', g: 3, v: [1, 2, 4, 8, 16], l: ['off', '2x', '4x', '8x', '16x'], c: v => v > 4 ? 1 : 0 },
  { k: 'tex', g: 3, v: [1, 2], l: ['gvNorm', 'high'], c: v => v - 1 },
  { k: 'wet', g: 3, v: [0, 1, 2], l: ['gvDry', 'gvDamp', 'gvWet'], c: () => 0 },
  { k: 'fog', g: 3, v: [0, 1], l: ['gvNorm', 'high'], c: v => v },
  { k: 'draw', g: 3, v: [0, 1, 2], l: ['gvNear', 'gvNorm', 'gvFar'], c: v => v + 1 },
  { k: 'detail', g: 3, v: [0, 1, 2], l: ['low', 'medium', 'high'], c: v => v },
  { k: 'traffic', g: 3, v: [0, 0.5, 1, 1.5], l: ['off', 'gvFew', 'gvNorm', 'gvMany'], c: v => Math.ceil(v) }
]
const TABS = ['gxDisp', 'gxLight', 'gxFx', 'gxWorld'], KEEP = ['fps', 'adapt', 'count']
const LOW = { dpr: 1, mips: 4, scale: 100, up: 0, sharp: 0.3, aa: 1, shadow: 1024, sdist: 1, soft: 1, ao: 0, refl: 0, rq: 1, bloom: 1, beams: 0, neon: 0, tone: 0, mblur: 1, dof: 0, flare: 0, grain: 0, vig: 0.5, parts: 1, aniso: 4, tex: 1, wet: 1, fog: 0, draw: 1, detail: 0, traffic: 1 }
const MED = { ...LOW, dpr: 1.25, mips: 5, aa: 2, shadow: 1536, ao: 8, refl: 2, aniso: 8, detail: 1 }
const HIGH = { ...MED, dpr: 1.6, mips: 6, aa: 4, shadow: 2048, ao: 12, rq: 2, beams: 1, neon: 1, tone: 1, aniso: 16, tex: 2, wet: 2, detail: 2 }
const ULTRA = { ...HIGH, dpr: 2, scale: 130, shadow: 4096, ao: 20, refl: 4, rq: 3, beams: 2, fog: 1, mblur: 2, dof: 1, draw: 2 }
const PRE = { phone: { ...LOW, dpr: 1.5, aa: 2, mblur: 0, detail: 1 }, low: LOW, medium: MED, high: HIGH, ultra: ULTRA, cine: { ...ULTRA, scale: 140, soft: 2, sdist: 2, flare: 1, grain: 0.3, vig: 0.75, parts: 1.8 } }
const TOUCH = { scale: 100, aa: 4, shadow: 2048, ao: 8, refl: 2, beams: 0, fog: 0, mblur: 0, dof: 0, tex: 1, draw: 1 }
const BASE = { ...HIGH, fps: 0, adapt: 1, count: 0 }, HEAVY = ['high', 'ultra', 'cine', 'custom']
const AIRS = {
  neon: { lampK: 0.05, headK: 0.05, mist: 0.006 }, vault: { lampK: 0.028, headK: 0.03, mist: 0.004 }, orbit: { headK: 0.012, sunK: 0.5 },
  sky: { lampK: 0.01, sunK: 0.9, mist: 0.0022 }, day: { sunK: 0.55, mist: 0.0012 }
}
const GLOW = { neon: 11, vault: 7, orbit: 6, studio: 5 }

export const NAMES = ['auto', 'low', 'medium', 'high', 'ultra', 'cine', 'custom']

export function sane(e) {
  const o = {}, lim = (v, a, b, d) => Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d
  for (const { k, v, r } of OPT) {
    const x = e?.[k]
    o[k] = v ? v.includes(x) ? x : BASE[k] : +lim(x, r[0], r[1], BASE[k]).toFixed(2)
  }
  o.dpr = lim(e?.dpr, 1, 3, BASE.dpr)
  o.mips = Math.round(lim(e?.mips, 4, 6, BASE.mips))
  return o
}

export class Graphics {
  constructor(g) {
    this.g = g
    this.tab = 0
    this.from = 'settings'
    this.env = { pos: null, head: new C(), dir: new C(), sun: new C() }
    this.col = new ve()
    this.n = this.t0 = 0
  }
  get set() {
    return this.g.save.set
  }
  names() {
    return NAMES.filter(n => n !== 'cine' || !this.g.mob.on)
  }
  name() {
    const g = this.g, n = this.set.quality === 'auto' ? g.autoQ || (g.mob.on ? g.mob.preset : 'high') : this.set.quality
    return this.safe && HEAVY.includes(n) ? 'medium' : n
  }
  raw(name) {
    const s = this.set.gx, o = { ...name === 'custom' ? s : PRE[name] }
    for (const k of KEEP) o[k] = s[k]
    return o
  }
  make(name) {
    const q = this.raw(name), cap = this.g.gfx.r.capabilities
    if (this.g.mob.on) for (const k in TOUCH) q[k] = Math.min(q[k], TOUCH[k])
    if (this.g.gfx.half === 1009) Object.assign(q, { refl: 0, beams: 0, fog: 0, dof: 0, mblur: Math.min(q.mblur, 1) })
    q.msaa = q.aa > 1 ? Math.min(q.aa, cap.maxSamples || 0) : 0
    q.shadow = Math.min(q.shadow, cap.maxTextureSize)
    q.aniso = Math.max(1, Math.min(q.aniso, cap.getMaxAnisotropy()))
    q.reflect = q.refl === 2 || q.refl === 4 ? [0.4, 0.6, 0.85][q.rq - 1] : 0
    q.probe = q.refl ? [128, 256, 512][q.rq - 1] : 0
    q.ss = q.scale / 100 * [1, 1 / 1.5, 1 / 1.7, 0.5][q.up]
    q.levels = q.bloom || q.flare ? q.mips : 0
    q.sd = [0.65, 1, 1.5][q.sdist]
    q.fill = [0.55, 1, 1.5][q.draw]
    return q
  }
  apply(quiet) {
    const g = this.g, G = g.gfx, o = this.q, name = this.name(), q = this.q = this.make(name), sun = g.sun
    const diff = (...k) => !o || k.some(x => o[x] !== q[x])
    G.lim = g.mob.on ? 1.75 : 9
    G.configure(name, q)
    g.fx.k = q.parts
    g.still = 0
    sun.shadow.radius = [0.6, 2, 3.8][q.soft]
    if (diff('shadow')) {
      sun.castShadow = q.shadow > 0
      if (q.shadow) sun.shadow.mapSize.set(q.shadow, q.shadow)
      sun.shadow.map?.dispose()
      sun.shadow.map = null
    }
    if (diff('refl', 'rq', 'dpr')) g.sizes()
    if (!quiet && (g.level || g.stage)) {
      if (diff('neon', 'aniso', 'tex', 'wet', 'draw', 'detail', 'traffic')) this.tune()
      if (g.level && g.state !== 'menu' && diff('refl', 'rq')) g.probes()
    }
    this.meter(q.count)
  }
  tune() {
    const g = this.g, q = this.q, L = g.level, floors = [g.floorMat, L?.ring?.floor.material], cam = g.rig.cam
    grit(g.gfx.r, q.tex > 1 ? 2048 : 1024, q.aniso, floors)
    if (L) {
      const far = L.sky?.userData || {}
      for (const f of floors) if (f) f.userData.u.uWet.value = L.wet * [0.2, 1, 1.28][q.wet]
      if (L.drops) {
        L.drops.visible = q.detail > 0
        L.drops.geometry.setDrawRange(0, q.detail > 1 ? 5200 : 2600)
      }
      if (far.city) far.city.count = Math.round(far.all * [0.5, 1, 1][q.draw])
      if (far.air) far.air.visible = q.detail > 0
      if (L.ring) L.ring.reach = L.ring.base * [0.55, 1, 1.5][q.draw]
      this.traffic()
    }
    if (g.scene.fog) g.scene.fog.density = g.fogB * (L ? [1.8, 1, 0.72][q.draw] : 1)
    cam.far = q.draw ? 4800 : 1500
    cam.updateProjectionMatrix()
    g.scene.traverse(m => {
      for (const a of [].concat(m.material || [])) for (const t of [a.map, a.uniforms?.map?.value]) if (t?.isTexture && !t.isRenderTargetTexture && t.anisotropy !== q.aniso) {
        t.anisotropy = q.aniso
        t.needsUpdate = true
      }
    })
    this.glow()
  }
  traffic() {
    const g = this.g, k = this.q.traffic, lanes = {}
    if (!g.free || !g.movers) return
    for (const m of g.movers.items) if (m.t === 'cab') (lanes[m.h] ||= []).push(m)
    for (const l of Object.values(lanes)) {
      const ref = l.find(m => m.active)
      l.forEach((m, i) => {
        const on = m.x ? k > 1 : k >= 1 || k > 0 && i % 2 === 0
        if (on && !m.active && ref) m.pos = m.home + ref.pos - ref.home
        g.activate(m, on)
      })
    }
  }
  glow() {
    const g = this.g, u = g.car?.under, id = g.theme?.id
    if (!this.q) return
    neonK.value = this.q.neon ? id === 'sky' ? 0.12 : 1 : 0
    if (!u) return
    u.visible = !!this.q.neon
    u.intensity = GLOW[id] ?? 1.6
  }
  feed(dt) {
    const g = this.g, q = this.q, P = g.gfx.px
    if (q.count) this.tick()
    if (!P.need(q)) return void (P.env = null)
    const e = P.env = this.env, car = g.car.root, v = g.v, id = g.theme.far || g.theme.id, a = AIRS[id] || {}, L = g.level, yaw = car.rotation.y
    e.menu = g.state === 'menu'
    e.still = g.state === 'pause'
    e.pos = car.position
    e.yaw = yaw
    e.dt = dt
    e.time = g.time.value % 1000
    e.hw = v.hw
    e.hl = v.hl
    e.lamps = L?.lamps || []
    e.lampY = L?.lampY || 5.5
    e.lampK = q.beams ? a.lampK || 0 : 0
    e.headK = q.beams ? (a.headK || 0) * g.car.on : 0
    e.sunK = q.beams ? a.sunK || 0 : 0
    e.mist = q.fog ? a.mist || 0 : 0
    e.sun.copy(g.sunDir)
    e.sunC = this.col.set(g.theme.sunColor).multiplyScalar(0.32).toArray()
    e.fogC = g.scene.fog ? g.scene.fog.color.toArray() : [0, 0, 0]
    e.dir.set(Math.sin(yaw), -0.05, Math.cos(yaw)).normalize()
    e.head.copy(e.pos).addScaledVector(e.dir, v.hl)
    e.head.y = e.pos.y + 0.66
    e.focus = g.rig.cam.position.distanceTo(g.rims.open ? g.rims.l : e.pos)
  }
  skip(now) {
    if (this.dead) return true
    const l = this.g.gfx.limit
    if (!l) return false
    const s = 1000 / l, n = this.next || 0
    if (now < n - 1) return true
    this.next = n + s < now ? now + s : n + s
    return false
  }
  meter(on) {
    if (on && !this.box) {
      this.box = document.createElement('div')
      this.box.id = 'fps'
      document.body.append(this.box)
      this.n = 0
      this.t0 = performance.now()
    } else if (!on && this.box) {
      this.box.remove()
      this.box = null
    }
  }
  tick() {
    const t = performance.now()
    this.n++
    if (t - this.t0 < 500) return
    if (this.box) this.box.textContent = Math.round(this.n * 1000 / (t - this.t0)) + ' FPS'
    this.n = 0
    this.t0 = t
  }
  lost() {
    this.dead = true
    if (this.veil) return
    this.veil = document.createElement('div')
    this.veil.id = 'glx'
    this.veil.setAttribute('role', 'alert')
    this.veil.textContent = Ee('glLost')
    document.body.append(this.veil)
  }
  found() {
    const g = this.g
    this.dead = false
    this.veil?.remove()
    this.veil = null
    this.safe = HEAVY.includes(this.name())
    this.q = null
    g.gfx.akey = ''
    live.size(0)
    still.size(0)
    this.apply(true)
  }
  commit(k, v) {
    const s = this.set
    s.gx = sane({ ...this.raw(this.name()), [k]: v })
    s.quality = 'custom'
    this.safe = false
    this.apply()
    this.g.store()
  }
  slide(k, v) {
    const o = OPT.find(a => a.k === k), e = at(`#gfx [data-o="${k}"]`)
    if (!o?.r || !e) return
    at('output', e).textContent = this.say(o, v)
    at('.led', e).outerHTML = this.led(o.c(v))
    clearTimeout(this.wait)
    this.wait = setTimeout(() => {
      this.commit(k, v)
      if (this.g.ui.cur === 'gfx') this.head()
    }, 90)
  }
  show(id) {
    if (id === 'gfx') this.draw()
  }
  open() {
    const u = this.g.ui
    if (u.cur === 'gfx') return
    this.from = u.cur
    u.show('gfx')
  }
  close() {
    this.g.ui.show(this.from)
    at(`#${this.from} [data-a=g-open]`)?.focus({ preventScroll: true })
  }
  act(e, v) {
    const s = this.set
    if (e === 'g-open') return this.open()
    if (e === 'g-close') return this.close()
    clearTimeout(this.wait)
    if (e === 'g-tab') this.tab = +v
    else if (e === 'g-pre' && NAMES.includes(v) || e === 'g-zero') {
      if (e === 'g-zero') {
        s.gx = sane()
        this.g.autoQ = null
      }
      s.quality = e === 'g-zero' ? 'auto' : v
      this.safe = false
      this.apply()
      this.g.store()
    } else if (e === 'g-set') {
      const [k, x] = String(v).split(':')
      if (OPT.some(o => o.k === k && o.v?.includes(+x))) this.commit(k, +x)
    }
    this.draw()
    at(`#gfx [data-a="${e}"]${v === undefined ? '' : `[data-v="${v}"]`}`)?.focus({ preventScroll: true })
  }
  led(n) {
    return `<i class="led" role="img" aria-label="${Ee('gxCost')}: ${n}/4" title="${Ee('gxCost')}: ${n}/4">${[1, 2, 3, 4].map(i => `<i class="${i <= n ? n > 2 ? 'on hot' : 'on' : ''}"></i>`).join('')}</i>`
  }
  say(o, v) {
    return o.u ? v + o.u : '%' + Math.round(v * 100)
  }
  seg(a, list, cur) {
    return `<div class="seg">${list.map(([v, n]) => `<button data-a="${a}" data-v="${v}" class="${cur === v ? 'on' : ''}" aria-pressed="${cur === v}">${n}</button>`).join('')}</div>`
  }
  head() {
    const q = this.q, mob = this.g.mob.on, s = this.set.quality, all = OPT.reduce((n, o) => n + o.c(q[o.k]), 0), n = Math.min(12, Math.round(all / 3.6))
    at('#gfx .ghd').innerHTML = `${this.seg('g-pre', this.names().map(k => [k, Ee(k)]), s)}<div class="load"><span>${Ee('gxLoad')}</span><i class="led" role="img" aria-label="${n}/12">${Array.from({ length: 12 }, (_, i) => `<i class="${i < n ? i > 7 ? 'on hot' : 'on' : ''}"></i>`).join('')}</i></div>${mob ? `<p class="lab">${Ee(['high', 'ultra', 'custom'].includes(s) ? 'gxWarn' : 'gxTouch')}</p>` : ''}${this.safe ? `<p class="lab">${Ee('gxSafe')}</p>` : ''}`
  }
  row(o) {
    const q = this.q, max = this.g.mob.on ? TOUCH[o.k] : undefined, cur = Math.min(this.raw(this.name())[o.k], max ?? Infinity), word = k => /^[\dFM]/.test(k) ? k : Ee(k)
    let body
    if (o.v) {
      const list = o.v.map((v, i) => [v, word(o.l[i])]).filter(([v]) => max === undefined || v <= max)
      if (list.length < 2) return ''
      body = this.seg('g-set', list.map(([v, n]) => [`${o.k}:${v}`, n]), `${o.k}:${cur}`)
    } else body = `<div class="sl"><input type="range" aria-label="${Ee('gx-' + o.k)}" data-g="${o.k}" min="${o.r[0]}" max="${max ?? o.r[1]}" step="${o.r[2]}" value="${cur}"><output class="num">${this.say(o, cur)}</output></div>`
    return `<div class="gop" data-o="${o.k}"><div class="gt"><b>${Ee('gx-' + o.k)}</b>${this.led(o.c(q[o.k]))}</div><p>${Ee('gd-' + o.k)}</p>${body}</div>`
  }
  draw() {
    const box = at('#gfx .cols'), y = at('.glist', box)?.scrollTop, z = box.scrollTop, same = this.drawn === this.tab
    box.innerHTML = `<div class="ghd"></div><div class="gtab">${this.seg('g-tab', TABS.map((t, i) => [i, Ee(t)]), this.tab)}</div><div class="glist">${OPT.filter(o => o.g === this.tab).map(o => this.row(o)).join('')}<button class="ghost" data-a="g-zero">${Ee('gxZero')}</button></div>`
    this.head()
    at('.glist', box).scrollTop = same && y || 0
    box.scrollTop = z
    this.drawn = this.tab
  }
}
