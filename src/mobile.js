import { Ee } from './game.js'

const at = (s, e = document) => e.querySelector(s)
const lim = (v, a, b) => Math.min(b, Math.max(a, v))
const svg = (d, w = 2.2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`
const ICON = {
  left: svg('<path d="M15.500 4.500L8 12l7.500 7.500"/>', 3.4),
  right: svg('<path d="M8.500 4.500L16 12l-7.500 7.500"/>', 3.4),
  gas: svg('<path d="M5 12.500l7-7 7 7M5 19l7-7 7 7"/>', 3),
  brake: svg('<path d="M5 5l7 7 7-7M5 11.500l7 7 7-7"/>', 3),
  hand: svg('<circle cx="12" cy="12" r="6.200"/><path d="M3.800 5.800a10.300 10.300 0 0 0 0 12.400M20.200 5.800a10.300 10.300 0 0 1 0 12.400M10.500 15V9.200h2a1.700 1.700 0 0 1 0 3.400h-2"/>', 2),
  boost: svg('<path d="M13.500 2.500L5 13.500h6l-1 8 8.500-11h-6z"/>'),
  horn: svg('<path d="M3.500 9.500v5h3.500l7 4.500V5L7 9.500zM17.500 9a4.300 4.300 0 0 1 0 6M20 6.500a8 8 0 0 1 0 11"/>'),
  sd: svg('<path d="M8 3.500h9l-3 17H5zM8.500 12h6"/>'),
  su: svg('<path d="M7 3.500h9l3 17h-9zM10 12h6M13 9v6"/>'),
  hyd: svg('<path d="M4 20h16M7 20V11M17 20V11M4 9l3-4 3 4M14 5l3 4 3-4"/>'),
  cam: svg('<path d="M3 7.500h4L8.800 5h6.400L17 7.500h4v11.500H3z"/><circle cx="12" cy="13" r="3.500"/>'),
  back: svg('<path d="M4.500 5v5h5M5 10a8 8 0 1 1-.700 5"/>'),
  menu: svg('<path d="M6 21V3.500M6 4.500h12.500l-3 4 3 4H6"/>'),
  chat: svg('<path d="M3.500 4.500h17v11.500H11l-4.500 4V16h-3z"/>'),
  flag: svg('<path d="M6 21V3.500M6 4.500h12.500l-3 4 3 4H6"/>'),
  close: svg('<path d="M5.500 5.500l13 13M18.500 5.500l-13 13"/>', 2.6),
  turn: svg('<rect x="7.500" y="2.500" width="9" height="15" rx="1.600"/><path d="M3 15.500v3.500a2 2 0 0 0 2 2h8M10.500 18.500L13 21l-2.500 2.500"/>', 1.6)
}
const WHEEL = '<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" fill="none" stroke="#0b0d11" stroke-width="17"/><circle cx="60" cy="60" r="50" fill="none" stroke="#3d444f" stroke-width="13"/><path d="M47.100 11.700a50 50 0 0 1 25.800 0" fill="none" stroke="#ff5426" stroke-width="13"/><path d="M15 56h30l6-10h18l6 10h30v9H78l-9 13-3 27H54l-3-27-9-13H15z" fill="#2b3038"/><circle cx="60" cy="61" r="9" fill="#ff5426"/></svg>'
const TURN = 126, SHUT = ['m-shut', 'w-race', 'w-out', 'w-ring', 'w-tp', 'w-emo', 'w-say']

export class Mobile {
  constructor(g) {
    this.g = g
    this.on = matchMedia('(pointer:coarse)').matches
    this.pts = new Map()
    this.btns = []
    this.vis = {}
    if (!this.on) return
    document.body.classList.add('tch')
    this.ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1
    this.app = matchMedia('(display-mode:fullscreen),(display-mode:standalone)').matches || !!navigator.standalone
    this.preset = Math.min(screen.width, screen.height) >= 700 ? 'medium' : 'phone'
    this.build = at('meta[name=build]')?.content
    this.want = true
    this.events()
    this.worker()
  }
  events() {
    const stop = e => e.preventDefault(), hard = { passive: false }
    addEventListener('pointermove', e => this.move(e))
    addEventListener('pointerup', e => {
      this.up(e)
      this.tap()
    })
    addEventListener('pointercancel', e => this.up(e))
    for (const k of ['touchend', 'touchcancel']) addEventListener(k, e => e.touches.length || this.drop())
    addEventListener('blur', () => this.drop())
    addEventListener('touchmove', e => e.touches.length > 1 && e.cancelable && e.preventDefault(), hard)
    for (const k of ['gesturestart', 'gesturechange', 'dblclick']) document.addEventListener(k, stop, hard)
    for (const k of ['contextmenu', 'selectstart', 'dragstart']) document.addEventListener(k, e => e.target.closest?.('input') || e.preventDefault())
    addEventListener('pointerdown', e => {
      if (this.open && !e.target.closest('#soc .dr')) this.shut()
    }, true)
    addEventListener('focusout', () => setTimeout(() => scrollTo(0, 0), 60))
    addEventListener('orientationchange', () => setTimeout(() => dispatchEvent(new Event('resize')), 300))
    matchMedia('(orientation:portrait)').addEventListener('change', e => {
      this.drop()
      if (e.matches) this.g.pause()
    })
    document.addEventListener('visibilitychange', () => {
      this.drop()
      if (document.hidden) {
        this.want = true
        this.g.audio.c?.suspend().catch(() => {})
      } else {
        this.sound()
        this.reg?.update().catch(() => {})
      }
    })
    addEventListener('beforeinstallprompt', e => {
      e.preventDefault()
      this.ask = e
      this.fresh()
    })
    addEventListener('appinstalled', () => {
      this.ask = null
      this.fresh()
    })
  }
  worker() {
    const w = navigator.serviceWorker
    if (!this.build || !w) return
    w.addEventListener('message', e => {
      if (!e.data?.build || e.data.build === this.build) return
      this.old = true
      this.renew()
    })
    w.startMessages()
    w.register('sw.js', { updateViaCache: 'none' }).then(r => this.reg = r).catch(() => {})
  }
  renew() {
    if (this.old && this.g.state === 'menu' && !this.g.busy && this.g.ui.cur === 'home') location.reload()
  }
  fresh() {
    if (this.g.ui?.cur === 'home') this.g.ui.home()
  }
  get install() {
    return this.on && !this.app && (!!this.ask || this.ios && !!this.build)
  }
  sound() {
    const a = this.g.audio
    if (!document.hidden && a.ready && a.c.state !== 'running') a.c.resume().catch(() => {})
  }
  tap() {
    this.g.audio.unlock()
    this.sound()
    if (!this.want) return
    this.want = false
    const d = document.documentElement, f = d.requestFullscreen || d.webkitRequestFullscreen
    if (this.app || !f || document.fullscreenElement) return this.lock()
    try {
      Promise.resolve(f.call(d, { navigationUI: 'hide' })).then(() => this.lock()).catch(() => {})
    } catch {}
  }
  lock() {
    try {
      screen.orientation?.lock?.('landscape')?.catch(() => {})
    } catch {}
  }
  buzz(n = 9) {
    try {
      navigator.vibrate?.(n)
    } catch {}
  }
  bind() {
    if (!this.on) return
    this.drop()
    const hold = (k, c, t = '', g = '') => `<button class="tb ${c}" data-k="${k}" data-g="${g}" aria-label="${t}">${ICON[k]}${t ? `<span>${t}</span>` : ''}</button>`
    const key = (i, code, t, c = '') => `<button class="tb sm ${c}" data-p="${code}" aria-label="${t}">${ICON[i]}</button>`
    const e = this.el = at('#touch')
    e.innerHTML = `<div class="lf"><div class="mini"><button class="tb sm" data-k="horn" data-g="" aria-label="${Ee('horn')}">${ICON.horn}</button>${key('cam', 'KeyC', Ee('camera'))}${key('back', 'KeyR', Ee('respawn'), 'o-back')}<button class="tb sm o-menu" data-m="1" aria-label="${Ee('panelM')}">${ICON.menu}${ICON.chat}</button>${key('sd', 'KeyZ', Ee('shiftD'), 'pdl')}</div>
<div class="str s-arrows">${hold('left', '', '', 's')}${hold('right', '', '', 's')}</div>
<div class="str s-slider" data-ax="slider"><u></u><i></i></div>
<div class="str s-wheel" data-ax="wheel">${WHEEL}</div></div>
<div class="rt"><div class="act"><button class="tb md o-item" data-p="KeyE" aria-label="${Ee('power')}"></button><button class="tb md em o-race" data-p="KeyF">${ICON.flag}<span>${Ee('race')}</span></button>${hold('hand', 'md', Ee('handS'))}${hold('boost', 'md nt', Ee('nitro'))}${key('su', 'KeyX', Ee('shiftU'), 'pdl')}</div>
<div class="ped">${hold('brake', '', Ee('brakeR'), 'p')}${hold('gas', 'em', Ee('gas'), 'p')}</div></div>
<div class="dvb"><button class="tb sm o-hy" data-h="1" aria-label="${Ee('dv-hydro')}">${ICON.hyd}</button><button class="tb sm o-jp" data-p="KeyG"><span>${Ee('dvJ')}</span></button><div class="dvp"><button class="tb sm em" data-k="pop" data-g=""><span>${Ee('dvPop')}</span></button>${['KeyI', 'KeyK', 'KeyJ', 'KeyL', 'KeyU', 'KeyO', 'KeyM', 'KeyB', 'KeyN'].map((c, i) => `<button class="tb sm" data-p="${c}"><span>${Ee('dvB')[i]}</span></button>`).join('')}</div></div>`
    this.btns = [...e.querySelectorAll('.tb')]
    this.o = Object.fromEntries(['back', 'menu', 'item', 'race'].map(k => [k, at('.o-' + k, e)]))
    this.nt = at('.nt', e)
    this.res = at('#res')
    this.vis = {}
    this.item = 0
    for (const k in this.o) this.o[k].classList.add('no')
    for (const b of e.children) {
      b.addEventListener('pointerdown', p => this.down(p))
      b.addEventListener('touchstart', p => p.preventDefault(), { passive: false })
    }
    at('#hud').addEventListener('pointerup', p => {
      const b = !p.isPrimary && p.target.closest('[data-a]')
      if (b && !b.disabled && !b.closest('.dr')) this.g.action(b.dataset.a, b.dataset.v)
    })
    const dr = at('#soc .dr'), x = document.createElement('button')
    x.className = 'x'
    x.dataset.a = 'm-shut'
    x.setAttribute('aria-label', Ee('close'))
    x.innerHTML = ICON.close
    dr.prepend(x)
    dr.addEventListener('click', p => SHUT.includes(p.target.closest('[data-a]')?.dataset.a) && this.shut())
    const ui = at('#ui'), tip = document.createElement('div'), rot = document.createElement('div')
    tip.id = 'tip'
    tip.innerHTML = `<div><h2>${Ee('iosT')}</h2><ol>${Ee('iosS').map(t => `<li>${t}</li>`).join('')}</ol><div class="btns"><button class="p" data-a="m-tip">${Ee('okB')}</button></div></div>`
    rot.id = 'rot'
    rot.innerHTML = `${ICON.turn}<h2>${Ee('rotate')}</h2><p>${Ee('rotateS')}</p>`
    ui.append(tip, rot)
    at('#say').enterKeyHint = 'send'
    this.apply()
  }
  apply() {
    if (!this.el) return
    const s = this.g.save.set
    this.drop()
    this.el.dataset.s = s.steer
    this.el.classList.toggle('man', s.gear === 'man')
    this.el.style.setProperty('--bo', s.bop)
    this.fit()
  }
  fit() {
    if (!this.el) return
    const h = innerHeight, small = h <= 520, s = this.g.save.set.bsize * (small ? 1 : 1.25)
    this.el.style.setProperty('--bs', Math.min(s, h / 300, innerWidth / 530).toFixed(3))
    if (!this.el.offsetHeight) return
    const m = at('#map'), lf = at('.lf', this.el), rt = at('.rt', this.el), hud = at('#hud')
    const k = lim(Math.min((lf.offsetTop - m.offsetTop - 8) / (m.offsetHeight || 1), (small ? 132 : 240) / (m.offsetWidth || 1)), 0.3, 1)
    m.style.transform = `scale(${k.toFixed(3)})`
    hud.style.setProperty('--free', Math.max(44, rt.offsetTop - m.offsetTop - 8) + 'px')
  }
  down(e) {
    const b = e.target.closest('.tb,[data-ax]')
    if (!b || !this.el.contains(b)) return
    e.preventDefault()
    if (document.activeElement?.tagName === 'INPUT') document.activeElement.blur()
    const d = b.dataset
    if (d.ax) {
      if ([...this.pts.values()].some(p => p.ax)) return
      const p = { ax: b, v: 0, a: this.angle(b, e) }
      this.pts.set(e.pointerId, p)
      b.classList.add('hd')
      this.steer(p, e)
      return this.buzz(5)
    }
    this.pts.set(e.pointerId, { b })
    this.hold()
    this.buzz()
    if (d.p) this.g.input.press(d.p)
    else if (d.m) this.show()
    else if (d.h) b.parentElement.classList.toggle('open')
  }
  move(e) {
    const p = this.pts.get(e.pointerId)
    if (!p) return
    if (p.ax) return this.steer(p, e)
    const g = p.b.dataset.g
    if (!g) return
    const b = document.elementFromPoint(e.clientX, e.clientY)?.closest('#touch [data-k]')
    if (!b || b === p.b || b.dataset.g !== g) return
    p.b = b
    this.hold()
    this.buzz()
  }
  up(e) {
    const p = this.pts.get(e.pointerId)
    if (!p) return
    this.pts.delete(e.pointerId)
    p.ax ? this.free(p.ax) : this.hold()
  }
  drop() {
    const ax = [...this.pts.values()].find(p => p.ax)
    this.pts.clear()
    if (ax) this.free(ax.ax)
    this.hold()
  }
  hold() {
    const on = new Set([...this.pts.values()].map(p => p.b)), t = this.g.input.t
    for (const k of Object.keys(t)) t[k] = 0
    for (const b of this.btns) {
      b.classList.toggle('dn', on.has(b))
      if (b.dataset.k && on.has(b)) t[b.dataset.k] = 1
    }
  }
  angle(b, e) {
    const r = b.getBoundingClientRect()
    return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI
  }
  steer(p, e) {
    if (p.ax.dataset.ax === 'wheel') {
      const a = this.angle(p.ax, e), d = ((a - p.a) % 360 + 540) % 360 - 180
      p.a = a
      p.v = lim(p.v + d / TURN, -1, 1)
      p.ax.firstElementChild.style.transform = `rotate(${p.v * TURN}deg)`
    } else {
      const r = p.ax.getBoundingClientRect()
      p.v = lim(((e.clientX - r.left) / r.width * 2 - 1) * 1.2, -1, 1)
      p.ax.lastElementChild.style.left = 50 + p.v * 37 + '%'
    }
    const m = Math.max(0, Math.abs(p.v) - 0.05) / 0.95
    this.g.input.touchSteer = -Math.sign(p.v) * m ** 1.25
  }
  free(b) {
    b.classList.remove('hd')
    b.firstElementChild.style.transform = ''
    b.lastElementChild.style.left = ''
    this.g.input.touchSteer = 0
  }
  see(k, v) {
    if (this.vis[k] === v) return
    this.vis[k] = v
    this.o[k].classList.toggle('no', !v)
    if (!v && [...this.pts.values()].some(p => p.b === this.o[k])) this.drop()
  }
  sync(e) {
    if (!this.on) return
    const g = this.g, r = g.world.race, k = g.duel && !g.arena.done ? g.arena.mine?.[4] || 0 : 0
    this.see('back', !!g.duel)
    this.see('menu', !!g.free)
    const dv = g.dev.live, hy = dv && !!g.dev.t.hydro, jp = dv && !!g.dev.t.jump
    if (this.vis.hy !== hy || this.vis.jp !== jp) {
      this.el.classList.toggle('hy', this.vis.hy = hy)
      this.el.classList.toggle('jp', this.vis.jp = jp)
      this.drop()
    }
    this.see('item', k > 0)
    this.see('race', !!g.free && r.can && !!r.hint())
    if (k && k !== this.item) {
      const i = new Image()
      i.src = g.arena.icons[k].toDataURL()
      i.alt = ''
      this.o.item.replaceChildren(i)
    }
    this.item = k
    const net = !!g.free && !!g.world.net, off = this.res.classList.contains('on'), n = Math.round(e.nitro * 50) * 2
    if (this.vis.net !== net) this.o.menu.classList.toggle('net', this.vis.net = net)
    if (this.vis.n !== n) this.nt.style.setProperty('--n', (this.vis.n = n) + '%')
    if (this.vis.off !== off) {
      this.el.classList.toggle('off', this.vis.off = off)
      if (off) this.drop()
    }
  }
  show() {
    this.open = true
    this.drop()
    at('#ui').classList.add('dro')
  }
  shut() {
    this.open = false
    at('#ui').classList.remove('dro')
  }
  screen(id) {
    if (!this.on) return
    this.drop()
    this.shut()
    if (id === 'hud') this.fit()
    if (id === 'home') setTimeout(() => this.renew(), 0)
  }
  tune(k) {
    if (!this.on || k !== 'bsize' && k !== 'bop') return
    this.apply()
    const u = at('#ui')
    u.classList.add('tune')
    clearTimeout(this.tuneT)
    this.tuneT = setTimeout(() => u.classList.remove('tune'), 900)
  }
  panel(seg) {
    const s = this.g.save.set, r = (k, a, b) => `<div class="opt"><label for="${k}">${Ee(k)}</label><input id="${k}" type="range" min="${a}" max="${b}" step=".05" value="${s[k]}" data-s="${k}"></div>`
    return `<h2>${Ee('touchT')}</h2><div class="opt"><span>${Ee('steerT')}</span>${seg('steer', ['slider', 'arrows', 'wheel'].map(k => [k, Ee('st-' + k)]))}</div>${r('bsize', 0.8, 1.3)}${r('bop', 0.3, 1)}`
  }
  async act(e) {
    const t = at('#tip')
    if (e === 'm-tip') t.classList.remove('on')
    else if (e === 'm-inst') {
      if (!this.ask) return t.classList.add('on')
      const a = this.ask
      this.ask = null
      await a.prompt().catch(() => {})
      this.fresh()
    }
  }
}
