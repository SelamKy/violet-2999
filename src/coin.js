import { At, Ui, ci, fn, Ri, ct, Vi, un, nt, ke, Pe, C, ve, kt, oi, Pt, Ln } from './three.js'
import { SIGN } from './look.js'

const TAU = Math.PI * 2

const hex = r => {
  const s = new ci()
  for (let i = 0; i < 6; i++) {
    const a = Math.PI / 2 + i * TAU / 6
    s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r)
  }
  s.closePath()
  return s
}

const arc = (a, b, r0, r1) => {
  const s = new ci()
  s.moveTo(Math.cos(a) * r1, Math.sin(a) * r1)
  s.absarc(0, 0, r1, a, b, false)
  s.lineTo(Math.cos(b) * r0, Math.sin(b) * r0)
  s.absarc(0, 0, r0, b, a, true)
  s.closePath()
  return s
}

const solid = (shape, depth, bevel = 0) => new fn(shape, { depth, curveSegments: 10, steps: 1, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2 }).translate(0, 0, -depth / 2)

const quads = list => {
  const pos = [], nor = [], uv = [], idx = [], g = new nt()
  list.forEach(([a, b, c, d, n], i) => {
    pos.push(...a, ...b, ...c, ...d)
    nor.push(...n, ...n, ...n, ...n)
    uv.push(0, 0, 1, 0, 1, 1, 0, 1)
    idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3)
  })
  g.setAttribute('position', new ke(pos, 3))
  g.setAttribute('normal', new ke(nor, 3))
  g.setAttribute('uv', new ke(uv, 2))
  g.setIndex(idx)
  return g
}

const canvas = (w, h) => {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return [c, c.getContext('2d')]
}

const vee = (x, dx = 0, dy = 0) => {
  x.beginPath()
  ;[[34, 42], [88, 42], [128, 148], [168, 42], [222, 42], [156, 216], [100, 216]].forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo'](a + dx, b + dy))
  x.closePath()
}

const emblem = () => {
  const [c, x] = canvas(256, 256), g = x.createLinearGradient(0, 40, 0, 220)
  x.fillStyle = SIGN.ink
  vee(x, 5, 7)
  x.fill()
  x.fillStyle = SIGN.white
  vee(x, -3, -4)
  x.fill()
  g.addColorStop(0, '#8c8781')
  g.addColorStop(1, '#4a4644')
  x.fillStyle = g
  vee(x)
  x.fill()
  const t = new Vi(c)
  t.colorSpace = kt
  t.anisotropy = 8
  return t
}

const relief = () => {
  const [c, x] = canvas(256, 256)
  x.fillStyle = '#000'
  x.fillRect(0, 0, 256, 256)
  x.lineJoin = 'round'
  vee(x)
  for (let i = 1; i <= 8; i++) {
    const v = Math.round(i / 8 * 255)
    x.strokeStyle = `rgb(${v},${v},${v})`
    x.lineWidth = (8 - i) * 2 + 1
    x.stroke()
  }
  x.fillStyle = '#fff'
  x.fill()
  return new Vi(c)
}

const soft = (w, h, f) => {
  const [c, x] = canvas(w, h), d = x.createImageData(w, h)
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = (j * w + i) * 4
    d.data[k] = d.data[k + 1] = d.data[k + 2] = 255
    d.data[k + 3] = Math.max(0, Math.min(1, f((i + 0.5) / w * 2 - 1, (j + 0.5) / h * 2 - 1))) * 255
  }
  x.putImageData(d, 0, 0)
  return new Vi(c)
}

const fading = m => {
  m.transparent = true
  m.onBeforeCompile = o => {
    o.vertexShader = o.vertexShader.replace('#include <common>', '#include <common>\nattribute float aK;varying float vK;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK=aK;')
    o.fragmentShader = o.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vK;').replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.a*=vK;')
  }
  m.customProgramCacheKey = () => 'coin'
  return m
}

