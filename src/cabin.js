import { $, Fe, At, nt, ke, ei, $t, ss, tl, fn, ci, ct, Ri, Vi, C, ve, Pt, cn, kt } from './three.js'
import { DIALS } from './gauges.js'

const PI = Math.PI
const lim = (v, a, b) => v < a ? a : v > b ? b : v
const mix = (a, b, t) => a + (b - a) * t
const ease = t => t * t * (3 - 2 * t)
const turn = a => a - Math.round(a / (PI * 2)) * PI * 2
const V = (x = 0, y = 0, z = 0) => new C(x, y, z)
const soft = (a, b) => (a ** -10 + b ** -10) ** -0.1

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
  rod(k, a, b, r, n = 10, m) {
    const q = V().subVectors(b, a)
    return this.add(k, tube([a, a.clone().lerp(b, 0.5), b], r, Math.abs(q.z) > Math.abs(q.y) + Math.abs(q.x) ? V(0, 1, 0) : V(0, 0, 1), n), m)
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

class Kit extends Bag {
  constructor(o) {
    super()
    Object.assign(this, o)
  }
  lathe(s, pts, m, n = this.lite ? 18 : 36) {
    return this.add(s, new tl(pts.map(([r, h]) => new $(r, h)), n).rotateX(PI / 2), m)
  }
  plate(s, pts, d, m, o = {}) {
    const q = new ci()
    path2(q, pts, o.r ?? 0.004)
    for (const h of o.holes || []) {
      const p = new ci()
      path2(p, h, o.hr ?? 0.004)
      q.holes.push(p)
    }
    const b = Math.min(o.b ?? 0.0015, d * 0.4)
    return this.add(s, new fn(q, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: this.lite ? 1 : 2, curveSegments: this.lite ? 2 : 5 }).translate(0, 0, b - d / 2), m)
  }
  pill(s, w, h, d, m, r = h / 2) {
    return this.plate(s, [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], d, m, { r, b: Math.min(0.003, d * 0.3) })
  }
  frame(s, w, h, r, t, m) {
    const p = [], n = this.lite ? 3 : 6
    for (const [i, x, y] of [[0, 1, 1], [1, -1, 1], [2, -1, -1], [3, 1, -1]]) for (let j = 0; j <= n; j++) {
      const a = (i + j / n) * PI / 2
      p.push(V(x * (w / 2 - r) + Math.cos(a) * r, y * (h / 2 - r) + Math.sin(a) * r, 0))
    }
    return this.add(s, tube(p, t, V(0, 0, 1), 8, true), m)
  }
  hose(s, pts, r, up = V(1, 0, 0), n = 12, m) {
    return this.add(s, tube(spline(pts, this.lite ? 4 : 8), r, up, this.lite ? 8 : n), m)
  }
  stitch(pts, s = 'acc', m) {
    if (this.lite) return this
    const e = V()
    for (let i = 0, rest = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], l = a.distanceTo(b)
      for (; rest < l; rest += 0.013) {
        e.lerpVectors(a, b, rest / l)
        O.position.copy(e)
        O.up.set(0.13, 1, 0.07)
        O.lookAt(b.x + (b.x - a.x), b.y + (b.y - a.y), b.z + (b.z - a.z))
        O.updateMatrix()
        this.add(s, new ei(0.0018, 0.0018, 0.008), m ? m.clone().multiply(O.matrix) : O.matrix)
      }
      rest -= l
    }
    O.up.set(0, 1, 0)
    return this
  }
  off(x) {
    const { c, xc, xk, wi } = this
    return c.wrap * Math.max(0, Math.abs(x - xc) / wi - 0.4) ** 2 * 2.8 + c.bow * Math.exp(-(((x - xk) / 0.19) ** 2))
  }
  front(y) {
    let z = 9
    const p = this.prof
    for (let i = 2; i < p.length - 1; i++) {
      const [a, b] = [p[i], p[i + 1]], lo = Math.min(a[1], b[1]), hi = Math.max(a[1], b[1])
      if (y < lo || y > hi || hi - lo < 1e-5) continue
      z = Math.min(z, mix(a[0], b[0], (y - a[1]) / (b[1] - a[1])))
    }
    return z > 8 ? 0.64 : z
  }
  on(x, y, lift = 0) {
    const s = (this.front(y + 0.015) - this.front(y - 0.015)) / 0.03, o = (this.off(x + 0.01) - this.off(x - 0.01)) / 0.02
    return mat(x, y, this.front(y) - this.off(x) - lift, lim(Math.atan(s), -0.4, 0.5), PI + Math.atan(o))
  }
  rise(x, y, lift = 0) {
    return mat(x, y, 0.599 + 0.255 * (y + 0.42) - this.off(this.xk) - lift, 0.25, PI)
  }
  line(s, y, r = 0.002, a = this.xr + 0.04, b = this.xl - 0.04) {
    const n = this.lite ? 14 : 36
    return this.add(s, tube(Array.from({ length: n + 1 }, (_, i) => {
      const x = mix(a, b, i / n)
      return V(x, y, this.front(y) - this.off(x) - r * 0.6)
    }), r, V(0, 1, 0), 6))
  }
  round(m, r, s = 'metal', n = 4) {
    this.lathe('gloss', [[0, -0.012], [r, -0.012], [r, 0]], m)
    this.lathe(s, [[r * 0.96, -0.004], [r * 0.98, 0.005], [r * 1.08, 0.008], [r * 1.17, 0.004], [r * 1.2, -0.01]], m)
    for (let i = 0; i < n; i++) {
      const y = ((i + 0.5) / n * 2 - 1) * r * 0.8
      this.add('low', new ei(Math.sqrt(r * r - y * y) * 1.94, 0.003, 0.012), m.clone().multiply(mat(0, y, 0, 0.4)))
    }
    return this.lathe(s, [[0, 0.01], [r * 0.16, 0.009], [r * 0.2, 0]], m, 16)
  }
  slats(m, w, h, n = 4, s = 'metal', tall = false) {
    this.pill('gloss', w, h, 0.014, m.clone().multiply(mat(0, 0, -0.006)), 0.006)
    this.frame(s, w, h, 0.007, 0.003, m)
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n - 0.5
      this.add('dark', tall ? new ei(0.0026, h * 0.92, 0.014) : new ei(w * 0.94, 0.0026, 0.014), m.clone().multiply(tall ? mat(u * w, 0, 0.001, 0, 0.35) : mat(0, u * h, 0.001, 0.35)))
    }
    return this.add(s, new ei(tall ? w * 0.5 : 0.012, tall ? 0.01 : h * 0.34, 0.008), m.clone().multiply(mat(0, 0, 0.006)))
  }
  knob(m, r, h, s = 'metal') {
    this.lathe('gloss', [[r * 1.25, 0], [r * 1.2, 0.003], [r, 0.003]], m, 24)
    this.lathe(s, [[r, 0], [r * 0.95, h * 0.86], [r * 0.86, h], [0, h]], m, 24)
    return this.add('glow', new ei(0.0018, r * 0.5, 0.001), m.clone().multiply(mat(0, r * 0.55, h)))
  }
  toggles(m, n, step, guard = true) {
    for (let i = 0; i < n; i++) {
      const q = m.clone().multiply(mat((i - (n - 1) / 2) * step, 0, 0))
      this.lathe('dark', [[0.0085, 0], [0.008, 0.004], [0.004, 0.005]], q, 14)
      this.rod('metal', V(0, 0, 0.003), V(0, i % 2 ? 0.008 : -0.008, 0.026), 0.0034, 8, q)
      if (guard) this.hose('metal', [V(-step * 0.42, -0.014, 0), V(-step * 0.42, -0.014, 0.022), V(-step * 0.42, 0.014, 0.022), V(-step * 0.42, 0.014, 0)], 0.0016, V(1, 0, 0), 6, q)
    }
    return this
  }
  keys(m, n, rows, w, h, s = 'gloss') {
    for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) {
      const q = m.clone().multiply(mat((i - (n - 1) / 2) * (w + 0.003), ((rows - 1) / 2 - j) * (h + 0.003), 0.002))
      this.box(s, w, h, 0.006, q, 0.0015)
      this.add('glow', new ei(w * 0.3, 0.0012, 0.0008), q.clone().multiply(mat(0, 0, 0.0034)))
    }
    return this
  }
  hood(s, o) {
    const { x = 0, w, h, y = this.T - 0.008, z0 = 0.67, z1 = 0.9, p = 1, lip = 0.009, face = 0.73, in: inner = 'low' } = o, n = this.lite ? 12 : 26
    const sg = v => Math.sign(v) * Math.abs(v) ** p, at = (z, k, e = 1) => Array.from({ length: n + 1 }, (_, j) => {
      const a = j / n * PI
      return V(x + sg(Math.cos(a)) * w / 2 * (1 - 0.14 * k) * e, y + sg(Math.sin(a)) * h * (1 - 0.9 * k * k) * e, z)
    })
    this.add(s, sheet(Array.from({ length: 7 }, (_, i) => at(mix(z0, z1, i / 6), i / 6))))
    this.add(s, tube(at(z0, 0), lip, V(0, 0, 1), this.lite ? 8 : 12))
    this.add(inner, sheet([at(z0, 0, 0.97), at((z0 + face) / 2, 0, 0.95), at(face, 0, 0.93)]))
    return this.stitch(at(z0 + 0.016, 0, 1.004).slice(2, -2))
  }
  bolts(pts, m, r = 0.005) {
    for (const [x, y] of pts) this.lathe('metal', [[r, 0], [r, 0.003], [r * 0.6, 0.004], [r * 0.5, 0.002], [0, 0.002]], m.clone().multiply(mat(x, y, 0)), 6)
    return this
  }
  bezels(s, lay, m, w, h, d = 0.012, e = 0.004) {
    const q = Math.min(w, h)
    for (const [u, r, , v = 0] of DIALS[lay]) {
      const R = r * q, M = m.clone().multiply(mat(u * w, v * h, 0.003))
      this.lathe(s, [[R * 0.985, 0], [R, d * 0.7], [R + e * 0.6, d], [R + e, d * 0.8], [R + e * 1.3, -0.01]], M)
    }
    return this
  }
}

