import { Fe, Ui, At, nr, nt, ke, ei, Mt, $t, ss, fn, ci, ct, Ri, Vi, Ft, C, Pe, wi, ve, Bt, bo, yo, Pt, cn, kt, Dt, vi } from './three.js'
import { Ee } from './game.js'
import { SIGN } from './look.js'

const PI = Math.PI, LOCK = PI * 2.5, HOME = 80 * PI / 180
const lim = (v, a, b) => v < a ? a : v > b ? b : v
const mix = (a, b, t) => a + (b - a) * t
const ease = t => t * t * (3 - 2 * t)
const damp = (a, b, k, dt) => mix(a, b, 1 - Math.exp(-k * dt))
const turn = a => a - Math.round(a / (PI * 2)) * PI * 2
const V = (x = 0, y = 0, z = 0) => new C(x, y, z)
const soft = (a, b) => (a ** -10 + b ** -10) ** -0.1

const BASE = {
  wheel: 'flat', R: 0.176, rr: 0.0165, spokes: [106, -106, 180], tilt: 0.38, top: -0.25, wrap: 0.1, hz: 0.38, hy: 0.14, post: 1,
  pod: 'brow', lay: 'bar', cw: 0.27, ch: 0.115, soft: 0x1a1b1f, low: 0x0e0f11, acc: 0xff5426, trim: 'carbon', seat: 0x1c1d21,
  glove: 0x17181c, pad: 0xff5426, sleeve: 0x24272e, vent: 'slat', sw: 4, strip: true, mid: false, cage: false
}
const CABS = {
  kite: { trim: 'metal', sw: 3 },
  nyx: { wheel: 'round', spokes: [104, -104, 158, -158], lay: 'arc', soft: 0x3a2119, seat: 0x6b3b25, acc: 0xc98b55, trim: 'gloss', vent: 'ring', glove: 0x3b2418, pad: 0xc98b55, sleeve: 0x1c2026 },
  ronin: { lay: 'arc', acc: 0xff3348, seat: 0x222327, cage: true, strip: false, sw: 6, glove: 0x1a1a1d, pad: 0xff3348, sleeve: 0x8d1f2a },
  helion: { wheel: 'square', pod: 'slim', acc: 0xffb13d, soft: 0x202126, wrap: 0.14, pad: 0xffb13d, cw: 0.29 },
  vanta: { wheel: 'lmp', mid: true, pod: 'slim', cage: true, sw: 8, strip: false, cw: 0.25, ch: 0.11, sleeve: 0x2b2d33, glove: 0xd9d6cf, pad: 0xff5426 },
  zero: { wheel: 'lmp', mid: true, pod: 'slim', trim: 'white', lay: 'arc', wrap: 0.15, cw: 0.26, sleeve: 0xd5d6d8, glove: 0x17181c },
  pico: { wheel: 'round', R: 0.166, rr: 0.0155, spokes: [108, -108], pod: 'round', lay: 'round', cw: 0.124, ch: 0.124, soft: 0xbdb6a6, low: 0x3a3b3f, seat: 0x8f887a, trim: 'white', vent: 'ring', sw: 2, glove: 0x6b4a35, pad: 0xbdb6a6, sleeve: 0x4a4f58, hz: 0.5, hy: 0.19 },
  torque: { wheel: 'round', R: 0.188, rr: 0.017, pod: 'twin', lay: 'twin', cw: 0.3, ch: 0.13, trim: 'metal', acc: 0xd9382a, seat: 0x17171a, vent: 'ring', strip: false, glove: 0x2b2019, pad: 0x8c8f96, sleeve: 0x2e3542 },
  vektor: { wheel: 'square', spokes: [112, -112], pod: 'box', lay: 'retro', soft: 0x2c2421, low: 0x191513, seat: 0x6e2f1c, acc: 0xffb13d, trim: 'gloss', sw: 7, glove: 0x22201f, pad: 0xffb13d, sleeve: 0x5a2b1d },
  atlas: { wheel: 'round', R: 0.192, rr: 0.018, tilt: 0.48, top: -0.27, wrap: 0.05, pod: 'box', lay: 'twin', cw: 0.28, ch: 0.12, soft: 0x2e2c28, low: 0x181715, seat: 0x6a5138, acc: 0xc98b4a, trim: 'metal', sw: 6, hz: 0.6, hy: 0.19, post: 1.15, glove: 0x7a5a36, pad: 0x2b2a27, sleeve: 0x3c4436 },
  bastion: { wheel: 'round', R: 0.2, rr: 0.0185, spokes: [70, -70, 180], tilt: 0.56, top: -0.28, wrap: 0.02, pod: 'box', lay: 'retro', soft: 0x2b2f26, low: 0x171914, seat: 0x2b2e27, acc: 0xffb13d, trim: 'metal', vent: 'ring', sw: 9, strip: false, hz: 0.66, hy: 0.17, post: 1.9, bar: true, rivet: true, glove: 0x2a2d25, pad: 0x6f7468, sleeve: 0x3a4032 },
  seraph: { wheel: 'lmp', mid: true, pod: 'slim', lay: 'arc', soft: 0xcfc8ba, low: 0x17181b, seat: 0xb9b1a2, trim: 'gloss', wrap: 0.16, cw: 0.28, glove: 0xe4dfd4, pad: 0xff5426, sleeve: 0x1b1c20 }
}
const RIM = {
  round: R => () => R,
  flat: R => a => Math.cos(a) < -0.05 ? soft(R, -0.76 * R / Math.cos(a)) : R,
  lmp: R => a => soft(R * 1.03, 0.72 * R / Math.max(0.05, Math.abs(Math.cos(a)))),
  square: R => a => R * 0.94 / (Math.sin(a) ** 4 + Math.cos(a) ** 4) ** 0.16
}

const FING = [
  { b: [0.03, 0, 0.094], l: [0.044, 0.026, 0.021], r: [0.0108, 0.0098, 0.0088], y: 0.5 },
  { b: [0.01, 0.003, 0.098], l: [0.048, 0.03, 0.022], r: [0.011, 0.01, 0.009], y: 0.1 },
  { b: [-0.011, 0.001, 0.093], l: [0.044, 0.028, 0.021], r: [0.0106, 0.0097, 0.0087], y: -0.35 },
  { b: [-0.03, -0.004, 0.083], l: [0.034, 0.021, 0.018], r: [0.0096, 0.0088, 0.008], y: -0.9 }
]
const pose = (m, p, d, th, sp = 0) => Float32Array.from([...[0, 1, 2, 3].flatMap(() => [m, p, d]), ...th, sp])
const GRIP = pose(0.61, 1.48, 0.61, [0.05, -0.02, 0.058, 0.076, -0.036, 0.066, 0.098, -0.046, 0.076])
const FLAT = pose(0.2, 0.32, 0.22, [0.048, -0.012, 0.055, 0.072, -0.02, 0.08, 0.088, -0.026, 0.1], 0.14)
const OPEN = pose(0.05, 0.28, 0.16, [0.05, -0.014, 0.054, 0.077, -0.02, 0.076, 0.095, -0.024, 0.095], 0.18)
const KNOB = pose(0.5, 0.72, 0.42, [0.046, -0.022, 0.05, 0.058, -0.042, 0.07, 0.058, -0.058, 0.086], 0.1)
const PUSH = pose(0.04, 0.2, 0.14, [0.05, -0.012, 0.052, 0.078, -0.016, 0.07, 0.097, -0.018, 0.084], 0.12)
const READY = [0.35, 0.75, 0.35], PULL = [0.52, 0.86, 0.35]

const sheet = (rows, crisp) => {
  const p = [], i = [], w = rows[0].length
  const strip = (a, b) => {
    const o = p.length / 3
    for (const r of rows) for (let k = a; k <= b; k++) p.push(r[k].x, r[k].y, r[k].z)
    const n = b - a + 1
    for (let y = 0; y < rows.length - 1; y++) for (let x = 0; x < n - 1; x++) {
      const q = o + y * n + x
      i.push(q, q + 1, q + n, q + 1, q + n + 1, q + n)
    }
  }
  if (crisp) for (let k = 0; k < w - 1; k++) strip(k, k + 1)
  else strip(0, w - 1)
  const g = new nt()
  g.setAttribute('position', new ke(p, 3))
  g.setIndex(i)
  g.computeVertexNormals()
  return g
}

