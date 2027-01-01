import { At, Fe, Ui, nt, ke, Ri, ct, Vi, kt, ve, Pe, ei, Mt, C } from './three.js'
import { SIGN } from './look.js'

const HX = 1200, HZ = 600, R = 450, HW = 18, AX = HX - R, AZ = HZ - R, ARC = R * Math.PI / 2
const C1 = AX * 2, C2 = C1 + ARC, C3 = C2 + AZ * 2, HALF = C3 + ARC
const GC = 28.25, RW = 9.75, FIL = 60, STEP = 8, PARTS = 16, SPANS = 104
export const LEN = HALF * 2, EDGE = 132.65, START = 15, SPRINT = 1400, TRAP = 1250, BOUND = [HX + 30, HZ + 30]
export const GATES = { e: GC, w: GC, n: -GC, s: GC, hw: RW }

const mod = (v, n) => (v % n + n) % n
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a))

export function at(s, d = 0) {
  s = mod(s, LEN)
  const f = s < HALF ? 1 : -1, u = s < HALF ? s : s - HALF
  let x, z, dx, dz
  if (u < C1) [x, z, dx, dz] = [u - AX, HZ, 1, 0]
  else if (u < C2) {
    const a = (u - C1) / R
    dx = Math.cos(a)
    dz = -Math.sin(a)
    x = AX - R * dz
    z = AZ + R * dx
  } else if (u < C3) [x, z, dx, dz] = [HX, AZ - (u - C2), 0, -1]
  else {
    const a = (u - C3) / R
    dx = -Math.sin(a)
    dz = -Math.cos(a)
    x = AX - R * dz
    z = R * dx - AZ
  }
  dx *= f
  dz *= f
  return { x: x * f - dz * d, z: z * f + dx * d, dx, dz, nx: -dz, nz: dx, r: Math.atan2(dx, dz) }
}

export function loc(x, z) {
  const qx = Math.abs(x) - AX, qz = Math.abs(z) - AZ, cr = qx > 0 && qz > 0, hz = !cr && qz > qx
  const f = (hz ? z : x) < 0 ? -1 : 1, mx = x * f, mz = z * f
  const s = cr ? mz > 0 ? C1 + R * Math.atan2(mx - AX, mz - AZ) : C3 + R * Math.atan2(-mz - AZ, mx - AX) : hz ? mx + AX : C2 + AZ - mz
  return { s: f < 0 ? s + HALF : s, d: cr ? Math.hypot(qx, qz) - R : Math.max(qx, qz) - R }
}

export const onRing = (x, z) => Math.abs(loc(x, z).d) < HW + 0.6

const RAMPS = [AX - GC, C2 + AZ - GC, HALF + AX - GC, HALF + C2 + AZ + GC].map(s => {
  const p = at(s, -HW)
  return { ...p, s, len: Math.abs(p.nx) > 0.5 ? HX - HW - EDGE + 0.05 : HZ - HW - EDGE + 0.05 }
})

const local = (r, x, z) => [-((x - r.x) * r.nx + (z - r.z) * r.nz), (x - r.x) * r.dx + (z - r.z) * r.dz]

export function wall(x, z) {
  if (Math.abs(x) < EDGE && Math.abs(z) < EDGE) return null
  const o = loc(x, z)
  if (Math.abs(o.d) <= HW) return null
  const p = at(o.s)
  if (o.d > 0) return { d: o.d - HW, nx: -p.nx, nz: -p.nz }
  for (const r of RAMPS) {
    const [t, v] = local(r, x, z), a = Math.abs(v), k = Math.sign(v) || 1
    if (t < -1 || t > r.len + 1 || a > RW + FIL + 0.4) continue
    if (t >= FIL) return a > RW ? { d: a - RW, nx: -r.dx * k, nz: -r.dz * k } : null
    const b = a - RW - FIL, c = t - FIL, h = Math.hypot(b, c) || 1
    return h < FIL ? { d: FIL - h, nx: r.dx * k * b / h - r.nx * c / h, nz: r.dz * k * b / h - r.nz * c / h } : null
  }
  return { d: -HW - o.d, nx: p.nx, nz: p.nz }
}