const P2 = (a, b, r) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, k = Math.min(r, l * 0.48) / l
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]
}
const path2 = (s, pts, r) => {
  const n = pts.length
  pts.forEach((p, i) => {
    const a = P2(p, pts[(i + n - 1) % n], r), b = P2(p, pts[(i + 1) % n], r)
    i ? s.lineTo(...a) : s.moveTo(...a)
    s.quadraticCurveTo(...p, ...b)
  })
  s.lineTo(...P2(pts[0], pts[n - 1], r))
}
const spline = (p, n) => {
  const o = []
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)]
    for (let j = 0; j < n; j++) {
      const t = j / n, q = ['x', 'y', 'z'].map(k => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t))
      o.push(V(...q))
    }
  }
  o.push(p.at(-1).clone())
  return o
}

const pixels = (n, f) => {
  const [c, x] = canvas(n, n), d = x.createImageData(n, n)
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const v = f(i, j) * 255
    d.data.set([v, v, v, 255], (j * n + i) * 4)
  }
  x.putImageData(d, 0, 0)
  return c
}
const noise = (i, j) => {
  const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453
  return s - Math.floor(s)
}
const TEX = {
  grain, weave,
  quilt: () => pixels(128, (i, j) => Math.min(1, (Math.abs(Math.sin(PI * (i + j) / 128)) * Math.abs(Math.sin(PI * (i - j) / 128))) ** 0.45 * 1.1)),
  brush: () => pixels(128, (i, j) => 0.45 + 0.4 * noise(3, j) + 0.15 * noise(i >> 4, j)),
  suede: () => pixels(128, (i, j) => 0.78 + 0.22 * noise(i, j)),
  perf: () => pixels(32, (i, j) => Math.hypot((i % 16) - 8, (j % 16) - 8) < 3 ? 0.25 : 1),
  hounds: () => pixels(64, (i, j) => {
    const a = i >> 3, b = j >> 3
    return ((a + b) % 4 < 2 ? a : b) % 8 < 4 ? 0.16 : 1
  })
}

export function materials(c, lite, tex) {
  const made = {}, tx = (k, n, srgb) => made[k] ||= (() => {
    const t = new Vi(TEX[k]())
    t.wrapS = t.wrapT = cn
    t.repeat.set(n, n)
    if (srgb) t.colorSpace = kt
    t.anisotropy = 4
    tex.push(t)
    return t
  })()
  const m = (color, roughness, metalness = 0, o = {}) => new Ri({ color, roughness, metalness, side: Pt, ...o })
  const hide = color => m(color, 0.66, 0, lite ? {} : { bumpMap: tx('grain', 11), bumpScale: 0.5 })
  const KIND = {
    leather: hide,
    carbon: () => m(0xffffff, 0.3, 0.25, { map: tx('weave', 42, true) }),
    brush: q => m(q, 0.36, 1, lite ? {} : { bumpMap: tx('brush', 9), bumpScale: 0.35 }),
    gloss: q => m(q, 0.12, 0.25),
    matte: q => m(q, 0.72),
    suede: q => m(q, 0.98, 0, { map: tx('suede', 24, true) }),
    hounds: q => m(q, 0.9, 0, { map: tx('hounds', 15, true) }),
    perf: q => m(q, 0.7, 0, { map: tx('perf', 62, true) }),
    quilt: q => m(q, 0.58, 0, { bumpMap: tx('quilt', 12), bumpScale: 4 })
  }
  const of = ([k, q]) => KIND[k](q)
  return {
    soft: of(c.soft), hide: of(c.hide), low: m(c.low, 0.78), panel: of(c.panel), seat: of(c.seat), insert: of(c.insert), cloth: m(c.liner, 0.96), grip: of(c.grip),
    metal: m(c.metal, 0.2, 1), dark: m(0x2b2d31, 0.42, 0.85), gloss: m(0x060607, 0.1, 0.2), acc: m(c.acc, 0.6), glow: new ct({ color: new ve(c.amb).multiplyScalar(1.5) }), red: m(0xc41420, 0.4),
    glove: hide(c.glove), sleeve: m(c.sleeve, 0.88), digit: m(0xffffff, 0.66)
  }
}

const BASE = {
  w: { x: 0.176, y: 0.176, n: 2, rr: 0.0165, bulge: 0.08, marks: [48, 134], cap: 'grip', spokes: [], boss: 'round', br: 0.05, pad: ['metal', 0.09] }, tilt: 0.38, top: -0.25, reach: 0.93, wrap: 0.1, bow: 0, hz: 0.38, hy: 0.14, post: 1, kw: 0.2,
  cl: [0.27, 0.115], lay: 'twin', info: [0.2, -0.2, 0.9], home: 'nav', aux: null, metal: 0xb4b7bc, low: 0x0e0f11, liner: 0x222326, grip: ['leather', 0x131316], amb: 0xff5426,
  g: { ink: '#f5f2ee', sub: '#a3a6ab', needle: '#ff5426', hot: '#ff3348', cap: '#26282d', face: ['#15161a', '#0a0a0c'] },
  glove: 0x17181c, pad: 0xff5426, sleeve: 0x24272e, seatK: 'sport', door: 'loop', shift: 'ball', cage: false
}

