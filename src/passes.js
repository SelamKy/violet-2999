import { $, C, Ft, Dt, Pe, pt, pi, zo, ko, xr } from './three.js'
import { AIR, COPY, EASU, HIST, LENS, MOVE, OUT } from './post.js'
import { SS } from './ssr.js'

export const define = (m, d) => {
  const k = JSON.stringify(d)
  if (m.defs === k) return
  m.defs = k
  m.defines = d
  m.needsUpdate = true
}

export class Passes {
  constructor(gfx, make) {
    this.gfx = gfx
    this.make = make
    this.mats = {}
    this.env = null
    this.re = new Pe()
    this.inv = new Pe()
    this.v = new C()
    this.seen = false
  }
  mat(k) {
    const own = { blending: zo, blendSrc: ko, blendDst: xr, transparent: true }
    return this.mats[k] ||= {
      air: () => this.make(AIR, { dep: null, inv: this.inv, eye: new C(), lampC: new C(), headC: new C(), hp: new C(), hd: new C(), sunC: new C(), fogC: new C(), sun: new C(), mist: 0, asp: 1, time: 0, lamp: Array.from({ length: 12 }, () => new pt()) }),
      mix: () => this.make(COPY, { tex: null }, own),
      hold: () => this.make(COPY, { tex: null }),
      hist: () => this.make(HIST, { tex: null, dep: null, pr: new $() }),
      move: () => this.make(MOVE, { tex: null, dep: null, inv: this.inv, old: this.re, car: new pt(), box: new pt(), amt: 0.5 }),
      lens: () => this.make(LENS, { tex: null, dep: null, pr: new $(), foc: new pt() }),
      easu: () => this.make(EASU, { tex: null }),
      aa: () => this.make(OUT, { tex: null, px: new $(), time: 0, flash: 0, fade: 0, sharp: 0, grain: 0 })
    }[k]()
  }
  need(q) {
    return q.refl > 2 || q.beams > 0 || q.fog > 0 || q.mblur > 1 || q.dof > 0
  }
  alloc(w, h, q, dw, dh) {
    this.free()
    const half = k => [Math.max(2, Math.round(w * k)), Math.max(2, Math.round(h * k))], flat = { depthBuffer: false }
    if (q.refl > 2) this.hist = new Ft(...half(q.rq > 2 ? 0.75 : 0.5), { type: Dt, depthBuffer: false, generateMipmaps: true, minFilter: pi })
    if (q.beams || q.fog) this.fog = new Ft(...half(0.5), { type: Dt, depthBuffer: false })
    if (q.mblur > 1 || q.dof) this.full = new Ft(w, h, { type: Dt, depthBuffer: false })
    if (q.up && (dw > w || dh > h)) {
      this.big = new Ft(dw, dh, flat)
      if (q.aa) this.soft = new Ft(w, h, flat)
    }
    SS.tex.value = this.hist ? this.hist.texture : null
  }
  free() {
    for (const k of ['hist', 'fog', 'full', 'big', 'soft']) {
      this[k]?.dispose()
      this[k] = null
    }
    SS.tex.value = null
    SS.q.value.x = 0
    this.seen = false
  }
  trim(q) {
    const keep = { air: q.beams || q.fog, mix: q.beams || q.fog, hist: q.refl > 2, move: q.mblur > 1, hold: q.mblur > 1, lens: q.dof, easu: q.up, aa: q.up && q.aa }
    for (const k in this.mats) if (!keep[k]) {
      this.mats[k].dispose()
      delete this.mats[k]
    }
  }
  get track() {
    return !!this.hist || this.gfx.q.mblur > 1
  }
  begin(cam) {
    const q = this.gfx.q
    if (!this.track) return
    cam.updateMatrixWorld()
    const now = this.now ||= new Pe(), e = this.env, d = this.v.set(0, 0, 0)
    now.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)
    if (e) {
      if (this.at) d.copy(e.pos).sub(this.at)
      if (d.lengthSq() > 25) d.set(0, 0, 0)
      this.at = (this.at || new C()).copy(e.pos)
    }
    SS.car.value.makeTranslation(-d.x, -d.y, -d.z).premultiply(SS.old.value)
    if (this.hist) SS.q.value.set(this.seen ? 1 : 0, [14, 22, 36][q.rq - 1], [30, 50, 80][q.rq - 1], 6)
  }
  end(cam) {
    SS.q.value.x = 0
    if (!this.track) return
    const rt = this.gfx.rt, p = cam.projectionMatrix.elements
    if (this.hist) {
      const m = this.mat('hist'), u = m.uniforms
      u.tex.value = rt.texture
      u.dep.value = rt.depthTexture
      u.pr.value.set(p[10], p[14])
      this.gfx.pass(m, this.hist)
      this.seen = true
    }
    this.re.copy(SS.old.value)
    SS.old.value.copy(this.now)
  }
  air(cam) {
    const e = this.env, q = this.gfx.q
    if (!this.fog || !e || e.menu || !(e.lampK || e.headK || e.sunK || e.mist)) return
    const m = this.mat('air'), u = m.uniforms, L = q.beams > 1 ? 12 : q.beams ? 5 : 0
    define(m, { LAMPS: L, RAYS: e.sunK && q.beams ? q.beams > 1 ? 32 : 16 : 0 })
    cam.updateMatrixWorld()
    this.inv.multiplyMatrices(cam.matrixWorld, cam.projectionMatrixInverse)
    u.dep.value = this.gfx.rt.depthTexture
    u.eye.value.setFromMatrixPosition(cam.matrixWorld)
    u.asp.value = cam.aspect
    u.time.value = e.time
    u.mist.value = q.fog ? e.mist : 0
    u.fogC.value.set(...e.fogC)
    u.lampC.value.set(0.92, 1, 1.03).multiplyScalar(e.lampK)
    u.headC.value.set(0.85, 0.95, 1.05).multiplyScalar(e.headK)
    u.hp.value.copy(e.head)
    u.hd.value.copy(e.dir)
    u.sunC.value.set(...e.sunC)
    if (L) this.near(u.lamp.value, L, u.eye.value, e)
    const s = this.v.copy(e.sun).multiplyScalar(1000).add(u.eye.value).applyMatrix4(cam.matrixWorldInverse), front = s.z < 0
    s.applyMatrix4(cam.projectionMatrix)
    const x = s.x / 2 + 0.5, y = s.y / 2 + 0.5, off = Math.max(Math.abs(s.x), Math.abs(s.y)) - 1
    u.sun.value.set(x, y, front ? e.sunK * Math.max(0, 1 - Math.max(0, off) * 1.6) : 0)
    this.gfx.pass(m, this.fog)
    const b = this.mat('mix')
    b.uniforms.tex.value = this.fog.texture
    this.gfx.pass(b, this.gfx.rt, false)
  }
  near(out, n, eye, e) {
    const list = e.lampK ? e.lamps : []
    if (this.src !== list || !(this.tick-- > 0)) {
      this.src = list
      this.tick = 12
      this.pick = list.map(l => [l, Math.hypot(l[0] - eye.x, l[1] - eye.z)]).sort((a, b) => a[1] - b[1]).slice(0, n).map(l => l[0])
    }
    for (let i = 0; i < 12; i++) {
      const l = i < n && this.pick[i]
      if (l) out[i].set(l[0], e.lampY, l[1], Math.max(0, 1 - Math.hypot(l[0] - eye.x, l[1] - eye.z) / 85))
      else out[i].set(0, 0, 0, 0)
    }
  }
  move(cam) {
    const e = this.env, rt = this.gfx.rt
    if (!this.full || !e || e.menu || this.gfx.q.mblur < 2 || e.still) return rt
    const m = this.mat('move'), u = m.uniforms
    this.inv.multiplyMatrices(cam.matrixWorld, cam.projectionMatrixInverse)
    u.tex.value = rt.texture
    u.dep.value = rt.depthTexture
    u.car.value.set(e.pos.x, e.pos.z, Math.sin(e.yaw), Math.cos(e.yaw))
    u.box.value.set(e.hw + 0.25, e.hl + 0.3, 2.2, e.pos.y)
    u.amt.value = 0.55 * Math.min(1.5, Math.max(0.3, 1 / 60 / Math.max(e.dt, 1e-3)))
    this.gfx.pass(m, this.full)
    return this.full
  }
  back(src) {
    if (src === this.gfx.rt) return
    const m = this.mat('hold')
    m.uniforms.tex.value = src.texture
    this.gfx.pass(m, this.gfx.rt, false)
  }
  lens(cam, src) {
    const e = this.env, rt = this.gfx.rt
    if (!this.full || !e?.menu || !this.gfx.q.dof) return src
    const m = this.mat('lens'), u = m.uniforms, p = cam.projectionMatrix.elements
    u.tex.value = rt.texture
    u.dep.value = rt.depthTexture
    u.pr.value.set(p[10], p[14])
    u.foc.value.set(e.focus, 2.7, 0.011, 1 / cam.aspect)
    this.gfx.pass(m, this.full)
    return this.full
  }
  upscale(ldr) {
    if (!this.big) return ldr
    let src = ldr
    if (this.soft) {
      const a = this.mat('aa')
      define(a, { MODE: 1, RAW: 1 })
      a.uniforms.tex.value = ldr.texture
      a.uniforms.px.value.set(1 / ldr.width, 1 / ldr.height)
      this.gfx.pass(a, this.soft)
      src = this.soft
    }
    const m = this.mat('easu')
    m.uniforms.tex.value = src.texture
    this.gfx.pass(m, this.big)
    return this.big
  }
}
