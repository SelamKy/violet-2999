import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { crc32, deflateSync } from 'node:zlib'

const HEX = [[10, 1.6], [18.2, 6.3], [18.2, 15.7], [10, 20.4], [1.8, 15.7], [1.8, 6.3], [10, 1.6]]
const VEE = [[6, 7.4], [10, 15], [14, 7.4]]
const seg = (x, y, [a, b], [c, d]) => {
  const u = c - a, v = d - b, t = Math.min(1, Math.max(0, ((x - a) * u + (y - b) * v) / (u * u + v * v)))
  return Math.hypot(x - a - u * t, y - b - v * t)
}
const line = (x, y, p) => Math.min(...p.slice(1).map((q, i) => seg(x, y, p[i], q)))
const inside = (x, y) => HEX.slice(1).every((q, i) => (q[0] - HEX[i][0]) * (y - HEX[i][1]) - (q[1] - HEX[i][1]) * (x - HEX[i][0]) >= 0)

function icon(n) {
  const k = 9.4 / (0.36 * n), raw = Buffer.alloc(n * (n * 3 + 1))
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = 10 + (i + 0.5 - n / 2) * k, y = 11 + (j + 0.5 - n / 2) * k, h = line(x, y, HEX), v = line(x, y, VEE)
    const c = inside(x, y) ? [30, 33, 40] : [9, 10, 13], g = Math.exp(-h * 0.55) * 0.5
    const mix = (q, a) => q.forEach((w, m) => c[m] += (w - c[m]) * a)
    mix([255, 84, 38], g)
    mix([255, 84, 38], Math.min(1, Math.max(0, (0.85 - h) / k + 0.5)))
    mix([255, 141, 95], Math.min(1, Math.max(0, (1.45 - v) / k + 0.5)))
    c.forEach((w, m) => raw[j * (n * 3 + 1) + 1 + i * 3 + m] = Math.round(w))
  }
  const part = (t, d) => {
    const b = Buffer.concat([Buffer.from(t), d]), l = Buffer.alloc(4), s = Buffer.alloc(4)
    l.writeUInt32BE(d.length)
    s.writeUInt32BE(crc32(b))
    return Buffer.concat([l, b, s])
  }
  const head = Buffer.alloc(13)
  head.writeUInt32BE(n, 0)
  head.writeUInt32BE(n, 4)
  head.set([8, 2, 0, 0, 0], 8)
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), part('IHDR', head), part('IDAT', deflateSync(raw, { level: 9 })), part('IEND', Buffer.alloc(0))])
}

const manifest = {
  id: './', name: 'Valet 2099', short_name: 'Valet 2099', description: 'Fütüristik 3D park oyunu', lang: 'tr', start_url: './', scope: './',
  display: 'fullscreen', display_override: ['fullscreen', 'standalone'], orientation: 'landscape', background_color: '#090a0d', theme_color: '#090a0d', categories: ['games'],
  icons: [192, 512].flatMap(n => ['any', 'maskable'].map(purpose => ({ src: `icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png', purpose })))
}

export async function pwa(page, dir, pics) {
  const build = createHash('sha256').update(page).digest('hex').slice(0, 12)
  const sw = (await readFile('src/sw.js', 'utf8')).replace('__BUILD__', build).replace('[/*PICS*/]', JSON.stringify(pics))
  await Promise.all([
    writeFile(join(dir, 'sw.js'), sw),
    writeFile(join(dir, 'manifest.webmanifest'), JSON.stringify(manifest)),
    ...[180, 192, 512].map(n => writeFile(join(dir, `icon-${n}.png`), icon(n)))
  ])
  return `<meta name="build" content="${build}">\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" type="image/png" href="icon-192.png">\n<link rel="apple-touch-icon" href="icon-180.png">`
}