const CABS = {
  fizz: {
    w: { x: 0.17, y: 0.17, n: 2, rr: 0.0158, bulge: 0.1, marks: [60, 120], cap: 'grip', spokes: [[92, 0.02, 0.014, 0.011, 'dark'], [-92, 0.02, 0.014, 0.011, 'dark'], [180, 0.024, 0.016, 0.011, 'metal', true]], boss: 'round', br: 0.052, thumb: 'round', pad: ['metal', 0.07] },
    tilt: 0.42, top: -0.262, wrap: 0.06, hz: 0.46, hy: 0.17, kw: 0.17, cl: [0.19, 0.094], lay: 'oval', info: [0.148, -0.232, 0.5], home: 'disc',
    dash: [[0.69, 0, 'soft'], [0.632, -0.006], [0.612, -0.03, 'metal'], [0.609, -0.036, 'panel'], [0.609, -0.088, 'metal'], [0.612, -0.094, 'hide'], [0.63, -0.17, 'low'], [0.68, -0.33]],
    soft: ['leather', 0x1d1f21], hide: ['leather', 0x2a2c2d], panel: ['gloss', 0xd6ccb6], seat: ['leather', 0x24272a], insert: ['hounds', 0xb9ad96], liner: 0xa39c8e, acc: 0x2f7d55, amb: 0xffa24a, metal: 0xd5d8da,
    g: { ink: '#f6efdf', sub: '#a8a595', needle: '#ffa24a', hot: '#ff3b30', cap: '#d5d8da', face: ['#1c1d1c', '#0c0d0c'] }, glove: 0x6b4a35, pad: 0xd6ccb6, sleeve: 0x3b4a42, seatK: 'round', door: 'round', shift: 'ball'
  },
  dorsan: {
    w: { x: 0.194, y: 0.194, n: 2, rr: 0.0178, bulge: 0.06, marks: [50, 130], cap: 'grip', spokes: [[88, 0.03, 0.022, 0.016, 'dark'], [-88, 0.03, 0.022, 0.016, 'dark'], [158, 0.016, 0.012, 0.014, 'dark'], [-158, 0.016, 0.012, 0.014, 'dark']], boss: 'block', br: 0.064, thumb: 'wide', pad: ['dark', 0.08] },
    tilt: 0.48, top: -0.24, reach: 1.05, wrap: 0.02, hz: 0.5, hy: 0.175, post: 1.25, kw: 0.24, cl: [0.3, 0.122], lay: 'truck', info: [0.2, -0.196, 0.35],
    dash: [[0.72, 0, 'soft'], [0.662, -0.004], [0.648, -0.02, 'hide'], [0.644, -0.085, 'panel'], [0.64, -0.092], [0.64, -0.14, 'low'], [0.652, -0.15], [0.655, -0.24], [0.7, -0.4]],
    soft: ['matte', 0x26272a], hide: ['leather', 0x6f5334], panel: ['brush', 0x8d8f92], seat: ['leather', 0x6a4f33], insert: ['perf', 0x7c6142], liner: 0x3a3a38, acc: 0xd6863a, amb: 0xff9a3c, low: 0x191a1b,
    g: { ink: '#f2ead9', sub: '#b0a794', needle: '#ff8a2a', hot: '#ff3b30', cap: '#3a3a38', face: ['#211f1b', '#0e0d0b'] }, glove: 0x7a5a36, pad: 0x2b2a27, sleeve: 0x3c4436, seatK: 'wide', door: 'grab', shift: 'tee'
  },
  velmar: {
    w: { x: 0.176, y: 0.174, n: 2.1, rr: 0.0188, bulge: 0.1, marks: [44, 138], cap: 'grip', spokes: [[94, 0.03, 0.02, 0.013, 'dark', true], [-94, 0.03, 0.02, 0.013, 'dark', true], [180, 0.03, 0.02, 0.013, 'metal', true]], boss: 'round', br: 0.046, thumb: 'wide', red: true, mark: true, pad: ['panel', 0.1] },
    top: -0.25, wrap: 0.1, bow: 0.022, hz: 0.38, hy: 0.14, kw: 0.21, cl: [0.27, 0.116], lay: 'curve', info: [0.206, -0.19, 0.92],
    dash: [[0.7, 0, 'soft'], [0.645, -0.006], [0.624, -0.03, 'hide'], [0.63, -0.064, 'metal'], [0.627, -0.068, 'panel'], [0.634, -0.104, 'metal'], [0.63, -0.108, 'hide'], [0.642, -0.17, 'low'], [0.7, -0.33]],
    soft: ['leather', 0x17181a], hide: ['leather', 0x6a341c], panel: ['brush', 0x3b3936], seat: ['leather', 0x74391f], insert: ['perf', 0x864628], liner: 0x2a2725, acc: 0xe0b184, amb: 0xff8b4a,
    g: { ink: '#f7f1ea', sub: '#a69d94', needle: '#ff7a3c', hot: '#ff3340', cap: '#2a2624', face: ['#17130f', '#0a0807'] }, glove: 0x3b2418, pad: 0xc98b55, sleeve: 0x1c2026, seatK: 'sport', door: 'pull', shift: 'stub'
  },
  brontek: {
    w: { x: 0.188, y: 0.184, n: 2.1, cut: 0.166, rr: 0.0175, bulge: 0.08, marks: [52, 128], cap: 'grip', spokes: [[90, 0.026, 0.02, 0.01, 'metal', true], [-90, 0.026, 0.02, 0.01, 'metal', true], [180, 0.03, 0.024, 0.01, 'metal', true]], boss: 'round', br: 0.054, pad: ['dark', 0.085] },
    top: -0.245, reach: 1, wrap: 0.05, hz: 0.4, hy: 0.14, kw: 0.25, cl: [0.31, 0.125], lay: 'twin', info: [0.19, -0.222, 0.5], home: 'mfd',
    dash: [[0.71, 0, 'soft'], [0.655, -0.006], [0.636, -0.026, 'metal'], [0.633, -0.03, 'panel'], [0.64, -0.118, 'metal'], [0.636, -0.122, 'hide'], [0.636, -0.16], [0.66, -0.18, 'low'], [0.72, -0.35]],
    soft: ['leather', 0x141416], hide: ['leather', 0x1b1b1e], panel: ['brush', 0xa4a7ab], seat: ['leather', 0x17171a], insert: ['perf', 0x26262a], liner: 0x1a1a1c, acc: 0xe4ddcd, amb: 0xff3a22,
    g: { ink: '#f4f1e8', sub: '#a5a5a2', needle: '#ff2e1f', hot: '#ff2e1f', cap: '#b9bcc0', face: ['#1b1b1d', '#08080a'] }, glove: 0x2b2019, pad: 0x8c8f96, sleeve: 0x4a1a1c, seatK: 'muscle', door: 'strap', shift: 'pistol'
  },
  obelon: {
    w: { x: 0.192, y: 0.132, n: 5, rr: 0.0172, bulge: 0, marks: [62, 118], cap: 'hide', spokes: [[90, 0.03, 0.03, 0.016, 'hide'], [-90, 0.03, 0.03, 0.016, 'hide']], boss: 'yoke', br: 0.06, thumb: 'wheel', pad: ['dark', 0.06] },
    tilt: 0.44, top: -0.272, reach: 1.25, wrap: 0, hz: 0.34, hy: 0.15, post: 1.25, kw: 0.26, cl: [0.1, 0.157], lay: 'edge', info: [0.279, -0.19, 0.75],
    dash: [[0.64, 0, 'panel'], [0.594, -0.001], [0.588, -0.007], [0.588, -0.03], [0.594, -0.036, 'low'], [0.7, -0.046], [0.715, -0.06, 'hide'], [0.715, -0.24, 'low'], [0.76, -0.42]],
    soft: ['matte', 0x8f8c85], hide: ['leather', 0x2b2c2e], panel: ['matte', 0xb9b5ab], seat: ['leather', 0xa9a69e], insert: ['suede', 0x8f8c86], liner: 0x8d8b86, acc: 0xf0ece2, amb: 0xfff0d8, low: 0x1a1b1c,
    g: { ink: '#f4f2ec', sub: '#9a9c9e', needle: '#ff5426', hot: '#ff3348', cap: '#333', face: ['#111', '#0a0a0a'] }, glove: 0x2a2b2c, pad: 0xa9a69e, sleeve: 0x54565a, seatK: 'slab', door: 'slab', shift: 'puck'
  },
  tarkon: {
    w: { x: 0.18, y: 0.18, n: 2, rr: 0.0178, bulge: 0.12, marks: [46, 136], cap: 'grip', spokes: [[96, 0.032, 0.022, 0.016, 'hide', true], [-96, 0.032, 0.022, 0.016, 'hide', true], [180, 0.034, 0.024, 0.016, 'hide', true]], boss: 'soft', br: 0.056, red: true, pad: ['dark', 0.085] },
    top: -0.245, wrap: 0.05, hz: 0.4, hy: 0.13, kw: 0.2, cl: [0.33, 0.124], lay: 'gtr', info: [0.17, -0.178, 0.9], home: 'mfd',
    dash: [[0.71, 0, 'soft'], [0.66, -0.005], [0.642, -0.03, 'low'], [0.648, -0.038, 'hide'], [0.648, -0.1, 'acc'], [0.646, -0.103, 'soft'], [0.632, -0.14], [0.642, -0.19, 'low'], [0.7, -0.35]],
    soft: ['matte', 0x1e2023], hide: ['suede', 0x35373b], panel: ['brush', 0x55585c], seat: ['leather', 0x1a1b1d], insert: ['suede', 0x4b4e53], liner: 0x2c2d30, acc: 0xe8b21f, amb: 0xffb13d,
    g: { ink: '#f3f1ea', sub: '#b3a77f', needle: '#ffb13d', hot: '#ff3348', cap: '#3a3b3e', face: ['#1c1d20', '#0b0b0d'] }, glove: 0x22201f, pad: 0xe8b21f, sleeve: 0x44474d, seatK: 'bucket', door: 'pull', shift: 'titan'
  },
  solvane: {
    w: { x: 0.18, y: 0.178, n: 2, rr: 0.0172, bulge: 0.1, marks: [50, 134], cap: 'grip', spokes: [[100, 0.036, 0.018, 0.018, 'hide'], [-100, 0.036, 0.018, 0.018, 'hide'], [148, 0.02, 0.014, 0.016, 'hide'], [-148, 0.02, 0.014, 0.016, 'hide']], boss: 'soft', br: 0.066, pad: ['dark', 0.08] },
    top: -0.25, wrap: 0.16, bow: 0.04, hz: 0.36, hy: 0.126, kw: 0.2, cl: [0.33, 0.124], lay: 'sweep', info: [0.16, -0.215, 0.5], aux: ['trio', 0.19, 0.066, -0.123, 0.61, 0.8],
    dash: [[0.7, 0, 'soft'], [0.65, -0.01], [0.626, -0.045], [0.63, -0.1, 'acc'], [0.628, -0.103, 'hide'], [0.636, -0.16], [0.655, -0.19, 'low'], [0.71, -0.35]],
    soft: ['leather', 0x1a1817], hide: ['leather', 0x2a2523], panel: ['gloss', 0x0d0c0c], seat: ['leather', 0x1e1b1a], insert: ['leather', 0x8e3f17], liner: 0x2b2826, acc: 0xe0641e, amb: 0xff6a24,
    g: { ink: '#fff3e2', sub: '#b59a82', needle: '#ff6a24', hot: '#ff3348', cap: '#2b2624', face: ['#1d1815', '#0b0908'] }, glove: 0x1a1a1d, pad: 0xe0641e, sleeve: 0x8d3b1c, seatK: 'bucket', door: 'wrap', shift: 'ball'
  },
  arvex: {
    w: { x: 0.178, y: 0.178, n: 2, rr: 0.0152, bulge: 0.05, marks: [], cap: 'grip', spokes: [[90, 0.017, 0.012, 0.007, 'metal', true], [-90, 0.017, 0.012, 0.007, 'metal', true], [180, 0.017, 0.012, 0.007, 'metal', true]], boss: 'round', br: 0.044, pad: ['metal', 0.065] },
    tilt: 0.34, top: -0.242, wrap: 0.02, hz: 0.42, hy: 0.13, kw: 0.17, cl: [0.43, 0.116], lay: 'five', info: [0.17, -0.222, 0.55], aux: ['solo', 0.056, 0.056, -0.138, 0.7, 0.9],
    dash: [[0.72, 0, 'soft'], [0.668, -0.003], [0.654, -0.016], [0.652, -0.04, 'metal'], [0.648, -0.044, 'panel'], [0.648, -0.088, 'metal'], [0.652, -0.092, 'hide'], [0.64, -0.13], [0.65, -0.17, 'low'], [0.71, -0.34]],
    soft: ['leather', 0x1a1716], hide: ['leather', 0x4a1519], panel: ['brush', 0x9a958b], seat: ['leather', 0x541a1e], insert: ['hounds', 0xcfc4ae], liner: 0x8a8272, acc: 0xe6d9bf, amb: 0xffd29a, metal: 0xd9dadb,
    g: { ink: '#f8f3e6', sub: '#b9b29d', needle: '#ff3a24', hot: '#ff3a24', cap: '#c9c9c6', face: ['#161614', '#0a0a09'] }, glove: 0x6a3a22, pad: 0xe6d9bf, sleeve: 0x2b3038, seatK: 'classic', door: 'strap', shift: 'ball'
  },
  grivex: {
    w: { x: 0.178, y: 0.176, n: 2.2, cut: 0.134, rr: 0.0182, bulge: 0.12, marks: [40, 140], cap: 'panel', spokes: [[94, 0.03, 0.022, 0.012, 'panel', true], [-94, 0.03, 0.022, 0.012, 'panel', true], [162, 0.014, 0.012, 0.012, 'panel'], [-162, 0.014, 0.012, 0.012, 'panel']], boss: 'block', br: 0.056, thumb: 'race', red: true, mark: true, pad: ['panel', 0.11] },
    top: -0.245, wrap: 0.08, bow: 0.04, hz: 0.38, hy: 0.126, kw: 0.21, cl: [0.25, 0.116], lay: 'race', info: [0.2, -0.198, 0.9], home: 'mfd', cage: true,
    dash: [[0.7, 0, 'hide'], [0.65, -0.006], [0.628, -0.034, 'acc'], [0.627, -0.037, 'panel'], [0.642, -0.112, 'acc'], [0.64, -0.115, 'hide'], [0.64, -0.17, 'low'], [0.7, -0.34]],
    soft: ['suede', 0x1f2023], hide: ['suede', 0x1b1c1f], panel: ['carbon', 0xffffff], seat: ['suede', 0x1f2023], insert: ['suede', 0x7c1219], liner: 0x151618, acc: 0xd51f2c, amb: 0xff2a30, grip: ['suede', 0x17181a],
    g: { ink: '#f4f4f6', sub: '#9a9da3', needle: '#ff2a3a', hot: '#ff2a3a', cap: '#26282d', face: ['#131316', '#08080a'] }, glove: 0x1a1a1d, pad: 0xd51f2c, sleeve: 0x8d1f2a, seatK: 'bucket', door: 'strap', shift: 'ball'
  },
  noctyra: {
    w: { x: 0.172, y: 0.168, n: 2.15, cut: 0.13, rr: 0.0172, bulge: 0.08, marks: [44, 134], cap: 'grip', spokes: [[92, 0.022, 0.012, 0.01, 'metal', true], [-92, 0.022, 0.012, 0.01, 'metal', true], [166, 0.008, 0.007, 0.01, 'metal'], [-166, 0.008, 0.007, 0.01, 'metal']], boss: 'round', br: 0.045, thumb: 'round', red: true, pad: ['metal', 0.1] },
    tilt: 0.36, top: -0.256, reach: 1.1, wrap: 0.14, bow: 0.02, hz: 0.3, hy: 0.13, kw: 0.12, cl: [0.27, 0.134], lay: 'mono', info: [0.166, -0.214, 0.85], aux: ['column', 0.046, 0.138, 0, 0, 0],
    dash: [[0.71, 0, 'soft'], [0.655, -0.01], [0.626, -0.045, 'metal'], [0.624, -0.049, 'insert'], [0.64, -0.12, 'metal'], [0.637, -0.124, 'soft'], [0.65, -0.18, 'low'], [0.71, -0.35]],
    soft: ['leather', 0x241712], hide: ['leather', 0x8f5a36], panel: ['carbon', 0xffffff], seat: ['leather', 0xb9a184], insert: ['quilt', 0xc4ad8f], liner: 0x2c221d, acc: 0xe9d3ae, amb: 0xffd9a0, metal: 0xe2e4e6,
    g: { ink: '#fbf6ec', sub: '#b9ab95', needle: '#ff5a2c', hot: '#ff3030', cap: '#dcdcda', face: ['#1e1a17', '#0b0908'] }, glove: 0x4a2f20, pad: 0xc4ad8f, sleeve: 0x1b1c20, seatK: 'quilt', door: 'sweep', shift: 'puck'
  }
}

