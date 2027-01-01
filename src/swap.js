import { Do, mr, Xn, Lo, sh, Ee, at } from './game.js'
import { wall } from './ring.js'
import { lookOf } from './wheels.js'

const W = 5.7, H = 2.55, N = 44
const css = c => '#' + c.toString(16).padStart(6, '0')
const wide = () => at('#swap .cars')

function side(s, paint, neon, rim) {
  const path = a => a.map(([z, y]) => `${z} ${(-y).toFixed(3)}`).join('L'), edge = a => path([a[0], a[1], a[2]])
  const wheel = (z, r) => `<circle cx="${z}" cy="${-r}" r="${r + 0.04}" fill="#050608"/><circle cx="${z}" cy="${-r}" r="${r * s.rim}" fill="${rim}"/><circle cx="${z}" cy="${-r}" r="${r * s.rim * 0.8}" fill="#23262c"/><circle cx="${z}" cy="${-r}" r="${r * 0.16}" fill="${rim}"/>`
  const lamp = (a, c) => `<path d="M${edge(a.map(([z, y]) => [z, y - 0.1]))}" stroke="${c}" stroke-width=".07" fill="none"/>`
  return `<svg viewBox="${-W / 2} ${-H + 0.08} ${W} ${H}" aria-hidden="true"><path d="M${path([...s.top, ...s.under.toReversed()])}Z" fill="${paint}" stroke="#ffffff38" stroke-width=".025" stroke-linejoin="round"/><path d="M${path([...s.win.map(([z, , y]) => [z, y]), ...s.win.map(([z, y]) => [z, y]).toReversed()])}Z" fill="#1b2026" stroke="#ffffff38" stroke-width=".025"/>${lamp(s.top, '#ff3348')}${lamp(s.top.slice(-3), '#fff')}<path d="M${s.zr + s.rr + 0.12} ${-s.clear - 0.04}L${s.zf - s.rf - 0.12} ${-s.clear - 0.04}" stroke="${neon}" stroke-width=".05"/>${wheel(s.zr, s.rr)}${wheel(s.zf, s.rf)}</svg>`
}

