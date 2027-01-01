import { C } from './three.js'
import { Ee, at, ht, fr } from './game.js'

const it = (id, price = 0, o = {}) => ({ id, price, ...o })
export const SLOTS = ['rim', 'col', 'fin', 'prof', 'side', 'size', 'cal']
export const ITEMS = {
  rim: [it('stock'), it('five', 600), it('multi', 700), it('lattice', 900), it('dish', 1200, { deep: 1 }), it('fan', 1600), it('disc', 800), it('nova', 900), it('split', 1000), it('wire', 2000), it('lock', 1100)],
  col: [it('stock'), it('chrome', 900, { c: 0xe6ebee, m: 1, r: 0.04 }), it('black', 300, { c: 0x0b0c0e, m: 0.3, r: 0.14 }), it('graphite', 300, { c: 0x34373c, m: 0.5, r: 0.58 }), it('gold', 800, { c: 0xd39c34, m: 1, r: 0.18 }), it('bronze', 500, { c: 0x87562f, m: 1, r: 0.3 }), it('white', 300, { c: 0xeceae4, m: 0.05, r: 0.2 }), it('ember', 400, { c: 0xff5426, m: 0.2, r: 0.2 }), it('silver', 200, { c: 0xa8afb6, m: 1, r: 0.24 })],
  fin: [it('own'), it('gloss', 0, { r: 0.14 }), it('matte', 0, { r: 0.6, k: 0.6 }), it('chrome', 600, { r: 0.05, m: 1 })],
  prof: [it('medium', 0, { d: 0 }), it('low', 0, { d: 0.04 }), it('high', 0, { d: -0.04 })],
  side: [it('plain'), it('white', 300), it('stripe', 250), it('letter', 400), it('neon', 700)],
  size: [it('stock', 0, { d: 0 }), it('-2', 200, { d: -0.06 }), it('-1', 100, { d: -0.03 }), it('+1', 200, { d: 0.03 }), it('+2', 400, { d: 0.06 })],
  cal: [it('stock'), it('red', 200, { c: 0xc4161c }), it('yellow', 200, { c: 0xf2b705 }), it('ember', 200, { c: 0xff5426 }), it('white', 200, { c: 0xe9e7e1 }), it('black', 200, { c: 0x111214 }), it('green', 200, { c: 0x1f9d55 }), it('blue', 200, { c: 0x1f5fbf })]
}
const ROW = { prof: [1, 0, 2], size: [1, 2, 0, 3, 4] }, ORBIT = 0.3 - Math.PI / 2

export const tidyWheels = a => SLOTS.map((s, i) => Array.isArray(a) && Number.isInteger(a[i]) && ITEMS[s][a[i]] ? a[i] : 0)
export const tidyParts = o => Object.fromEntries(SLOTS.map(s => [s, Array.isArray(o?.[s]) ? [...new Set(o[s])].filter(i => Number.isInteger(i) && ITEMS[s][i]?.price) : []]))
export const tidySets = (o, cars) => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([c]) => cars.includes(c)).map(([c, a]) => [c, tidyWheels(a)]).filter(([, a]) => a.some(Boolean)))

export function lookOf(spec, w) {
  const [rim, col, fin, prof, side, size, cal] = tidyWheels(w).map((i, k) => ITEMS[SLOTS[k]][i])
  const rim0 = col.c === undefined ? { c: spec.rimC ?? 10134440, m: 1, r: 0.24 } : col
  let { c, m, r } = rim0
  if (fin.r) {
    r = fin.r
    m = fin.m ?? m * (fin.k ?? 1)
    if (fin.id === 'chrome') c = [16, 8, 0].reduce((n, b) => n | Math.round((c >> b & 255) * 0.6 + 102) << b, 0)
  }
  return { rim: rim.id === 'stock' ? spec.wheel : 'x-' + rim.id, deep: !!rim.deep, k: ht((spec.rim ?? 0.79) + size.d + prof.d, 0.56, 0.9), side: side.id, c, m, r, cal: cal.c ?? spec.cal ?? 11017236 }
}