export const spec = id => ({ ...BASE, ...CABS[id], w: { ...BASE.w, ...CABS[id].w } })

export const rho = ({ x, y, n, cut }) => a => {
  const s = Math.abs(Math.sin(a)), k = Math.cos(a), r = ((s / x) ** n + (Math.abs(k) / y) ** n) ** (-1 / n)
  return cut && k < -0.05 ? soft(r, -cut / k) : r
}

export const girth = ({ rr, bulge }) => a => rr * (1 + bulge * Math.exp(-(((Math.abs(turn(a)) * 180 / PI - 72) / 24) ** 2)))

export function places(k) {
  const { c, T, xk } = k, [w, h] = c.cl, [iw, iy, ik] = c.info, ih = iw * 9 / 16, y = T + h / 2 - 0.004
  k.prof = [[c.reach + 0.07, -k.D - 0.04, 'soft'], [c.reach, Math.min(-k.D + 0.005, T - 0.015), 'soft'], ...c.dash.map(([z, v, s]) => [z, T + v, s]), [0.88, -0.86]]
  for (let i = 1; i < k.prof.length; i++) k.prof[i][2] ||= k.prof[i - 1][2]
  const low = iy - ih / 2 < T - 0.02
  k.iw = iw
  k.ih = ih
  if (c.lay === 'edge') {
    const B = aim(xk - 0.03, iy, 0.6, ik), full = w + iw
    k.slab = [B, full, h]
    k.M = B.clone().multiply(mat(-full / 2 + w / 2, 0, 0))
    k.S = B.clone().multiply(mat(w / 2, 0, 0))
  } else {
    k.M = aim(0, y, 0.74)
    k.S = aim(xk, iy, low ? k.front(iy) - k.off(xk) - 0.03 : Math.min(0.61, k.front(T - 0.03) - k.off(xk) - 0.012), ik)
  }
  if (c.aux) {
    const [lay, aw, ah, ay, az, ak] = c.aux
    k.A = lay === 'column' ? k.rise(xk, -0.352, 0.016) : aim(xk, ay, az, ak)
  }
}

const SECT = (p, r, m) => {
  const o = [p[0]]
  for (let i = 1; i < p.length - 1; i++) {
    const a = P2(p[i], p[i - 1], r), b = P2(p[i], p[i + 1], r)
    for (let j = 0; j <= m; j++) {
      const t = j / m
      o.push([0, 1].map(k => (1 - t) ** 2 * a[k] + 2 * t * (1 - t) * p[i][k] + t * t * b[k]))
    }
  }
  return [...o, p.at(-1)]
}

function dash(k) {
  const { c, xl, xr, lite, prof } = k, n = lite ? 16 : 40
  for (let i = 0; i < prof.length - 1;) {
    let j = i + 1
    while (j < prof.length - 1 && prof[j][2] === prof[i][2]) j++
    const pts = SECT(prof.slice(i, j + 1), 0.014, lite ? 2 : 4)
    k.add(prof[i][2], sheet(pts.map(([z, y]) => Array.from({ length: n + 1 }, (_, q) => {
      const x = mix(xr, xl, q / n)
      return V(x, y, z - k.off(x) * (z < 0.9 ? 1 : 0.4))
    }))))
    i = j
  }
  k.box('gloss', k.wi * 1.3, 0.004, 0.03, mat(k.xc, prof[1][1] + 0.004, c.reach - 0.04), 0.0015)
  const y = prof[2][1] + 0.0015, z = prof[3][0] + 0.018
  k.stitch(Array.from({ length: 21 }, (_, i) => {
    const x = mix(xr + 0.03, xl - 0.03, i / 20)
    return V(x, y, z - k.off(x))
  }))
}

function console3(k) {
  const { c, xk, lite } = k, w = c.kw, y = -0.452, r = Math.min(0.03, w * 0.2), m = lite ? 2 : 5, oz = k.off(xk)
  const sec = SECT([[-w / 2 - 0.012, -0.94], [-w / 2, y], [w / 2, y], [w / 2 + 0.012, -0.94]], r, m)
  k.add('hide', sheet([0.66 - oz, 0.4, 0.1, -0.2, -0.5].map(z => sec.map(([a, b]) => V(xk + a, b, z)))))
  k.box(c.shift === 'puck' && c.kw < 0.15 ? 'metal' : 'low', w, 0.27, 0.05, mat(xk, -0.42, 0.625 - oz, 0.25), 0.012)
  k.pill('panel', w * 0.78, 0.44, 0.008, mat(xk, y + 0.002, 0.27, -PI / 2), 0.03)
  k.frame('metal', w * 0.8, 0.45, 0.032, 0.0022, mat(xk, y + 0.006, 0.27, -PI / 2))
  k.box('hide', w * 0.92, 0.055, 0.3, mat(xk, -0.436, -0.17), 0.02)
  for (const s of [-1, 1]) k.stitch([V(xk + s * w * 0.36, -0.4075, -0.03), V(xk + s * w * 0.36, -0.4075, -0.31)])
}

const SHIFT = {
  ball(k, x, z) {
    k.lathe('hide', [[0.046, 0], [0.036, 0.008], [0.024, 0.02], [0.012, 0.034], [0.009, 0.036]], mat(x, -0.446, z, -PI / 2), 24)
    k.rod('metal', V(x, -0.43, z), V(x, -0.405, z), 0.0075)
    k.add('gloss', new ss(0.0235, 20, 14), mat(x, -0.404, z))
    k.ring('metal', 0.012, 0.0014, mat(x, -0.3825, z, PI / 2), 18)
  },
  titan(k, x, z) {
    k.lathe('hide', [[0.05, 0], [0.038, 0.01], [0.024, 0.024], [0.012, 0.036]], mat(x, -0.446, z, -PI / 2), 24)
    k.lathe('metal', [[0.009, 0], [0.011, 0.014], [0.02, 0.022], [0.0235, 0.034], [0.021, 0.046], [0.012, 0.051], [0, 0.052]], mat(x, -0.434, z, -PI / 2), 28)
  },
  tee(k, x, z) {
    k.lathe('low', [[0.05, 0], [0.044, 0.008], [0.038, 0.008], [0.032, 0.018], [0.026, 0.018], [0.018, 0.03]], mat(x, -0.446, z, -PI / 2), 24)
    k.rod('metal', V(x, -0.43, z), V(x, -0.4, z), 0.009)
    k.add('grip', tube([-0.036, -0.03, 0, 0.03, 0.036].map(a => V(x + a, -0.4, z)), t => mix(0.019, 0.012, Math.abs(t - 0.5) ** 3 * 8), V(0, 1, 0), 14))
  },
  pistol(k, x, z) {
    k.box('metal', 0.07, 0.006, 0.15, mat(x, -0.443, z - 0.01), 0.002)
    k.box('gloss', 0.014, 0.008, 0.12, mat(x, -0.441, z - 0.01), 0.002)
    k.rod('metal', V(x, -0.44, z), V(x, -0.402, z), 0.008)
    k.add('hide', tube([-0.042, -0.036, 0, 0.036, 0.042].map(a => V(x + a, -0.402, z)), t => [mix(0.021, 0.012, Math.abs(t - 0.5) ** 3 * 8), mix(0.019, 0.011, Math.abs(t - 0.5) ** 3 * 8)], V(0, 1, 0), 14))
    for (const s of [-1, 1]) k.disc('metal', 0.014, 0.003, mat(x + s * 0.0435, -0.402, z, 0, PI / 2), 16)
  },
  stub(k, x, z) {
    k.pill('gloss', 0.07, 0.13, 0.008, mat(x, -0.444, z - 0.015, -PI / 2), 0.02)
    k.hose('hide', [V(x, -0.446, z + 0.012), V(x, -0.42, z + 0.008), V(x, -0.398, z - 0.004), V(x, -0.394, z - 0.022)], t => [mix(0.018, 0.022, t), mix(0.016, 0.014, t)])
    k.box('metal', 0.024, 0.0025, 0.03, mat(x, -0.3815, z - 0.004, -0.1), 0.001)
  },
  puck(k, x, z) {
    k.lathe('dark', [[0.036, 0], [0.034, 0.006], [0.026, 0.008]], mat(x, -0.446, z, -PI / 2), 32)
    k.lathe('metal', [[0.0235, 0], [0.0245, 0.05], [0.022, 0.062], [0.017, 0.0645], [0.015, 0.063], [0, 0.063]], mat(x, -0.446, z, -PI / 2), 36)
  }
}