export class Swap {
  constructor(g) {
    this.g = g
    this.from = 'pause'
    addEventListener('keydown', e => this.key(e))
  }
  get here() {
    return this.g.state !== 'menu' && (this.g.free || this.g.duel)
  }
  get why() {
    return this.g.duel ? Ee('swapMatch') : this.g.world.race.mine ? Ee('swapRace') : ''
  }
  button(cls) {
    return `<button class="${cls}" data-a="c-open">${Ee('swapT')}<small></small></button>`
  }
  sync() {
    const w = this.why
    this.was = w
    for (const b of document.querySelectorAll('#ui [data-a=c-open]')) {
      b.hidden = !this.here
      b.disabled = !!w
      b.lastElementChild.textContent = w
    }
    if (w && this.g.ui.cur === 'swap') this.close()
  }
  tick() {
    if (this.was !== this.why && ['pause', 'settings', 'swap'].includes(this.g.ui.cur)) this.sync()
  }
  show(id) {
    if (id === 'pause' || id === 'settings') this.sync()
    if (id === 'swap') this.draw()
  }
  act(e, v) {
    if (e === 'c-open') this.open()
    else if (e === 'c-close') this.close()
    else if (e === 'c-pick') this.pick(v)
  }
  open() {
    const g = this.g
    if (!this.here || this.why || g.ui.cur === 'swap') return
    this.from = g.ui.cur
    g.ui.show('swap')
  }
  close() {
    this.g.ui.show(this.from)
    at(`#${this.from} [data-a=c-open]`)?.focus({ preventScroll: true })
  }
  draw() {
    const g = this.g, own = mr.filter(c => g.save.owned.includes(c.id)), neon = css(Lo[g.save.neon])
    wide().innerHTML = own.map(c => `<button data-a="c-pick" data-v="${c.id}" class="${c === g.spec ? 'on' : ''}" aria-pressed="${c === g.spec}">${side(c, css(Xn[g.paintOf(c)].color), neon, css(lookOf(c, g.rims.of(c.id)).c))}<b>${c.name}</b><span class="num">${Math.round(c.stats.vmax * 3.6)} km/h</span>${c === g.spec ? `<em>${Ee('swapNow')}</em>` : ''}</button>`).join('')
    at('#swap .lab').textContent = Ee(own.length > 1 ? 'swapS' : 'swapOne')
    g.rims.draw()
    const b = at('#swap .cars .on')
    b?.scrollIntoView({ block: 'nearest' })
    setTimeout(() => g.ui.cur === 'swap' && b?.focus({ preventScroll: true }), 0)
  }
  key(e) {
    const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -2, ArrowDown: 2 }[e.code]
    if (!d || this.g.ui.cur !== 'swap' || this.g.rims.tab) return
    const l = [...wide().children], i = l.indexOf(document.activeElement), row = l.filter(b => b.offsetTop === l[0].offsetTop).length
    const n = i < 0 ? l.findIndex(b => b.classList.contains('on')) : i + (Math.abs(d) > 1 ? Math.sign(d) * row : d)
    e.preventDefault()
    l[n]?.focus()
  }
  pick(id) {
    const g = this.g
    if (!this.here || this.why || !g.save.owned.includes(id)) return
    if (id !== g.spec.id) this.swap(Do(id))
    g.resume()
  }
  swap(s) {
    const g = this.g, v = g.v, { x, z, r, nitro } = v, on = g.car.on, lamp = g.car.spot.intensity
    g.save.car = s.id
    g.store()
    g.spec = g.view = s
    g.setCar(s)
    g.car.on = on
    g.car.spot.intensity = lamp
    v.setSpec(s)
    const [a, b] = this.spot(x, z, r)
    g.world.place(a, b, r)
    v.nitro = nitro
    g.acc = g.hold = g.driftP = g.nearP = 0
    g.fx.clear()
    g.car.root.position.set(a, 0, b)
    g.car.root.rotation.y = r
    g.ui.pop(s.name, 'g')
    g.world.share()
  }
  spot(x, z, r) {
    const g = this.g, v = g.v, sn = Math.sin(r), cs = Math.cos(r), close = b => Math.hypot(b.x - x, b.z - z) < Math.hypot(b.hx, b.hz) + 14
    const solid = [...g.boxes, ...g.movers.items.filter(m => m.active && m.t !== 'laser').map(m => m.box), ...g.world.boxes()].filter(close)
    const fixed = g.boxes.filter(b => b.kind !== 'car' && close(b)), round = g.circles.filter(o => Math.hypot(o.x - x, o.z - z) < 16 + o.r)
    const free = (px, pz, m) => {
      const c = { x: px, z: pz, r, hl: v.hl + m, hw: v.hw + m }
      return !solid.some(b => sh(c, b).hit) && !round.some(o => {
        const dx = o.x - px, dz = o.z - pz, l = Math.max(0, Math.abs(dx * sn + dz * cs) - c.hl), w = Math.max(0, Math.abs(dx * cs - dz * sn) - c.hw)
        return Math.hypot(l, w) < o.r
      }) && ![[1, 1], [1, -1], [-1, 1], [-1, -1]].some(([i, j]) => wall(px + sn * c.hl * i + cs * c.hw * j, pz + cs * c.hl * i - sn * c.hw * j))
    }
    const open = (px, pz) => {
      const n = Math.ceil(Math.hypot(px - x, pz - z) / 0.4)
      for (let i = 1; i <= n; i++) {
        const c = { x: x + (px - x) * i / n, z: z + (pz - z) * i / n, r: 0, hl: 0.3, hw: 0.3 }
        if (wall(c.x, c.z) || fixed.some(b => sh(c, b).hit)) return false
      }
      return true
    }
    if (free(x, z, 0)) return [x, z]
    for (let d = 0.3; d < 12; d += 0.3) for (let i = 0; i < 16; i++) {
      const a = r + i * Math.PI / 8, px = x + Math.sin(a) * d, pz = z + Math.cos(a) * d
      if (free(px, pz, 0.12) && open(px, pz)) return [px, pz]
    }
    return g.world.spawn()
  }
}