export function fence(v, dt) {
  if (Math.abs(v.x) < EDGE - 4 && Math.abs(v.z) < EDGE - 4 || Math.abs(loc(v.x, v.z).d) < HW - 3) return null
  const s = Math.sin(v.r), c = Math.cos(v.r)
  let m = null
  for (const [a, b] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    const px = v.x + a * v.hw * c + b * v.hl * s, pz = v.z - a * v.hw * s + b * v.hl * c, h = wall(px, pz)
    if (h && (!m || h.d > m.d)) m = Object.assign(h, { px, pz })
  }
  if (!m) return null
  v.x += m.nx * (m.d + 0.002)
  v.z += m.nz * (m.d + 0.002)
  const n = v.vx * m.nx + v.vz * m.nz
  m.v = Math.max(0, -n)
  if (n < 0) {
    const k = 1 - Math.min(0.2, -n * 0.006)
    v.vx = (v.vx - m.nx * n * 1.04) * k
    v.vz = (v.vz - m.nz * n * 1.04) * k
  }
  const sp = Math.hypot(v.vx, v.vz)
  if (sp > 4) {
    const q = Math.max(0, 1 - 5 * dt / sp)
    v.vx *= q
    v.vz *= q
    const a = wrap(Math.atan2(v.vx, v.vz) + (v.vf < 0 ? Math.PI : 0) - v.r)
    v.r = wrap(v.r + Math.max(-3 * dt, Math.min(3 * dt, a)))
    if (v.w * a < 0) v.w *= Math.max(0, 1 - 12 * dt)
  }
  return m
}

export class Track {
  constructor(t) {
    this.n = t ? 12 : 4
    this.cl = (t ? LEN : SPRINT) / this.n
    this.k = 1
    this.prog = 0
    this.miss = false
  }
  step(x, z) {
    const o = loc(x, z)
    if (this.k > this.n) return null
    let e = mod(o.s - START, LEN) - this.k * this.cl
    if (e > LEN / 2) e -= LEN
    if (e < -LEN / 2) e += LEN
    if (Math.abs(o.d) > HW + 0.6) return null
    this.prog = this.k * this.cl + Math.max(-this.cl * 1.5, Math.min(0, e))
    this.miss = e > this.cl / 2
    if (e < 0 || this.miss) return null
    this.k++
    return { over: e, done: this.k > this.n }
  }
}

export function ringMap(x, k, c) {
  const line = (w, col, f) => {
    x.strokeStyle = col
    x.lineWidth = w
    x.beginPath()
    f()
    x.stroke()
  }
  const loop = () => {
    for (let i = 0; i <= 200; i++) {
      const p = at(i / 200 * LEN)
      x[i ? 'lineTo' : 'moveTo'](...c(p.x, p.z))
    }
  }
  const ramps = () => {
    for (const r of RAMPS) {
      x.moveTo(...c(r.x + r.nx * HW, r.z + r.nz * HW))
      x.lineTo(...c(r.x - r.nx * r.len, r.z - r.nz * r.len))
    }
  }
  line(Math.max(3, RW * 2 * k), '#7d8792', ramps)
  line(Math.max(4.5, HW * 2 * k), '#c3cad1', loop)
  const [a, b] = c(EDGE, EDGE), [d, e] = c(-EDGE, -EDGE)
  x.fillStyle = '#2f343d'
  x.fillRect(a, b, d - a, e - b)
}

export const clearOf = (x, z, m) => {
  if (Math.abs(loc(x, z).d) < HW + m) return false
  return !RAMPS.some(r => {
    const [t, v] = local(r, x, z)
    return t > -m && t < r.len + m && Math.abs(v) < (t < FIL ? RW + FIL : RW) + m
  })
}

export const atGate = (x, z) => RAMPS.some(r => {
  const [t, v] = local(r, x, z)
  return Math.abs(t - r.len) < 6 && Math.abs(v) < RW + 1.5
})

const raw = () => ({ pos: [], nor: [], uv: [], idx: [] })

function quad(g, p, n, uv) {
  const k = g.pos.length / 3, [a, b, c] = p
  const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]
  const s = (uy * vz - uz * vy) * n[0][0] + (uz * vx - ux * vz) * n[0][1] + (ux * vy - uy * vx) * n[0][2]
  for (let i = 0; i < 4; i++) {
    g.pos.push(...p[i])
    g.nor.push(...n[i])
    if (uv) g.uv.push(...uv[i])
  }
  g.idx.push(...s < 0 ? [k, k + 2, k + 1, k, k + 3, k + 2] : [k, k + 1, k + 2, k, k + 2, k + 3])
}

