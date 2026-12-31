import { C } from './three.js'

export const SIGN = { ember: '#ff5426', white: '#f5f2ee', yellow: '#ffb13d', green: '#2fe08a', red: '#ff3348', ink: '#090a0d' }
export const cut = { uCar: { value: new C(0, -999, 0) } }

export function seeThru(m) {
  m.onBeforeCompile = o => {
    Object.assign(o.uniforms, cut)
    o.vertexShader = o.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCut;').replace('#include <project_vertex>', '#include <project_vertex>\nvCut=(modelMatrix*vec4(transformed,1.)).xyz;')
    o.fragmentShader = o.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vCut;uniform vec3 uCar;').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
vec3 cs=uCar-cameraPosition,cp=vCut-cameraPosition;float ct=dot(cp,cs)/dot(cs,cs);
if(uCar.y>-9.&&ct<.8){float cd=length(cp-cs*max(ct,0.));
if(smoothstep(.55,1.5,cd)<fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))+.02)discard;}`)
  }
  m.customProgramCacheKey = () => 'cut'
  return m
}

const make = (w, h) => {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return [c, c.getContext('2d')]
}

export function signCanvas(s, line = SIGN.green, bg = 'rgba(6,12,10,.8)') {
  const [c, x] = make(s, s), k = s / 256
  x.scale(k, k)
  const path = m => {
    x.beginPath()
    x.moveTo(m + 44, m)
    x.lineTo(256 - m, m)
    x.lineTo(256 - m - 44, 256 - m)
    x.lineTo(m, 256 - m)
    x.closePath()
  }
  x.lineJoin = 'round'
  if (bg) {
    path(12)
    x.fillStyle = bg
    x.fill()
  }
  x.strokeStyle = line
  x.lineWidth = 12
  path(14)
  x.stroke()
  x.fillStyle = SIGN.white
  x.font = 'italic 700 158px Saira, sans-serif'
  x.fontStretch = 'expanded'
  x.textAlign = 'center'
  x.textBaseline = 'alphabetic'
  x.fillText('P', 130, 183)
  return c
}

export function tableCanvas() {
  const [c, x] = make(2048, 2048), k = 2048 / 9
  x.translate(1024, 1024)
  x.strokeStyle = x.fillStyle = '#d9dde1'
  x.lineWidth = 0.05 * k
  x.strokeStyle = SIGN.ember
  x.beginPath()
  x.arc(0, 0, 3.6 * k, 0, 7)
  x.stroke()
  x.font = `600 ${0.2 * k}px Saira, sans-serif`
  x.textAlign = 'center'
  x.textBaseline = 'middle'
  for (let i = 0; i < 72; i++) {
    const big = i % 6 === 0
    x.save()
    x.rotate(i * Math.PI / 36)
    x.fillRect(-0.0125 * k, -3.6 * k, 0.025 * k, (big ? 0.26 : 0.12) * k)
    if (big) {
      x.rotate(Math.PI)
      x.fillText((180 + i * 5) % 360, 0, 3.86 * k)
    }
    x.restore()
  }
  x.globalCompositeOperation = 'destination-out'
  let r = 7
  const rnd = () => (r = r * 16807 % 2147483647) / 2147483647
  for (let i = 0; i < 2600; i++) {
    x.globalAlpha = rnd() * 0.5
    x.fillRect((rnd() - 0.5) * 2048, (rnd() - 0.5) * 2048, 2 + rnd() * 16, 1 + rnd() * 3)
  }
  return c
}

export function plateDraw(x, t) {
  x.fillStyle = '#07080a'
  x.fillRect(0, 0, 512, 116)
  x.fillStyle = SIGN.ember
  x.fillRect(0, 0, 54, 116)
  x.fillStyle = '#160500'
  x.textAlign = 'center'
  x.textBaseline = 'middle'
  x.font = '700 34px Saira, sans-serif'
  x.fillText('99', 27, 62)
  x.fillStyle = '#ffffff'
  x.font = '600 88px Saira, sans-serif'
  x.fillText(t.toUpperCase().slice(0, 9), 283, 64, 430)
  x.strokeStyle = '#7d8088'
  x.lineWidth = 4
  x.strokeRect(2, 2, 508, 112)
}
