import { readFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { deflateRawSync } from 'node:zlib'
import * as T from 'three'
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js'
import { MeshoptSimplifier as MS } from 'three/examples/jsm/libs/meshopt_simplifier.module.js'

const LIST = [
  ['fizz', 3, 4.05], ['dorsan', 7, 5.15], ['velmar', 10, 4.8], ['brontek', 1, 4.95], ['obelon', 9, 5.2],
  ['tarkon', 8, 4.75], ['solvane', 6, 4.6], ['arvex', 4, 4.5], ['grivex', 5, 4.75], ['noctyra', 2, 4.6]
]
const SLOT = {
  Body: 'paint', 'Body.01': 'black', Screens: 'black', Grill: 'grill', Glass: 'lens', Light: 'lampF', 'Front light': 'lampF', 'Red light': 'lampR', 'Back light': 'lampR', 'Orage light': 'lampR',
  Wheels: 'metal', Tyre: 'tire', Carbon: 'carbon', Exhaust: 'pipe'
}
const LO = 2200, Q = 6000, DROP = 0.02
const blobs = [], tex = {}
globalThis.window = globalThis
globalThis.Blob = class { constructor(p) { this.b = Buffer.from(p[0]) } }
URL.createObjectURL = b => String(blobs.push(b.b) - 1)
T.TextureLoader.prototype.load = u => Object.assign(new T.Texture(), { userData: { u } })
console.warn = () => {}
await MS.ready

const r3 = v => +v.toFixed(3), lim = (v, a, b) => Math.min(b, Math.max(a, v))
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const box = ps => [0, 1, 2].map(k => ps.reduce((b, p) => [Math.min(b[0], p[k]), Math.max(b[1], p[k])], [1e9, -1e9]))

function read(n) {
  blobs.length = 0
  const b = readFileSync(`source/Car ${n}.fbx`), g = new FBXLoader().parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), ''), out = []
  g.updateMatrixWorld(true)
  g.traverse(o => {
    if (!o.isMesh) return
    const q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry, a = q.attributes, ms = [o.material].flat(), nm = new T.Matrix3().getNormalMatrix(o.matrixWorld)
    const gs = o.geometry.groups.length ? o.geometry.groups : [{ start: 0, count: a.position.count, materialIndex: 0 }]
    for (const { start, count, materialIndex } of gs) {
      const m = ms[materialIndex]
      if (m.name === 'Carbon') Object.assign(tex, { carbon: blobs[+m.map.userData.u], weave: blobs[+m.normalMap.userData.u] })
      if (m.name === 'Grill') tex.grill = blobs[+m.map.userData.u]
      for (let i = start; i < start + count; i += 3) {
        const k = [i, i + 1, i + 2]
        out.push({
          mesh: o.name, mat: m.name, slot: SLOT[m.name],
          p: k.map(j => new T.Vector3().fromBufferAttribute(a.position, j).applyMatrix4(o.matrixWorld).multiplyScalar(0.01).toArray()),
          n: k.map(j => new T.Vector3().fromBufferAttribute(a.normal, j).applyMatrix3(nm).normalize().toArray()),
          t: k.map(j => a.uv ? [a.uv.getX(j), a.uv.getY(j)] : [0, 0])
        })
      }
    }
  })
  return out
}

function parts(tris) {
  const up = tris.map((_, i) => i), at = new Map(), root = i => up[i] === i ? i : up[i] = root(up[i])
  tris.forEach((t, i) => t.p.forEach(p => {
    const k = p.map(v => Math.round(v * 2000)).join()
    at.has(k) ? up[root(i)] = root(at.get(k)) : at.set(k, i)
  }))
  const m = new Map()
  tris.forEach((t, i) => m.set(root(i), [...m.get(root(i)) || [], t]))
  return [...m.values()]
}

function hit(tris, o, d, best = 1e9) {
  let got = null
  const ax = d.findIndex(Boolean), i = (ax + 1) % 3, j = (ax + 2) % 3
  for (const t of tris) {
    const [a, b, c] = t.p
    if (Math.min(a[i], b[i], c[i]) > o[i] || Math.max(a[i], b[i], c[i]) < o[i] || Math.min(a[j], b[j], c[j]) > o[j] || Math.max(a[j], b[j], c[j]) < o[j]) continue
    const e = sub(b, a), f = sub(c, a), h = cross(d, f), k = dot(e, h)
    if (Math.abs(k) < 1e-9) continue
    const s = sub(o, a), u = dot(s, h) / k
    if (u < 0 || u > 1) continue
    const q = cross(s, e), v = dot(d, q) / k, l = dot(f, q) / k
    if (v < 0 || u + v > 1 || l < 0 || l >= best) continue
    best = l
    got = { l, t }
  }
  return got
}