function seat(k, x) {
  const { c, lite } = k, K = c.seatK, b = mat(x, -0.38, -0.33, -0.2), q = (a, y, z) => b.clone().multiply(mat(a, y, z)), cu = mat(x, -0.72, 0.1, -0.12), d = (a, y, z) => cu.clone().multiply(mat(a, y, z))
  const bucket = K === 'bucket', wide = K === 'wide' || K === 'slab'
  const W = wide ? 0.5 : 0.44
  if (bucket) {
    k.plate('gloss', [[-0.25, -0.34], [0.25, -0.34], [0.25, 0.1], [0.27, 0.2], [0.2, 0.34], [0.13, 0.5], [-0.13, 0.5], [-0.2, 0.34], [-0.27, 0.2], [-0.25, 0.1]], 0.05, q(0, 0, -0.045), { r: 0.07, b: 0.015 })
    k.plate('seat', [[-0.2, -0.32], [0.2, -0.32], [0.215, 0.2], [0.15, 0.34], [0.105, 0.47], [-0.105, 0.47], [-0.15, 0.34], [-0.215, 0.2]], 0.07, q(0, 0, 0.005), { r: 0.05, b: 0.02, hr: 0.015, holes: [1, -1].map(s => [[s * 0.035, 0.29], [s * 0.1, 0.27], [s * 0.1, 0.32], [s * 0.035, 0.335]]) })
    for (const s of [-1, 1]) {
      k.hose('seat', [V(s * 0.215, -0.32, 0.03), V(s * 0.225, -0.1, 0.08), V(s * 0.225, 0.1, 0.075), V(s * 0.215, 0.24, 0.03)], [0.035, 0.05], V(0, 0, 1), 12, b)
      k.box('acc', 0.045, 0.46, 0.004, q(s * 0.075, 0.04, 0.052), 0.0015)
    }
    for (let i = 0; i < 4; i++) k.box('insert', 0.2, 0.085, 0.03, q(0, -0.24 + i * 0.1, 0.034), 0.012)
  } else {
    k.pill('seat', W, wide ? 0.66 : 0.62, 0.12, b, wide ? 0.05 : 0.09)
    const n = K === 'classic' ? 6 : K === 'muscle' ? 7 : K === 'round' ? 3 : 1
    if (K === 'muscle' || K === 'round') for (let i = 0; i < n; i++) k.box('insert', 0.26, 0.48 / n - 0.008, 0.03, q(0, ((i + 0.5) / n - 0.5) * 0.48, 0.055), 0.014)
    else for (let i = 0; i < n; i++) k.box('insert', 0.26 / n - (n > 1 ? 0.004 : 0), 0.5, 0.03, q(((i + 0.5) / n - 0.5) * 0.26, 0, 0.055), 0.012)
    for (const s of [-1, 1]) {
      if (K !== 'slab') k.hose('seat', [V(s * 0.19, -0.29, 0.05), V(s * 0.2, -0.1, 0.075), V(s * 0.2, 0.1, 0.07), V(s * 0.18, 0.26, 0.04)], K === 'classic' ? 0.028 : [0.036, 0.045], V(0, 0, 1), 12, b)
      k.stitch([V(s * 0.145, -0.25, 0.066), V(s * 0.145, 0.25, 0.066)], 'acc', b)
      if (K === 'muscle') k.box('acc', 0.018, 0.5, 0.004, q(s * 0.03, 0, 0.071), 0.0015)
    }
    k.pill(K === 'quilt' ? 'insert' : 'seat', wide ? 0.3 : 0.25, 0.17, 0.09, mat(x, -0.01, -0.42, -0.15), 0.05)
    for (const s of [-1, 1]) k.rod('metal', V(x + s * 0.05, -0.16, -0.41), V(x + s * 0.05, -0.07, -0.42), 0.006, 8)
  }
  k.pill('seat', W, 0.5, 0.12, cu.clone().multiply(mat(0, 0, 0, -PI / 2)), 0.06)
  for (let i = 0; i < 4; i++) k.box('insert', 0.27, 0.03, 0.092, d(0, 0.052, -0.14 + i * 0.1), 0.012)
  if (K !== 'slab') for (const s of [-1, 1]) k.hose('seat', [V(s * 0.2, 0.02, -0.24), V(s * 0.21, 0.055, 0), V(s * 0.205, 0.05, 0.14), V(s * 0.18, 0.02, 0.24)], [0.036, 0.04], V(0, 1, 0), 12, cu)
  if (lite) return
  k.box('dark', W * 0.9, 0.05, 0.4, mat(x, -0.82, 0.08), 0.01)
}

function door(k, g) {
  const { c, xl, xr, D, lite } = k, X = g > 0 ? xl : xr, F = c.reach, K = c.door, m = lite ? 8 : 18, slabby = K === 'slab'
  const qx = z => X - g * 0.05 * Math.max(0, (z - 0.5) / 0.5), by = z => mix(Math.min(-0.3, -D + 0.02), -0.285, lim((F + 0.05 - z) / (F + 0.47), 0, 1)), arm = z => ease(lim((0.52 - z) * 5, 0, 1))
  const zs = Array.from({ length: m + 1 }, (_, i) => mix(F + 0.05, -0.42, i / m)), P = (z, u, v) => V(qx(z) - g * u, by(z) + v, z)
  const part = (s, f, a = F + 0.05, b = -0.42) => k.add(s, sheet(zs.filter(z => z <= a + 1e-6 && z >= b - 1e-6).map(z => SECT(f(z), 0.014, lite ? 1 : 3).map(([u, v]) => P(z, u, v)))))
  const along = (u, v, a, b, n = 18) => Array.from({ length: n + 1 }, (_, i) => P(mix(a, b, i / n), u, v))
  const e = slabby ? 0.075 : 0.05
  part('soft', () => [[0, 0], [0.016, -0.006], [0.028, -0.03], [0.03, -0.115]])
  part('hide', z => [[0.03, -0.115], [0.03 + e * arm(z), -0.125], [0.032 + e * arm(z), -0.19], [0.022, -0.235]])
  part('low', () => [[0.022, -0.235], [0.02, -0.4], [0.022, -0.66]])
  if (K === 'sweep' || K === 'wrap') {
    const f = z => 0.05 * Math.sin(lim((0.75 - z) / 1.1, 0, 1) * PI)
    k.add(K === 'sweep' ? 'insert' : 'acc', sheet(zs.slice(2).map(z => [P(z, 0.0345, -0.035 - f(z)), P(z, 0.036, -0.062 - f(z) * (K === 'sweep' ? 1.4 : 1.05))])))
    k.hose(K === 'sweep' ? 'metal' : 'glow', [0.75, 0.5, 0.25, 0, -0.35].map(z => P(z, 0.037, -0.033 - f(z))), 0.0022, V(1, 0, 0), 6)
  } else k.add('panel', sheet(zs.slice(1).map(z => [P(z, 0.0335, -0.045), P(z, 0.0345, slabby ? -0.06 : -0.088)])))
  k.add('glow', tube(along(0.0345, -0.1, 0.72, -0.35), 0.0016, V(1, 0, 0), 6))
  k.stitch(along(0.0175, -0.0045, F, -0.38, 30))
  const h = z => P(z, 0.05, -0.08)
  if (K === 'strap') {
    k.hose('acc', [P(0.34, 0.034, -0.088), P(0.27, 0.062, -0.098), P(0.16, 0.062, -0.098), P(0.1, 0.034, -0.088)], [0.011, 0.0025], V(0, 1, 0), 8)
    for (const z of [0.34, 0.1]) k.disc('metal', 0.008, 0.004, mat(...h(z).addScaledVector(V(g, 0, 0), 0.013).toArray(), 0, PI / 2), 12)
  } else if (K === 'grab') {
    k.hose('grip', [P(0.38, 0.03, -0.07), P(0.34, 0.085, -0.075), P(0.16, 0.085, -0.075), P(0.12, 0.03, -0.07)], 0.014, V(0, 1, 0))
    for (const z of [0.38, 0.12]) k.box('metal', 0.012, 0.045, 0.04, mat(...P(z, 0.034, -0.07).toArray()), 0.004)
  } else if (K === 'round') {
    k.ring('metal', 0.032, 0.0055, mat(...P(0.26, 0.042, -0.07).toArray(), 0, PI / 2), 28)
    k.disc('gloss', 0.03, 0.006, mat(...P(0.26, 0.036, -0.07).toArray(), 0, PI / 2), 24)
  } else if (!slabby) k.hose('metal', [P(0.3, 0.032, -0.07), P(0.27, 0.05, -0.072), P(0.18, 0.05, -0.072), P(0.15, 0.032, -0.07)], [0.007, 0.0045], V(0, 1, 0), 10)
  else k.box('dark', 0.004, 0.02, 0.1, mat(...P(0.2, 0.036, -0.085).toArray()), 0.001)
  for (let i = 0; i < 3; i++) k.box('gloss', 0.024, 0.007, 0.03, mat(...P(0.25 - i * 0.042, 0.055, -0.121).toArray()), 0.003)
  const S = mat(...P(0.4, 0.024, -0.38).toArray(), 0, g > 0 ? -PI / 2 : PI / 2)
  k.lathe('dark', [[0, 0.004], [0.05, 0.002], [0.07, 0.006]], S).lathe('metal', [[0.07, 0.003], [0.073, 0.008], [0.08, 0.004]], S)
}

function shell(k) {
  const { c, xl, xr, xc, wi, D } = k, F = c.reach, P = c.post
  for (const g of [1, -1]) {
    const X = g > 0 ? xl : xr, f0 = V(X - g * 0.03, -D - 0.02, F + 0.01), f1 = V(X - g * 0.12, c.hy, c.hz), r0 = V(X - g * 0.12, c.hy + 0.03, -0.38), sq = c.seatK === 'slab'
    const mid = f0.clone().lerp(f1, 0.5)
    if (!sq) mid.y += 0.018
    k.add('cloth', tube(sq ? [f0, mid, f1] : spline([f0, mid, f1], 6), [0.033 * P, 0.02 * P], V(1, 0, 0), sq ? 6 : 14))
    k.add('cloth', tube([f1, V(f1.x, c.hy + 0.03, c.hz - 0.15), r0, V(f1.x, c.hy + 0.02, -0.86)], [0.026, 0.024], V(0, 1, 0)))
    k.add('cloth', tube([V(X - g * 0.008, -0.3, -0.34), r0], [0.055, 0.03], V(1, 0, 0)))
    k.add('cloth', sheet([-0.34, -0.87].map(z => [V(X, -0.95, z), V(X, -0.3, z), V(X - g * 0.12, c.hy + 0.03, z)]), true))
    if (c.door === 'grab') {
      const a = f0.clone().lerp(f1, 0.38), b = f0.clone().lerp(f1, 0.82), n = V(-g * 0.012, 0, -0.05)
      k.hose('grip', [a, a.clone().lerp(b, 0.12).add(n), a.clone().lerp(b, 0.88).add(n), b], 0.0135)
    }
    if (c.cage) {
      const q = i => V(X - g * (0.055 + i * 0.1), mix(-0.34, c.hy - 0.012, i), mix(F - 0.09, c.hz - 0.02, i))
      k.add('acc', tube([V(X - g * 0.05, -0.8, F - 0.11), q(0), q(0.5), q(1), V(X - g * 0.155, c.hy + 0.005, 0), V(X - g * 0.155, c.hy, -0.5), V(X - g * 0.1, -0.4, -0.6), V(X - g * 0.1, -0.9, -0.6)], 0.016, V(1, 0, 0)))
    }
    door(k, g)
  }
  k.add('cloth', tube([V(xr + 0.12, c.hy, c.hz), V(mix(xr, xl, 0.3), c.hy + 0.012, c.hz + 0.02), V(mix(xr, xl, 0.7), c.hy + 0.012, c.hz + 0.02), V(xl - 0.12, c.hy, c.hz)], [0.03, 0.022], V(0, 1, 0)))
  k.add('cloth', sheet(Array.from({ length: 7 }, (_, i) => Array.from({ length: 7 }, (_, j) => {
    const u = j / 6 * 2 - 1
    return V(mix(xr + 0.11, xl - 0.11, j / 6), c.hy + 0.035 + 0.03 * (1 - u * u), mix(c.hz + 0.01, -0.88, i / 6))
  }))))
  for (const x of k.dx ? [0, -k.dx * 2] : [0]) k.box('soft', 0.28, 0.012, 0.1, mat(x, c.hy + 0.008, c.hz - 0.08, -0.15), 0.005)
  k.box('low', wi * 2, 1.35, 0.03, mat(xc, -0.4, -0.88))
  k.box('low', wi * 2, 0.03, 1.9, mat(xc, -0.94, 0.05))
  seat(k, 0)
  if (k.dx) seat(k, -k.dx * 2)
  k.add('sleeve', tube([V(0, -0.29, -0.14), V(0, -0.4, -0.14), V(0, -0.62, -0.1)], t => [mix(0.09, 0.12, t), mix(0.13, 0.17, t)], V(1, 0, 0), 14))
  for (const s of [-1, 1]) k.add('sleeve', tube([V(s * 0.09, -0.65, -0.08), V(s * 0.12, -0.6, 0.15), V(s * 0.13, -0.56, 0.38), V(s * 0.12, -0.66, 0.5), V(s * 0.1, -0.88, 0.66)], t => mix(0.085, 0.05, t), V(1, 0, 0), 12))
}

