import { SIGN } from './look.js'

const A0 = 2.35, A1 = 7.07
const mix = (a, b, t) => a + (b - a) * t
const lim = (v, a, b) => v < a ? a : v > b ? b : v

export const DIALS = {
  twin: [[-0.29, 0.42, 'rpm'], [0.29, 0.42, 'kmh']],
  truck: [[-0.32, 0.45, 'rpm'], [0.32, 0.45, 'kmh']],
  five: [[-0.41, 0.29, 'nitro'], [-0.235, 0.4, 'kmh'], [0, 0.47, 'rpm'], [0.235, 0.4, 'gear'], [0.41, 0.29, 'shield']],
  gtr: [[-0.02, 0.47, 'rpm'], [0.33, 0.39, 'kmh'], [-0.3, 0.235, 'nitro', 0.22], [-0.39, 0.235, 'shield', -0.22]],
  sweep: [[0, 0.47, 'rpm'], [-0.33, 0.37, 'kmh'], [0.3, 0.235, 'nitro', 0.2], [0.4, 0.235, 'shield', -0.2]],
  mono: [[0, 0.485, 'rpm']],
  trio: [[-0.333, 0.46, 'nitro'], [0, 0.46, 'rpm'], [0.333, 0.46, 'shield']],
  solo: [[0, 0.48, 'nitro']],
  column: [[0, 0.46, 'nitro', 0.333], [0, 0.46, 'shield', 0], [0, 0.46, 'rpm', -0.333]]
}

const text = (x, s, a, b, z, c, al = 'center', w = 700) => {
  x.font = `${w} ${z}px Saira, sans-serif`
  x.fillStyle = c
  x.textAlign = al
  x.textBaseline = 'alphabetic'
  x.fillText(s, a, b)
}
const arc = (x, X, Y, r, a, b, c, w) => {
  x.strokeStyle = c
  x.lineWidth = w
  x.beginPath()
  x.arc(X, Y, r, a, b)
  x.stroke()
}