const pool = new Map()
let clock = 0
const wipe = v => {
  if (v.isMaterial) {
    v.map?.dispose()
    v.dispose()
  } else for (const s of v) for (const g of Object.values(s)) g.dispose()
}
export function take(key, make) {
  let e = pool.get(key)
  if (!e) pool.set(key, e = { n: 0, v: make() })
  e.n++
  return e.v
}
export function drop(key) {
  const e = pool.get(key)
  if (!e || --e.n > 0) return
  e.t = ++clock
  const idle = [...pool].filter(([, o]) => !o.n).sort((a, b) => a[1].t - b[1].t)
  for (const [k, o] of idle.slice(0, Math.max(0, idle.length - 16))) {
    wipe(o.v)
    pool.delete(k)
  }
}

const css = c => '#' + c.toString(16).padStart(6, '0')
function icon(id) {
  const p = (r, a) => `${(20 + Math.sin(a) * r).toFixed(1)} ${(20 - Math.cos(a) * r).toFixed(1)}`, T = Math.PI * 2
  const ray = (n, r0, r1, t, w) => `<path d="${Array.from({ length: n }, (_, i) => `M${p(r0, i / n * T)}L${p(r1, i / n * T + t)}`).join('')}" stroke="currentColor" stroke-width="${w}" fill="none"/>`
  const ring = (r, w) => `<circle cx="20" cy="20" r="${r}" fill="none" stroke="currentColor" stroke-width="${w}"/>`, dot = r => `<circle cx="20" cy="20" r="${r}" fill="currentColor"/>`
  const art = {
    stock: () => ray(5, 3, 16, 0.2, 2) + ray(5, 3, 16, -0.2, 2), five: () => ray(5, 2, 16, 0, 3.4), multi: () => ray(16, 3, 16, 0, 1.3), lattice: () => ray(12, 3, 16, 0.42, 1.1) + ray(12, 3, 16, -0.42, 1.1),
    dish: () => ring(11.5, 1.6) + ray(6, 2, 11, 0, 2.6), fan: () => ray(18, 6, 16, 0.4, 2.8) + dot(6), disc: () => `<circle cx="20" cy="20" r="15" fill="currentColor" opacity=".55"/>` + ray(6, 9, 13, 0, 2), nova: () => `<path d="${Array.from({ length: 10 }, (_, i) => (i ? 'L' : 'M') + p(i % 2 ? 6 : 16, i / 10 * T)).join('')}Z" fill="currentColor"/>`,
    split: () => ray(7, 2, 9, 0, 2.2) + Array.from({ length: 7 }, (_, i) => `<path d="M${p(16, i / 7 * T - 0.2)}L${p(8.5, i / 7 * T)}L${p(16, i / 7 * T + 0.2)}" stroke="currentColor" stroke-width="1.6" fill="none"/>`).join(''), wire: () => ray(20, 3, 16, 0.5, 0.7) + ray(20, 3, 16, -0.5, 0.7) + dot(4), lock: () => ray(8, 3, 13, 0, 3.6) + `<circle cx="20" cy="20" r="14.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-dasharray="2.6 1.8"/>`
  }
  return `<svg viewBox="0 0 40 40" aria-hidden="true">${ring(17, 1.6)}${art[id]()}${dot(2.6)}</svg>`
}