const back = (k, m, w, h, s, r) => k.pill('gloss', w + 0.014, h + 0.014, 0.012, m.clone().multiply(mat(0, 0, -0.004)), r ?? 0.006).pill(s, w + 0.024, h + 0.024, 0.01, m.clone().multiply(mat(0, 0, -0.012)), (r ?? 0.006) + 0.004)
const stalk = (k, m, h) => {
  const a = V(0, -h / 2, -0.014).applyMatrix4(m)
  k.add('low', tube([a, a.clone().add(V(0, -0.05, 0.035)), a.clone().add(V(0, -0.1, 0.06))], [0.034, 0.016], V(1, 0, 0)))
}

const MAKE = {
  fizz(k) {
    const { M, S, T, xk, xl, xr, lite } = k, [w, h] = k.c.cl, y = T - 0.062
    k.pill('gloss', w + 0.006, h + 0.006, 0.01, M.clone().multiply(mat(0, 0, -0.004)))
    k.pill('soft', w + 0.03, h + 0.03, 0.05, M.clone().multiply(mat(0, 0, -0.032)))
    k.frame('metal', w + 0.008, h + 0.008, (h + 0.008) / 2, 0.0045, M.clone().multiply(mat(0, 0, 0.004)))
    k.rod('low', V(0, T + 0.01, 0.77), V(0, T - 0.04, 0.77), 0.035)
    const R = 0.0885
    k.lathe('gloss', [[0, 0.002], [R, 0.002]], S, lite ? 28 : 56)
    k.lathe('metal', [[R, 0.001], [R + 0.002, 0.008], [R + 0.006, 0.01], [R + 0.009, 0.006]], S, lite ? 28 : 56)
    k.ring('glow', R + 0.0125, 0.0028, S.clone().multiply(mat(0, 0, 0.005)), 48)
    k.lathe('soft', [[R + 0.015, 0.004], [R + 0.02, 0.01], [R + 0.032, 0.004], [R + 0.038, -0.02], [R + 0.036, -0.07]], S, lite ? 28 : 56)
    for (const x of [xl - 0.085, xr + 0.085, xk + 0.165, xk - 0.165]) k.round(k.on(x, y, 0.004), 0.03)
    k.toggles(k.rise(xk, -0.386, 0.006), 5, 0.027)
    k.knob(k.rise(xk - 0.045, -0.43), 0.012, 0.012).knob(k.rise(xk + 0.045, -0.43), 0.012, 0.012)
    k.line('glow', T - 0.097, 0.0016)
    for (const s of [-1, 1]) k.lathe('dark', [[0, 0.002], [0.032, 0.002], [0.034, 0.01], [0.039, 0.006]], mat(xk, -0.447, s * 0.042 + 0.16, -PI / 2), 24)
  },
  dorsan(k) {
    const { M, S, T, xk, xl, xr } = k, [w, h] = k.c.cl, { iw, ih } = k
    back(k, M, w, h, 'low').bezels('dark', 'truck', M, w, h, 0.014, 0.006)
    k.hood('soft', { w: w + 0.07, h: h + 0.04, p: 0.4, lip: 0.013, z0: 0.665 })
    k.pill('low', iw + 0.06, ih + 0.05, 0.03, S.clone().multiply(mat(0, 0, -0.02)), 0.014)
    back(k, S, iw, ih, 'dark')
    k.bolts([-1, 1].flatMap(a => [-1, 1].map(b => [a * (iw / 2 + 0.02), b * (ih / 2 + 0.016)])), S.clone().multiply(mat(0, 0, -0.005)))
    k.slats(k.on(xk - 0.172, T - 0.056, 0.006), 0.062, 0.1, 4, 'dark', true).slats(k.on(xk + 0.172, T - 0.056, 0.006), 0.062, 0.1, 4, 'dark', true)
    k.slats(k.on(xl - 0.075, T - 0.056, 0.006), 0.07, 0.1, 4, 'dark', true).slats(k.on(xr + 0.075, T - 0.056, 0.006), 0.07, 0.1, 4, 'dark', true)
    for (const a of [-1, 0, 1]) k.knob(k.rise(xk + a * 0.072, -0.356, 0.004), 0.021, 0.02, 'dark')
    k.keys(k.rise(xk, -0.398, 0.003), 7, 1, 0.026, 0.014)
    k.toggles(k.rise(xk, -0.432, 0.003), 4, 0.034, false)
    const a = xk - 0.27, b = xr + 0.14, z = x => k.front(T - 0.05) - k.off(x)
    k.hose('grip', [V(a, T - 0.05, z(a)), V(a - 0.025, T - 0.052, z(a) - 0.045), V(b + 0.025, T - 0.052, z(b) - 0.045), V(b, T - 0.05, z(b))], 0.0145, V(0, 1, 0))
    for (const x of [a, b]) k.box('metal', 0.04, 0.05, 0.012, mat(x, T - 0.05, z(x) - 0.004), 0.004).bolts([[0, 0.016], [0, -0.016]], k.on(x, T - 0.05, 0.01), 0.004)
    k.line('acc', T - 0.087, 0.0022)
    for (const s of [-1, 1]) k.lathe('low', [[0, 0.002], [0.036, 0.002], [0.038, 0.012], [0.044, 0.008]], mat(xk + s * 0.05, -0.447, 0.16, -PI / 2), 24)
  },
  velmar(k) {
    const { M, S, T, xk, xl, xr, iw, ih, lite } = k, [w, h] = k.c.cl
    const p = (m, a) => V(a, 0, -0.01).applyMatrix4(m), at = spline([p(M, -w / 2 - 0.012), p(M, 0), p(M, w / 2 + 0.008), p(S, -iw / 2 - 0.008), p(S, 0), p(S, iw / 2 + 0.012)], lite ? 4 : 8), H = Math.max(h, ih) / 2 + 0.01
    for (const [s, e, o] of [['gloss', 0, 0], ['dark', 0.003, 0.012]]) k.add(s, sheet([-1, 1].map(v => at.map(q => V(q.x, q.y + v * (H + e), q.z + o)))))
    for (const v of [-1, 1]) k.add('metal', tube(at.map(q => V(q.x, q.y + v * (H + 0.002), q.z + 0.004)), [0.004, 0.008], V(0, 1, 0), 8))
    for (const q of [at[0], at.at(-1)]) k.rod('metal', V(q.x, q.y - H, q.z + 0.004), V(q.x, q.y + H, q.z + 0.004), 0.004, 8)
    k.box('low', 0.16, 0.05, 0.03, mat(0, T + 0.004, 0.77), 0.01).box('low', 0.12, 0.06, 0.03, mat(xk, T - 0.005, k.front(T - 0.03) - k.off(xk) + 0.02), 0.01)
    k.slats(k.on(xk, T - 0.086, 0.004), 0.17, 0.027, 3).slats(k.on(xl - 0.095, T - 0.086, 0.004), 0.13, 0.027, 3).slats(k.on(xr + 0.095, T - 0.086, 0.004), 0.13, 0.027, 3)
    k.line('glow', T - 0.112, 0.002)
    k.pill('gloss', 0.18, 0.03, 0.01, k.rise(xk, -0.375, 0.006), 0.008).keys(k.rise(xk, -0.375, 0.01), 6, 1, 0.022, 0.014)
    k.knob(k.rise(xk, -0.375, 0.011), 0.012, 0.01)
    k.lathe('metal', [[0.027, 0], [0.026, 0.012], [0.021, 0.017], [0.02, 0.0155], [0, 0.0155]], mat(xk - 0.035, -0.447, 0.15, -PI / 2), 32)
    k.keys(mat(xk + 0.035, -0.447, 0.15, -PI / 2), 2, 3, 0.02, 0.018)
  },
  brontek(k) {
    const { M, S, T, xk, xl, xr, iw, ih } = k, [w, h] = k.c.cl
    k.pill('gloss', w + 0.014, h + 0.01, 0.01, M.clone().multiply(mat(0, 0, -0.004)), 0.02)
    for (const u of [-0.29, 0.29]) {
      const q = M.clone().multiply(mat(u * w, 0, 0.003)), r = h * 0.42
      k.lathe('dark', [[r, 0], [r + 0.002, 0.03], [r + 0.006, 0.05]], q).lathe('metal', [[r + 0.005, 0.048], [r + 0.0065, 0.055], [r + 0.011, 0.055], [r + 0.013, 0.048], [r + 0.013, 0]], q)
    }
    k.hood('soft', { w: w + 0.06, h: h + 0.036, p: 0.5, lip: 0.012, z0: 0.672 })
    k.pill('soft', iw + 0.07, ih + 0.05, 0.034, S.clone().multiply(mat(0, 0, -0.024)), 0.02)
    back(k, S, iw, ih, 'metal')
    for (const x of [xk - 0.17, xk + 0.17]) k.round(k.on(x, T - 0.074, 0.004), 0.034)
    k.round(k.on(xl - 0.075, T - 0.074, 0.004), 0.034).round(k.on(xr + 0.075, T - 0.074, 0.004), 0.034)
    for (const a of [-1, 0, 1]) k.knob(k.rise(xk + a * 0.068, -0.402, 0.004), 0.019, 0.018)
    k.toggles(k.rise(xk, -0.438, 0.004), 4, 0.03, false)
    for (const s of [-1, 1]) k.hose('soft', [V(xk + s * 0.128, -0.44, 0.5), V(xk + s * 0.13, -0.428, 0.3), V(xk + s * 0.128, -0.432, 0.05)], 0.018)
    k.box('metal', 0.07, 0.007, 0.15, mat(xk, -0.443, 0.14), 0.002)
    for (const s of [-1, 1]) k.lathe('gloss', [[0, 0.001], [0.028, 0.001], [0.03, 0.008], [0.034, 0.005]], mat(xk, -0.44, 0.14 + s * 0.037, -PI / 2), 24)
    k.stitch([V(xr + 0.1, T - 0.15, 0.632), V(xk - 0.16, T - 0.15, 0.632)])
  },
  obelon(k) {
    const { T, xk, xl, xr } = k, [B, w, h] = k.slab
    k.pill('gloss', w + 0.016, h + 0.014, 0.01, B.clone().multiply(mat(0, 0, -0.003)), 0.005)
    k.pill('dark', w + 0.02, h + 0.018, 0.008, B.clone().multiply(mat(0, 0, -0.011)), 0.006)
    k.rod('dark', V(xk - 0.03, T - 0.01, 0.66), V(0, -0.02, -0.014).applyMatrix4(B), 0.016)
    k.line('glow', T - 0.0385, 0.0025, xr + 0.01, xl - 0.01)
    k.line('low', T - 0.012, 0.0024, xr + 0.02, xl - 0.02)
    k.box('panel', k.c.kw + 0.02, 0.022, 0.5, mat(xk, -0.452, 0.28), 0.004).box('gloss', k.c.kw * 0.7, 0.004, 0.17, mat(xk, -0.44, 0.14), 0.0015)
    for (const s of [-1, 1]) k.box('panel', 0.016, 0.16, 0.05, mat(xk + s * (k.c.kw / 2 - 0.004), -0.37, 0.67, 0.2), 0.003)
    k.add('glow', new ei(k.c.kw, 0.003, 0.003), mat(xk, -0.466, 0.532))
  },
  tarkon(k) {
    const { M, S, T, xk, xl, xr, iw, ih } = k, [w, h] = k.c.cl
    back(k, M, w, h, 'low').bezels('dark', 'gtr', M, w, h, 0.012, 0.003)
    k.hood('soft', { w: w + 0.06, h: h + 0.036, p: 0.55, lip: 0.011, z0: 0.665 })
    const q = (x, y, z) => S.clone().multiply(mat(x, y, z))
    k.pill('soft', iw + 0.05, ih + 0.044, 0.07, q(0, 0, -0.045), 0.016)
    back(k, S, iw, ih, 'dark')
    k.plate('soft', [[-iw / 2 - 0.028, 0], [iw / 2 + 0.028, 0], [iw / 2 + 0.02, 0.085], [-iw / 2 - 0.02, 0.085]], 0.01, q(0, ih / 2 + 0.02, 0.03).multiply(mat(0, 0, 0, -PI / 2)), { r: 0.012 })
    for (const s of [-1, 1]) k.box('soft', 0.01, ih + 0.036, 0.06, q(s * (iw / 2 + 0.02), 0, 0), 0.004)
    k.add('low', tube([V(xk, T + 0.01, 0.68), V(xk, T - 0.03, 0.66)], [0.07, 0.03], V(1, 0, 0)))
    k.slats(k.on(xk + 0.056, T - 0.068, 0.006), 0.1, 0.052, 4, 'dark').slats(k.on(xk - 0.056, T - 0.068, 0.006), 0.1, 0.052, 4, 'dark')
    k.round(k.on(xl - 0.075, T - 0.068, 0.004), 0.029, 'dark').round(k.on(xr + 0.075, T - 0.068, 0.004), 0.029, 'dark')
    k.pill('panel', 0.19, 0.13, 0.008, k.rise(xk, -0.405, 0.002), 0.01)
    for (const a of [-1, 0, 1]) k.knob(k.rise(xk + a * 0.058, -0.372, 0.007), 0.0175, 0.017)
    k.keys(k.rise(xk, -0.415, 0.006), 6, 2, 0.024, 0.012)
    k.bolts([-1, 1].flatMap(a => [-1, 1].map(b => [a * 0.088, b * 0.057])), k.rise(xk, -0.405, 0.006), 0.0035)
  },
  solvane(k) {
    const { M, S, A, T, xk, xl, xr, iw, ih, c, lite } = k, [w, h] = c.cl, [, aw, ah] = c.aux
    back(k, M, w, h, 'low').bezels('dark', 'sweep', M, w, h, 0.012, 0.003)
    k.hood('soft', { w: w + 0.05, h: h + 0.036, p: 0.85, lip: 0.012, z0: 0.668 })
    const zf = x => k.front(T - 0.03) - k.off(x)
const top = T + h + 0.036
    k.hose('soft', [V(0.2, T + 0.01, 0.665), V(0.12, top - 0.008, 0.668), V(-0.1, top, 0.666), V(-0.22, -0.084, 0.64), V(xk - 0.02, -0.071, 0.605), V(xk - 0.13, -0.095, 0.58), V(xk - 0.155, -0.18, 0.575), V(xk - 0.16, T - 0.09, zf(xk - 0.16) - 0.004)], 0.0145, V(0, 0, 1))
    k.box('soft', 0.23, 0.17, 0.04, A.clone().multiply(mat(0, -0.055, -0.07)), 0.015)
    k.pill('soft', aw + 0.03, ah + 0.026, 0.06, A.clone().multiply(mat(0, 0, -0.036)), 0.03)
    k.pill('gloss', aw + 0.008, ah + 0.006, 0.01, A.clone().multiply(mat(0, 0, -0.004)), 0.02).bezels('metal', 'trio', A, aw, ah, 0.014, 0.003)
    k.pill('panel', iw + 0.05, ih + 0.03, 0.02, S.clone().multiply(mat(0, 0, -0.018)), 0.016)
    back(k, S, iw, ih, 'dark')
    k.slats(k.on(xl - 0.09, T - 0.07, 0.004), 0.1, 0.045, 4, 'dark').slats(k.on(xr + 0.1, T - 0.07, 0.004), 0.12, 0.045, 4, 'dark').slats(k.on(-0.19, T - 0.07, 0.004), 0.06, 0.045, 4, 'dark')
    for (const a of [-1, 0, 1]) k.knob(k.rise(xk + a * 0.056, -0.394, 0.004), 0.017, 0.018)
    k.keys(k.rise(xk, -0.428, 0.004), 6, 1, 0.024, 0.014)
    k.line('glow', T - 0.1015, 0.0016, xr + 0.04, xk - 0.18)
    if (!lite) k.stitch(spline([V(-0.1, top + 0.015, 0.664), V(-0.22, -0.069, 0.638), V(xk - 0.02, -0.056, 0.603), V(xk - 0.13, -0.08, 0.578)], 8))
  },
  arvex(k) {
    const { M, S, A, T, xk, xl, xr, iw, ih, c } = k, [w, h] = c.cl, [, aw, ah] = c.aux
    k.pill('gloss', w + 0.006, h, 0.01, M.clone().multiply(mat(0, 0, -0.004)), 0.05).bezels('metal', 'five', M, w, h, 0.016, 0.003)
    k.hood('soft', { w: w + 0.05, h: h + 0.034, p: 0.78, lip: 0.0095, z0: 0.675 })
    k.lathe('soft', [[ah * 0.48 + 0.014, -0.05], [ah * 0.48 + 0.014, 0.004], [ah * 0.48 + 0.01, 0.012], [ah * 0.48 + 0.004, 0.012]], A).lathe('gloss', [[0, -0.001], [ah * 0.5, -0.001]], A).bezels('metal', 'solo', A, aw, ah, 0.014, 0.003)
    k.pill('hide', iw + 0.03, ih + 0.03, 0.03, S.clone().multiply(mat(0, 0, -0.022)), 0.01)
    back(k, S, iw, ih, 'metal')
    for (const x of [xl - 0.09, -0.165, xk - 0.2, xr + 0.09]) k.slats(k.on(x, T - 0.066, 0.004), x === -0.165 ? 0.07 : 0.11, 0.034, 3)
    k.knob(k.rise(xk - 0.05, -0.388, 0.004), 0.016, 0.016).knob(k.rise(xk + 0.05, -0.388, 0.004), 0.016, 0.016)
    k.toggles(k.rise(xk, -0.425, 0.004), 5, 0.024, false)
    k.stitch([V(xr + 0.08, T - 0.126, 0.639 - k.off(xr + 0.08)), V(xk - 0.13, T - 0.126, 0.639)])
  },
  grivex(k) {
    const { M, S, T, xk, xl, xr, iw, ih, c } = k, [w, h] = c.cl, q = (m, x, y, z) => m.clone().multiply(mat(x, y, z))
    const hex = (a, b) => [[-a / 2, -b / 2 + 0.03], [-a / 2 + 0.03, -b / 2], [a / 2 - 0.03, -b / 2], [a / 2, -b / 2 + 0.03], [a / 2, b / 2 - 0.02], [a / 2 - 0.02, b / 2], [-a / 2 + 0.02, b / 2], [-a / 2, b / 2 - 0.02]]
    k.pill('gloss', w + 0.01, h + 0.008, 0.01, q(M, 0, 0, -0.004), 0.008).plate('panel', hex(w + 0.07, h + 0.05), 0.03, q(M, 0, 0, -0.026), { r: 0.006 })
    k.frame('acc', w + 0.014, h + 0.012, 0.01, 0.0025, q(M, 0, 0, 0.002))
    k.hood('hide', { w: w + 0.08, h: h + 0.022, p: 0.45, lip: 0.009, z0: 0.69 })
    k.plate('panel', hex(iw + 0.05, ih + 0.06), 0.026, q(S, 0, -0.006, -0.024), { r: 0.006 })
    back(k, S, iw, ih, 'dark')
    k.keys(q(S, 0, -ih / 2 - 0.018, -0.009), 6, 1, 0.024, 0.01)
    for (const x of [-0.19, xk - 0.18, xl - 0.085, xr + 0.085]) k.round(k.on(x, T - 0.072, 0.004), 0.028, 'dark')
    k.plate('panel', hex(0.19, 0.1), 0.01, k.rise(xk, -0.395, 0.004), { r: 0.006 })
    k.toggles(k.rise(xk - 0.02, -0.378, 0.01), 5, 0.026)
    k.lathe('dark', [[0.02, 0], [0.019, 0.006], [0.015, 0.006]], k.rise(xk, -0.418, 0.008)).lathe('red', [[0.0145, 0], [0.0135, 0.009], [0, 0.0095]], k.rise(xk, -0.418, 0.008))
    k.bolts([[-0.08, -0.034], [0.08, -0.034], [-0.085, 0.036], [0.085, 0.036]], k.rise(xk, -0.395, 0.009), 0.0035)
    k.line('glow', T - 0.1175, 0.0016)
  },
  noctyra(k) {
    const { M, S, A, T, xk, xl, xr, iw, ih, c, lite } = k, [w, h] = c.cl, [, aw, ah] = c.aux, r = h * 0.485
    k.pill('gloss', w, h * 0.6, 0.01, M.clone().multiply(mat(0, 0, -0.004)), 0.03).disc('gloss', r + 0.004, 0.01, M.clone().multiply(mat(0, 0, -0.004)), lite ? 24 : 48)
    k.lathe('dark', [[r * 0.99, 0], [r + 0.001, 0.016]], M, 48).lathe('metal', [[r + 0.001, 0.015], [r + 0.003, 0.021], [r + 0.008, 0.022], [r + 0.012, 0.017], [r + 0.014, 0], [r + 0.012, -0.05]], M, lite ? 28 : 64)
    k.hood('soft', { w: w + 0.03, h: h * 0.72, p: 0.9, lip: 0.007, z0: 0.69, face: 0.735 })
    k.hood('panel', { w: 0.158, h: h + 0.018, p: 0.95, lip: 0.005, z0: 0.68, z1: 0.94, face: 0.7 })
    back(k, S, iw, ih, 'metal', 0.012)
    stalk(k, S, ih)
    k.pill('metal', aw + 0.018, ah + 0.018, 0.012, A.clone().multiply(mat(0, 0, -0.006)), 0.02).pill('gloss', aw + 0.006, ah + 0.006, 0.004, A.clone().multiply(mat(0, 0, 0.0008)), 0.016)
    k.bezels('metal', 'column', A, aw, ah, 0.01, 0.0015)
    for (const x of [xl - 0.09, xr + 0.09]) k.slats(k.on(x, T - 0.085, 0.004), 0.11, 0.03, 2)
    const C = [V(xk, T + 0.012, 0.8), V(xk, T + 0.004, 0.665 - k.off(xk)), V(xk, T - 0.08, 0.605 - k.off(xk)), V(xk, -0.438, 0.5), V(xk, -0.446, 0.3), V(xk, -0.43, -0.05), V(xk, -0.38, -0.3), V(xk, -0.2, -0.5), V(xk, 0.03, -0.56)]
    for (const s of [-1, 1]) {
      const p = C.map(v => v.clone().setX(xk + s * 0.066))
      k.hose('metal', p, [0.005, 0.008]).hose('glow', p.map(v => v.clone().add(V(s * 0.0065, 0.001, 0))), 0.0026, V(1, 0, 0), 6)
    }
    k.hose('glow', [V(xl - 0.02, T + 0.004, 0.68 - k.off(xl)), V(xl * 0.75, T + 0.004, 0.668), V(0.2, T + 0.003, 0.662)], 0.002, V(0, 1, 0), 6)
  }
}