const DIGITAL = {
  oval(x, W, H, s, c) {
    const Y = H / 2, r = H * 0.43
    for (let i = 0; i < 22; i++) {
      const u = (i + 1) / 22
      arc(x, H / 2, Y, r, mix(1.9, 4.5, i / 22), mix(1.9, 4.5, (i + 0.7) / 22), u <= s.rpm + 0.01 ? u > 0.86 ? c.hot : c.ink : '#2c2d2b', 20)
      arc(x, W - H / 2, Y, r, mix(1.24, -1.36, (i + 0.7) / 22), mix(1.24, -1.36, i / 22), u <= s.nitro + 0.01 ? c.needle : '#2c2d2b', 20)
    }
    text(x, s.kmh, W / 2, Y + 42, 138, c.ink)
    text(x, 'km/h', W / 2, Y + 84, 32, '#9a9d98', 'center', 600)
    text(x, s.gear, W / 2, Y - 72, 50, s.rpm > 0.93 ? c.hot : c.needle)
  },
  curve(x, W, H, s, c) {
    const bar = (d, u, hot) => {
      const X = t => W / 2 + d * mix(246, 176, Math.abs(t - 0.45) * 1.6), Y = t => mix(H - 18, 20, t)
      for (let i = 0; i < 26; i++) {
        const a = i / 26, b = (i + 0.78) / 26
        x.strokeStyle = b <= u + 0.01 ? hot && b > 0.86 ? c.hot : c.needle : '#2a2624'
        x.lineWidth = 15
        x.beginPath()
        x.moveTo(X(a), Y(a))
        x.lineTo(X(b), Y(b))
        x.stroke()
      }
    }
    bar(-1, s.kmh / s.top, false)
    bar(1, s.rpm, true)
    text(x, s.kmh, W / 2, H / 2 + 42, 122, c.ink)
    text(x, 'km/h', W / 2, H / 2 + 76, 26, '#a69d94', 'center', 600)
    text(x, (s.man ? 'M' : '') + s.gear, W / 2, 50, 46, c.hot)
  },
  edge(x, W, H, s, c) {
    'PRND'.split('').forEach((g, i) => text(x, g, W * (0.17 + i * 0.22), 74, 52, (/\d/.test(s.gear) ? 'D' : s.gear) === g ? c.needle : '#55575a'))
    text(x, s.kmh, W / 2, H * 0.47, 176, c.ink, 'center', 600)
    text(x, 'km/h', W / 2, H * 0.47 + 48, 38, '#8f9294', 'center', 600)
    const bar = (y, u, k) => {
      x.fillStyle = '#26282a'
      x.fillRect(36, y, W - 72, 12)
      x.fillStyle = k
      x.fillRect(36, y, (W - 72) * lim(u, 0, 1), 12)
    }
    bar(H - 150, s.rpm, s.rpm > 0.9 ? c.hot : c.ink)
    bar(H - 104, s.nitro, SIGN.yellow)
    bar(H - 58, s.shield, s.shield < 0.35 ? SIGN.red : SIGN.green)
  },
  race(x, W, H, s, c) {
    for (let i = 0; i < 15; i++) {
      const u = (i + 1) / 15
      x.fillStyle = u <= (s.rpm - 0.3) / 0.66 ? u > 0.8 ? c.hot : u > 0.5 ? SIGN.yellow : SIGN.green : '#232428'
      x.beginPath()
      x.arc(40 + i * 30.9, 24, 11, 0, 7)
      x.fill()
    }
    for (let i = 0; i < 40; i++) {
      const u = (i + 1) / 40
      x.fillStyle = u <= s.rpm + 0.01 ? u > 0.88 ? c.hot : c.ink : '#232428'
      x.fillRect(24 + i * 11.7, 84 - 34 * u ** 1.5, 8, 18 + 34 * u ** 1.5)
    }
    x.fillStyle = s.rpm > 0.93 ? c.hot : c.needle
    x.beginPath()
    x.moveTo(206, 116)
    x.lineTo(306, 116)
    x.lineTo(292, H - 12)
    x.lineTo(220, H - 12)
    x.fill()
    text(x, s.gear, 256, H - 26, 96, '#0b0203')
    text(x, s.kmh, 184, H - 30, 84, c.ink, 'right')
    text(x, 'km/h', 326, H - 78, 28, '#9a9da3', 'left', 600)
    text(x, s.man ? 'MANUAL' : 'AUTO', 326, H - 34, 34, c.needle, 'left')
  }
}