const tube = (pts, rad, up = V(0, 0, 1), n = 12, loop = false) => {
  const p = [], ix = [], t = V(), a = V(), b = V(), m = pts.length, rings = []
  pts.forEach((c, i) => {
    t.subVectors(pts[loop ? (i + 1) % m : Math.min(m - 1, i + 1)], pts[loop ? (i + m - 1) % m : Math.max(0, i - 1)]).normalize()
    a.crossVectors(up, t).normalize()
    b.crossVectors(t, a)
    const q = typeof rad === 'function' ? rad(i / (m - 1)) : rad, rx = q[0] ?? q, ry = q[1] ?? q
    rings.push(Array.from({ length: n }, (_, j) => {
      const u = Math.cos(j / n * PI * 2) * rx, v = Math.sin(j / n * PI * 2) * ry
      return [c.x + a.x * u + b.x * v, c.y + a.y * u + b.y * v, c.z + a.z * u + b.z * v]
    }))
  })
  for (const r of rings) for (const q of r) p.push(...q)
  for (let i = 0; i < (loop ? m : m - 1); i++) for (let j = 0; j < n; j++) {
    const q = i * n + j, r = i * n + (j + 1) % n, s = (i + 1) % m * n + j, u = (i + 1) % m * n + (j + 1) % n
    ix.push(q, r, s, r, u, s)
  }
  if (!loop) for (const e of [0, m - 1]) {
    const o = p.length / 3
    for (const q of rings[e]) p.push(...q)
    p.push(pts[e].x, pts[e].y, pts[e].z)
    for (let j = 0; j < n; j++) e ? ix.push(o + j, o + (j + 1) % n, o + n) : ix.push(o + (j + 1) % n, o + j, o + n)
  }
  const g = new nt()
  g.setAttribute('position', new ke(p, 3))
  g.setIndex(ix)
  g.computeVertexNormals()
  return g
}

const slab = (w, h, d, r = 0.006) => {
  r = Math.min(r, w * 0.4, h * 0.4, d * 0.4)
  const s = new ci(), a = w / 2 - r, b = h / 2 - r
  s.moveTo(-a, -b)
  s.lineTo(a, -b)
  s.lineTo(a, b)
  s.lineTo(-a, b)
  s.lineTo(-a, -b)
  return new fn(s, { depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 2, curveSegments: 1 }).translate(0, 0, r - d / 2)
}

const O = new At()
const mat = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
  O.position.set(x, y, z)
  O.rotation.set(rx, ry, rz)
  O.updateMatrix()
  return O.matrix.clone()
}
const aim = (x, y, z, k = 1) => {
  O.position.set(x, y, z)
  O.lookAt(x * (1 - k), y * (1 - k), z * (1 - k) - (1 - k))
  O.updateMatrix()
  return O.matrix.clone()
}

class Bag {
  constructor() {
    this.b = {}
  }
  add(k, g, m) {
    const b = this.b[k] ||= { p: [], n: [], i: [] }, o = b.p.length / 3, p = g.attributes.position, n = g.attributes.normal, v = V()
    for (let j = 0; j < p.count; j++) {
      v.fromBufferAttribute(p, j)
      if (m) v.applyMatrix4(m)
      b.p.push(v.x, v.y, v.z)
      v.fromBufferAttribute(n, j)
      if (m) v.transformDirection(m)
      b.n.push(v.x, v.y, v.z)
    }
    if (g.index) for (const j of g.index.array) b.i.push(o + j)
    else for (let j = 0; j < p.count; j++) b.i.push(o + j)
    g.dispose()
    return this
  }
  box(k, w, h, d, m, r) {
    return this.add(k, slab(w, h, d, r), m)
  }
  rod(k, a, b, r, n = 10) {
    const q = V().subVectors(b, a)
    return this.add(k, tube([a, a.clone().lerp(b, 0.5), b], r, Math.abs(q.z) > Math.abs(q.y) + Math.abs(q.x) ? V(0, 1, 0) : V(0, 0, 1), n))
  }
  disc(k, r, d, m, n = 24) {
    const g = new $t(r, r, d, n).rotateX(PI / 2)
    return this.add(k, g, m)
  }
  ring(k, R, r, m, n = 32) {
    return this.add(k, tube(Array.from({ length: n }, (_, i) => V(Math.cos(i / n * PI * 2) * R, Math.sin(i / n * PI * 2) * R, 0)), r, V(0, 0, 1), 8, true), m)
  }
  build(mats, to, cast) {
    for (const k in this.b) {
      const { p, n, i } = this.b[k], g = new nt(), u = new Float32Array(p.length / 3 * 2)
      for (let j = 0, q = 0; j < p.length; j += 3, q += 2) {
        const x = Math.abs(n[j]), y = Math.abs(n[j + 1]), z = Math.abs(n[j + 2])
        u[q] = x > y && x > z ? p[j + 2] : p[j]
        u[q + 1] = y >= x && y >= z ? p[j + 2] : p[j + 1]
      }
      g.setAttribute('position', new ke(p, 3))
      g.setAttribute('normal', new ke(n, 3))
      g.setAttribute('uv', new ke(u, 2))
      g.setIndex(i)
      const m = new Fe(g, mats[k])
      m.castShadow = cast && k !== 'glow'
      m.receiveShadow = cast
      to.add(m)
    }
    return to
  }
}

const canvas = (w, h) => {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return [c, c.getContext('2d')]
}
const grain = () => {
  const [c, x] = canvas(128, 128)
  let s = 11
  const r = () => (s = s * 16807 % 2147483647) / 2147483647
  x.fillStyle = '#999'
  x.fillRect(0, 0, 128, 128)
  for (let i = 0; i < 900; i++) {
    const a = r() * 128, b = r() * 128, q = 1.5 + r() * 2.5
    x.strokeStyle = r() > 0.4 ? '#4448' : '#eee6'
    for (const u of [0, a > 64 ? -128 : 128]) for (const v of [0, b > 64 ? -128 : 128]) {
      x.beginPath()
      x.arc(a + u, b + v, q, r() * 6, r() * 6 + 3)
      x.stroke()
    }
  }
  return c
}
const weave = () => {
  const [c, x] = canvas(64, 64)
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const f = (i + j) % 4 < 2, g = f ? x.createLinearGradient(i * 16, 0, i * 16 + 16, 0) : x.createLinearGradient(0, j * 16, 0, j * 16 + 16)
    g.addColorStop(0, '#16181b')
    g.addColorStop(0.5, f ? '#4b5057' : '#34383e')
    g.addColorStop(1, '#16181b')
    x.fillStyle = g
    x.fillRect(i * 16, j * 16, 16, 16)
  }
  return c
}