export function interior(k) {
  const { c, lite } = k, x = k.xk, z = 0.32
  dash(k)
  console3(k)
  shell(k)
  MAKE[k.id](k)
  SHIFT[c.shift](k, x, z)
  const my = k.my, R = aim(k.mx, my, 0.5)
  k.pill(c.seatK === 'classic' || k.id === 'noctyra' ? 'metal' : 'gloss', 0.254, 0.078, 0.016, R.clone().multiply(mat(0, 0, -0.008)), c.seatK === 'slab' ? 0.006 : k.id === 'fizz' ? 0.038 : 0.02)
  k.rod('low', V(k.mx, my + 0.02, 0.51), V(k.mx, c.hy + 0.01, Math.min(0.5, c.hz)), 0.008)
  k.build(k.mats, k.root, !lite)
}

export function rimOf(k) {
  const { c, lite } = k, w = c.w, r = rho(w), g = girth(w), rad = PI / 180, step = lite ? 7 : 3.5
  const pt = (a, e = 1, z = 0) => V(Math.sin(a) * r(a) * e, Math.cos(a) * r(a) * e, z)
  const arc = (s, a, b, e = 1) => {
    const n = Math.max(3, Math.ceil((b - a) / step))
    k.add(s, tube(Array.from({ length: n }, (_, i) => pt(mix(a, b, i / (n - 1)) * rad)), t => g(mix(a, b, t) * rad) * e, V(0, 0, 1), lite ? 10 : 16))
  }
  const [a = 90, b = 90] = w.marks
  if (!w.marks.length) k.add('grip', tube(Array.from({ length: lite ? 48 : 96 }, (_, i, q) => pt(i / (lite ? 48 : 96) * PI * 2)), w.rr, V(0, 0, 1), lite ? 10 : 16, true))
  else {
    arc('grip', a, b)
    arc('grip', -b, -a)
    arc(w.cap, -a - 0.5, a + 0.5)
    arc(w.cap, b - 0.5, 360.5 - b)
    for (const q of [a, -a, b, -b]) arc(w.cap === 'grip' ? 'low' : 'metal', q - 0.6, q + 0.6, 1.03)
  }
  if (w.mark) arc('acc', -4, 4, 1.03)
  if (!lite) {
    const q = Array.from({ length: 121 }, (_, i) => {
      const t = i / 120 * PI * 2
      return pt(t, 1 - g(t) * 0.72 / r(t), -g(t) * 0.72)
    })
    k.stitch(q)
  }
  for (const [deg, w0, w1, d, s, hole] of w.spokes) {
    const A = deg * rad, e = r(A) - w.rr * 0.4, i = w.br * 0.55, m = mat(0, 0, 0.007, 0, 0, -A), y = t => mix(i, e, t), x = t => mix(w0, w1, Math.sin(t * PI / 2)) * (1 + 0.35 * Math.max(0, t - 0.8) * 5)
    const ys = [0, 0.3, 0.6, 0.85, 1], pts = [...ys.map(t => [-x(t), y(t)]), ...ys.toReversed().map(t => [x(t), y(t)])]
    const h0 = mix(Math.max(i, w.br * 1.12), e, 0.12), h1 = e - 0.022
    k.plate(s, pts, d, m, { r: 0.008, b: 0.0028, hr: 0.005, holes: hole && h1 - h0 > 0.02 && !(w.thumb && Math.abs(Math.abs(deg) - 90) < 15) ? [[[-w1 * 0.42, h0], [w1 * 0.42, h0], [w1 * 0.36, h1], [-w1 * 0.36, h1]]] : [] })
    if (s !== 'metal' && !lite) for (const q of [-1, 1]) k.stitch([V(q * w0 * 0.72, mix(i, e, 0.35), -d / 2 - 0.0006), V(q * w1 * 0.72, mix(i, e, 0.86), -d / 2 - 0.0006)], s === 'hide' ? 'acc' : 'metal', m)
  }
  if (w.thumb) for (const s of [1, -1]) {
    const X = w.br + 0.034, m = mat(s * X, w.thumb === 'wheel' ? 0 : -0.002, -0.002)
    if (w.thumb === 'round') {
      k.disc('gloss', 0.021, 0.01, m, 28).ring('metal', 0.021, 0.0016, m.clone().multiply(mat(0, 0, -0.005)), 28)
      for (const [p, q] of [[0, 0.012], [0, -0.012], [0.012, 0], [-0.012, 0]]) k.disc('dark', 0.0045, 0.003, m.clone().multiply(mat(p, q, -0.0055)), 12)
    } else if (w.thumb === 'wheel') {
      k.pill('gloss', 0.05, 0.05, 0.014, m, 0.008)
      k.add('metal', new $t(0.0085, 0.0085, 0.02, 18).rotateZ(PI / 2), m.clone().multiply(mat(0, 0, -0.007)))
    } else {
      k.pill('gloss', 0.056, 0.032, 0.012, m, 0.01)
      for (let i = 0; i < 6; i++) k.pill(w.thumb === 'race' ? ['red', 'glow', 'metal', 'acc', 'metal', 'glow'][s > 0 ? i : 5 - i] : 'dark', 0.014, 0.011, 0.004, m.clone().multiply(mat((i % 3 - 1) * 0.0165, i < 3 ? 0.0068 : -0.0068, -0.0065)), 0.0035)
    }
  }
  if (w.red) for (const s of [1, -1]) k.pill('red', 0.02, 0.012, 0.01, mat(s * (w.br + 0.02), 0.03, 0.002, 0, 0, s * 0.5), 0.004)
  const B = w.br, trap = [[-B, B * 0.62], [B, B * 0.62], [B * 0.82, -B * 0.72], [-B * 0.82, -B * 0.72]], block = [[-B, B * 0.5], [B, B * 0.5], [B, -B * 0.5], [-B, -B * 0.5]]
  const h = new Kit(k.own)
  if (w.boss === 'round') {
    k.lathe('low', [[B * 1.12, 0], [B * 1.16, 0.014], [B, 0.03], [0, 0.03]], mat(0, 0, -0.002))
    h.lathe('hide', [[0, 0.0145], [B * 0.55, 0.0138], [B * 0.86, 0.01], [B * 0.96, 0.002], [B * 0.96, -0.004]], mat(0, 0, 0, 0, PI)).ring('metal', B * 1.02, 0.0025, mat(0, 0, -0.003), 40)
  } else {
    const p = w.boss === 'soft' ? trap : block
    k.plate('low', p.map(q => q.map(v => v * 1.08)), 0.03, mat(0, 0, 0.016), { r: 0.018, b: 0.006 })
    h.plate('hide', p, 0.018, mat(0, 0, -0.0055), { r: 0.018, b: 0.006 })
    if (w.boss !== 'yoke') h.stitch([...p, p[0]].map(([x, y]) => V(x * 0.84, y * 0.8, -0.0148)))
  }
  for (const s of [1, -1]) h.add('acc', new ei(0.0035, 0.022, 0.002), mat(s * 0.0055, 0, -0.0152, 0, 0, s * -0.42))
  return h
}

export { Kit, Bag, V, mat, aim, tube, sheet, canvas }