function sweep(g, pts, prof) {
  for (let i = 1; i < pts.length; i++) for (let j = 1; j < prof.length; j++) {
    const a = pts[i - 1], b = pts[i], [o0, y0] = prof[j - 1], [o1, y1] = prof[j], l = Math.hypot(o1 - o0, y1 - y0), no = (y0 - y1) / l, ny = (o1 - o0) / l
    const v = (p, o, y) => [p.x + p.nx * o, y, p.z + p.nz * o], na = [a.nx * no, ny, a.nz * no], nb = [b.nx * no, ny, b.nz * no]
    quad(g, [v(a, o0, y0), v(b, o0, y0), v(b, o1, y1), v(a, o1, y1)], [na, nb, nb, na])
  }
}

function put(g, geo, m) {
  const p = geo.attributes.position.array, n = geo.attributes.normal.array, k = g.pos.length / 3, v = new C()
  for (let i = 0; i < p.length; i += 3) {
    v.set(p[i], p[i + 1], p[i + 2])
    if (m) v.applyMatrix4(m)
    g.pos.push(v.x, v.y, v.z)
    v.set(n[i], n[i + 1], n[i + 2])
    if (m) v.transformDirection(m)
    g.nor.push(v.x, v.y, v.z)
  }
  for (const i of geo.index.array) g.idx.push(k + i)
  geo.dispose()
}

function build(g) {
  const b = new nt()
  b.setAttribute('position', new ke(g.pos, 3))
  b.setAttribute('normal', new ke(g.nor, 3))
  if (g.uv.length) b.setAttribute('uv', new ke(g.uv, 2))
  b.setIndex(g.idx)
  return b
}

const line = (a, b, d) => {
  const n = Math.max(1, Math.ceil((b - a) / STEP))
  return Array.from({ length: n + 1 }, (_, i) => at(a + (b - a) * i / n, d))
}
const flip = p => ({ ...p, nx: -p.nx, nz: -p.nz })
const side = (r, k) => {
  const out = [], nx = r.dx * k, nz = r.dz * k
  for (const t of [r.len, (r.len + FIL) / 2]) out.push({ x: r.x - r.nx * t + nx * RW, z: r.z - r.nz * t + nz * RW, nx, nz })
  for (let i = 0; i <= 16; i++) {
    const a = i / 16 * Math.PI / 2, c = Math.cos(a), s = Math.sin(a), ox = nx * c - r.nx * s, oz = nz * c - r.nz * s
    out.push({ x: r.x - r.nx * FIL + nx * (RW + FIL) - ox * FIL, z: r.z - r.nz * FIL + nz * (RW + FIL) - oz * FIL, nx: ox, nz: oz })
  }
  return out
}

const BODY = [[0, 0], [0, 0.35], [0.12, 0.95], [0.5, 0.95], [0.62, 0], [0.62, -1.6]]
const GLOW = [[0.036, 0.58], [0.06, 0.7]]
const KEEL = [[0.64, -0.55], [0.64, -0.7]]
const TEXT = ['START', 'FINISH', '500 M', '400 M', '300 M', '200 M', '100 M', '2 KM', '1 KM']

function atlas() {
  const c = document.createElement('canvas'), x = c.getContext('2d')
  c.width = 1024
  c.height = 1024
  x.textAlign = 'center'
  x.textBaseline = 'middle'
  x.fontStretch = 'expanded'
  TEXT.forEach((t, i) => {
    const big = i < 2, w = big ? 1024 : 512, px = big ? 0 : (i % 2) * 512, y = big ? i * 128 : 256 + (i - 2 >> 1) * 128
    x.fillStyle = SIGN.ink
    x.fillRect(px, y, w, 128)
    x.fillStyle = i === 0 ? SIGN.green : i === 1 ? SIGN.red : SIGN.ember
    x.fillRect(px, y, w, 7)
    x.fillRect(px, y + 121, w, 7)
    if (big) for (const s of [-1, 1]) for (let j = 0; j < 5; j++) {
      const m = 512 + s * (320 + j * 42)
      x.beginPath()
      x.moveTo(m, y + 28)
      x.lineTo(m + 24, y + 28)
      x.lineTo(m + 24 - s * 18, y + 100)
      x.lineTo(m - s * 18, y + 100)
      x.fill()
    }
    x.fillStyle = SIGN.white
    x.font = '700 88px Saira, sans-serif'
    x.fillText(t, px + w / 2, y + 69, w * 0.86)
  })
  const t = new Vi(c)
  t.colorSpace = kt
  t.anisotropy = 8
  return t
}