export class Wheels {
  constructor(g) {
    this.g = g
    this.tab = 0
    this.draft = null
    this.p = new C()
    this.l = new C()
    this.a = new C()
    this.b = new C()
    this.t = new C()
  }
  get open() {
    return !!this.tab && ['garage', 'swap'].includes(this.g.ui?.cur)
  }
  get spec() {
    return this.g.car.spec
  }
  get now() {
    const id = this.spec.id
    return this.draft?.id === id ? this.draft.w : this.of(id)
  }
  of(id) {
    return tidyWheels(this.g.save.wheels[id])
  }
  has(s, i) {
    return !ITEMS[s][i].price || this.g.save.parts[s].includes(i)
  }
  get cost() {
    return this.now.reduce((n, i, k) => n + (this.has(SLOTS[k], i) ? 0 : ITEMS[SLOTS[k]][i].price), 0)
  }
  show() {
    this.tab = 0
    this.undo()
  }
  undo() {
    if (!this.draft) return
    this.draft = null
    this.g.car.wear(this.of(this.spec.id))
  }
  keep(w) {
    const g = this.g, id = this.spec.id, was = this.of(id), safe = w.map((i, k) => this.has(SLOTS[k], i) ? i : was[k])
    this.draft = safe.some((i, k) => i !== w[k]) ? { id, w } : null
    if (safe.every((i, k) => i === was[k])) return
    if (safe.some(Boolean)) g.save.wheels[id] = safe
    else delete g.save.wheels[id]
    g.store()
    if (g.free) g.world.share()
  }
  act(e, v) {
    const g = this.g
    if (e === 'r-tab') {
      this.undo()
      this.tab = +v ? 1 : 0
    } else if (e === 'r-set' || e === 'r-zero') {
      const w = e === 'r-zero' ? SLOTS.map(() => 0) : [...this.now]
      if (e === 'r-set') {
        const [s, i] = String(v).split(':'), k = SLOTS.indexOf(s)
        if (k < 0 || !ITEMS[s][+i]) return
        w[k] = +i
      }
      g.car.wear(w)
      this.keep(w)
    } else if (e === 'r-buy') {
      const n = this.cost, w = this.now
      if (!n) return
      if (g.save.credits < n) return g.audio.deny()
      g.save.credits -= n
      w.forEach((i, k) => this.has(SLOTS[k], i) || g.save.parts[SLOTS[k]].push(i))
      this.keep(w)
      g.store()
      g.audio.buy()
      g.ui.wallet()
    }
    this.draw()
    at(`#${g.ui.cur} [data-a="${e}"]${v === undefined ? '' : `[data-v="${v}"]`}`)?.focus({ preventScroll: true })
  }
  draw() {
    const cur = this.g.ui.cur, box = ['garage', 'swap'].includes(cur) && at('#' + cur)
    if (!box) return
    if (this.draft && this.draft.id !== this.spec.id) this.draft = null
    box.classList.toggle('wh', !!this.tab)
    at('.tabs', box).innerHTML = `<div class="seg">${[cur === 'swap' ? 'whCars' : 'whMain', 'whT'].map((k, i) => `<button data-a="r-tab" data-v="${i}" class="${this.tab === i ? 'on' : ''}" aria-pressed="${this.tab === i}">${Ee(k)}</button>`).join('')}</div>`
    at('.whl', box).innerHTML = this.tab ? this.html() : ''
  }
  html() {
    const w = this.now, s0 = this.spec, n = this.cost, rich = this.g.save.credits >= n
    const sec = (s, f, cls) => {
      const list = ROW[s] || ITEMS[s].map((_, i) => i), cur = w[SLOTS.indexOf(s)]
      return `<div><span class="lab">${Ee('wh-' + s)}</span><div class="${cls}">${list.map(i => {
        const o = ITEMS[s][i], name = this.name(s, o), price = this.has(s, i) ? '' : `<span class="num">${o.price}</span>`
        return `<button data-a="r-set" data-v="${s}:${i}" class="${i === cur ? 'on' : ''}" aria-pressed="${i === cur}" aria-label="${name}${price ? ', ' + o.price : ''}" title="${name}"${f(o, name, price)}</button>`
      }).join('')}</div></div>`
    }
    const text = (o, name, price) => `>${name}${price}`, shape = (o, name, price) => `>${icon(o.id)}<b>${name}</b>${price}`
    const dye = base => (o, name, price) => ` style="background:${o.id === 'chrome' ? 'linear-gradient(160deg,#fff,#6d7a80 55%,#e4ecf0)' : css(o.c ?? base)}">${o.id === 'stock' ? `<span>${Ee('whStock')}</span>` : price}`
    return `${sec('rim', shape, 'rims')}${sec('col', dye(s0.rimC ?? 10134440), 'sw')}${sec('fin', text, 'seg')}${sec('size', text, 'seg')}${sec('prof', text, 'seg')}${sec('side', text, 'seg')}${sec('cal', dye(s0.cal ?? 11017236), 'sw n')}<div class="ft">${n ? `<button class="cta" data-a="r-buy" ${rich ? '' : 'disabled'}>${Ee(rich ? 'buy' : 'missing')} <span class="num">${n.toLocaleString('tr-TR')}</span></button>` : ''}<button class="ghost" data-a="r-zero" ${w.some(Boolean) ? '' : 'disabled'}>${Ee('whZero')}</button></div>`
  }
  name(s, o) {
    return /^[+-]/.test(o.id) ? o.id.replace('-', '−') : o.id === 'stock' ? Ee('whStock') : Ee(`w${s}-${o.id}`)
  }
  menu(dt, wide, far, cam) {
    const g = this.g, s = this.spec
    if (!(g.spun > 0)) g.menuYaw += fr(ORBIT - g.menuYaw) * (1 - Math.exp(-4 * dt))
    const sn = Math.sin(g.menuYaw), cs = Math.cos(g.menuYaw), x = s.W / 2 * cs + s.zf * sn, z = -s.W / 2 * sn + s.zf * cs, u = 1 - Math.exp(-4 * dt), o = 0.4 * wide, y = s.rf - 0.04 - (1 - wide) * 0.5
    cam.p.lerp(this.p.set(x + o, s.rf + 0.24, z + 2.35 * (0.55 + far * 0.45)), u)
    cam.l.lerp(this.l.set(x + o, y, z), u)
  }
  tick(dt) {
    const g = this.g, cam = g.rig.cam, on = this.open && g.state !== 'menu'
    if (!on) {
      if (!this.side) return
      this.side = 0
      if (g.state === 'menu' || !g.level) return
      cam.fov = this.fov
      cam.updateProjectionMatrix()
      g.rig.update(0, g.v, g.time.value)
      g.cabin()
      return
    }
    g.still = 0
    const c = g.car.root.position, yaw = g.car.root.rotation.y, s = this.spec, sn = Math.sin(yaw), cs = Math.cos(yaw)
    const put = (v, x, y, z) => v.set(c.x + x * cs + z * sn, c.y + y, c.z - x * sn + z * cs)
    if (!this.side) {
      if (g.cab) g.dropCab()
      this.fov = cam.fov
      this.k = 0
      const hit = d => {
        put(this.p, d * (s.W / 2 + 2.2), 0, s.zf + 0.5)
        return [...g.boxes, ...g.world.boxes()].some(b => {
          const x = this.p.x - b.x, z = this.p.z - b.z, bs = Math.sin(b.r || 0), bc = Math.cos(b.r || 0)
          return Math.abs(x * bc - z * bs) < b.hx + 0.2 && Math.abs(x * bs + z * bc) < b.hz + 0.2
        })
      }
      this.side = hit(1) && !hit(-1) ? -1 : 1
      this.a.copy(cam.position).sub(c)
      this.b.set(0, 0, -6).applyQuaternion(cam.quaternion).add(this.a)
    }
    this.k = Math.min(1, this.k + dt * 2.2)
    const d = this.side, wide = ht((cam.aspect - 1) / 0.75, 0, 1), e = this.k * this.k * (3 - 2 * this.k), far = 2.2 + (1 - wide) * 1.1
    put(this.p, d * (s.W / 2 + far), s.rf + 0.28, s.zf + 0.45 + d * 0.45 * wide)
    put(this.l, d * s.W / 2, s.rf - 0.04 - (1 - wide) * 0.55, s.zf + d * 0.45 * wide)
    cam.position.copy(this.a).add(c).lerp(this.p, e)
    cam.lookAt(this.t.copy(this.b).add(c).lerp(this.l, e))
    cam.fov = this.fov + (40 - this.fov) * e
    cam.updateProjectionMatrix()
    cam.updateMatrixWorld()
  }
}
