import { Fe, Ui, At, nr, lr, Mt, $t, ss, ct, Vi, Ft, Pe, wi, ve, Bt, bo, yo, Pt, kt, Dt, vi } from './three.js'
import { Ee } from './game.js'
import { SIGN } from './look.js'
import { Kit, Bag, V, mat, aim, tube, sheet, canvas, spec, materials, places, interior, rimOf, rho, girth } from './cabin.js'
import { Gauges, display } from './gauges.js'

const PI = Math.PI, LOCK = PI * 2.5, HOME = 80 * PI / 180
const lim = (v, a, b) => v < a ? a : v > b ? b : v
const mix = (a, b, t) => a + (b - a) * t
const ease = t => t * t * (3 - 2 * t)
const damp = (a, b, k, dt) => mix(a, b, 1 - Math.exp(-k * dt))
const turn = a => a - Math.round(a / (PI * 2)) * PI * 2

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

const O = new At()

export class Cockpit {
  constructor(g) {
    this.g = g
    this.q = g.gfx.qname
    this.lite = g.mob.on || this.q === 'low' || this.q === 'phone'
    const s = this.spec = g.spec, c = this.c = spec(s.id)
    const wi = this.wi = lim(s.cab.w + 0.04, 0.62, 0.98), zc = s.cab.z, yc = s.cab.y
    const ey = lim(s.cab.h - 0.15, yc + 0.28, yc + 0.42)
    this.D = ey - yc
    this.dx = Math.min(0.42, wi * 0.52)
    this.E = V(this.dx, ey, zc - c.reach)
    this.clipZ = zc - 0.45
    this.tex = []
    this.scene = new nr()
    this.scene.environment = g.scene.environment
    this.root = new At()
    this.scene.add(this.root)
    this.cam = new Bt(58, 1, 0.025, 9)
    this.mask = new ct({ color: 0xffffff, side: Pt })
    this.mats = materials(c, this.lite, this.tex)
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
  lights() {
    const g = this.g, t = g.theme, night = t.id === 'neon' || t.id === 'vault' || t.id === 'orbit', lite = this.lite
    this.scene.environmentIntensity = t.envI * 0.5
    const h = new yo(), s = this.sun = new bo(), f = new bo(this.c.amb, night ? 0.6 : 0.16)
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
    const { c, D, dx, wi, lite, mats, root } = this
    this.own = { lite, c, mats }
    const k = this.kit = new Kit({ ...this.own, root, id: this.spec.id, D, F: c.reach, T: c.top, dx, wi, xl: wi - dx, xr: -wi - dx, xc: -dx, xk: -dx, mx: -0.25, my: Math.min(0.098, c.hy - 0.03) })
    places(k)
    interior(k)
    this.knob = V(-dx, -0.4, 0.32)
    this.lever = new At()
    this.lever.position.set(-0.292, -0.47, 0.5)
    new Kit(this.own).rod('metal', V(0, 0, 0), V(0, 0.15, 0), 0.008).rod('grip', V(0, 0.12, 0), V(0, 0.235, 0), 0.0155, 14).disc('metal', 0.0158, 0.008, mat(0, 0.232, 0, PI / 2), 14).box('low', 0.05, 0.03, 0.08, mat(0, 0.005, 0)).build(mats, this.lever, !lite)
    root.add(this.lever)
  }
  column() {
    const c = this.c, lite = this.lite, w = c.w, S = this.spin = new At(), K = this.col = new At(), W = this.W = V(0, -0.245, 0.5)
    this.rho = rho(w)
    this.girth = girth(w)
    K.position.copy(W)
    K.rotation.x = c.tilt
    this.ey = V(0, Math.cos(c.tilt), Math.sin(c.tilt))
    this.N = V(0, Math.sin(c.tilt), -Math.cos(c.tilt))
    const st = new Kit(this.own).rod('low', V(0, 0, 0.055), V(0, -0.01, 0.26), 0.036, 18).box('low', 0.1, 0.07, 0.1, mat(0, -0.02, 0.13), 0.02)
    for (const s of [1, -1]) st.rod('gloss', V(s * 0.03, -0.015, 0.1), V(s * 0.15, -0.05, 0.095), 0.006).disc('metal', 0.0062, 0.012, mat(s * 0.15, -0.05, 0.095, 0, PI / 2), 12)
    st.build(this.mats, K, !lite)
    const b = new Kit({ ...this.own, own: this.own })
    const p = this.hub = new At()
    rimOf(b).build(this.mats, p, !lite)
    b.build(this.mats, S, !lite)
    S.add(p)
    this.pads = [1, -1].map(s => {
      const g = new At(), a = s * HOME, l = this.rho(a) + 0.005 - 0.104, [slot, h] = w.pad
      g.position.set(Math.sin(a) * 0.104, Math.cos(a) * 0.104, 0.048)
      g.rotation.z = PI / 2 - a
      const q = new At()
      g.add(q)
      const d = new Kit(this.own).plate(slot, [[0, -h * 0.28], [l * 0.55, -h / 2], [l, -h * 0.44], [l, h * 0.44], [l * 0.55, h / 2], [0, h * 0.28]], 0.0045, mat(), { r: 0.01 })
      d.box('acc', 0.014, 0.003, 0.001, mat(l * 0.5, 0, -0.0027), 0.0003)
      if (s < 0) d.box('acc', 0.003, 0.014, 0.001, mat(l * 0.5, 0, -0.0027), 0.0003)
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
    const c = this.c, lite = this.lite, { M, S, A, iw: sw, ih: sh, mx, my } = this.kit, names = this.names = { nitro: Ee('nitro'), shield: Ee('shield') }
    const face = (w, h, m, M, z = 0.0045) => {
      const q = new Fe(h ? new Mt(w, h) : new lr(w / 2, 48), m)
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
    const k = lite ? 0.625 : 1, [w, h] = c.cl, px = (c.lay === 'edge' ? 288 : w > 0.31 ? 704 : 512) * k
    this.cl = new Gauges(live(Math.round(px), Math.round(px * h / w)), c.lay, c.g, names)
    this.clk = 0
    face(w, h, new ct({ map: this.cl.d.t }), M)
    if (c.aux) {
      const [lay, aw, ah] = c.aux, n = (lay === 'trio' ? 384 : lay === 'solo' ? 160 : 128) * (lite ? 0.75 : 1)
      this.aux = new Gauges(live(Math.round(n), Math.round(n * ah / aw)), lay, c.g, names)
      face(aw, ah, new ct({ map: this.aux.d.t }), A)
    }
    const disc = c.home === 'disc'
    this.info = disc ? live(288, 288) : live(384, 216)
    this.face = disc ? face(0.176, 0, new ct({ map: this.info.t }), S) : face(sw, sh, new ct({ map: this.info.t }), S)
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
    const R = aim(mx, my, 0.5)
    this.mrt = lite ? rt(256, 72) : rt(576, 160)
    flip(face(0.24, 0.0667, new ct({ map: this.mrt.texture }), R, 0.0022))
    this.mcam = new Bt(23, 3.6, 0.1, lite ? 190 : 600)
    for (const q of [this.bcam, this.mcam]) q.layers.enable(1)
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
    const [, , , Y, Z, N, w, E] = this.t, f = h.gf, g = this.girth(HOME)
    N.crossVectors(X, Ro).negate()
    Y.copy(Ro).multiplyScalar(Math.cos(phi)).addScaledVector(N, Math.sin(phi)).normalize()
    Z.crossVectors(X, Y).normalize()
    w.subVectors(E.set(h.hs * 0.27, -0.5, 0.1), P)
    const d = lim(Math.atan2(w.dot(X), Math.max(0.06, -w.dot(Z))), -0.45, 0.45), q = Math.tan(d)
    Z.multiplyScalar(Math.cos(d)).addScaledVector(X, -Math.sin(d)).normalize()
    w.crossVectors(Y, Z)
    h.gp.copy(P).addScaledVector(Z, -0.0955).addScaledVector(Y, g + 0.0153)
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
      this.lay(h, P, this.N, X, this.girth(a - this.A) + 0.0155, 0.06, 0.08 + 0.2 * (0.5 + 0.5 * Math.cos(a)), FLAT)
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
    const g0 = this.g, man = !!v.man, g = Math.abs(v.vf) < 0.1 && Math.abs(v.throttle) < 0.02 ? 'P' : v.gear < 0 ? 'R' : String(v.cog + 1)
    this.clk -= dt
    if (this.clk <= 0) {
      this.clk = this.lite ? 0.06 : 0.03
      const s = { kmh: Math.round(sp * 3.6), rpm: lim(Math.round(v.rpm * 60) / 60, 0, 1), gear: g, man, nitro: Math.round(v.nitro * 20) / 20, shield: Math.round(g0.shield / 5) / 20, top: Math.ceil(v.s.vmax * 3.6 * 1.08 / 20) * 20 }, key = Object.values(s).join()
      if (key !== this.key) {
        this.key = key
        this.cl.draw(s)
        this.aux?.draw(s)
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
  home(v) {
    const g = this.g, key = [Math.round(v.r * 20), Math.round(v.nitro * 20), Math.round(g.shield / 5)].join()
    if (key === this.ikey) return
    this.ikey = key
    display(this.info, this.c.g, this.c.home, v, g.shield / 100, this.spec.name.toUpperCase(), this.names)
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
