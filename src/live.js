import { Ee, No } from './game.js'

const BEAT = 15000, MAX = 16 * BEAT, KEY = 'valet-live-id'
const hex = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => b.toString(16).padStart(2, '0')).join('')

function browserId() {
  try {
    const old = localStorage.getItem(KEY)
    if (/^[0-9a-f]{32}$/.test(old)) return old
    const id = hex(16)
    localStorage.setItem(KEY, id)
    return id
  } catch {
    return hex(16)
  }
}

export class Live {
  constructor(g) {
    this.g = g
    this.n = null
    this.fails = 0
    this.last = 0
    this.wait = 1500
    if (location.protocol !== 'https:' || !document.querySelector('meta[name=build]')) return
    this.id = browserId()
    this.tab = hex(4)
    this.el = document.createElement('div')
    this.el.id = 'live'
    this.el.hidden = true
    this.el.innerHTML = '<i></i><b class="num"></b><span></span><b class="num"></b><span></span>'
    document.body.append(this.el)
    document.addEventListener('visibilitychange', () => this.now())
    addEventListener('online', () => {
      this.fails = 0
      this.now()
    })
    addEventListener('offline', () => this.show(null))
    addEventListener('pagehide', () => this.leave())
    addEventListener('pageshow', e => {
      if (!e.persisted) return
      this.gone = false
      this.tab = hex(4)
      this.now()
    })
    setInterval(() => {
      if (this.sent !== undefined && this.sent !== this.playing()) this.now()
    }, 1000)
    this.last = Date.now()
    this.plan()
  }
  playing() {
    return ['boot', 'menu'].includes(this.g.state) ? 0 : 1
  }
  now() {
    this.last = 0
    this.plan()
  }
  leave() {
    this.gone = true
    clearTimeout(this.timer)
    navigator.sendBeacon('/api/live', JSON.stringify({ id: this.id, t: this.tab, leave: 1 }))
  }
  plan() {
    clearTimeout(this.timer)
    if (document.hidden || this.busy || this.gone) return
    this.timer = setTimeout(() => this.beat(), Math.max(0, this.last + this.wait - Date.now()))
  }
  async beat() {
    this.last = Date.now()
    this.sent = this.playing()
    let r = null
    if (navigator.onLine) {
      this.busy = true
      try {
        const a = await fetch('/api/live', { method: 'POST', cache: 'no-store', credentials: 'omit', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: this.id, t: this.tab, p: this.sent }), signal: AbortSignal.timeout(8000) })
        const d = a.ok ? await a.json() : null
        if (Number.isInteger(d?.n) && Number.isInteger(d.p) && d.n > 0 && d.p >= 0) r = [d.n, Math.min(d.p, d.n)]
      } catch {}
      this.busy = false
    }
    this.fails = r ? 0 : this.fails + 1
    this.wait = r ? BEAT : Math.min(MAX, BEAT * 2 ** (this.fails - 1)) + Math.random() * 5000
    this.show(r)
    this.plan()
  }
  show(n) {
    this.n = n
    this.draw()
  }
  draw() {
    if (!this.el) return
    this.el.hidden = !this.n
    document.body.classList.toggle('lv', !!this.n)
    if (!this.n) return
    const [, a, x, b, y] = this.el.children, f = v => v.toLocaleString(No() === 'tr' ? 'tr-TR' : 'en-US')
    a.textContent = f(this.n[0])
    x.textContent = Ee('liveOn')
    b.textContent = f(this.n[1])
    y.textContent = Ee('livePlay')
  }
}