export class Gauges {
  constructor(d, lay, c, names) {
    this.d = d
    this.c = c
    this.names = names
    this.lay = lay
    const K = this.K = lay === 'edge' ? 384 / d.w : DIALS[lay] && d.w < d.h ? 128 / d.w : lay === 'solo' ? 160 / d.w : 512 / d.w
    this.W = d.w * K
    this.H = d.h * K
    const m = Math.min(this.W, this.H)
    this.dials = (DIALS[lay] || []).map(([u, r, k, v = 0]) => ({ X: this.W * (0.5 + u), Y: this.H * (0.5 - v), r: r * m, k }))
  }
  base(top) {
    const { d, c, names, K } = this, cv = this.bg ||= document.createElement('canvas')
    cv.width = d.w
    cv.height = d.h
    const x = cv.getContext('2d')
    x.scale(1 / K, 1 / K)
    x.fillStyle = '#050506'
    x.fillRect(0, 0, this.W, this.H)
    for (const q of this.dials) {
      const { X, Y, r, k } = q, big = r > 62, g = x.createRadialGradient(X, Y, r * 0.1, X, Y, r)
      g.addColorStop(0, c.face[0])
      g.addColorStop(1, c.face[1])
      x.fillStyle = g
      x.beginPath()
      x.arc(X, Y, r, 0, 7)
      x.fill()
      if (k === 'gear') continue
      const step = k === 'kmh' ? top > 320 ? 60 : top > 200 ? 40 : 20 : 1, n = k === 'rpm' ? 8 : k === 'kmh' ? top / step : 4, sub = big ? 5 : 2, N = Math.round(n * sub)
      if (k === 'rpm') arc(x, X, Y, r * 0.95, mix(A0, A1, 0.87), A1, c.hot, r * 0.06)
      for (let i = 0; i <= N; i++) {
        const a = mix(A0, A1, i / n / sub), M = i % sub === 0, s = r * (M ? 0.17 : 0.09)
        if (a > A1 + 0.01) break
        x.strokeStyle = c.ink
        x.lineWidth = M ? r * 0.032 : r * 0.016
        x.beginPath()
        x.moveTo(X + Math.cos(a) * r * 0.96, Y + Math.sin(a) * r * 0.96)
        x.lineTo(X + Math.cos(a) * (r * 0.96 - s), Y + Math.sin(a) * (r * 0.96 - s))
        x.stroke()
        if (M && (big || r > 50 && k !== 'kmh')) text(x, Math.round(i / sub * step), X + Math.cos(a) * r * 0.64, Y + Math.sin(a) * r * 0.64 + r * 0.075, r * (k === 'kmh' ? 0.19 : 0.23), c.ink, 'center', 600)
      }
      text(x, k === 'rpm' ? 'x1000' : k === 'kmh' ? 'km/h' : names[k], X, Y + r * (big ? 0.52 : 0.72), r * (big ? 0.13 : 0.24), c.sub, 'center', 600)
    }
    this.top = top
  }
  draw(s) {
    const { d, c, K, W, H } = this, x = d.x
    x.setTransform(1, 0, 0, 1, 0, 0)
    if (DIGITAL[this.lay]) {
      x.fillStyle = '#050506'
      x.fillRect(0, 0, d.w, d.h)
      x.scale(1 / K, 1 / K)
      DIGITAL[this.lay](x, W, H, s, c)
      d.t.needsUpdate = true
      return
    }
    if (this.top !== s.top) this.base(s.top)
    x.drawImage(this.bg, 0, 0)
    x.scale(1 / K, 1 / K)
    for (const { X, Y, r, k } of this.dials) {
      if (k === 'gear') {
        text(x, (s.man ? 'M' : '') + s.gear, X, Y + r * 0.2, r * 0.86, s.rpm > 0.93 ? c.hot : c.ink)
        text(x, s.kmh + ' km/h', X, Y + r * 0.62, r * 0.25, c.sub, 'center', 600)
        continue
      }
      const a = mix(A0, A1, lim(k === 'kmh' ? s.kmh / s.top : s[k], 0, 1)), co = Math.cos(a), si = Math.sin(a), w = r * 0.035
      x.fillStyle = c.needle
      x.beginPath()
      x.moveTo(X - co * r * 0.2 - si * w, Y - si * r * 0.2 + co * w)
      x.lineTo(X + co * r * 0.88, Y + si * r * 0.88)
      x.lineTo(X - co * r * 0.2 + si * w, Y - si * r * 0.2 - co * w)
      x.fill()
      x.fillStyle = c.cap
      x.beginPath()
      x.arc(X, Y, r * 0.12, 0, 7)
      x.fill()
    }
    const g = s.rpm > 0.93 ? c.hot : c.needle
    if (this.lay === 'twin' || this.lay === 'truck') {
      text(x, s.gear, W / 2, H * 0.4, 62, g)
      text(x, s.kmh, W / 2, H * 0.72, 42, c.ink)
      if (this.lay === 'truck') text(x, 'km/h', W / 2, H * 0.84, 20, c.sub, 'center', 600)
    } else if (this.lay === 'gtr' || this.lay === 'sweep') {
      const q = this.dials[0]
      text(x, s.kmh, q.X, q.Y + q.r * 0.84, q.r * 0.3, c.ink)
      text(x, s.gear, this.lay === 'gtr' ? W * 0.9 : W * 0.1, H * 0.97, 34, g)
    } else if (this.lay === 'five') {
      const q = this.dials[2]
      text(x, s.kmh, q.X, q.Y + q.r * 0.84, q.r * 0.32, c.ink)
    } else if (this.lay === 'mono') {
      const q = this.dials[0]
      text(x, s.kmh, q.X, q.Y + q.r * 0.86, q.r * 0.34, c.ink)
      text(x, s.gear, W * 0.13, H * 0.56, 84, g)
      text(x, Math.round(s.nitro * 100), W * 0.87, H * 0.52, 56, c.ink)
      text(x, this.names.nitro, W * 0.87, H * 0.64, 22, c.sub, 'center', 600)
    }
    d.t.needsUpdate = true
  }
}

