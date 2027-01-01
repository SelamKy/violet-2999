import bin from './models.bin'
import CAR from './models.json'
import carbon from './img/car-carbon.webp'
import weave from './img/car-weave.webp'
import grill from './img/car-grill.webp'

export const skins = {}

const Q = 6000, geo = {}

export function unpack(b, cars) {
  const out = {}
  let at = 0
  const plane = (n, wide) => {
    const a = new Int32Array(n)
    for (let i = 0; i < n; i++) a[i] = b[at + i] | (wide ? b[at + n + i] << 8 : 0)
    at += wide ? n * 2 : n
    for (let i = 0; i < n; i++) a[i] = a[i] & 1 ? -(a[i] + 1) / 2 : a[i] / 2
    return a
  }
  const cols = (n, k, mul, wide) => {
    const o = new Float32Array(n * k)
    for (let c = 0; c < k; c++) {
      const a = plane(n, wide)
      for (let i = 0, v = 0; i < n; i++) o[i * k + c] = (v += a[i]) / mul
    }
    return o
  }
  const mesh = ([v, n], uv) => {
    const m = { pos: cols(v, 3, Q, true), nor: cols(v, 3, 63, false) }
    if (uv) m.uv = cols(v, 2, 2048, true)
    const a = plane(n, true)
    let top = 0
    m.idx = Array.from(a, d => d ? top - d : top++)
    return m
  }
  for (const id in cars) {
    out[id] = {}
    for (const set of ['hi', 'lo', 'wheelHi', 'wheelLo']) {
      out[id][set] = {}
      for (const [k, n] of Object.entries(cars[id].m[set])) out[id][set][k] = mesh(n, set === 'hi' && (k === 'carbon' || k === 'grill'))
    }
  }
  return out
}

export async function load() {
  const pics = Object.entries({ carbon, weave, grill }).map(async ([k, src]) => {
    const i = skins[k] = new Image()
    await new Promise((ok, no) => {
      i.onload = ok
      i.onerror = no
      i.src = src
    })
  })
  const s = new Blob([bin]).stream().pipeThrough(new DecompressionStream('deflate-raw'))
  Object.assign(geo, unpack(new Uint8Array(await new Response(s).arrayBuffer()), CAR))
  await Promise.all(pics)
}

export const model = id => geo[id]
