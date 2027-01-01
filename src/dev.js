import { Lo, Ee, at, ht, LIFT } from './game.js'

const SW = ['nitro', 'hydro', 'rain', 'jump', 'grav', 'drift'], MUL = [1, 1.5, 2, 3], BPM = 104, UP = 0.24
const SIDE = { KeyI: [0, 1], KeyK: [2, 3], KeyJ: [0, 2], KeyL: [1, 3] }
const TRI = [0.46, 0.24, 0.18, -9]
const wave = (b, i) => {
  const bar = Math.floor(b / 4) % 4, f = b % 1, n = Math.floor(b), p = Math.sin(Math.PI * f) ** 0.7, front = i < 2, left = !(i % 2)
  if (bar === 0) return 0.03 + (n % 2 === (front ? 0 : 1) ? 0.19 * p : 0)
  if (bar === 1) return 0.1 + (left ? 1 : -1) * 0.1 * Math.cos(Math.PI * b)
  if (bar === 2) return 0.1 + 0.1 * Math.sin(Math.PI * b + [0, 1, 3, 2][i] * Math.PI / 2)
  return n % 4 === 3 ? 0.21 * p : 0.03 + (front ? 0.21 * p : 0)
}

export class Dev {
  constructor(g) {
    this.g = g
    this.from = 'settings'
    this.mod = { nitro: false, drift: false, mul: 1, grav: 9.81, grip: 1 }
    this.taint = false
    this.clear()
  }
  get t() {
    return this.g.save.dev
  }
  get live() {
    const g = this.g
    return !!this.t.on && !!g.free && g.world.on && !g.world.race.mine && g.state !== 'menu'
  }
  get any() {
    return SW.some(k => this.t[k]) || this.t.speed > 1
  }
  clear() {
    this.h = null
    this.u = [0, 0, 0, 0]
    this.lvl = 0
    this.side = new Set()
    this.three = 0
    this.dance = false
    this.held = false
    this.loose = 0
    this.cool = 0
    this.clk = 0
    if (this.g.v) this.g.v.land = 0
    if (this.g.audio) this.g.audio.dance = false
  }
  pre() {
    const g = this.g, v = g.v, t = this.t, on = this.live, m = this.mod
    g.input.hyd = on && !!t.hydro
    if (on) Object.assign(m, { nitro: !!t.nitro, drift: !!t.drift, mul: t.speed, grav: t.grav ? 3.1 : 9.81, grip: t.grav ? 0.82 : 1 })
    v.mod = on ? m : null
    if (!on && this.was) this.clear()
    this.was = on
    if (on && (this.any || v.y > 0)) this.taint = true
    else if (v.speed < 3) this.taint = false
    if (on && t.rain) {
      this.lit = g.car
      g.car.hue(g.time.value * 0.22 % 1)
    } else if (this.lit) {
      if (this.lit === g.car) g.car.setNeon(Lo[g.save.neon])
      this.lit = null
    }
  }
  beat(dt) {
    this.clk = this.g.audio.beat() ?? this.clk + dt * BPM / 60
    return this.clk
  }
  aim(pop, dt) {
    const b = this.lvl > 0 ? UP : this.lvl < 0 ? -this.g.spec.drop : 0, o = [b, b, b, b]
    for (const k of this.side) for (const i of SIDE[k]) o[i] = UP + 0.02
    if (this.three) for (let i = 0; i < 4; i++) o[i] = Math.max(-this.g.spec.drop, TRI[this.three > 1 ? i ^ 1 : i])
    if (this.dance) {
      const t = this.beat(dt)
      for (let i = 0; i < 4; i++) o[i] = wave(t, i)
    }
    if (pop) {
      o[0] = o[1] = LIFT + 0.01
      o[2] = o[3] = -this.g.spec.drop
    }
    return o
  }
  sim(dt, pop) {
    const g = this.g, v = g.v, land = v.land
    v.land = 0
    if (!this.live) return
    const hy = !!this.t.hydro
    pop = hy && !!pop && g.state === 'play' && !g.block
    if (!hy && !this.h && land < 1.5) return
    this.h ||= [0, 0, 0, 0]
    const h = this.h, u = this.u
    if (pop !== this.held) {
      g.audio.pump(pop)
      if (!pop) {
        this.loose = 0.5
        for (const i of [0, 1]) u[i] = Math.min(u[i], -1.6)
      }
    }
    this.held = pop
    if (land > 1.5) {
      this.loose = 0.5
      for (let i = 0; i < 4; i++) u[i] -= Math.min(4.5, land * 0.45)
    }
    this.loose = Math.max(0, this.loose - dt)
    this.cool -= dt
    const o = hy ? this.aim(pop, dt) : [0, 0, 0, 0], n = Math.max(1, Math.ceil(Math.min(dt, 0.1) * 240)), e = Math.min(dt, 0.1) / n
    const [k, c] = this.dance ? [420, 30] : this.loose ? [190, 8] : [120, 17]
    let front = 0, rear = 0
    for (let s = 0; s < n; s++) for (let i = 0; i < 4; i++) {
      u[i] += ((o[i] - h[i]) * k - u[i] * c) * e
      h[i] += u[i] * e
      if (h[i] < -this.g.spec.drop) {
        if (i < 2) front = Math.max(front, -u[i])
        else rear = Math.max(rear, -u[i])
        h[i] = -this.g.spec.drop
        u[i] *= -0.3
      } else if (h[i] > 0.56) {
        h[i] = 0.56
        u[i] = Math.min(0, u[i])
      }
    }
    if (this.cool <= 0 && Math.max(front, rear) > 1) {
      this.cool = 0.16
      const s = ht(Math.max(front, rear) / 4, 0.25, 1)
      if (front > 1) this.spark(1, s)
      if (rear > 1) this.spark(-1, s)
      g.audio.slam(s)
      g.rig.shake = Math.min(1, g.rig.shake + s * 0.4)
    }
    if (!hy && h.every((a, i) => Math.abs(a) < 2e-3 && Math.abs(u[i]) < 0.03)) {
      this.h = null
      u.fill(0)
    }
  }
  spark(d, s) {
    const { g } = this, v = g.v
    scrape(g.fx, v.x, v.z, v.r, g.spec, d, s)
  }
  idle() {
    const g = this.g
    g.audio.dance = this.dance && this.live && g.state === 'play'
  }
  key(c) {
    if (!this.live) return false
    const g = this.g, t = this.t
    if (c === 'KeyG' && t.jump) {
      if (g.v.y > 0 || g.v.vy > 0) return true
      g.v.vy = 9.2
      g.audio.leap()
      return true
    }
    if (!t.hydro) return false
    if (SIDE[c]) {
      const up = !this.side.has(c)
      this.still()
      up ? this.side.add(c) : this.side.delete(c)
      g.audio.pump(up)
    } else if (c === 'KeyU' || c === 'KeyO') {
      const d = c === 'KeyU' ? 1 : -1
      this.still()
      this.side.clear()
      this.lvl = ht(this.lvl + d, -1, 1)
      g.audio.pump(d > 0)
    } else if (c === 'KeyM') {
      if (this.cool > 0) return true
      this.cool = 0.12
      this.loose = 0.55
      for (let i = 0; i < 4; i++) this.u[i] = 3.3
      g.audio.pump(true)
    } else if (c === 'KeyB') {
      this.dance = !this.dance
      this.three = 0
      g.ui.pop(Ee(this.dance ? 'dvDance' : 'dvStop'), 'g')
    } else if (c === 'KeyN') {
      this.dance = false
      this.three = (this.three + 1) % 3
      g.audio.pump(this.three > 0)
    } else return false
    return true
  }
  still() {
    this.dance = false
    this.three = 0
  }
  wire() {
    const v = this.g.v, h = this.h
    return h || v.y > 0 ? [v.y, ...(h || [0, 0, 0, 0])] : []
  }
  button(cls, t) {
    return `<button class="${cls}" data-a="d-open">${Ee(t)}</button>`
  }
  show(id) {
    for (const b of document.querySelectorAll('#ui [data-a=d-open]')) b.hidden = !this.t.on
    if (id === 'dev') this.draw()
  }
  unlock() {
    this.t.on = 1
  }
  open() {
    const u = this.g.ui
    if (!this.t.on || u.cur === 'dev') return
    this.from = u.cur
    u.show('dev')
  }
  close() {
    this.g.ui.show(this.from)
    at(`#${this.from} [data-a=d-open]`)?.focus({ preventScroll: true })
  }
  act(e, v) {
    const g = this.g, t = this.t
    if (e === 'd-open') return this.open()
    if (e === 'd-close') return this.close()
    if (!t.on) return
    if (e === 'd-coin') {
      g.save.credits = Math.min(999999999, g.save.credits + 100000)
      g.audio.buy()
      g.ui.wallet()
    } else if (e === 'd-off') {
      for (const k of SW) t[k] = 0
      t.speed = 1
      this.clear()
    } else if (e === 'd-set') {
      const [k, x] = String(v).split(':')
      if (SW.includes(k)) t[k] = +x ? 1 : 0
      else if (k === 'speed' && MUL.includes(+x)) t.speed = +x
      if (k === 'hydro' && !t.hydro) {
        this.still()
        this.side.clear()
        this.lvl = 0
      }
    }
    g.store()
    this.draw()
    at(`#dev [data-a="${e}"]${v ? `[data-v="${v}"]` : ''}`)?.focus({ preventScroll: true })
  }
  draw() {
    const t = this.t, seg = (k, l) => `<div class="seg">${l.map(([v, n]) => `<button data-a="d-set" data-v="${k}:${v}" class="${t[k] === v ? 'on' : ''}" aria-pressed="${t[k] === v}">${n}</button>`).join('')}</div>`
    const row = (k, l) => `<div class="opt"><span>${Ee('dv-' + k)}</span>${seg(k, l)}</div>`, yes = [[1, Ee('on')], [0, Ee('off')]]
    const keys = Ee('dvKeys').map((k, i) => i % 2 ? `<span>${k}</span>` : `<b>${k}</b>`).join('')
    at('#dev .cols').innerHTML = `<div class="panel"><div class="opt"><span>${Ee('credits')}</span><button class="sv" data-a="d-coin">+100.000</button></div>${SW.map(k => row(k, yes)).join('')}${row('speed', MUL.map(m => [m, '×' + m]))}<button class="ghost" data-a="d-off">${Ee('dvOff')}</button></div>
<div class="panel"><h2>${Ee('controls')}</h2>${this.g.mob.on ? `<p class="lab">${Ee('dvTouch')}</p>` : `<div class="keys">${keys}</div>`}<p class="lab">${Ee('dvNote')}</p></div>`
  }
}

export function scrape(fx, x, z, r, spec, d, s) {
  const a = Math.sin(r), b = Math.cos(r), l = spec.L / 2 - 0.25
  for (const k of [-1, 1]) fx.sparks(x + a * l * d + b * k * spec.W * 0.3, z + b * l * d - a * k * spec.W * 0.3, a * d * 0.6 + b * k * 0.6, b * d * 0.6 - a * k * 0.6, Math.round(5 + s * 11))
}