function mesh(tris, uv) {
  const at = new Map(), pos = [], nor = [], tx = [], idx = []
  for (const t of tris) {
    const id = [0, 1, 2].map(i => {
      const v = [...t.p[i].map(x => Math.round(x * Q)), ...t.n[i].map(x => Math.round(x * 30)), ...uv ? t.t[i].map(x => Math.round(x * 2048)) : []], k = v.join()
      if (!at.has(k)) {
        at.set(k, at.size)
        pos.push(...v.slice(0, 3).map(x => x / Q))
        nor.push(...t.n[i])
        tx.push(...t.t[i])
      }
      return at.get(k)
    })
    if (id[0] !== id[1] && id[1] !== id[2] && id[0] !== id[2]) idx.push(...id)
  }
  return { pos, nor, tx, idx }
}

function thin(m, count, err) {
  if (m.idx.length < 24) return m
  const [idx] = MS.simplifyWithAttributes(new Uint32Array(m.idx), new Float32Array(m.pos), 3, new Float32Array(m.nor), 3, [0.25, 0.25, 0.25], null, Math.min(m.idx.length, Math.max(12, Math.ceil(count) * 3)), err / MS.getScale(new Float32Array(m.pos), 3), [])
  return { ...m, idx: [...idx] }
}

const bytes = []
function pack(m, uv) {
  const map = new Map(), idx = m.idx.map(i => (map.has(i) || map.set(i, map.size), map.get(i))), vs = [...map.keys()]
  const plane = (a, wide) => {
    const z = a.map(v => v < 0 ? -2 * v - 1 : 2 * v)
    for (const v of z) bytes.push(v & 255)
    if (wide) for (const v of z) bytes.push(v >> 8)
  }
  const col = (src, n, k, mul, wide) => {
    let last = 0
    plane(vs.map(v => {
      const x = Math.round(src[v * n + k] * mul), d = x - last
      last = x
      return d
    }), wide)
  }
  for (const k of [0, 1, 2]) col(m.pos, 3, k, Q, true)
  for (const k of [0, 1, 2]) col(m.nor, 3, k, 63, false)
  if (uv) for (const k of [0, 1]) col(m.tx, 2, k, 2048, true)
  let top = 0
  plane(idx.map(i => {
    const d = top - i
    if (i === top) top++
    return d
  }), true)
  return [vs.length, idx.length]
}