export class Coins {
  constructor(spots) {
    const n = Math.max(1, spots.length), em = new ve(SIGN.ember), hot = em.clone().lerp(new ve(SIGN.white), 0.12)
    this.items = spots.map((s, i) => ({ ...s, got: false, back: 0, k: 0, s: 1, a: i * 1.7 }))
    this.group = new At()
    this.meshes = []
    this.fade = new un(new Float32Array(n).fill(1), 1).setUsage(Ln)
    this.body = new un(new Float32Array(n * 16), 16).setUsage(Ln)
    this.spin = new un(new Float32Array(n * 16), 16).setUsage(Ln)
    this.base = new un(new Float32Array(n * 16), 16).setUsage(Ln)
    const add = (g, m, mat, order, flat) => {
      g.setAttribute('aK', this.fade)
      const q = new Ui(g, fading(m), n)
      q.instanceMatrix = mat
      q.count = spots.length
      q.frustumCulled = false
      q.renderOrder = order
      if (flat) q.layers.set(1)
      this.group.add(q)
      this.meshes.push(q)
      return q
    }
    const rim = hex(0.47), z = 0.043, e = 0.24, w = 0.26, h = 2.7, d = 1.15
    rim.holes.push(hex(0.4))
    add(solid(hex(0.4), 0.05, 0.015), new Ri({ color: 0x1b1e24, metalness: 0.92, roughness: 0.3 }), this.body, 5).castShadow = true
    add(solid(rim, 0.1), new ct({ color: em.clone().multiplyScalar(1.8) }), this.body, 5)
    add(solid([0, 1, 2].map(i => arc(i * TAU / 3, i * TAU / 3 + 1.6, 0.285, 0.308)), 0.1), new ct({ color: hot.multiplyScalar(1.25) }), this.spin, 6)
    const bump = relief()
    add(quads([
      [[-e, -e, z], [e, -e, z], [e, e, z], [-e, e, z], [0, 0, 1]],
      [[e, -e, -z], [-e, -e, -z], [-e, e, -z], [e, e, -z], [0, 0, -1]]
    ]), new Ri({ map: emblem(), bumpMap: bump, bumpScale: 0.02, emissiveMap: bump, emissive: em, emissiveIntensity: 0.75, metalness: 0.7, roughness: 0.35 }), this.body, 6)
    const glow = (map, k) => new ct({ map, color: em.clone().multiplyScalar(k), blending: oi, depthWrite: false, side: Pt, fog: false })
    add(quads([[[-d, 0, d], [d, 0, d], [d, 0, -d], [-d, 0, -d], [0, 1, 0]]]), glow(soft(128, 128, (x, y) => {
      const r = Math.hypot(x, y)
      return Math.pow(Math.max(0, 1 - r), 2) * 0.8 + Math.max(0, 1 - Math.abs(r - 0.62) / 0.035) * 0.45
    }), 0.6), this.base, 4, true)
    add(quads([
      [[-w, 0, 0], [w, 0, 0], [w, h, 0], [-w, h, 0], [0, 0, 1]],
      [[0, 0, -w], [0, 0, w], [0, h, w], [0, h, -w], [1, 0, 0]]
    ]), glow(soft(32, 128, (x, y) => Math.pow(1 - Math.abs(x), 2.4) * Math.pow((y + 1) / 2, 1.5) * 0.7), 0.55), this.base, 8, true)
    this.M = new Pe()
    this.R = new Pe()
    this.v = new C()
    this.tick(0, 0)
  }
  reset() {
    for (const c of this.items) Object.assign(c, { got: false, back: 0, k: 0, s: 1 })
  }
  tick(dt, t) {
    const { M, R, v } = this
    this.items.forEach((c, i) => {
      if (c.got) {
        c.k = Math.min(1, c.k + dt / 0.34)
        if (c.k === 1) c.s = 0
      } else {
        c.k = 0
        c.s = Math.min(1, c.s + dt * 2.5)
      }
      const e = 1 - Math.pow(1 - c.k, 3), s = c.got ? c.k < 1 ? 1 + e * 1.2 : 0 : c.s * c.s * (3 - 2 * c.s)
      this.fade.array[i] = Math.pow(1 - c.k, 1.5)
      M.makeRotationY(t * 0.9 + c.a + e * 2.5).scale(v.set(s, s, s)).setPosition(c.x, 0.98 + Math.sin(t * 1.5 + c.a) * 0.07 + e * 0.5, c.z)
      M.toArray(this.body.array, i * 16)
      M.multiply(R.makeRotationZ(t * -1.6)).toArray(this.spin.array, i * 16)
      M.makeScale(s, s, s).setPosition(c.x, 0.026, c.z).toArray(this.base.array, i * 16)
    })
    this.fade.needsUpdate = this.body.needsUpdate = this.spin.needsUpdate = this.base.needsUpdate = true
  }
  dispose() {
    this.group.removeFromParent()
    for (const q of this.meshes) {
      const m = q.material
      for (const k of ['map', 'bumpMap', 'emissiveMap']) m[k]?.dispose()
      m.dispose()
      q.geometry.dispose()
      q.dispose()
    }
  }
}
