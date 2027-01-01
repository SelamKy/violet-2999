import { sane, NAMES } from './gfx.js'
import { tidyParts, tidySets } from './wheels.js'

const num = (v, d = 0) => Number.isFinite(+v) && +v >= 0 ? +v : d
const pick = (v, list, d) => list.includes(v) ? v : d

const OLD = ['kite', 'nyx', 'ronin', 'helion', 'vanta', 'zero', 'pico', 'torque', 'vektor', 'atlas', 'bastion', 'seraph'], BACK = { bastion: 7500, seraph: 24000 }

function move(e, cars) {
  const had = Array.isArray(e.owned) ? [...new Set(e.owned)] : []
  if (![...had, e.car].some(c => OLD.includes(c))) return e
  const to = c => OLD.includes(c) ? cars[OLD.indexOf(c)] : c, keys = o => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).map(([c, v]) => [to(c), v]).filter(([c]) => c))
  const owned = [cars[0], ...had.map(to).filter(Boolean)]
  return { ...e, owned, car: to(e.car) || cars.findLast(c => owned.includes(c)), credits: num(e.credits) + had.reduce((a, c) => a + (BACK[c] || 0), 0), paint: keys(e.paint), wheels: keys(e.wheels) }
}

export function fix(e, n, { cars, paints, neons, themes }) {
  e = move(e && typeof e === 'object' ? e : {}, cars)
  const s = { ...n.set, ...e.set }, owned = cars.filter(c => c === cars[0] || Array.isArray(e.owned) && e.owned.includes(c))
  const okPaint = i => Number.isInteger(i) && i >= 0 && i < paints
  return {
    ...n, ...e, owned,
    credits: Math.floor(num(e.credits)),
    car: pick(e.car, owned, cars[0]),
    paint: Object.fromEntries(Object.entries(e.paint || {}).filter(([c, i]) => cars.includes(c) && okPaint(i))),
    paints: Array.isArray(e.paints) ? e.paints.filter(okPaint) : [],
    wheels: tidySets(e.wheels, cars),
    parts: tidyParts(e.parts),
    neon: Number.isInteger(e.neon) && e.neon >= 0 && e.neon < neons ? e.neon : 0,
    plate: String(e.plate || n.plate).slice(0, 9),
    name: String(e.name || '').slice(0, 14),
    stars: n.stars.map((_, i) => Math.min(3, Math.floor(num(e.stars?.[i])))),
    best: n.best.map((_, i) => num(e.best?.[i])),
    rush: num(e.rush),
    race: { v: 2, top: Math.min(600, num(e.race?.top)), sprint: e.race?.v === 2 ? Math.min(3600, num(e.race.sprint)) : 0, lap: e.race?.v === 2 ? Math.min(3600, num(e.race.lap)) : 0 },
    dev: { ...Object.fromEntries(['on', 'nitro', 'hydro', 'rain', 'jump', 'grav', 'drift'].map(k => [k, +e.dev?.[k] === 1 ? 1 : 0])), speed: pick(+e.dev?.speed, [1, 1.5, 2, 3], 1) },
    set: {
      quality: pick(s.quality, NAMES, 'auto'),
      gx: sane(s.gx),
      sfx: Math.min(1, num(s.sfx, 0.8)),
      mus: Math.min(1, num(s.mus, 0.5)),
      guide: +s.guide ? 1 : 0,
      fx: +s.fx ? 1 : 0,
      gear: pick(s.gear, ['auto', 'man'], 'auto'),
      steer: pick(s.steer, ['slider', 'arrows', 'wheel'], 'slider'),
      bsize: Math.min(1.3, Math.max(0.8, num(s.bsize, 1))),
      bop: Math.min(1, Math.max(0.3, num(s.bop, 0.8))),
      lang: pick(s.lang, ['tr', 'en'], n.set.lang),
      world: pick(s.world, themes, n.set.world)
    }
  }
}

export const pack = s => 'VLT1.' + btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(s))))

export function unpack(t) {
  if (!t.startsWith('VLT1.')) return null
  try {
    const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.slice(5)), c => c.charCodeAt(0))))
    return o && typeof o === 'object' && Array.isArray(o.stars) ? o : null
  } catch {
    return null
  }
}