const cars = {}
for (const [id, file, len] of LIST) {
  const raw = read(file), wheel = t => /wheel/i.test(t.mesh), b0 = box(raw.filter(t => !wheel(t) && !/mirror/i.test(t.mesh)).flatMap(t => t.p))
  const s = len / (b0[2][1] - b0[2][0]), ox = (b0[0][0] + b0[0][1]) / 2, oz = (b0[2][0] + b0[2][1]) / 2
  for (const t of raw) t.p = t.p.map(([x, y, z]) => [(x - ox) * s, y * s, (z - oz) * s])
  const axle = front => {
    const w = raw.filter(t => wheel(t) && t.p[0][0] > 0 === true && t.p[0][2] > 0 === front), b = box(w.flatMap(t => t.p)), mid = b.map(([a, c]) => (a + c) / 2)
    return { w, mid, r: (b[1][1] - b[1][0] + b[2][1] - b[2][0]) / 4, wd: b[0][1] - b[0][0] }
  }
  const F = axle(true), R = axle(false), body = raw.filter(t => !wheel(t)), W = Math.max(b0[0][1] - b0[0][0], 0) * s, H0 = box(body.filter(t => t.slot === 'paint' || t.mat === 'Screens').flatMap(t => t.p))[1][1]
  for (const c of parts(body.filter(t => t.mat === 'Screens' && /^Body/.test(t.mesh)))) {
    const b = box(c.flatMap(t => t.p))
    if (b[1][0] > H0 * 0.5 && b[1][1] > H0 * 0.68 && !(id === 'dorsan' && b[2][0] < -1.2)) for (const t of c) t.slot = 'glass'
    else if (id !== 'dorsan') for (const t of c) if (t.p.every(p => p[1] > Math.max(H0 * 0.6, 2 * Math.max(F.r, R.r) + 0.06) && Math.abs(p[2]) < len * 0.36)) t.slot = 'glass'
  }
  const lip = F.mid[0] + F.wd / 2, hard = t => t.slot !== 'black' && t.slot !== 'tire' || t.mat === 'Body.01' && t.p.some(p => Math.abs(p[0]) > lip - 0.01)
  const near = []
  for (const t of body) {
    const b = box(t.p)
    if (!hard(t) || t.slot === 'lens' || b[2][1] < F.mid[2] - 0.6 || b[2][0] > F.mid[2] + 0.6 || b[0][1] < F.mid[0] - 0.5 || b[1][0] > 1) continue
    const n = Math.max(1, Math.ceil(Math.max(...[0, 1, 2].map(k => Math.hypot(...sub(t.p[k], t.p[(k + 1) % 3])))) / 0.02))
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) {
      const q = [0, 1, 2].map(k => t.p[0][k] + (t.p[1][k] - t.p[0][k]) * i / n + (t.p[2][k] - t.p[0][k]) * j / n - (k === 1 ? F.r : F.mid[k]))
      if (Math.hypot(...q) < F.r * 1.3) near.push(q)
    }
  }
  const clash = (a, dy, w = 1, o = 0) => Math.max(...[a, -a].map(k => near.reduce((n, [x, y, z]) => {
    const c = Math.cos(k), q = Math.sin(k), ax = (x + o) * c - z * q, rz = (x + o) * q + z * c
    return n + (Math.abs(ax) < F.wd * w / 2 * 0.94 && Math.hypot(rz, y - dy) < F.r * 0.985)
  }, 0)))
  const steps = (n, d) => Array.from({ length: n }, (_, i) => i * d)
  const base = Math.min(...body.filter(t => t.p.every(p => p[2] > R.mid[2] + R.r + 0.14 && p[2] < F.mid[2] - F.r - 0.14)).flatMap(t => t.p).map(p => p[1]))
  const lift = Math.max(steps(10, 0.005).find(d => clash(0, DROP - d) < 4) ?? 0.045, r3(0.07 - base), 0)
  let fit = null
  for (const w of [1, 0.9, 0.8, 0.72]) for (const o of [0, 0.02, 0.04, 0.06]) {
    const a = steps(22, 0.02).filter(a => clash(a, DROP - lift, w, o) < 12).at(-1) ?? 0
    if (!fit || Math.min(a, 0.36) > fit.a + 0.01 && fit.a < 0.36) fit = { a, w, o }
  }
  const lock = fit.a, wide = fit.w
  F.mid[0] -= fit.o
  F.wd *= wide
  for (const t of body) t.p = t.p.map(([x, y, z]) => [x, y + lift, z])
  const paint = body.filter(t => hard(t) && t.slot !== 'lens'), wells = []
  for (const [w, a] of [[F, lock], [R, 0]]) {
    const rz = w.r * Math.cos(a) + w.wd / 2 * Math.sin(a) + 0.03, ry = w.r + DROP + 0.02, xi = w.mid[0] - w.wd / 2 - w.r * Math.sin(a) - 0.02
    for (let i = body.length - 1; i >= 0; i--) {
      const t = body[i], c = [0, 1, 2].map(k => (t.p[0][k] + t.p[1][k] + t.p[2][k]) / 3)
      if (!hard(t) && !/wing|extra|mirror/i.test(t.mesh) && [c, ...t.p].some(q => Math.abs(q[0]) > xi && Math.abs(q[0]) < w.mid[0] + w.wd / 2 + 0.01 && Math.hypot((q[2] - w.mid[2]) / rz, (q[1] - w.r) / ry) < 1)) body.splice(i, 1)
    }
    const arc = steps(25, 1 / 24).map(k => {
      const h = Math.PI * (k * 1.16 - 0.08), c = Math.cos(h), q = Math.sin(h), z = w.mid[2] + Math.sign(c) * Math.abs(c) ** 0.85 * rz, side = hit(paint, [3, w.r + Math.sign(q) * Math.abs(q) ** 0.85 * ry, z], [-1, 0, 0])
      const x = side && side.l < 3 - xi - 0.05 ? 3 - side.l - 0.012 : w.mid[0], top = hit(paint, [(x + xi) / 2, 4, z], [0, -1, 0]), edge = hit(paint, [x - 0.02, 4, z], [0, -1, 0])
      return [x, Math.min(w.r + Math.sign(q) * Math.abs(q) ** 0.85 * ry, ...[top, edge].filter(Boolean).map(v => 4 - v.l - 0.012)), z]
    })
    const wall = ps => [1, -1].forEach(m => wells.push({ slot: 'well', p: ps.map(([x, y, z]) => [x * m, y, z]), n: [[0, 1, 0], [0, 1, 0], [0, 1, 0]], t: [[0, 0], [0, 0], [0, 0]] }))
    arc.slice(1).forEach((b, i) => {
      const a = arc[i], ai = [xi, a[1], a[2]], bi = [xi, b[1], b[2]], f = [xi, w.r * 0.6, w.mid[2]]
      wall([a, b, bi])
      wall([a, bi, ai])
      wall([ai, bi, f])
    })
  }
  const pan = (x, a, b, y) => [[[-x, y, a], [x, y, a], [x, y, b]], [[-x, y, a], [x, y, b], [-x, y, b]]].forEach(p => wells.push({ slot: 'well', p, n: [[0, -1, 0], [0, -1, 0], [0, -1, 0]], t: [[0, 0], [0, 0], [0, 0]] }))

  const solid = body.filter(t => t.slot !== 'lens'), glass = body.filter(t => t.slot === 'glass'), shell = solid.filter(t => !/mirror|wing|extra/i.test(t.mesh))
  const shield = glass.filter(t => { const n = cross(sub(t.p[1], t.p[0]), sub(t.p[2], t.p[0])); return n[2] > 0.25 * Math.hypot(...n) && Math.max(...t.p.map(p => p[2])) > 0 }).flatMap(t => t.p)
  const cowl = shield.reduce((a, p) => p[2] > a[2] ? p : a, [0, 0, -9]), flank = glass.flatMap(t => t.p.filter((_, i) => Math.abs(t.n[i][0]) > 0.6)).map(p => Math.abs(p[0]))
  const roof = Math.max(...[-0.8, -0.5, -0.2, 0].map(z => { const h = hit(shell, [0.1, 4, z], [0, -1, 0]); return h ? 4 - h.l : 0 }))
  const plate = []
  for (let y = 0.3; y < 1.05; y += 0.02) {
    const g = [-0.22, -0.11, 0, 0.11, 0.22].flatMap(x => [-0.05, 0, 0.05].map(d => [d, hit(shell, [x, y + d, -6], [0, 0, 1])]))
    if (g.some(([, h]) => !h || h.t.slot === 'glass')) continue
    const z = g.map(([d, h]) => h.l - 6), k = g.reduce((a, [d], i) => a + d * z[i], 0) / g.reduce((a, [d]) => a + d * d, 0), e = z.map((v, i) => v - k * g[i][0])
    plate.push({ y, tilt: Math.atan(k), z: Math.min(...e), c: Math.max(...e) - Math.min(...e) + Math.abs(k) * 0.12 + Math.max(0, 0.42 - y) * 0.3 + (Math.min(...e) + len / 2) * 0.15 })
  }
  plate.sort((a, b) => a.c - b.c)
  const pl = plate[0]

  const pipes = parts(body.filter(t => t.slot === 'pipe' && t.p.every(p => p[2] < -len / 2 + 0.6))).map(c => box(c.flatMap(t => t.p))).filter(b => b[0][1] > 0.01)
  const exhaust = pipes.length ? pipes.map(b => [r3(Math.max(0, (b[0][0] + b[0][1]) / 2)), r3((b[1][0] + b[1][1]) / 2), r3(Math.min(b[0][1] - b[0][0], b[1][1] - b[1][0]) / 2)]).sort((a, b) => b[2] - a[2]).slice(0, 2) : [[r3(W * 0.3), 0.3, 0.045]]

  const fire = pipes.flatMap(b => {
    const c = b.map(v => (v[0] + v[1]) / 2), r = Math.min(b[0][1] - b[0][0], b[1][1] - b[1][0]) * 0.36, at = i => [c[0] + Math.cos(i * Math.PI / 6) * r, c[1] + Math.sin(i * Math.PI / 6) * r, b[2][0] + 0.03]
    return Array.from({ length: 12 }, (_, i) => [[c[0], c[1], b[2][0] + 0.03], at(i), at(i + 1)]).flatMap(p => (c[0] > 0.02 ? [1, -1] : [1]).map(m => ({ slot: 'thrust', p: p.map(([x, y, z]) => [x * m, y, z]), n: [[0, 0, -1], [0, 0, -1], [0, 0, -1]], t: [[0, 0], [0, 0], [0, 0]] })))
  })
  const flat = (a, b, c, d, n, slot) => [[a, b, c], [a, c, d]].map(p => ({ slot, p, n: [n, n, n], t: [[0, 0], [0, 0], [0, 0]] })), neon = []
  const z0 = R.mid[2] + R.r + 0.14, z1 = F.mid[2] - F.r - 0.14, low = Math.min(...shell.flatMap(t => t.p).filter(p => p[2] > z0 && p[2] < z1).map(p => p[1]))
  pan(F.mid[0] - F.wd / 2 - F.r * Math.sin(lock) - 0.02, R.mid[2] - R.r - 0.1, F.mid[2] + F.r + 0.1, low + 0.07)
  pan(W / 2 - 0.14, z0 - 0.06, z1 + 0.06, low + 0.045)
  const rail = Array.from({ length: 25 }, (_, i) => z0 + (z1 - z0) * i / 24).map(z => [0.03, 0.05].map(d => { const h = hit(shell, [3, low + d, z], [-1, 0, 0]); return [h ? 3 - h.l + 0.006 : W / 2 - 0.1, low + d, z] }))
  rail.forEach((a, i) => {
    const b = rail[i + 1]
    if (!b || Math.abs(a[0][0] - b[0][0]) > 0.06) return
    neon.push(...flat(a[0], b[0], b[1], a[1], [1, 0, 0], 'neon').map(t => ({ ...t, p: [t.p[0], t.p[2], t.p[1]] })), ...flat(a[0], b[0], b[1], a[1], [-1, 0, 0], 'neon').map(t => ({ ...t, p: t.p.map(([x, y, z]) => [-x, y, z]) })))
  })
  const rear = [0.05, 0.065].map(d => [-0.5, -0.25, 0, 0.25, 0.5].map(x => { const h = hit(shell, [x, low + 0.06 + d, -6], [0, 0, 1]); return h && [x, low + 0.06 + d, h.l - 6.006] }))
  for (let i = 0; i < 4; i++) {
    const q = [rear[0][i], rear[0][i + 1], rear[1][i + 1], rear[1][i]]
    if (q.every(Boolean) && box(q)[2][1] - box(q)[2][0] < 0.1) neon.push(...flat(...q, [0, 0, -1], 'neon').map(t => ({ ...t, p: [t.p[0], t.p[2], t.p[1]] })))
  }

  const all = { paint: [], glass: [], black: [], carbon: [], grill: [], tire: [], metal: [], pipe: [], lampF: [], lampR: [], lens: [], well: wells, neon, thrust: fire }
  for (const t of body) all[t.slot].push(t)
  const hi = {}, lo = {}, dark = [], size = {}
  for (const k in all) if (all[k].length) {
    const uv = k === 'carbon' || k === 'grill', m = mesh(all[k], uv)
    hi[k] = pack(uv || k === 'neon' || k === 'well' || k === 'thrust' ? m : thin(m, 0, k === 'paint' || k === 'glass' ? 4e-4 : 1.2e-3), uv)
    size[k] = hi[k][1] / 3
    if (['black', 'carbon', 'grill', 'tire'].includes(k)) dark.push(...all[k])
  }
  const lots = { paint: [all.paint, 0.55], dark: [[...dark, ...wells], 0.24], glass: [all.glass, 0.1], metal: [[...all.metal, ...all.pipe], 0.04], lampF: [all.lampF, 0.045], lampR: [all.lampR, 0.045] }
  for (const k in lots) if (lots[k][0].length) lo[k] = pack(thin(mesh(lots[k][0]), LO * lots[k][1], 0.05))
  const turn = F.w.map(t => ({ ...t, p: t.p.map(p => sub(p, [F.mid[0] + fit.o, F.mid[1], F.mid[2]])).map(([x, y, z]) => [x * wide, y, z]) })), wt = mesh(turn.filter(t => t.slot === 'tire')), wr = mesh(turn.filter(t => t.slot === 'metal'))
  const rad = m => Math.max(...m.idx.map(i => Math.hypot(m.pos[i * 3 + 1], m.pos[i * 3 + 2]))), span = rad(wr), rim = span / F.r
  const spoke = [0.3, 0.45, 0.6].map(q => Math.min(...wr.idx.filter(i => Math.abs(Math.hypot(wr.pos[i * 3 + 1], wr.pos[i * 3 + 2]) / span - q) < 0.08).map(i => wr.pos[i * 3])) / (F.wd / 2))
  const wheelHi = { tire: pack(thin(wt, 0, 6e-4)), rim: pack(thin(wr, 0, 4e-4)) }, wheelLo = { tire: pack(thin(wt, 150, 0.03)), rim: pack(thin(wr, 110, 0.03)) }

  const top = [], under = [], win = [], N = 40
  for (let i = 0; i <= N; i++) {
    const z = (i / N - 0.5) * (len - 0.03), h = [0.05, 0.35].map(x => hit(shell, [x, 4, z], [0, -1, 0])).filter(Boolean), u = shell.flatMap(t => t.p).filter(p => Math.abs(p[2] - z) < len / N).map(p => p[1])
    if (h.length) top.push([r3(z), r3(4 - Math.min(...h.map(v => v.l)))])
    if (u.length) under.push([r3(z), r3(Math.min(...u))])
  }
  for (let i = 0; i <= N; i++) {
    const z = (i / N - 0.5) * len, ys = [], slab = shell.filter(t => Math.min(...t.p.map(p => p[2])) <= z && Math.max(...t.p.map(p => p[2])) >= z)
    for (let y = 0.5; y < 1.9; y += 0.03) if (hit(slab, [3, y, z], [-1, 0, 0])?.t.slot === 'glass') ys.push(y)
    if (ys.length) win.push([r3(z), r3(ys[0]), r3(ys.at(-1))])
  }
  cars[id] = {
    L: len, W: r3(W), clear: r3(lim(low, 0.09, 0.3)), zf: r3(F.mid[2]), zr: r3(R.mid[2]), rf: r3(F.r), rr: r3(R.r), wf: r3(F.wd), wr: r3(R.wd), xf: r3(F.mid[0]), xr: r3(R.mid[0]), rim: r3(rim), lock: r3(lock), drop: DROP, disc: r3(Math.min(0, Math.min(...spoke) - 0.39)),
    cab: { z: r3(cowl[2]), y: r3(cowl[1]), w: r3(flank.reduce((a, v) => a + v, 0) / flank.length), h: r3(roof) }, exhaust, plateY: r3(pl.y), plateZ: r3(pl.z + len / 2 - 0.024), plateT: r3(pl.tilt), top, under, win,
    m: { hi, lo, wheelHi, wheelLo }
  }
  console.log(id, 'lift', lift, 'lock', lock, 'fit', wide, fit.o, 'W', r3(W), 'H', r3(H0), 'r', r3(F.r), r3(R.r), 'w', r3(F.wd), 'rim', r3(rim), 'spoke', spoke.map(r3).join(), 'cab', JSON.stringify(cars[id].cab), 'low', r3(low), 'plate', r3(pl.y), r3(pl.tilt), r3(pl.z + len / 2), r3(pl.c), 'ex', JSON.stringify(exhaust))
  console.log('   hi', Object.entries(size).map(e => e.join(':')).join(' '), '| lo', Object.entries(lo).map(([k, v]) => k + ':' + v[1] / 3).join(' '), '| wheel', wheelHi.tire[1] / 3, wheelHi.rim[1] / 3, wheelLo.tire[1] / 3, wheelLo.rim[1] / 3)
}
const bin = deflateRawSync(Buffer.from(bytes), { level: 9 })
writeFileSync('src/models.bin', bin)
writeFileSync('src/models.json', JSON.stringify(cars))
for (const k in tex) execFileSync('python', ['-c', 'import sys,io;from PIL import Image;a=Image.open(io.BytesIO(sys.stdin.buffer.read())).convert("RGB");a.thumbnail((512,512));a.save(sys.argv[1],"WEBP",quality=int(sys.argv[2]),method=6)', `src/img/car-${k}.webp`, k === 'weave' ? '82' : '70'], { input: tex[k] })
console.log('bin', bin.length, 'raw', bytes.length)