export function display(d, c, kind, v, shield, name, names) {
  const { x, t, w: W, h: H } = d, k = H / 216
  x.setTransform(1, 0, 0, 1, 0, 0)
  x.fillStyle = '#08090b'
  x.fillRect(0, 0, W, H)
  const compass = (X, Y, r) => {
    arc(x, X, Y, r, 0, 7, '#3a3d44', 3)
    for (let i = 0; i < 12; i++) {
      const a = i / 6 * Math.PI
      x.beginPath()
      x.moveTo(X + Math.cos(a) * r, Y + Math.sin(a) * r)
      x.lineTo(X + Math.cos(a) * r * 0.9, Y + Math.sin(a) * r * 0.9)
      x.stroke()
    }
    x.save()
    x.translate(X, Y)
    x.rotate(v.r)
    x.fillStyle = c.needle
    x.beginPath()
    x.moveTo(0, -r * 0.84)
    x.lineTo(r * 0.3, r * 0.42)
    x.lineTo(0, r * 0.2)
    x.lineTo(-r * 0.3, r * 0.42)
    x.fill()
    x.restore()
  }
  const sh = shield < 0.35 ? SIGN.red : SIGN.green
  if (kind === 'disc') {
    const m = H / 2, seg = (a, b, u, q) => {
      for (let i = 0; i < 12; i++) arc(x, m, m, H * 0.4, mix(a, b, i / 12), mix(a, b, i / 12) + Math.abs(b - a) / 16, i < u * 12 - 0.3 ? q : '#2b2c2b', H * 0.07)
    }
    seg(2.1, 4.5, v.nitro, SIGN.yellow)
    seg(-1.36, 1.04, shield, sh)
    compass(m, m - 8, H * 0.2)
    text(x, name, m, m + H * 0.29, 24 * k, c.ink)
    text(x, names.nitro, m - H * 0.25, m + H * 0.43, 15 * k, c.sub, 'center', 600)
    text(x, names.shield, m + H * 0.25, m + H * 0.43, 15 * k, c.sub, 'center', 600)
  } else if (kind === 'mfd') {
    const ring = (X, u, q, lab, s) => {
      arc(x, X, 112, 50, A0, A1, '#2a2c31', 13)
      if (u > 0.01) arc(x, X, 112, 50, A0, mix(A0, A1, lim(u, 0, 1)), q, 13)
      text(x, s, X, 124, 36, c.ink)
      text(x, lab, X, 186, 20, c.sub, 'center', 600)
    }
    text(x, name, 16, 34, 24, c.needle, 'left')
    x.fillRect(16, 44, W - 32, 3)
    ring(70, v.nitro, SIGN.yellow, names.nitro, Math.round(v.nitro * 100))
    ring(W - 70, shield, sh, names.shield, Math.round(shield * 100))
    compass(W / 2, 118, 44)
  } else {
    x.fillStyle = c.needle
    x.fillRect(0, 0, W, 5)
    text(x, name, 20, 46, 30, c.ink, 'left')
    compass(84, 132, 56)
    const bar = (y, n, u, q) => {
      text(x, n, 168, y, 22, c.sub, 'left', 600)
      for (let i = 0; i < 14; i++) {
        x.fillStyle = i < u * 14 - 0.3 ? q : '#26282d'
        x.fillRect(168 + i * 14, y + 10, 10, 18)
      }
    }
    bar(92, names.nitro, v.nitro, SIGN.yellow)
    bar(156, names.shield, shield, sh)
  }
  t.needsUpdate = true
}