const cell = i => {
  const big = i < 2, u = big ? 0 : (i % 2) * 0.5, w = big ? 1 : 0.5, v = 1 - (big ? i : 2 + (i - 2 >> 1)) / 8
  return [[u, v - 0.125], [u + w, v - 0.125], [u + w, v], [u, v]]
}

function panel(g, p, y, w, h, uv, back) {
  const k = back ? -1 : 1, rx = p.nx * k, rz = p.nz * k, fx = -p.dx * k, fz = -p.dz * k, n = [fx, 0, fz]
  const v = (e, f) => [p.x + rx * e * w / 2 + fx * 0.3, y + f * h / 2, p.z + rz * e * w / 2 + fz * 0.3]
  quad(g, [v(-1, -1), v(1, -1), v(1, 1), v(-1, 1)], [n, n, n, n], uv)
}

const TINT = { neon: [0x2b3136, 0x101315, 2.6, 700], sky: [0xc8c6c2, 0x2a2e34, 1.5, 3200], orbit: [0xa6adb5, 0x1a1d21, 2.4, 3200] }

export class Ring {
  constructor(theme, floor) {
    const [frame, dark, glow, reach] = TINT[theme.id] || TINT.sky
    this.group = new At()
    this.reach = this.base = reach
    this.parts = []
    const lit = (c, k = glow) => new ct({ color: new ve(c).multiplyScalar(k) })
    const body = new Ri({ color: frame, roughness: 0.5, metalness: 0.15 }), steel = new Ri({ color: dark, roughness: 0.45, metalness: 0.45 })
    const ember = lit(SIGN.ember), white = lit(SIGN.white), amber = lit(SIGN.yellow)
    const mesh = (g, m, shadow, flat) => {
      const q = new Fe(build(g), m)
      q.castShadow = !!shadow
      q.receiveShadow = !!shadow || !!flat
      if (flat) q.layers.set(1)
      this.group.add(q)
      return q
    }
    const part = q => {
      q.computeBoundingSphere ? q.computeBoundingSphere() : q.geometry.computeBoundingSphere()
      const b = q.boundingSphere || q.geometry.boundingSphere
      this.parts.push({ q, x: b.center.x, z: b.center.z, r: b.radius })
    }

    const road = raw(), full = line(0, LEN, 0)
    sweep(road, full, [[-HW - 0.3, 0], [HW + 0.3, 0]])
    for (const r of RAMPS) {
      const up = [0, 1, 0], row = t => {
        const w = 0.3 + (t < FIL ? RW + FIL - Math.sqrt(Math.max(0, FIL * FIL - (FIL - t) ** 2)) : RW)
        return [-w, w].map(v => [r.x - r.nx * t + r.dx * v, 0, r.z - r.nz * t + r.dz * v])
      }
      const ts = [0.3, 0.8, 1.6, 3, 5, 8, 12, 17, 23, 30, 38, 48, FIL, (FIL + r.len) / 2, r.len - 2.75]
      for (let i = 1; i < ts.length; i++) {
        const [a, b] = row(ts[i - 1]), [c, d] = row(ts[i])
        quad(road, [a, b, d, c], [up, up, up, up])
      }
    }
    this.floor = mesh(road, floor, false, true)

    const walls = Array.from({ length: PARTS }, (_, i) => line(LEN * i / PARTS, LEN * (i + 1) / PARTS, HW))
    RAMPS.forEach((r, i) => {
      const n = RAMPS[(i + 1) % 4], m = RW + FIL, end = n.s < r.s ? n.s + LEN : n.s
      const a = r.s + m, z = end - m, c = Math.ceil((z - a) / 400)
      walls.push(side(r, 1), side(n, -1).reverse())
      for (let j = 0; j < c; j++) walls.push(line(a + (z - a) * j / c, a + (z - a) * (j + 1) / c, -HW).map(flip))
    })
    for (const w of walls) {
      const b = raw(), e = raw()
      sweep(b, w, BODY)
      sweep(e, w, GLOW)
      sweep(e, w, KEEL)
      part(mesh(b, body, true))
      part(mesh(e, ember))
    }

    const M = new Pe(), S = new Pe(), open = s => RAMPS.some(r => Math.abs(mod(s - r.s + LEN / 2, LEN) - LEN / 2) < RW + FIL + 2)
    const inst = (g, m, list, shadow) => {
      const geo = build(g), sets = Array.from({ length: PARTS }, () => [])
      for (const o of list) sets[Math.min(PARTS - 1, Math.floor(mod(o.s, LEN) / LEN * PARTS))].push(o)
      for (const set of sets) if (set.length) {
        const q = new Ui(geo, m, set.length)
        set.forEach((o, i) => {
          M.makeRotationY(o.p.r + (o.a || 0)).setPosition(o.p.x, o.y || 0, o.p.z)
          if (o.k) M.multiply(S.makeScale(...o.k))
          q.setMatrixAt(i, M)
        })
        q.castShadow = q.receiveShadow = !!shadow
        this.group.add(q)
        part(q)
      }
    }
    const box = (g, x, y, z, w, h, d) => put(g, new ei(w, h, d), new Pe().makeTranslation(x, y, z))

    const spots = []
    for (let i = 0; i < SPANS; i++) {
      const s = LEN * i / SPANS
      if (!open(s) && ![START, START + SPRINT, TRAP].some(v => Math.abs(s - v) < 14)) spots.push({ s, p: at(s) })
    }
    const gs = raw(), gl = raw(), ge = raw()
    for (const k of [-1, 1]) {
      box(gs, k * 19.5, 3, 0, 0.5, 9.2, 0.8)
      box(ge, k * 19.22, 3.6, 0, 0.06, 5.6, 0.16)
    }
    box(gs, 0, 7.8, 0, 39.5, 0.5, 0.9)
    for (const k of [-13.5, -4.5, 4.5, 13.5]) box(gl, k, 7.5, 0, 6.4, 0.1, 0.36)
    inst(gs, steel, spots, true)
    inst(gl, white, spots)
    inst(ge, ember, spots)

    const ticks = [], chev = []
    for (let i = 0; i < 416; i++) {
      const s = LEN * i / 416
      ticks.push({ s, p: at(s, HW + 0.31) })
      if (!open(s)) ticks.push({ s, p: at(s, -HW - 0.31) })
    }
    const tk = raw()
    box(tk, 0, 1.12, 0, 0.12, 0.34, 0.5)
    inst(tk, white, ticks)
    for (const a of [C1, C3, HALF + C1, HALF + C3]) for (let i = 0; i < 44; i++) {
      const s = a + ARC * (i + 0.5) / 44
      chev.push({ s, p: at(s, HW + 1), a: -Math.PI / 2, y: 2.1 })
    }
    const cv = raw(), cb = raw()
    for (const z of [0, 1]) {
      const X = o => -0.7 + z * 1.1 + o, n = [0, 0, -1], q = (a, b, c, d) => quad(cv, [a, b, c, d].map(([x, y]) => [X(x), y, -0.08]), [n, n, n, n])
      q([-0.35, 0.7], [0.1, 0.7], [0.55, 0], [0.1, 0])
      q([0.1, 0], [0.55, 0], [0.1, -0.7], [-0.35, -0.7])
    }
    box(cb, 0, 0, 0, 3, 1.9, 0.12)
    box(cb, 0, -1.6, 0, 0.16, 1.9, 0.12)
    inst(cv, amber, chev)
    inst(cb, steel, chev, true)

    const masts = [], tw = raw(), te = raw()
    for (let i = 0; i < 150; i++) {
      const s = LEN * (i + 0.5) / 150, k = (i * 0.618034 + 0.2) % 1, j = (i * 0.414214 + 0.6) % 1, p = at(s, i % 3 ? 62 + k * 95 : -62 - k * 70)
      if (clearOf(p.x, p.z, 16)) masts.push({ s, p, k: [8 + j * 9, 95 + k * 85, 8 + k * 8], y: -55 })
    }
    const poles = [], pg = raw(), pe = raw()
    for (let i = 0; i < SPANS * 2; i++) {
      const s = LEN * (i + 0.5) / SPANS / 2
      if ([START, START + SPRINT, TRAP].some(v => Math.abs(s - v) < 10)) continue
      poles.push({ s, p: at(s, HW + 0.9) })
      if (!open(s)) poles.push({ s, p: at(s, -HW - 0.9), a: Math.PI })
    }
    for (const r of RAMPS) for (let t = FIL + 20, q = Math.atan2(r.nx, r.nz), g = Math.cos(q) * r.dx - Math.sin(q) * r.dz; t < r.len - 15; t += 32) for (const k of [-1, 1]) {
      poles.push({ s: r.s, p: { x: r.x - r.nx * t + r.dx * k * (RW + 0.9), z: r.z - r.nz * t + r.dz * k * (RW + 0.9), r: q + (g * k > 0 ? Math.PI : 0) } })
    }
    box(pg, 0, 2.2, 0, 0.16, 7.6, 0.16)
    box(pg, 0.75, 6, 0, 1.6, 0.1, 0.2)
    box(pe, 0.95, 5.92, 0, 1.2, 0.05, 0.16)
    box(pe, 0.1, 2.6, 0, 0.04, 2.6, 0.06)
    inst(pg, steel, poles)
    inst(pe, white, poles)
    box(tw, 0, 0.5, 0, 1, 1, 1)
    for (const k of [-0.46, 0.46]) for (const z of [-0.505, 0.505]) box(te, k, 0.5, z, 0.03, 0.98, 0.01)
    box(te, 0.505, 0.5, 0, 0.01, 0.98, 0.03)
    for (const y of [0.72, 0.86, 0.995]) box(te, 0, y, 0, 1.02, 0.004, 1.02)
    inst(tw, steel, masts)
    inst(te, ember, masts)

    const arch = raw(), lamp = { a: raw(), b: raw(), c: raw() }, text = raw(), show = raw(), post = raw()
    const portal = (s, e, h) => {
      const p = at(s), m = new Pe().makeRotationY(p.r).setPosition(p.x, 0, p.z), b = (g, x, y, z, w, u, d) => put(g, new ei(w, u, d), m.clone().multiply(new Pe().makeTranslation(x, y, z)))
      for (const k of [-1, 1]) {
        b(arch, k * 19.9, h / 2 - 0.8, 0, 1.2, h + 1.6, 1.6)
        b(e, k * 19.27, h / 2, 0, 0.08, h - 1, 0.5)
      }
      b(arch, 0, h, 0, 41, 0.9, 1.6)
      b(e, 0, h - 0.5, 0, 38, 0.1, 0.5)
      return p
    }
    const a = portal(START, lamp.a, 7.4), f = portal(START + SPRINT, lamp.b, 7.4), t = portal(TRAP, lamp.c, 7)
    for (const [p, i] of [[a, 0], [f, 1]]) {
      panel(text, p, 9.2, 20, 2.5, cell(i))
      panel(text, p, 9.2, 20, 2.5, cell(i), true)
    }
    panel(show, t, 9.8, 18, 4.5, [[0, 0], [1, 0], [1, 1], [0, 1]])
    for (const [s, i] of [[500, 2], [400, 3], [300, 4], [200, 5], [100, 6]].map(([m, c]) => [START + SPRINT - m, c]).concat([[START + LEN - 2000, 7], [START + LEN - 1000, 8]])) {
      const p = at(s, HW + 4.6)
      panel(text, p, 4.6, 6, 1.5, cell(i))
      put(post, new ei(0.24, 7, 0.24), new Pe().makeTranslation(p.x, 1.9, p.z))
    }
    mesh(arch, steel, true)
    mesh(post, steel)
    mesh(lamp.a, lit(SIGN.green))
    mesh(lamp.b, lit(SIGN.red))
    mesh(lamp.c, amber)
    const k = theme.id === 'sky' ? 1.3 : 2
    this.map = atlas()
    mesh(text, new ct({ map: this.map, color: new ve(k, k, k) }))
    this.cv = document.createElement('canvas')
    this.cv.width = 1024
    this.cv.height = 256
    this.tex = new Vi(this.cv)
    this.tex.colorSpace = kt
    this.tex.anisotropy = 8
    mesh(show, new ct({ map: this.tex, color: new ve(k, k, k) }))

    const grid = raw(), up = [0, 1, 0]
    for (let i = 0; i < 8; i++) for (const [x, z, w, l] of [[0, 2.6, 3, 0.14], [-1.5, 1.6, 0.14, 2], [1.5, 1.6, 0.14, 2]]) {
      const p = slot(i), v = (e, g) => [p.x + p.nx * (x + e * w / 2) + p.dx * (z + g * l / 2), 0.008, p.z + p.nz * (x + e * w / 2) + p.dz * (z + g * l / 2)]
      quad(grid, [v(-1, -1), v(1, -1), v(1, 1), v(-1, 1)], [up, up, up, up])
    }
    mesh(grid, new Ri({ color: 0xf0ede8, roughness: 0.6, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), false, true)
    this.board('', null, [])
  }
  board(title, last, list) {
    const x = this.cv.getContext('2d')
    x.fillStyle = SIGN.ink
    x.fillRect(0, 0, 1024, 256)
    x.fillStyle = SIGN.yellow
    x.fillRect(0, 0, 1024, 8)
    x.fillRect(0, 248, 1024, 8)
    x.fontStretch = 'expanded'
    x.textBaseline = 'middle'
    x.textAlign = 'left'
    x.font = '600 34px Saira, sans-serif'
    x.fillText(last ? last.n : title, 40, 48, 480)
    x.fillStyle = SIGN.white
    x.font = '700 150px Saira, sans-serif'
    x.fillText(last ? String(Math.round(last.v)) : '---', 34, 158, 350)
    x.font = '600 44px Saira, sans-serif'
    x.fillText('km/h', 396, 194, 130)
    list.slice(0, 3).forEach((o, i) => {
      x.fillStyle = i ? SIGN.white : SIGN.yellow
      x.font = '600 46px Saira, sans-serif'
      x.textAlign = 'left'
      x.fillText(`${i + 1}  ${o.n}`, 570, 58 + i * 70, 290)
      x.textAlign = 'right'
      x.fillText(String(Math.round(o.v)), 990, 58 + i * 70, 110)
    })
    this.tex.needsUpdate = true
  }
  cull(x, z) {
    for (const p of this.parts) p.q.visible = Math.hypot(p.x - x, p.z - z) - p.r < this.reach
  }
  dispose() {
    this.map.dispose()
    this.tex.dispose()
  }
}

export const slot = i => at(START - 6, ([3, 4, 2, 5, 1, 6, 0, 7][i % 8] - 3.5) * 4.2)

const F = v => v.toFixed(4)

export const RINGFLOOR = `vec2 p=vWP.xz,rq=abs(p)-vec2(${F(AX)},${F(AZ)});float fwm=max(fwidth(p.x),fwidth(p.y));
#define LN(d,w) (1.-smoothstep((w),(w)+fwm*1.1,abs(d)))
#define BT(v,l,h) (smoothstep((l)-fwm*.6,(l)+fwm*.6,v)*(1.-smoothstep((h)-fwm*.6,(h)+fwm*.6,v)))
#define DS(v,l,k) (smoothstep(0.,fwm/(l)+.001,fract((v)/(l)))*(1.-smoothstep((k),(k)+fwm/(l)+.001,fract((v)/(l)))))
float rd=length(max(rq,0.))+min(max(rq.x,rq.y),0.)-${F(R)};
bool cr=rq.x>0.&&rq.y>0.,hz=!cr&&rq.y>rq.x;float sf=(hz?p.y:p.x)<0.?-1.:1.;vec2 mp=p*sf;
float run=cr?(mp.y>0.?${F(C1)}+${F(R)}*atan(mp.x-${F(AX)},mp.y-${F(AZ)}):${F(C3)}+${F(R)}*atan(-mp.y-${F(AZ)},mp.x-${F(AX)})):hz?mp.x+${F(AX)}:${F(C2 + AZ)}-mp.y;
bool onr=rd>-18.;bool ew=abs(p.x)>134.9;
float rt=ew?${F(HX - HW)}-abs(p.x):${F(HZ - HW)}-abs(p.y),lat=ew?p.y-28.25:p.y>0.?p.x+28.25:p.x-28.25;
float ed=rt<60.?length(vec2(60.-rt,max(69.75-abs(lat),0.)))-60.:9.75-abs(lat);
bool mo=!cr&&(hz?abs(p.x+sign(p.y)*28.25):abs(p.y-28.25))<69.75;
float gr=n0.a*.55+n1.a*.45;
vec3 base=mix(vec3(.030,.031,.034),vec3(.058,.059,.062),gr)*(.72+.56*fract(sin(dot(floor(p*34.),vec2(12.98,78.23)))*43758.5)*(1.-smoothstep(.01,.05,fwm))+.14);
base*=onr?1.-.2*smoothstep(1.3,.0,abs(abs(abs(abs(rd)-9.)-4.5)-.85)):1.-.2*smoothstep(1.2,0.,abs(abs(lat)-4.8));
base=mix(base,base*.72,smoothstep(.62,.66,n2.a)*.7);
float mk=0.,gl=0.;
if(onr){
mk=max(LN(rd,.09),LN(abs(rd)-9.,.09))*DS(run,18.,.36);
mk=max(mk,LN(17.1-rd,.11));mk=max(mk,LN(rd+17.1,.11)*(mo?DS(run,4.,.5):1.));
gl=LN(17.72-rd,.05)+(mo?0.:LN(rd+17.72,.05));
if(cr){float cb=BT(rd,14.6,16.6)*DS(run-rd*1.2,5.,.5);base=mix(base,vec3(.85,.16,.05),cb*.85);}
if(p.y>${F(HZ - 40)}){for(int i=0;i<2;i++){float cx=p.x+(i==0?${F(AX - START)}:${F(AX - START - SPRINT)});mk=max(mk,BT(cx,0.,2.4)*mix(.5,step(.25,fract((floor(cx/1.2)+floor(p.y/1.2))*.5)),1.-smoothstep(.4,1.2,fwm)));}}
}else{
mk=max(LN(lat,.08)*DS(rt,9.,.4)*step(20.,rt),LN(ed-.9,.1));gl=LN(ed-.28,.05);}
mk*=.68+.32*smoothstep(.25,.5,n0.a+n1.a*.4);
base=mix(base,vec3(.68,.68,.66),mk*.92);
float pud=smoothstep(.0,.13,n2.b+.16*(n1.a-.5)-(1.06-uWet*.5));
float damp=uWet*(.35+.65*smoothstep(.3,.6,n2.b));
base*=mix(1.,.6,damp*.8)*mix(1.,.55,pud);
float rgh=mix(.56+.2*n0.a,.5,mk*.5);rgh=mix(min(rgh+.2*(1.-uWet),.85),.28,damp*.7);rgh=mix(rgh,.04,pud);
nrm=mix((n0.xy-.5)*(1.-damp*.45),vec2(0.),pud);
vec2 rp=vec2(0.);
if(uRain>0.)for(int i=0;i<2;i++){float sc=i==0?2.3:3.7;vec2 g2=vWP.xz*sc+float(i)*7.3;vec2 id=floor(g2);vec2 f=fract(g2)-.5;
float h2=fract(sin(dot(id,vec2(12.98,78.23)))*43758.5);float tt=fract(uTime*(1.1+h2*.5)+h2);
vec2 o=f-(vec2(h2,fract(h2*17.))-.5)*.4;float dd=length(o);float w=sin((dd-tt*.45)*62.)*smoothstep(.08,.0,abs(dd-tt*.45))*(1.-tt);
rp+=o/max(dd,.001)*w;}
nrm+=rp*.055*uRain*(.35+.65*pud);
float pl=onr?abs(fract((run+(sf<0.?${F(HALF)}:0.))/${F(LEN / SPANS)}+.5)-.5)*${F(LEN / SPANS)}/12.:9.;
vec3 emi=vec3(2.4,.5,.16)*gl+base*vec3(1.,.97,.9)*1.5*exp(-pl*pl);
float met=0.;`