export class Cockpit {
  constructor(g) {
    this.g = g
    this.q = g.gfx.qname
    this.lite = g.mob.on || this.q === 'low' || this.q === 'phone'
    const s = this.spec = g.spec, c = this.c = { ...BASE, ...CABS[s.id] }, hl = s.L / 2, top = a => Math.max(...a.map(p => p[1]))
    const wi = this.wi = lim(top(s.cw) + 0.02, 0.62, 0.98), zc = s.cs[1] * hl, yc = s.ct.at(-1)[1]
    const ey = lim(top(s.ct) - 0.15, yc + 0.28, yc + 0.42)
    this.D = ey - yc
    this.dx = c.mid || wi < 0.64 ? 0 : Math.min(0.42, wi * 0.52)
    this.E = V(this.dx, ey, zc - 0.93)
    this.clipZ = zc - 0.45
    this.tex = []
    this.scene = new nr()
    this.scene.environment = g.scene.environment
    this.root = new At()
    this.scene.add(this.root)
    this.cam = new Bt(58, 1, 0.025, 9)
    this.mask = new ct({ color: 0xffffff, side: Pt })
    this.mats = this.paints()
    this.lights()
    this.A = this.wv = this.goal = 0
    this.palm = false
    this.press = this.brk = this.rev = this.ready = 0
    this.calm = this.hornT = this.handT = 0
    this.pulls = [9, 9]
    this.lean = V()
    this.look = [0, 0, 0]
    this.n = 0
    this.cabin()
    this.column()
    this.arms()
    this.screens()
    this.cut()
    this.tick(1e-3, g.v, {})
  }
  paints() {
    const c = this.c, lite = this.lite
    const tx = (cv, k, srgb) => {
      const t = new Vi(cv)
      t.wrapS = t.wrapT = cn
      t.repeat.set(k, k)
      if (srgb) t.colorSpace = kt
      t.anisotropy = 4
      this.tex.push(t)
      return t
    }
    const gr = lite ? null : tx(grain(), 11), cf = tx(weave(), 42, true)
    const m = (color, roughness, metalness = 0, o = {}) => new Ri({ color, roughness, metalness, side: Pt, ...o })
    const hide = color => m(color, 0.74, 0, gr ? { bumpMap: gr, bumpScale: 0.5 } : {})
    return {
      soft: hide(c.soft), low: m(c.low, 0.8), seat: hide(c.seat), cloth: m(0x222326, 0.95), grip: hide(0x131316),
      trim: c.trim === 'carbon' ? m(0xffffff, 0.34, 0.25, { map: cf }) : c.trim === 'metal' ? m(0xa2a5aa, 0.36, 1) : c.trim === 'white' ? m(0xd9d8d4, 0.38, 0.1) : m(0x0a0a0c, 0.12, 0.3),
      metal: m(0xb4b7bc, 0.28, 1), gloss: m(0x060607, 0.14, 0.2), acc: m(c.acc, 0.55, 0.05),
      glow: new ct({ color: new ve(SIGN.ember).multiplyScalar(1.5) }), red: m(0xd0202e, 0.45),
      glove: hide(c.glove), sleeve: m(c.sleeve, 0.88), digit: m(0xffffff, 0.66)
    }
  }
  lights() {
    const g = this.g, t = g.theme, night = t.id === 'neon' || t.id === 'vault' || t.id === 'orbit', lite = this.lite
    this.scene.environmentIntensity = t.envI * 0.5
    const h = new yo(), s = this.sun = new bo(), f = new bo(SIGN.ember, night ? 0.5 : 0.12)
    h.color.set(t.hemi[0])
    h.groundColor.set(t.hemi[1])
    h.intensity = Math.max(0.75, t.hemi[2] * 1.5) * (lite ? 1.3 : 1)
    s.color.set(t.sunColor)
    s.intensity = t.sunI * (lite ? 0.22 : 0.85)
    s.position.copy(g.sunDir).multiplyScalar(3)
    if (!lite) {
      s.castShadow = true
      s.shadow.mapSize.set(1024, 1024)
      Object.assign(s.shadow.camera, { left: -1.5, right: 1.5, top: 1.5, bottom: -1.5, near: 0.5, far: 5.5 })
      s.shadow.camera.updateProjectionMatrix()
      s.shadow.bias = -8e-4
      s.shadow.normalBias = 4e-3
      s.shadow.radius = 2
    }
    f.position.set(0, -0.5, 1)
    f.target.position.set(0, -0.2, 0)
    this.root.add(f, f.target)
    this.scene.add(h, s, s.target)
  }
  cabin() {
    const c = this.c, b = new Bag(), { D, dx, wi, lite } = this, xl = wi - dx, xr = -wi - dx, xc = -dx, T = c.top, P = c.post
    const xk = this.xk = dx ? -dx : -0.31, kw = dx ? 0.2 : 0.13
    const off = x => c.wrap * Math.max(0, Math.abs(x - xc) / wi - 0.4) ** 2 * 2.8
    const prof = [[1, -D - 0.03], [0.93, Math.min(-D + 0.01, T - 0.02)], [0.8, T - 0.01], [0.665, T], [0.645, T - 0.006], [0.632, T - 0.022], [0.628, T - 0.058], [0.645, T - 0.07], [0.662, T - 0.15], [0.65, T - 0.162], [0.7, -0.58], [0.84, -0.82]]
    const slots = ['soft', 'soft', 'soft', 'soft', 'soft', 'soft', 'low', 'trim', 'low', 'soft', 'low'], n = lite ? 14 : 26
    for (let i = 0; i < prof.length - 1; i++) b.add(slots[i], sheet(Array.from({ length: n + 1 }, (_, k) => {
      const x = mix(xr, xl, k / n)
      return [prof[i], prof[i + 1]].map(([z, y]) => V(x, y, z - off(x) * (z < 0.9 ? 1 : 0.4)))
    })))
    if (c.strip) for (let x = xr + 0.05; x < xl - 0.04; x += 0.024) b.add('glow', new ei(0.018, 0.0035, 0.004), mat(x, T - 0.064, 0.633 - off(x)))
    if (!lite) for (let x = xr + 0.03; x < xl; x += 0.014) b.add('acc', new ei(0.008, 0.0016, 0.0016), mat(x, T + 0.001, 0.672 - off(x)))
    const vent = x => {
      const z = 0.64 - off(x), y = T - 0.11
      if (c.vent === 'ring') {
        b.disc('gloss', 0.032, 0.02, mat(x, y, z))
        b.ring('metal', 0.033, 0.005, mat(x, y, z - 0.01), 24)
        for (const a of [-0.012, 0, 0.012]) b.add('low', new ei(0.05, 0.004, 0.008), mat(x, y + a, z - 0.012))
      } else {
        b.box('gloss', 0.108, 0.056, 0.02, mat(x, y, z))
        for (const a of [-0.016, -0.005, 0.006, 0.017]) b.add('metal', new ei(0.096, 0.003, 0.012), mat(x, y + a, z - 0.011, 0.35))
      }
    }
    for (const x of dx ? [xl - 0.09, -0.19, xk - 0.19, xr + 0.1] : [xl - 0.09, xr + 0.09]) vent(x)
    if (c.rivet) for (let x = xr + 0.06; x < xl; x += 0.1) b.add('metal', new ss(0.007, 8, 6), mat(x, T - 0.04, 0.628))
    if (c.bar) b.add('low', tube([V(xc, -D, 0.95), V(xc, c.hy, c.hz)], [0.03, 0.03], V(1, 0, 0)))
    b.box('low', kw, 0.27, 0.05, mat(xk, -0.42, 0.625, 0.25), 0.01)
    b.box('soft', kw, 0.12, 1, mat(xk, -0.515, 0.12), 0.018)
    b.box('trim', kw * 0.8, 0.01, 0.46, mat(xk, -0.452, 0.27), 0.003)
    b.box('soft', kw * 0.9, 0.05, 0.3, mat(xk, -0.44, -0.16), 0.016)
    for (let i = 0; i < c.sw; i++) {
      const k = Math.min(0.03, kw * 0.86 / c.sw), x = xk + (i - (c.sw - 1) / 2) * k
      b.disc('gloss', k * 0.34, 0.012, mat(x, T - 0.1, 0.606), 12)
      b.rod('metal', V(x, T - 0.1, 0.604), V(x, T - 0.1 + (i % 2 ? 0.01 : -0.008), 0.58), 0.0032, 8)
      b.add(i % 3 ? 'glow' : 'red', new ei(0.007, 0.0028, 0.003), mat(x, T - 0.08, 0.602))
    }
    for (const g of [1, -1]) {
      const X = g > 0 ? xl : xr, rows = [], m = lite ? 8 : 16
      for (let k = 0; k <= m; k++) {
        const z = mix(0.98, -0.42, k / m), q = X - g * 0.05 * Math.max(0, (z - 0.5) / 0.5), y = mix(Math.min(-0.3, -D + 0.02), -0.285, k / m), a = lim((0.5 - z) * 6, 0, 1)
        rows.push([[0, 0], [0.018, -0.012], [0.03, -0.12], [0.03 + 0.045 * a, -0.155], [0.03 + 0.045 * a, -0.2], [0.022, -0.24], [0.022, -0.66]].map(([u, v]) => V(q - g * u, y + v, z)))
      }
      b.add('soft', sheet(rows, true))
      b.add('trim', sheet(rows.slice(0, -1).map(r => [V(r[1].x - g * 0.012, r[1].y - 0.03, r[1].z), V(r[1].x - g * 0.016, r[1].y - 0.062, r[1].z)])))
      b.rod('metal', V(X - g * 0.05, -0.37, 0.2), V(X - g * 0.05, -0.37, 0.08), 0.007)
      b.ring('metal', 0.055, 0.004, mat(X - g * 0.03, -0.62, 0.36, 0, PI / 2), 24)
      for (let i = 0; i < 2; i++) b.box('gloss', 0.022, 0.008, 0.03, mat(X - g * 0.052, -0.435, 0.24 - i * 0.045), 0.003)
      const f0 = V(X - g * 0.03, -D - 0.01, 0.94), f1 = V(X - g * 0.12, c.hy, c.hz), r0 = V(X - g * 0.12, c.hy + 0.03, -0.38)
      b.add('cloth', tube([f0, f0.clone().lerp(f1, 0.5), f1], [0.034 * P, 0.021 * P], V(1, 0, 0)))
      b.add('cloth', tube([f1, V(f1.x, c.hy + 0.03, c.hz - 0.15), r0, V(f1.x, c.hy + 0.02, -0.86)], [0.026, 0.024], V(0, 1, 0)))
      b.add('cloth', tube([V(X - g * 0.008, -0.3, -0.34), r0], [0.055, 0.03], V(1, 0, 0)))
      b.add('cloth', sheet([-0.34, -0.87].map(z => [V(X, -0.95, z), V(X, -0.3, z), V(X - g * 0.12, c.hy + 0.03, z)]), true))
      if (c.cage) {
        const k = i => V(X - g * (0.055 + i * 0.1), mix(-0.34, c.hy - 0.012, i), mix(0.84, c.hz - 0.02, i))
        b.add('acc', tube([V(X - g * 0.05, -0.8, 0.82), k(0), k(0.5), k(1), V(X - g * 0.155, c.hy + 0.005, 0), V(X - g * 0.155, c.hy, -0.5), V(X - g * 0.1, -0.4, -0.6), V(X - g * 0.1, -0.9, -0.6)], 0.016, V(1, 0, 0)))
      }
    }
    b.add('cloth', tube([V(xr + 0.12, c.hy, c.hz), V(mix(xr, xl, 0.3), c.hy + 0.012, c.hz + 0.02), V(mix(xr, xl, 0.7), c.hy + 0.012, c.hz + 0.02), V(xl - 0.12, c.hy, c.hz)], [0.03, 0.022], V(0, 1, 0)))
    b.add('cloth', sheet(Array.from({ length: 7 }, (_, i) => Array.from({ length: 7 }, (_, j) => {
      const u = j / 6 * 2 - 1
      return V(mix(xr + 0.11, xl - 0.11, j / 6), c.hy + 0.035 + 0.03 * (1 - u * u), mix(c.hz + 0.01, -0.88, i / 6))
    }))))
    for (const x of dx ? [0, -dx * 2] : [0]) b.box('soft', 0.28, 0.012, 0.1, mat(x, c.hy + 0.008, c.hz - 0.08, -0.15), 0.005)
    b.box('low', wi * 2, 1.35, 0.03, mat(xc, -0.4, -0.88))
    b.box('low', wi * 2, 0.03, 1.9, mat(xc, -0.94, 0.05))
    const seat = x => {
      b.box('seat', 0.44, 0.12, 0.5, mat(x, -0.72, 0.1, -0.12), 0.04)
      b.box('seat', 0.42, 0.62, 0.11, mat(x, -0.38, -0.33, -0.2), 0.04)
      for (const s of [-1, 1]) {
        b.box('low', 0.07, 0.44, 0.17, mat(x + s * 0.2, -0.42, -0.26, -0.2), 0.03)
        b.box('low', 0.08, 0.1, 0.42, mat(x + s * 0.2, -0.67, 0.1, -0.12), 0.03)
        b.box('acc', 0.012, 0.56, 0.008, mat(x + s * 0.07, -0.37, -0.268, -0.2), 0.002)
      }
      b.box('seat', 0.25, 0.17, 0.09, mat(x, -0.01, -0.42, -0.15), 0.035)
    }
    seat(0)
    if (dx) seat(-dx * 2)
    b.add('sleeve', tube([V(0, -0.29, -0.14), V(0, -0.4, -0.14), V(0, -0.62, -0.1)], t => [mix(0.09, 0.12, t), mix(0.13, 0.17, t)], V(1, 0, 0), 14))
    for (const s of [-1, 1]) {
      b.add('sleeve', tube([V(s * 0.09, -0.65, -0.08), V(s * 0.12, -0.6, 0.15), V(s * 0.13, -0.56, 0.38), V(s * 0.12, -0.66, 0.5), V(s * 0.1, -0.88, 0.66)], t => mix(0.085, 0.05, t), V(1, 0, 0), 12))
      b.box('acc', 0.005, 0.006, 0.3, mat(s * 0.2, -0.59, 0.2, -0.16), 0.002)
    }
    this.knob = V(xk, -0.4, 0.32)
    b.rod('metal', V(xk, -0.45, 0.32), V(xk, -0.41, 0.32), 0.007)
    b.add('gloss', new ss(0.022, 16, 12), mat(xk, -0.402, 0.32))
    b.ring('glow', 0.03, 0.0022, mat(xk, -0.446, 0.32, PI / 2), 24)
    b.build(this.mats, this.root, !lite)
    this.lever = new At()
    this.lever.position.set(-0.292, -0.47, 0.5)
    new Bag().rod('metal', V(0, 0, 0), V(0, 0.15, 0), 0.008).rod('grip', V(0, 0.12, 0), V(0, 0.235, 0), 0.0155, 14).disc('acc', 0.0158, 0.008, mat(0, 0.232, 0, PI / 2), 14).box('low', 0.05, 0.03, 0.08, mat(0, 0.005, 0)).build(this.mats, this.lever, !lite)
    this.root.add(this.lever)
  }
  column() {
    const c = this.c, lite = this.lite, rho = this.rho = RIM[c.wheel](c.R), S = this.spin = new At(), K = this.col = new At(), W = this.W = V(0, -0.245, 0.5)
    K.position.copy(W)
    K.rotation.x = c.tilt
    this.ey = V(0, Math.cos(c.tilt), Math.sin(c.tilt))
    this.N = V(0, Math.sin(c.tilt), -Math.cos(c.tilt))
    const st = new Bag().rod('low', V(0, 0, 0.055), V(0, -0.01, 0.26), 0.036, 18)
    st.box('low', 0.1, 0.07, 0.1, mat(0, -0.02, 0.13), 0.02)
    for (const s of [1, -1]) st.rod('gloss', V(s * 0.03, -0.015, 0.1), V(s * 0.15, -0.05, 0.095), 0.006)
    st.build(this.mats, K, !lite)
    const b = new Bag(), pt = a => V(Math.sin(a) * rho(a), Math.cos(a) * rho(a), 0), rad = PI / 180
    const arc = (k, a, z, q) => b.add(k, tube(Array.from({ length: Math.max(3, Math.ceil((z - a) / (lite ? 7 : 4))) }, (_, i, l) => pt(mix(a, z, i / (Math.max(3, Math.ceil((z - a) / (lite ? 7 : 4))) - 1)) * rad)), q, V(0, 0, 1), lite ? 10 : 16))
    const cap = c.wheel === 'round' ? 'grip' : 'trim'
    arc('grip', 48, 134, t => c.rr * (1 + 0.1 * Math.sin(t * PI)))
    arc('grip', -134, -48, t => c.rr * (1 + 0.1 * Math.sin(t * PI)))
    arc(cap, -49, 49, c.rr)
    arc(cap, 133, 227, c.rr)
    arc('acc', -3.5, 3.5, c.rr * 1.05)
    for (const a of [48, -48, 134, -134]) arc('metal', a - 0.8, a + 0.8, c.rr * 1.04)
    for (const a of c.spokes) {
      const e = pt(a * rad), i = e.clone().normalize().multiplyScalar(0.04)
      i.z = 0.014
      const w = c.spokes.length > 3 || c.wheel === 'round' ? 0.013 : 0.019
      b.add(c.wheel === 'round' ? 'metal' : 'trim', tube([i, i.clone().lerp(e, 0.5).setZ(0.009), e], t => [mix(w * 1.35, w, t), 0.0055], V(0, 0, 1)))
      if (w > 0.015) b.add('acc', tube([i.clone().lerp(e, 0.3).setZ(0.003), i.clone().lerp(e, 0.85).setZ(-0.0035)], [0.0022, 0.002], V(0, 0, 1), 6))
    }
    const round = c.wheel === 'round'
    if (round) b.disc('low', 0.058, 0.03, mat(0, 0, 0.014), 32)
    else {
      b.box('low', 0.165, 0.088, 0.03, mat(0, 0, 0.016), 0.01)
      const dots = ['acc', 'metal', 'red', 'glow', 'metal', 'acc']
      dots.forEach((k, i) => b.disc(k, 0.0065, 0.008, mat((i < 3 ? 1 : -1) * 0.07, (i % 3 - 1) * 0.024, -0.001), 14))
      if (c.wheel === 'lmp') for (const s of [1, -1]) {
        b.disc('gloss', 0.012, 0.014, mat(s * 0.035, -0.058, 0.006), 18)
        b.add('acc', new ei(0.002, 0.01, 0.002), mat(s * 0.035, -0.056, -0.002))
      }
    }
    b.build(this.mats, S, !lite)
    const p = this.hub = new At(), h = new Bag()
    if (round) h.disc('soft', 0.046, 0.016, mat(0, 0, -0.006), 32).ring('metal', 0.047, 0.0022, mat(0, 0, -0.012))
    else h.box('soft', 0.1, 0.07, 0.016, mat(0, 0, -0.006), 0.007)
    for (const s of [1, -1]) h.add('acc', new ei(0.005, 0.03, 0.002), mat(s * 0.0075, 0, -0.0148, 0, 0, s * -0.42))
    h.build(this.mats, p, !lite)
    S.add(p)
    this.pads = [1, -1].map(s => {
      const g = new At(), a = s * HOME, w = rho(a) + 0.005 - 0.104
      g.position.set(Math.sin(a) * 0.104, Math.cos(a) * 0.104, 0.048)
      g.rotation.z = PI / 2 - a
      const q = new At()
      g.add(q)
      const d = new Bag().box(c.trim === 'carbon' ? 'trim' : 'metal', w, 0.092, 0.0045, mat(w / 2, 0, 0), 0.0018)
      d.add('acc', new ei(0.014, 0.003, 0.001), mat(w * 0.35, 0, -0.0027))
      if (s < 0) d.add('acc', new ei(0.003, 0.014, 0.001), mat(w * 0.35, 0, -0.0027))
      d.build(this.mats, q, !lite)
      S.add(g)
      return q
    })
    K.add(S)
    this.root.add(K)
  }
  arms() {
    const c = this.c, lite = this.lite, L1 = this.L1 = 0.29, L2 = this.L2 = 0.275, n = lite ? 8 : 12
    const seg = (a, b, k, r) => tube(Array.from({ length: k + 1 }, (_, i) => V(0, 0, mix(a, b, i / k))), r, V(0, 1, 0), lite ? 12 : 18)
    this.bone = new Ui(new $t(1, 1, 1, n, 1, true), this.mats.digit, 30)
    this.ball = new Ui(new ss(1, n, lite ? 6 : 9), this.mats.digit, 48)
    const dark = new ve(c.glove), pad = new ve(c.pad), tip = dark.clone().multiplyScalar(0.72)
    for (let i = 0; i < 30; i++) this.bone.setColorAt(i, i % 15 < 12 && i % 3 === 2 ? tip : dark)
    for (let i = 0; i < 48; i++) this.ball.setColorAt(i, i % 24 >= 20 ? pad : dark)
    for (const m of [this.bone, this.ball]) {
      m.frustumCulled = false
      m.castShadow = !lite
      this.root.add(m)
    }
    this.h = [1, -1].map((hs, k) => {
      const s = -hs, hand = new At(), up = new At(), fore = new At(), b = new Bag()
      const ring = [[-0.012, 0.025, 0.02, 0], [0.012, 0.03, 0.019, 0], [0.036, 0.038, 0.0175, -0.001], [0.06, 0.0425, 0.0155, 0], [0.084, 0.043, 0.0132, 0], [0.1, 0.037, 0.0098, 0.001], [0.106, 0.026, 0.005, 0.001], [0.108, 0.02, 0.0004, 0.001]]
      b.add('glove', sheet(ring.map(([z, w, h, y]) => Array.from({ length: 21 }, (_, j) => {
        const a = j / 20 * PI * 2, u = Math.cos(a), v = Math.sin(a)
        return V(Math.sign(u) * Math.abs(u) ** 0.72 * w - s * 0.001, Math.sign(v) * Math.abs(v) ** 0.72 * h + y, z - Math.max(0, -u * s) * 0.01 * (z > 0.07 ? 1 : 0))
      }))))
      b.add('glove', new ss(0.0285, 16, 12))
      b.add('glove', new ss(0.019, 14, 10), mat(s * 0.021, -0.009, 0.034))
      b.box('acc', 0.046, 0.004, 0.03, mat(0, 0.0165, 0.05, 0.1), 0.0015)
      b.build(this.mats, hand, !lite)
      new Bag().add('sleeve', new ss(0.056, 14, 10)).add('sleeve', seg(0, L1, 8, t => mix(0.056, 0.044, t) + 0.0016 * Math.sin(t * 40))).build(this.mats, up, !lite)
      new Bag().add('sleeve', new ss(0.0445, 14, 10)).add('sleeve', seg(0, L2 * 0.76, lite ? 8 : 20, t => mix(0.0445, 0.0335, t) + 0.0015 * Math.sin(t * 46) * (1 - t * 0.5)))
        .add('glove', seg(L2 * 0.68, L2 - 0.004, 5, t => mix(0.0375, 0.0275, t))).add('acc', seg(L2 * 0.85, L2 * 0.92, 2, 0.0318)).build(this.mats, fore, !lite)
      this.root.add(hand, up, fore)
      return { k, s, hs, home: hs * HOME, a: hs * HOME, mode: 'rim', tr: null, p: V(), q: new wi(), f: GRIP.slice(), gp: V(), gq: new wi(), gf: GRIP.slice(), M: new Pe(), hand, up, fore }
    })
    this.t = Array.from({ length: 12 }, () => V())
    this.m4 = new Pe()
  }
  screens() {
    const c = this.c, lite = this.lite, b = new Bag(), { dx } = this, round = c.pod === 'round'
    const face = (w, h, m, M, z = 0.0045) => {
      const q = new Fe(new Mt(w, h), m)
      q.applyMatrix4(M.clone().multiply(mat(0, 0, z)))
      this.root.add(q)
      return q
    }
    const live = (w, h) => {
      const [cv, x] = canvas(w, h), t = new Vi(cv)
      t.colorSpace = kt
      t.anisotropy = 4
      this.tex.push(t)
      return { x, t, w, h }
    }
    const k = lite ? 0.625 : 1, M = aim(0, -0.185, 0.74), w = c.cw, h = c.ch
    this.cl = live(Math.round(512 * k), Math.round(512 * k * h / w))
    this.clk = 0
    face(w, h, new ct({ map: this.cl.t }), M)
    const at = (x, y, z, rx = 0) => M.clone().multiply(mat(x, y, z, rx))
    if (round) {
      b.disc('low', 0.082, 0.05, at(0, 0, -0.024), 32)
      b.ring('trim', 0.078, 0.011, at(0, 0, 0.004))
      b.rod('low', V(0, -0.2, 0.78), V(0, -0.28, 0.78), 0.03)
    } else {
      b.box('gloss', w + 0.014, h + 0.014, 0.012, at(0, 0, -0.004), 0.004)
      if (c.pod === 'slim') b.box('trim', w + 0.03, h + 0.026, 0.01, at(0, 0, -0.014), 0.004).rod('low', V(0, -0.2, 0.77), V(0, -0.29, 0.77), 0.03)
      else {
        const box = c.pod === 'box', t = box ? 0.026 : 0.012, e = box ? 0.03 : 0.022
        b.box('low', w + e * 2, h + 0.05, 0.05, at(0, -0.008, -0.036), 0.012)
        b.box('soft', w + e * 2 + t, t, box ? 0.11 : 0.14, at(0, h / 2 + 0.008 + t / 2, 0.02, box ? 0 : 0.08), t * 0.42)
        for (const s of [-1, 1]) b.box('soft', t, h + 0.03, box ? 0.09 : 0.1, at(s * (w / 2 + e), 0, 0.005), t * 0.42)
        if (c.pod === 'twin') for (const s of [-1, 1]) b.ring('metal', h * 0.475, 0.0042, at(s * w * 0.258, 0, 0.006))
        if (c.strip) for (let x = -w / 2; x <= w / 2 + 0.001; x += 0.02) b.add('glow', new ei(0.014, 0.0028, 0.002), at(x, h / 2 + 0.008 + t / 2, 0.02 + (box ? 0.055 : 0.07)))
      }
    }
    const sx = dx ? Math.max(-0.38, -dx) : -0.33, S = aim(sx, -0.2, 0.61, 0.9), sw = dx ? 0.2 : 0.17, sh = sw * 9 / 16
    b.box('gloss', sw + 0.014, sh + 0.014, 0.012, S.clone().multiply(mat(0, 0, -0.004)), 0.004)
    b.box('trim', sw + 0.022, sh + 0.022, 0.007, S.clone().multiply(mat(0, 0, -0.013)), 0.003)
    b.rod('low', V(sx, -0.22, 0.64), V(sx, -0.34, 0.66), 0.028)
    this.info = live(384, 216)
    this.face = face(sw, sh, new ct({ map: this.info.t }), S)
    const flip = q => {
      const u = q.geometry.attributes.uv
      for (let i = 0; i < u.count; i++) u.setX(i, 1 - u.getX(i))
    }
    const rt = (w, h) => new Ft(w, h, { type: Dt, samples: lite ? 0 : 2 })
    this.brt = lite ? rt(288, 162) : rt(512, 288)
    this.back = face(sw, sh, new ct({ map: this.brt.texture }), S, 0.005)
    flip(this.back)
    this.lines = live(256, 144)
    this.over = face(sw, sh, new ct({ map: this.lines.t, transparent: true, depthWrite: false }), S, 0.0056)
    this.back.visible = this.over.visible = false
    this.bcam = new Bt(74, 16 / 9, 0.05, lite ? 90 : 260)
    const mx = dx ? -0.25 : 0, my = dx ? 0.098 : Math.min(0.118, c.hy - 0.03), R = aim(mx, my, 0.5)
    b.box('gloss', 0.252, 0.074, 0.018, R.clone().multiply(mat(0, 0, -0.008)), 0.008)
    b.rod('low', V(mx, my + 0.02, 0.51), V(mx, c.hy + 0.01, Math.min(0.5, c.hz)), 0.008)
    this.mrt = lite ? rt(256, 72) : rt(576, 160)
    flip(face(0.24, 0.0667, new ct({ map: this.mrt.texture }), R, 0.0022))
    this.mcam = new Bt(23, 3.6, 0.1, lite ? 190 : 600)
    for (const q of [this.bcam, this.mcam]) q.layers.enable(1)
    b.build(this.mats, this.root, !lite)
    this.infoT = this.lineT = 0
  }
  cut() {
    const a = this.g.car, own = new Set([a.paint, a.rim, a.neon, a.lampF, a.lampR, a.thrust, ...Object.values(a.own)])
    this.plane = new vi(V(0, 0, 1), 0)
    this.swap = []
    a.body.traverse(m => {
      if (!m.material) return
      const o = m.material, n = own.has(o) ? o : o.clone()
      n.clippingPlanes = [this.plane]
      m.material = n
      this.swap.push([m, o, n])
    })
    this.g.gfx.r.localClippingEnabled = true
  }
  shift(d) {
    this.pulls[d > 0 ? 1 : 0] = 0
  }
  grab(h, mode, dur, a) {
    h.tr = { t: 0, d: dur, p: h.p.clone(), q: h.q.clone(), f: h.f.slice() }
    h.mode = mode
    if (a !== undefined) h.a = a
  }
  tick(dt, v, o) {
    const sp = Math.abs(v.vf), rv = v.gear < 0 && v.vf < -0.12, cap = this.palm ? 8.5 : 10.5
    const T = this.goal = lim(v.steer / v.s.steer, -1, 1) * LOCK
    this.wv = damp(this.wv, lim((T - this.A) * 13, -cap, cap), 26, dt)
    this.A += this.wv * dt
    this.spin.rotation.z = -this.A
    this.hornT = o.horn ? 0.22 : this.hornT - dt
    this.handT = o.hand ? 0.25 : this.handT - dt
    this.calm = Math.abs(this.A) < 0.5 && Math.abs(T) < 0.5 ? this.calm + dt : 0
    if (!this.palm) this.palm = rv && sp < 9 || sp < 5 && Math.abs(T) > 2.2
    else if (!rv && (sp > 6.5 || this.calm > 0.45)) this.palm = false
    this.hands(dt, sp)
    this.rev = damp(this.rev, rv ? 1 : 0, 4, dt)
    this.press = damp(this.press, this.h.some(h => h.mode === 'horn' && (!h.tr || h.tr.t > h.tr.d * 0.8)) ? 1 : 0, 26, dt)
    this.hub.position.z = this.press * 0.006
    this.brk = damp(this.brk, this.handT > 0 && this.h[1].mode === 'brake' && (!this.h[1].tr || this.h[1].tr.t > this.h[1].tr.d * 0.75) ? 1 : 0, 16, dt)
    this.lever.rotation.x = -0.06 - this.brk * 0.34
    for (let i = 0; i < 2; i++) {
      this.pulls[i] += dt
      this.pads[i].rotation.y = this.tug(i) * 0.13
    }
    for (const h of this.h) this.move(h, dt)
    for (const m of [this.bone, this.ball]) m.instanceMatrix.needsUpdate = true
    this.dials(dt, v, rv, sp)
  }
  tug(i) {
    const t = this.pulls[i]
    return t < 0.045 ? t / 0.045 : t < 0.13 ? 1 : t < 0.27 ? 1 - ease((t - 0.13) / 0.14) : 0
  }
  hands(dt, sp) {
    const [L, R] = this.h, A = this.A, w = this.wv, horn = this.hornT > 0, hand = this.handT > 0
    const want = [horn && hand && !this.palm ? 'horn' : this.palm ? 'palm' : 'rim', hand ? 'brake' : horn ? 'horn' : this.palm ? 'knob' : 'rim']
    this.h.forEach((h, i) => {
      if (h.mode === want[i] || h.tr && h.tr.t < h.tr.d * 0.4) return
      const d = want[i] === 'horn' ? 0.15 : want[i] === 'brake' ? 0.2 : 0.3, e = A + w * d * 0.7
      this.grab(h, want[i], d, want[i] === 'palm' ? 0.42 - e : want[i] === 'rim' ? h.home - (Math.abs(e) < 1.2 ? 0 : e) : undefined)
    })
    const still = Math.abs(this.goal) < 0.8 && Math.abs(w) < 2.5 && Math.abs(A) < 1
    for (const h of this.h) {
      if (h.mode !== 'rim' || h.tr) continue
      const o = h === L ? R : L, busy = o.mode === 'rim' && !!o.tr
      if (still) {
        if (Math.abs(turn(h.a - h.home)) > 0.1 && !busy) this.grab(h, 'rim', 0.26, h.home)
        continue
      }
      const d = turn(h.a + A - h.home) * h.hs, m = w * h.hs, dur = lim(0.27 - Math.abs(w) * 0.01, 0.165, 0.27)
      const go = n => this.grab(h, 'rim', dur, h.home + h.hs * n - A - w * dur * 0.7)
      if ((d > 1.3 && m > 0.4 || d > 2) && (!busy || d > 2.1)) go(-0.72)
      else if ((d < -1.4 && m < -0.4 || d < -2) && (!busy || d < -2.1)) go(0.85)
    }
    const near = sp > 6 && Math.abs(A) < 1.3 && this.h.every(h => h.mode === 'rim' && !h.tr && Math.abs(turn(h.a - h.home)) < 0.15)
    this.ready = damp(this.ready, near ? 1 : 0, 9, dt)
  }
  rim(a, out) {
    const r = this.rho(a - this.A)
    return out.copy(this.W).addScaledVector(this.ey, Math.cos(a) * r).setX(Math.sin(a) * r)
  }
  basis(h, X, Y, Z) {
    h.gq.setFromRotationMatrix(this.m4.makeBasis(X, Y, Z))
  }
  wrap(h, P, X, Ro, phi) {
    const [, , , Y, Z, N, w, E] = this.t, f = h.gf
    N.crossVectors(X, Ro).negate()
    Y.copy(Ro).multiplyScalar(Math.cos(phi)).addScaledVector(N, Math.sin(phi)).normalize()
    Z.crossVectors(X, Y).normalize()
    w.subVectors(E.set(h.hs * 0.27, -0.5, 0.1), P)
    const d = lim(Math.atan2(w.dot(X), Math.max(0.06, -w.dot(Z))), -0.45, 0.45), q = Math.tan(d)
    Z.multiplyScalar(Math.cos(d)).addScaledVector(X, -Math.sin(d)).normalize()
    w.crossVectors(Y, Z)
    h.gp.copy(P).addScaledVector(Z, -0.0955).addScaledVector(Y, 0.0328)
    f.set(GRIP)
    for (let i = 0; i < 4; i++) f[i * 3] = GRIP[0] + lim(q * FING[i].b[0] * h.s * 10, -0.25, 0.25)
    this.basis(h, w, Y, Z)
  }
  lay(h, P, Y0, Z0, off, cz, lean, f) {
    const [, , , Y, Z, X] = this.t
    Z.copy(Z0).addScaledVector(Y0, -Z0.dot(Y0)).normalize()
    Y.copy(Y0).multiplyScalar(Math.cos(lean)).addScaledVector(Z, Math.sin(lean)).normalize()
    Z.multiplyScalar(Math.cos(lean)).addScaledVector(Y0, -Math.sin(lean)).normalize()
    X.crossVectors(Y, Z)
    h.gp.copy(P).addScaledVector(Z, -cz).addScaledVector(Y, off)
    h.gf.set(f)
    this.basis(h, X, Y, Z)
  }
  target(h) {
    const t = this.t, P = t[0], X = t[1], Ro = t[2], c = this.c
    if (h.mode === 'rim') {
      const a = h.a + this.A
      this.rim(a + 0.03, X).sub(this.rim(a - 0.03, Ro)).normalize()
      Ro.crossVectors(X, this.N).normalize()
      this.wrap(h, this.rim(a, P), X, Ro, 0.45)
      const i = h.hs > 0 ? 0 : 1, k = this.tug(i), near = Math.abs(turn(h.a - h.home)) < 0.3 ? Math.max(this.ready, k) : 0
      for (let j = 0; j < 3; j++) h.gf[j] = mix(h.gf[j], mix(READY[j], PULL[j], k), near)
    } else if (h.mode === 'palm') {
      const a = h.a + this.A
      this.rim(a, P)
      X.copy(P).sub(Ro.set(h.hs * 0.27, -0.58, 0.16))
      this.lay(h, P, this.N, X, c.rr + 0.0155, 0.06, 0.08 + 0.2 * (0.5 + 0.5 * Math.cos(a)), FLAT)
    } else if (h.mode === 'horn') {
      P.copy(this.W).addScaledVector(this.N, 0.0135 - this.press * 0.006)
      X.copy(P).sub(Ro.set(h.hs * 0.27, -0.55, 0.2))
      this.lay(h, P, this.N, X, 0.0175, 0.038, -0.1, PUSH)
    } else if (h.mode === 'knob') {
      P.copy(this.knob).y += 0.018
      this.lay(h, P, X.set(0, 0.95, -0.31), Ro.set(-h.hs * -0.12, 0, 1), 0.0155, 0.066, 0.02, KNOB)
    } else {
      const r = this.lever.rotation.x
      X.set(0, Math.cos(r), Math.sin(r))
      P.copy(this.lever.position).addScaledVector(X, 0.178)
      this.wrap(h, P, X, Ro.set(h.hs, 0, 0), 0.35)
    }
  }
  move(h, dt) {
    this.target(h)
    const r = h.tr, t = this.t
    if (r) {
      r.t += dt
      const k = Math.min(1, r.t / r.d), e = ease(lim((k - 0.1) / 0.82, 0, 1)), b = Math.sin(k * PI), o = Math.min(1, b * 1.25) * 0.85
      h.p.lerpVectors(r.p, h.gp, e).addScaledVector(this.N, b * 0.042)
      t[0].copy(h.p).sub(this.W)
      t[0].addScaledVector(this.N, -t[0].dot(this.N)).normalize()
      h.p.addScaledVector(t[0], b * 0.022)
      h.q.slerpQuaternions(r.q, h.gq, ease(k))
      for (let i = 0; i < 22; i++) h.f[i] = mix(mix(r.f[i], h.gf[i], ease(k)), OPEN[i], o)
      if (k >= 1) h.tr = null
    } else {
      h.p.copy(h.gp)
      h.q.copy(h.gq)
      h.f.set(h.gf)
    }
    h.M.makeRotationFromQuaternion(h.q).setPosition(h.p)
    h.hand.position.copy(h.p)
    h.hand.quaternion.copy(h.q)
    this.reach(h)
    this.digits(h)
  }
  reach(h) {
    const [S, d, pole, E, y] = this.t, { L1, L2 } = this
    S.set(h.hs * 0.185, -0.275, -0.07)
    d.subVectors(h.p, S)
    let l = d.length()
    const max = L1 + L2 - 0.012
    d.divideScalar(l)
    if (l > max) {
      S.addScaledVector(d, l - max)
      l = max
    }
    const a = (l * l + L1 * L1 - L2 * L2) / (2 * l), k = Math.sqrt(Math.max(0, L1 * L1 - a * a))
    pole.set(h.hs * 0.5, -1, -0.2)
    pole.addScaledVector(d, -pole.dot(d)).normalize()
    E.copy(S).addScaledVector(d, a).addScaledVector(pole, k)
    y.set(0, 1, 0).applyQuaternion(h.q)
    this.limb(h.up, S, E, y)
    this.limb(h.fore, E, h.p, y)
  }
  limb(o, a, b, up) {
    const x = this.t[5], y = this.t[6], z = this.t[7]
    z.subVectors(b, a).normalize()
    x.crossVectors(up, z)
    if (x.lengthSq() < 1e-4) x.set(1, 0, 0)
    x.normalize()
    y.crossVectors(z, x)
    o.position.copy(a)
    o.quaternion.setFromRotationMatrix(this.m4.makeBasis(x, y, z))
  }
  digits(h) {
    const [a, b, x, y, z] = this.t, M = h.M, f = h.f, m = this.m4
    let i = h.k * 15, j = h.k * 24
    const ball = (p, r, k = 1) => this.ball.setMatrixAt(j++, k === 1 ? m.makeScale(r, r, r).setPosition(p) : m.makeRotationFromQuaternion(h.q).scale(z.set(r, r * k, r * 1.15)).setPosition(p))
    const bone = r => {
      y.subVectors(b, a)
      const l = y.length() || 1e-4
      y.divideScalar(l)
      x.set(1, 0, 0).applyQuaternion(h.q)
      if (Math.abs(x.dot(y)) > 0.95) x.set(0, 1, 0).applyQuaternion(h.q)
      z.crossVectors(x, y).normalize()
      x.crossVectors(y, z).multiplyScalar(r)
      m.makeBasis(x, y.multiplyScalar(l), z.multiplyScalar(r)).setPosition(z.addVectors(a, b).multiplyScalar(0.5))
      this.bone.setMatrixAt(i++, m)
    }
    const loc = this.loc ||= V()
    FING.forEach((g, n) => {
      let c = 0
      const s = f[21] * g.y * h.s, sn = Math.sin(s), cs = Math.cos(s)
      loc.set(g.b[0] * h.s, g.b[1], g.b[2])
      a.copy(loc).applyMatrix4(M)
      ball(a, g.r[0] * 1.06)
      for (let k = 0; k < 3; k++) {
        c += f[n * 3 + k]
        const l = g.l[k] - (k === 2 ? g.r[2] * 0.5 : 0)
        loc.x += sn * Math.cos(c) * l
        loc.y -= Math.sin(c) * l
        loc.z += cs * Math.cos(c) * l
        b.copy(loc).applyMatrix4(M)
        bone(g.r[k])
        ball(b, g.r[k])
        a.copy(b)
      }
    })
    a.set(h.s * 0.024, -0.009, 0.026).applyMatrix4(M)
    ball(a, 0.0145)
    for (let k = 0; k < 3; k++) {
      b.set(f[12 + k * 3] * h.s, f[13 + k * 3], f[14 + k * 3]).applyMatrix4(M)
      bone([0.0135, 0.0118, 0.0106][k])
      ball(b, [0.0135, 0.0118, 0.0106][k])
      a.copy(b)
    }
    for (const g of FING) {
      a.set(g.b[0] * h.s, g.b[1] + 0.0085, g.b[2] - 0.003).applyMatrix4(M)
      ball(a, 0.0092, 0.55)
    }
  }
  dials(dt, v, rv, sp) {
    const lay = this.c.lay, d = this.cl, man = !!v.man, g = Math.abs(v.vf) < 0.1 && Math.abs(v.throttle) < 0.02 ? 'P' : v.gear < 0 ? 'R' : String(v.cog + 1)
    this.clk -= dt
    if (this.clk <= 0) {
      this.clk = this.lite ? 0.06 : 0.03
      const kmh = Math.round(sp * 3.6), rpm = Math.round(v.rpm * 40) / 40, key = kmh + g + rpm + man
      if (key !== this.key) {
        this.key = key
        this.draw1(d.x, d.w, d.h, lay, kmh, rpm, g, v.s.vmax * 3.6, man)
        d.t.needsUpdate = true
      }
    }
    this.back.visible = this.over.visible = rv || this.rev > 0.4 && v.gear < 0
    this.face.visible = !this.back.visible
    this.infoT -= dt
    this.lineT -= dt
    if (this.back.visible && this.lineT <= 0) {
      this.lineT = 0.06
      this.path(v)
    } else if (!this.back.visible && this.infoT <= 0) {
      this.infoT = 0.25
      this.home(v)
    }
  }
  draw1(x, W, H, lay, kmh, rpm, gear, vmax, man) {
    const k = W / 512
    x.setTransform(1, 0, 0, 1, 0, 0)
    x.fillStyle = '#050506'
    x.fillRect(0, 0, W, H)
    x.scale(k, k)
    H /= k
    const txt = (s, a, b, z, c, al = 'center', w = 700) => {
      x.font = `${w} ${z}px Saira, sans-serif`
      x.fillStyle = c
      x.textAlign = al
      x.textBaseline = 'alphabetic'
      x.fillText(s, a, b)
    }
    const tone = u => u > 0.9 ? SIGN.red : u > 0.68 ? SIGN.ember : lay === 'retro' ? SIGN.yellow : SIGN.white
    const gc = rpm > 0.93 ? SIGN.red : SIGN.ember, dim = '#25272c'
    if (lay === 'bar') {
      for (let i = 0; i < 30; i++) {
        const u = (i + 1) / 30
        x.fillStyle = u <= rpm + 0.01 ? tone(u) : dim
        x.beginPath()
        x.moveTo(22 + i * 15.8, 58)
        x.lineTo(28 + i * 15.8, 18 - u * 4)
        x.lineTo(39 + i * 15.8, 18 - u * 4)
        x.lineTo(33 + i * 15.8, 58)
        x.fill()
      }
      txt(kmh, 300, H - 32, 138, SIGN.white, 'right')
      txt('km/h', 312, H - 34, 30, '#9a9da3', 'left', 600)
      x.fillStyle = gc
      x.beginPath()
      x.moveTo(414, H - 20)
      x.lineTo(430, 78)
      x.lineTo(496, 78)
      x.lineTo(480, H - 20)
      x.fill()
      txt(gear, 455, H - 46, 94, '#120400')
      if (man) txt('M', 36, H - 34, 34, SIGN.ember, 'left')
    } else if (lay === 'arc' || lay === 'round') {
      const ro = lay === 'round', X = 256, Y = ro ? H / 2 : H + 6, r = ro ? 226 : 206, a0 = ro ? 2.2 : 3.24, a1 = ro ? 7.22 : 6.18, n = ro ? 44 : 38
      for (let i = 0; i < n; i++) {
        const u = (i + 1) / n
        x.strokeStyle = u <= rpm + 0.01 ? tone(u) : dim
        x.lineWidth = ro ? 40 : 32
        x.beginPath()
        x.arc(X, Y, r, mix(a0, a1, i / n), mix(a0, a1, (i + 0.72) / n))
        x.stroke()
      }
      txt(kmh, X, ro ? Y + 44 : H - 50, ro ? 170 : 112, SIGN.white)
      txt('km/h', X, ro ? Y + 92 : H - 18, ro ? 38 : 26, '#9a9da3', 'center', 600)
      if (ro) txt(gear, X, Y + 182, 84, gc)
      else {
        txt(gear, 482, 76, 78, gc, 'right')
        if (man) txt('M', 24, 62, 40, SIGN.ember, 'left')
      }
    } else if (lay === 'twin') {
      const dial = (X, u, n, lab, num) => {
        const Y = H / 2, r = H * 0.44, an = t => mix(2.35, 7.07, t)
        for (let i = 0; i <= n * 2; i++) {
          const a = an(i / n / 2), b = i % 2 ? 9 : 18
          x.strokeStyle = num && i / n / 2 > 0.88 ? SIGN.red : SIGN.white
          x.lineWidth = i % 2 ? 2 : 4
          x.beginPath()
          x.moveTo(X + Math.cos(a) * r, Y + Math.sin(a) * r)
          x.lineTo(X + Math.cos(a) * (r - b), Y + Math.sin(a) * (r - b))
          x.stroke()
        }
        txt(lab, X, Y + r * 0.82, 20, '#9a9da3', 'center', 600)
        const a = an(lim(u, 0, 1))
        x.strokeStyle = SIGN.ember
        x.lineWidth = 7
        x.beginPath()
        x.moveTo(X - Math.cos(a) * 16, Y - Math.sin(a) * 16)
        x.lineTo(X + Math.cos(a) * (r - 14), Y + Math.sin(a) * (r - 14))
        x.stroke()
        x.fillStyle = '#26282d'
        x.beginPath()
        x.arc(X, Y, 15, 0, 7)
        x.fill()
      }
      dial(256 - 132, rpm, 8, 'rpm', true)
      dial(256 + 132, kmh / (Math.ceil(vmax * 1.08 / 20) * 20), 10, 'km/h', false)
      txt(gear, 256, 74, 62, gc)
      txt(kmh, 256, H - 28, 40, SIGN.white)
    } else {
      for (let i = 0; i < 26; i++) {
        const u = (i + 1) / 26, n = Math.round(2 + u * u * 8)
        for (let j = 0; j < n; j++) {
          x.fillStyle = u <= rpm + 0.01 ? tone(u) : '#2a2012'
          x.fillRect(20 + i * 18.3, 96 - j * 9, 14, 6)
        }
      }
      x.strokeStyle = '#7a5a20'
      x.lineWidth = 3
      x.strokeRect(20, 110, 330, H - 126)
      txt(kmh, 232, H - 30, 92, SIGN.yellow, 'right', 600)
      txt('km/h', 244, H - 32, 30, SIGN.yellow, 'left', 600)
      x.strokeRect(364, 110, 128, H - 126)
      txt((man ? 'M' : '') + gear, 428, H - 30, 84, gc)
    }
  }
  home(v) {
    const { x, t } = this.info, g = this.g, key = [Math.round(v.r * 20), Math.round(v.nitro * 20), Math.round(g.shield / 5)].join()
    if (key === this.ikey) return
    this.ikey = key
    x.fillStyle = '#08090b'
    x.fillRect(0, 0, 384, 216)
    x.fillStyle = SIGN.ember
    x.fillRect(0, 0, 384, 6)
    x.textBaseline = 'alphabetic'
    x.textAlign = 'left'
    x.fillStyle = SIGN.white
    x.font = '700 30px Saira, sans-serif'
    x.fillText(this.spec.name.toUpperCase(), 20, 46, 340)
    x.save()
    x.translate(84, 132)
    x.strokeStyle = '#3a3d44'
    x.lineWidth = 3
    x.beginPath()
    x.arc(0, 0, 56, 0, 7)
    x.stroke()
    x.rotate(v.r)
    x.fillStyle = SIGN.ember
    x.beginPath()
    x.moveTo(0, -50)
    x.lineTo(18, 24)
    x.lineTo(0, 12)
    x.lineTo(-18, 24)
    x.fill()
    x.restore()
    const bar = (y, n, k, c) => {
      x.fillStyle = '#b9bcc2'
      x.font = '600 22px Saira, sans-serif'
      x.fillText(n, 168, y, 196)
      for (let i = 0; i < 14; i++) {
        x.fillStyle = i < k * 14 - 0.3 ? c : '#26282d'
        x.fillRect(168 + i * 14, y + 10, 10, 18)
      }
    }
    bar(92, Ee('nitro'), v.nitro, SIGN.yellow)
    bar(156, Ee('shield'), g.shield / 100, g.shield < 35 ? SIGN.red : SIGN.green)
    t.needsUpdate = true
  }
  path(v) {
    const { x, t } = this.lines, hw = v.hw, st = v.steer, H = 1.02, p = Math.atan2(1.77, 4), cp = Math.cos(p), sp = Math.sin(p), ty = Math.tan(37 * PI / 180), tx = ty * 16 / 9
    const to = (a, d) => {
      const f = d * cp + H * sp, u = d * sp - H * cp
      return [128 - a / (f * tx) * 128, 72 - u / (f * ty) * 72]
    }
    x.clearRect(0, 0, 256, 144)
    const line = (a, c, w) => {
      x.strokeStyle = c
      x.lineWidth = w
      x.beginPath()
      a.forEach((q, i) => i ? x.lineTo(...q) : x.moveTo(...q))
      x.stroke()
    }
    const k = Math.tan(st) / v.wb, o = v.hl + 0.12 - v.lr
    const bend = (a, s) => {
      const h = k * s, c = Math.abs(k) < 1e-4 ? 0 : (1 - Math.cos(h)) / k, d = Math.abs(k) < 1e-4 ? s : Math.sin(h) / k
      return to(c + a * Math.cos(h), d + a * Math.sin(h) * -1 - o)
    }
    const span = (a, b, c) => [-1, 1].forEach(s => line(Array.from({ length: 9 }, (_, i) => bend(s * hw, o + mix(a, b, i / 8))), c, 4))
    span(0.3, 0.9, SIGN.red)
    span(0.9, 2, SIGN.yellow)
    span(2, 4, SIGN.green)
    for (const [d, c] of [[0.9, SIGN.red], [2, SIGN.yellow], [4, SIGN.green]]) line([bend(-hw, o + d), bend(hw, o + d)], c, 3)
    t.needsUpdate = true
  }
  place(dt, cam, t, rig) {
    const car = this.g.car, B = car.body, fx = rig.fx === false ? 0.35 : 1, q = this.qa ||= [new wi(), new wi(), new wi()], e = this.lean, [u, w] = this.t
    const la = lim(t.lat, -16, 16), lo = lim(t.lon, -22, 14), still = Math.min(1, Math.abs(t.vf) / 2)
    e.x = damp(e.x, la * -0.0017 * fx, 5, dt)
    e.z = damp(e.z, lo * -0.0015 * fx * still, 5, dt)
    e.y = damp(e.y, -Math.abs(lo) * 4e-4 * fx * still, 5, dt)
    const L = this.look
    L[0] = damp(L[0], this.rev > 0.02 ? -0.3 * ease(Math.min(1, this.rev)) : lim(this.A * 0.035, -0.09, 0.09), 4.5, dt)
    L[1] = damp(L[1], -0.125 + lo * 0.0011 * fx * still - this.rev * 0.05, 5, dt)
    L[2] = damp(L[2], la * 0.0016 * fx, 4.5, dt)
    const s = this.g.time.value, sh = rig.fx === false ? 0 : Math.min(1, rig.shake)
    q[0].copy(car.root.quaternion).multiply(B.quaternion)
    this.root.quaternion.copy(q[0])
    u.copy(this.E).applyQuaternion(B.quaternion).add(B.position).applyQuaternion(car.root.quaternion).add(car.root.position)
    w.copy(e)
    w.y += (Math.sin(s * 83) * 0.012 + Math.sin(s * 57) * 0.008) * sh
    w.x += Math.sin(s * 71) * 0.01 * sh
    w.applyQuaternion(q[0])
    cam.position.copy(u).add(w)
    q[1].identity().slerp(B.quaternion, 0.35)
    q[2].setFromEuler(O.rotation.set(L[1] - rig.pit * 0.8 + Math.sin(s * 77) * 0.005 * sh, PI + L[0] + lim(rig.off, -2.3, 2.3), L[2], 'YXZ'))
    O.rotation.set(0, 0, 0, 'XYZ')
    cam.quaternion.copy(car.root.quaternion).multiply(q[1]).multiply(q[2])
    const c = this.cam
    c.position.copy(w)
    c.quaternion.copy(cam.quaternion)
    c.fov = cam.fov
    c.aspect = cam.aspect
    c.updateProjectionMatrix()
    w.set(0, 0, 1).applyQuaternion(q[0])
    u.copy(car.root.position).addScaledVector(w, this.clipZ)
    this.plane.normal.copy(w)
    this.plane.constant = -w.dot(u)
  }
  views(r, town) {
    const n = this.n++, every = this.lite ? 4 : 2, k = n % every
    if (k && !(k === every / 2 && this.back.visible)) return
    const g = this.g, i = g.car.root.position, a = g.car.root.rotation.y, s = Math.sin(a), c = Math.cos(a), hl = g.v.hl, cam = k ? this.bcam : this.mcam
    if (k) {
      cam.position.set(i.x - s * (hl + 0.12), 1.02, i.z - c * (hl + 0.12))
      cam.lookAt(i.x - s * (hl + 4.12), -0.75, i.z - c * (hl + 4.12))
    } else {
      const y = Math.max(1.1, this.E.y)
      cam.position.set(i.x - s * (hl - 0.1), y, i.z - c * (hl - 0.1))
      cam.lookAt(i.x - s * (hl + 10), y - 0.5, i.z - c * (hl + 10))
    }
    cam.updateMatrixWorld()
    const m = cam.matrixWorld.elements, au = r.shadowMap.autoUpdate
    town?.fill(cam.position.x, cam.position.z, this.lite ? 70 : 150, -m[8], -m[10])
    r.shadowMap.autoUpdate = false
    g.car.root.visible = false
    r.setRenderTarget(k ? this.brt : this.mrt)
    r.render(g.scene, cam)
    g.car.root.visible = true
    r.shadowMap.autoUpdate = au
  }
  draw(r, rt, ao) {
    const a = r.autoClear
    r.autoClear = false
    r.setRenderTarget(rt)
    r.clear(false, true, false)
    r.render(this.scene, this.cam)
    if (ao) {
      const s = r.shadowMap.autoUpdate
      r.shadowMap.autoUpdate = false
      this.scene.overrideMaterial = this.mask
      r.setRenderTarget(ao)
      r.render(this.scene, this.cam)
      this.scene.overrideMaterial = null
      r.shadowMap.autoUpdate = s
    }
    r.autoClear = a
  }
  dispose() {
    for (const [m, o, n] of this.swap) {
      m.material = o
      if (o === n) o.clippingPlanes = null
      else n.dispose()
    }
    const ms = new Set([...Object.values(this.mats), this.mask])
    this.scene.traverse(o => {
      o.geometry?.dispose()
      if (o.material) ms.add(o.material)
    })
    for (const m of ms) m.dispose()
    for (const t of this.tex) t.dispose()
    this.bone.dispose()
    this.ball.dispose()
    this.sun.dispose()
    this.mrt.dispose()
    this.brt.dispose()
  }
}
