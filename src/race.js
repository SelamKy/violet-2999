import { Ee, Do, mr, at } from './game.js'
import { Track, at as spot, loc, slot, onRing, LEN, START, SPRINT, TRAP } from './ring.js'

const COUNT = 4, LATE = [40, 120], NAMES = ['sprint', 'lap']
const lapse = v => {
  const t = Math.round(v * 100) / 100, m = Math.floor(t / 60)
  return `${m}:${(t - m * 60).toFixed(2).padStart(5, '0')}`
}
const el = (tag, cls, text) => {
  const d = document.createElement(tag)
  if (cls) d.className = cls
  if (text !== undefined) d.textContent = text
  return d
}
const btn = (a, v, text, cls, title) => {
  const b = el('button', cls, text)
  b.dataset.a = a
  if (v !== null) b.dataset.v = v
  if (title) b.title = title
  return b
}

export class Race {
  constructor(w) {
    this.w = w
    this.g = w.g
    this.opt = { t: 0, q: 0 }
    this.num = 0
    this.cur = null
    this.trap = new Map()
    this.last = null
  }
  get can() {
    return !this.w.net || this.w.net.host
  }
  get on() {
    return !!this.cur && !this.cur.over
  }
  get mine() {
    const r = this.cur
    return this.on && r.mine && !r.mine.out ? r.mine : null
  }
  get held() {
    return !!this.mine && this.cur.el < 0
  }
  info() {
    if (!this.on) return null
    const p = this.cur.cars.filter(c => !c.out && !c.time).map(c => c.id)
    return p.length ? { n: this.cur.n, t: this.cur.t, q: this.cur.q, p, e: Math.max(-10, this.cur.el) } : null
  }
  trapInfo() {
    return [...this.trap].map(([id, o]) => [id, o.n, o.v])
  }
  load(rc, tv) {
    this.pend = rc
    this.trap = new Map(tv.map(([id, n, v]) => [id, { n, v }]))
    this.last = null
  }
  enter() {
    this.s = null
    if (this.pend) {
      this.begin(this.pend, this.pend.e)
      this.g.ui.pop(Ee('specR'))
      this.pend = null
    }
    this.bar()
    this.list()
    if (this.auto) {
      this.auto = false
      this.start()
    }
  }
  clear() {
    if (this.cur?.mine) this.g.v.s = this.g.spec.stats
    this.cur = null
    this.count('')
    this.close()
  }
  reset() {
    this.clear()
    this.pend = null
    this.auto = false
    this.trap.clear()
    this.last = null
  }
  act(e, v) {
    if (e === 'w-rt') this.opt.t = +v ? 1 : 0
    else if (e === 'w-eq') this.opt.q = this.opt.q ? 0 : 1
    else if (e === 'w-race') {
      if (this.w.on) return this.start()
      this.w.quit()
      this.auto = true
      return this.g.start('world')
    } else if (e === 'w-out') return this.quit()
    else if (e === 'w-close') {
      if (this.cur) this.cur.hide = true
      return this.close()
    }
    else if (e === 'w-ring') {
      if (this.mine) return
      const p = slot(this.w.me)
      return this.w.place(p.x, p.z, p.r)
    } else return
    this.w.on ? this.bar() : this.w.menu()
  }
  start() {
    if (!this.can || !this.w.on) return
    this.num++
    const d = { n: this.num, t: this.opt.t, q: this.opt.q ? this.g.save.car : '', p: [this.w.me, ...this.w.ps.keys()].slice(0, 8) }
    this.w.net?.send({ k: 'g', d })
    this.begin(d)
  }
  begin(d, e = -COUNT) {
    const g = this.g, w = this.w
    this.clear()
    const name = id => id === w.me ? w.self().n : w.ps.get(id)?.n
    const cars = d.p.filter(name).map(id => ({ id, n: name(id), tr: new Track(d.t), time: 0, top: 0, out: false }))
    if (!cars.length) return
    const mine = cars.find(c => c.id === w.me) || null
    this.cur = { ...d, cars, mine, el: e, real: !!w.net, t0: performance.now() - e * 1000, first: 0, over: false, beep: 9, go: 0 }
    if (mine) {
      if (g.state === 'pause' || g.block) g.resume()
      const p = slot(d.p.indexOf(w.me))
      w.place(p.x, p.z, p.r)
      g.v.s = (d.q && mr.some(m => m.id === d.q) ? Do(d.q) : g.spec).stats
      g.hold = 0
      g.shield = 100
      this.count(Ee('ready2'), true)
    }
    this.bar()
  }
  msg(m) {
    if (m.k === 'g') {
      if (this.w.on) return this.begin(m.d)
      if (m.d.p.includes(this.w.me)) this.w.net?.send({ k: 'q', d: m.d.n })
      this.pend = { ...m.d, p: m.d.p.filter(i => i !== this.w.me), e: -COUNT }
      return
    }
    if (m.k === 'v') return this.pass(m.id, m.d)
    this.skip(m.id)
    const r = this.cur, c = r?.cars.find(o => o.id === m.id)
    if (!c || c.time || c.out) return
    if (m.k === 'f' && m.d[0] === r.n) {
      c.time = m.d[1]
      c.top = m.d[2]
      r.first ||= Math.max(0.01, r.el)
      this.g.ui.pop(`${c.n} ${lapse(c.time)}`)
    } else if (m.k === 'q' && m.d === r.n) {
      c.out = true
      this.w.line(c.n, Ee('leftR'))
    }
    this.results()
  }
  skip(id) {
    if (!this.pend) return
    this.pend.p = this.pend.p.filter(i => i !== id)
    if (!this.pend.p.length) this.pend = null
  }
  left(id) {
    this.skip(id)
    const c = this.cur?.cars.find(o => o.id === id)
    if (c && !c.time) c.out = true
    this.results()
  }
  quit() {
    const c = this.mine
    if (!c) return
    if (!c.time) this.w.net?.send({ k: 'q', d: this.cur.n })
    if (!c.time) c.out = true
    if (this.cur.cars.length === 1) this.clear()
    else this.settle()
    this.count('')
    this.bar()
  }
  settle() {
    this.g.v.s = this.g.spec.stats
  }
  redo() {
    const c = this.mine
    if (!c || c.time) return this.w.home()
    if (!this.w.net && this.cur.cars.length === 1) return this.start()
    if (this.held) return
    const p = spot(START + Math.max(0, c.tr.prog))
    this.w.place(p.x, p.z, p.r)
  }
  count(t, small) {
    const e = at('#hud .cnt')
    if (!e) return
    e.textContent = t
    e.classList.toggle('on', !!t)
    e.classList.toggle('sm', !!small)
  }
  order() {
    const rank = c => c.time ? c.time : c.out ? 3e9 : 1e9 - c.tr.prog
    return [...this.cur.cars].sort((a, b) => rank(a) - rank(b))
  }
  own() {
    return !this.g.dev.taint && (!this.cur?.mine || this.cur.over || !this.cur.q || this.cur.q === this.g.save.car)
  }
  tick(dt, now, live) {
    const g = this.g, v = g.v, o = loc(v.x, v.z), r = this.cur
    if (live) this.gate(o)
    if (!r || r.over) return
    const was = r.el, me = this.mine, kmh = Math.abs(v.vf) * 3.6
    r.el = r.real ? (now - r.t0) / 1000 : live ? was + dt : was
    if (me) {
      g.shield = 100
      if (r.el < 0) {
        const n = Math.ceil(-r.el)
        if (n !== r.beep && n < COUNT) {
          this.count(String(n))
          g.audio.tone(523, 0.16, 'square', 0.12)
        }
        r.beep = n
      } else if (!r.go) {
        r.go = 1
        this.count(Ee('go2'))
        g.audio.tone(1046, 0.5, 'square', 0.14)
      }
      if (r.go === 1 && r.el > 0.9) {
        r.go = 2
        this.count('')
      }
      if (r.el >= 0 && !me.time) {
        me.top = Math.min(600, Math.max(me.top, kmh))
        const h = me.tr.step(v.x, v.z)
        if (h?.done) this.finish(Math.max(1, r.el - h.over / Math.max(5, v.speed)))
        else if (h && r.t) g.audio.chip()
      }
    }
    for (const c of r.cars) {
      const b = c !== r.mine && !c.time && !c.out && r.el >= 0 && this.w.rivals.get(c.id)
      if (b?.seen) c.tr.step(b.box.x, b.box.z)
    }
    if (r.first && r.el > r.first + LATE[r.t] || r.cars.length > 1 && r.el > 900) for (const c of r.cars) if (!c.time && !c.out) {
      c.out = true
      if (c === r.mine) this.w.net?.send({ k: 'q', d: r.n })
    }
    if (r.cars.every(c => c.time || c.out)) {
      r.over = true
      if (r.mine) this.settle()
      this.results()
      this.bar()
    }
  }
  finish(t) {
    const g = this.g, r = this.cur, me = r.mine, s = g.save.race, k = NAMES[r.t]
    me.time = Math.min(3600, Math.round(t * 1000) / 1000)
    me.top = Math.round(me.top * 10) / 10
    r.first ||= Math.max(0.01, r.el)
    this.w.net?.send({ k: 'f', d: [r.n, me.time, me.top] })
    if (this.own()) {
      if (!s[k] || me.time < s[k]) {
        r.rec = true
        s[k] = me.time
      }
      s.top = Math.max(s.top, me.top)
      g.store()
    }
    g.audio.win()
    g.fx.burst(g.v.x, g.v.z, g.car.neonC)
    g.gfx.final.uniforms.flash.value = 0.12
    this.count('')
    this.results()
  }
  gate(o) {
    const s = this.s
    this.s = o
    if (!s || Math.abs(o.d) > 18.5 || Math.abs(o.s - s.s) > 30 || (s.s - TRAP) * (o.s - TRAP) > 0 || o.s === TRAP) return
    const v = Math.round(Math.abs(this.g.v.vf) * 36) / 10
    if (v < 20) return
    if (this.g.dev.taint) return this.g.ui.pop(`${Math.round(v)} km/h · ${Ee('dvTrap')}`)
    this.pass(this.w.me, v)
    this.w.net?.send({ k: 'v', d: v })
    this.g.ui.pop(`${Ee('trap')} ${Math.round(v)} km/h`, 'g')
    this.g.audio.beep(1560)
    const r = this.g.save.race
    if (this.own() && v > r.top) {
      r.top = v
      this.g.store()
    }
  }
  pass(id, v) {
    const n = id === this.w.me ? this.w.self().n : this.w.ps.get(id)?.n
    if (!n) return
    const o = this.trap.get(id)
    if (!o || v > o.v) this.trap.set(id, { n, v })
    this.last = { n, v }
    if (id !== this.w.me && this.w.on) this.w.line(n, `${Math.round(v)} km/h`)
    this.list()
  }
  list() {
    if (!this.w.on) return
    const l = [...this.trap.values()].sort((a, b) => b.v - a.v).slice(0, 5), e = at('#soc .trap')
    this.g.level?.ring?.board(Ee('trap'), this.last, l)
    e.replaceChildren()
    if (!l.length) return
    e.append(el('b', '', Ee('trap')))
    l.forEach((o, i) => {
      const d = el('div')
      d.append(el('i', 'num', i + 1), el('span', '', o.n), el('em', 'num', Math.round(o.v)))
      e.append(d)
    })
  }
  bar() {
    const e = at('#soc .race')
    if (!e) return
    e.replaceChildren()
    if (this.mine) return e.append(btn('w-out', null, Ee('raceOut')))
    if (this.can) {
      const seg = el('div', 'rt')
      NAMES.forEach((k, i) => seg.append(btn('w-rt', i, Ee(k), this.opt.t === i ? 'on' : '')))
      if (this.w.net) seg.append(btn('w-eq', null, Ee('eq'), this.opt.q ? 'on' : '', Ee('eqS')))
      e.append(seg, btn('w-race', null, Ee('raceGo') + (this.g.mob.on ? '' : ' (F)'), 'go'))
    } else e.append(el('span', '', Ee(this.on ? 'raceRun' : 'raceH')))
    e.append(btn('w-ring', null, Ee('toRing')))
  }
  close() {
    at('#res')?.replaceChildren()
    at('#res')?.classList.remove('on')
  }
  results() {
    const r = this.cur, e = at('#res')
    if (!r?.mine || !e || r.hide || !r.over && !r.mine.time) return
    const t = el('div', 'tb')
    t.append(el('span', '', Ee('rank')), el('span', '', Ee('driver')), el('span', '', Ee('time')), el('span', '', Ee('topS')))
    this.order().forEach((c, i) => {
      const k = c === r.mine ? 'me' : ''
      t.append(el('b', k + ' num', c.time ? i + 1 : '-'), el('b', k, c.n), el('b', k + ' num', c.time ? lapse(c.time) : Ee(c.out ? 'dnf' : 'racing')), el('b', k + ' num', c.time ? `${Math.round(c.top)} km/h` : '-'))
    })
    const b = el('div', 'bt')
    if (this.can) b.append(btn('w-race', null, Ee('rematch'), 'go'))
    b.append(btn('w-close', null, Ee('close')))
    e.replaceChildren(el('h2', '', `${Ee('results')}: ${Ee(NAMES[r.t])}`))
    if (r.rec) e.append(el('p', '', Ee('newBest')))
    e.append(t, b)
    e.classList.add('on')
  }
  hud() {
    const g = this.g, v = g.v, r = this.cur, me = r.mine, o = loc(v.x, v.z), p = spot(o.s), ring = onRing(v.x, v.z)
    const wrong = !me.time && ring && v.vf > 3 && Math.sin(v.r) * p.dx + Math.cos(v.r) * p.dz < -0.3, miss = !me.time && ring && me.tr.miss
    const best = g.save.race[NAMES[r.t]], left = Math.max(0, (r.t ? LEN : SPRINT) - me.tr.prog)
    g.showCam = false
    g.ui.hud({
      num: `${this.order().indexOf(me) + 1}/${r.cars.length}`, title: Ee(NAMES[r.t]),
      sub: miss ? Ee('miss') : wrong ? Ee('wrong') : r.t ? `${Ee('cp')} ${me.tr.k - 1}/${me.tr.n}` : `${Math.round(me.time ? 0 : left)} m`, warn: wrong || miss,
      clock: lapse(me.time || Math.max(0, r.el)), csub: `${Ee('topS')} ${Math.round(me.top)} km/h`, coin: false, low: false,
      kmh: Math.round(Math.abs(v.vf) * 3.6), gear: r.el < 0 ? 'P' : v.gear < 0 ? 'R' : 'D', nitro: v.nitro, shield: 100, cam: false, hold: '', prog: 0,
      hint: best && r.el < 5 ? `${Ee('best')} ${lapse(best)}` : ''
    })
    g.ui.mapDraw(v, null, g.movers.items, false)
    g.ui.padDraw(v, null, null, g.sens)
  }
  hint() {
    const { x, z, speed } = this.g.v, o = loc(x, z)
    return !this.on && Math.abs(o.d) < 18 && Math.abs(o.s - START) < 45 && speed < 12 ? Ee(this.can ? this.g.mob.on ? 'raceM' : 'raceK' : 'raceH') : ''
  }
  map(x, c) {
    const p = spot(START), { w, h } = this.g.ui.mk, [a, b] = c(p.x, p.z), mx = Math.max(7, Math.min(w - 7, a)), my = Math.max(7, Math.min(h - 7, b))
    x.fillStyle = '#2fe08a'
    x.beginPath()
    x.moveTo(mx, my - 6)
    x.lineTo(mx + 5, my)
    x.lineTo(mx, my + 6)
    x.lineTo(mx - 5, my)
    x.fill()
  }
  menu() {
    const s = this.g.save.race, seg = NAMES.map((k, i) => `<button data-a="w-rt" data-v="${i}" class="${this.opt.t === i ? 'on' : ''}">${Ee(k)}</button>`).join('')
    const pb = [['sprint', s.sprint && lapse(s.sprint)], ['lap', s.lap && lapse(s.lap)], ['pbTop', s.top && `${Math.round(s.top)} km/h`]].map(([k, v]) => `<div>${Ee(k)}<b class="num">${v || '-'}</b></div>`).join('')
    return `<div class="panel rc"><div><h2>${Ee('race')}</h2><p class="lab">${Ee('raceS')}</p></div><div class="pb">${pb}</div>
<div class="opt"><span>${Ee('raceT')}</span><div class="seg">${seg}</div></div><button class="cta" data-a="w-race">${Ee('raceGo')}</button></div>`
  }
}
