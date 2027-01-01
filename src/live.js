import { Ee, No } from './game.js'

const BEAT = 60000, MAX = 16 * BEAT

export class Live {
  constructor(g) {
    this.g = g
    this.n = null
    this.fails = 0
    this.last = 0
    this.wait = 1500
    if (location.protocol !== 'https:' || !document.querySelector('meta[name=build]')) return
    this.id = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('')
    this.el = document.createElement('div')
    this.el.id = 'live'
    this.el.hidden = true
    this.el.innerHTML = '<i></i><b class="num"></b><span></span><b class="num"></b><span></span>'
    document.body.append(this.el)
    document.addEventListener('visibilitychange', () => this.plan())
    addEventListener('online', () => {
      this.fails = 0
      this.wait = BEAT
      this.plan()
    })
    addEventListener('offline', () => this.show(null))
    this.last = Date.now()
    this.plan()
  }
  plan() {
    clearTimeout(this.timer)
    if (document.hidden || this.busy) return
    this.timer = setTimeout(() => this.beat(), Math.max(0, this.last + this.wait - Date.now()))
  }
  async beat() {
    this.last = Date.now()
    let r = null
    if (navigator.onLine) {
      this.busy = true
      try {
        const a = await fetch('/api/live', { method: 'POST', cache: 'no-store', credentials: 'omit', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: this.id, p: ['boot', 'menu'].includes(this.g.state) ? 0 : 1 }), signal: AbortSignal.timeout(8000) })
        const d = a.ok ? await a.json() : null
        if (Number.isInteger(d?.n) && Number.isInteger(d.p) && d.n > 0 && d.p >= 0) r = [d.n, Math.min(d.p, d.n)]
      } catch {}
      this.busy = false
    }
    this.fails = r ? 0 : this.fails + 1
    this.wait = Math.min(MAX, BEAT * 2 ** this.fails) + (r ? 0 : Math.random() * 15000)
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
