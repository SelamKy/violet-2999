import { C, Pe, ve, Fe, Mt, $t, tn, ct, Ri, Vi, kt, At, Ui, nt, ke, rn, nn, Dt, pi, Pt, oi, ei } from './three.js'
import { SSRGL, ssrOf } from './ssr.js'

const TAU = Math.PI * 2
const mulberry = a => () => {
  a = a + 0x6d2b79f5 | 0
  let t = Math.imul(a ^ a >>> 15, 1 | a)
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t
  return ((t ^ t >>> 14) >>> 0) / 4294967296
}

export class Probe {
  constructor(own) {
    this.u = { uProbe: { value: null }, uPK: { value: 0 }, uPPos: { value: new C() }, ...ssrOf(own) }
    this.n = 0
    this.face = 0
  }
  size(n) {
    if (n === this.n) return
    this.rt?.dispose()
    this.rt = this.u.uProbe.value = null
    this.u.uPK.value = 0
    this.n = n
    if (!n) return
    this.rt = new rn(n, { type: Dt, generateMipmaps: true, minFilter: pi })
    this.cam = new nn(0.1, 1600, this.rt)
    this.cam.layers.enable(1)
    this.fresh = true
  }
  full(r, scene, x, y, z) {
    if (!this.rt) return
    this.u.uPK.value = 0
    this.u.uProbe.value = null
    this.cam.position.set(x, y, z)
    const s = r.shadowMap.autoUpdate
    r.shadowMap.autoUpdate = false
    this.cam.update(r, scene)
    r.shadowMap.autoUpdate = s
    this.u.uPPos.value.set(x, y, z)
    this.u.uProbe.value = this.rt.texture
    this.u.uPK.value = 1
    this.fresh = false
  }
  step(r, scene, x, y, z) {
    if (!this.rt) return
    if (this.fresh) return this.full(r, scene, x, y, z)
    if (this.n < 256 && (this.skip = !this.skip)) return
    this.cam.position.set(x, y, z)
    this.cam.updateMatrixWorld()
    const s = r.shadowMap.autoUpdate
    r.shadowMap.autoUpdate = false
    r.setRenderTarget(this.rt, this.face)
    r.render(scene, this.cam.children[this.face])
    r.setRenderTarget(null)
    r.shadowMap.autoUpdate = s
    this.face = (this.face + 1) % 6
  }
}

export const still = new Probe()
export const live = new Probe(true)

export function shine(m, u, flake) {
  m.onBeforeCompile = o => {
    Object.assign(o.uniforms, u)
    if (flake) o.vertexShader = o.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vFl;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFl=position;')
    let f = o.fragmentShader.replace('#include <common>', `#include <common>
uniform samplerCube uProbe;uniform float uPK;
${SSRGL}${flake ? `varying vec3 vFl;
vec3 fl3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}` : ''}`)
    f = f.replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
#if defined(RE_IndirectSpecular)
if(uPK>0.){
vec3 pr=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);
radiance=mix(radiance,min(textureLod(uProbe,pr,material.roughness*7.).rgb,vec3(14.))*1.1,uPK);
#ifdef USE_CLEARCOAT
vec3 pc=inverseTransformDirection(reflect(-geometryViewDir,geometryClearcoatNormal),viewMatrix);
clearcoatRadiance=mix(clearcoatRadiance,min(textureLod(uProbe,pc,material.clearcoatRoughness*6.).rgb,vec3(14.))*1.1,uPK);
#endif
}
if(uSQ.x>.5){
vec3 sp=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz,wn=inverseTransformDirection(geometryNormal,viewMatrix);
#ifdef USE_CLEARCOAT
vec4 sr=ssr(sp+wn*.04,inverseTransformDirection(reflect(-geometryViewDir,geometryClearcoatNormal),viewMatrix),material.clearcoatRoughness);
clearcoatRadiance=mix(clearcoatRadiance,sr.rgb,sr.a);
#else
if(material.roughness<.4){vec4 sr=ssr(sp+wn*.04,inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix),material.roughness);
radiance=mix(radiance,sr.rgb,sr.a);}
#endif
}
#endif`)
    if (flake) f = f.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
float fd=length(vViewPosition);normal=normalize(normal+(fl3(floor(vFl*420.))-.5)*.24*(1.-smoothstep(2.5,6.5,fd))*metalness);`)
    o.fragmentShader = f
  }
  m.customProgramCacheKey = () => 'shine' + (flake ? 1 : 0)
  return m
}

const wallGeo = () => ({ pos: [], nor: [], uv: [], s: [], idx: [] })
const solid = () => ({ pos: [], nor: [], idx: [] })

function rr(w, d, r, a = 0, n = 5) {
  const out = [], hx = w / 2 - r, hz = d / 2 - r, ca = Math.cos(a), sa = Math.sin(a)
  for (const [k, sx, sz] of [[0, 1, 1], [1, -1, 1], [2, -1, -1], [3, 1, -1]]) for (let i = 0; i <= n; i++) {
    const t = (k + i / n) * Math.PI / 2, nx = Math.cos(t), nz = Math.sin(t), x = sx * hx + nx * r, z = sz * hz + nz * r
    out.push([x * ca - z * sa, x * sa + z * ca, nx * ca - nz * sa, nx * sa + nz * ca])
  }
  return out
}

function glass(g, p, x, z, y0, y1, seed, cw, fh, off = 0) {
  let u = 0
  for (let i = 0; i < p.length; i++) {
    const a = p[i], b = p[(i + 1) % p.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), k = g.pos.length / 3
    if (l < 1e-4) continue
    g.pos.push(x + a[0], y0, z + a[1], x + b[0], y0, z + b[1], x + b[0], y1, z + b[1], x + a[0], y1, z + a[1])
    g.nor.push(a[2], 0, a[3], b[2], 0, b[3], b[2], 0, b[3], a[2], 0, a[3])
    g.uv.push(u, off, u + l, off, u + l, off + y1 - y0, u, off + y1 - y0)
    for (let j = 0; j < 4; j++) g.s.push(seed, cw, fh)
    g.idx.push(k, k + 3, k + 2, k, k + 2, k + 1)
    u += l
  }
}

function slab(g, p, x, z, y0, y1) {
  for (let i = 0; i < p.length; i++) {
    const a = p[i], b = p[(i + 1) % p.length], k = g.pos.length / 3
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 1e-4) continue
    g.pos.push(x + a[0], y0, z + a[1], x + b[0], y0, z + b[1], x + b[0], y1, z + b[1], x + a[0], y1, z + a[1])
    g.nor.push(a[2], 0, a[3], b[2], 0, b[3], b[2], 0, b[3], a[2], 0, a[3])
    g.idx.push(k, k + 3, k + 2, k, k + 2, k + 1)
  }
  for (const [y, n] of [[y1, 1], [y0, -1]]) {
    const k = g.pos.length / 3
    for (const a of p) {
      g.pos.push(x + a[0], y, z + a[1])
      g.nor.push(0, n, 0)
    }
    for (let i = 1; i < p.length - 1; i++) n > 0 ? g.idx.push(k, k + i + 1, k + i) : g.idx.push(k, k + i, k + i + 1)
  }
}

const box = (g, x, y, z, w, h, d, a = 0) => slab(g, rr(w, d, 0.001, a, 1), x, z, y - h / 2, y + h / 2)

function add(g, geo, m) {
  const p = geo.attributes.position.array, n = geo.attributes.normal.array, k = g.pos.length / 3, v = new C()
  for (let i = 0; i < p.length; i += 3) {
    v.set(p[i], p[i + 1], p[i + 2]).applyMatrix4(m)
    g.pos.push(v.x, v.y, v.z)
    v.set(n[i], n[i + 1], n[i + 2]).transformDirection(m)
    g.nor.push(v.x, v.y, v.z)
  }
  for (const i of geo.index.array) g.idx.push(k + i)
  geo.dispose()
}

function build(g) {
  const b = new nt()
  b.setAttribute('position', new ke(g.pos, 3))
  b.setAttribute('normal', new ke(g.nor, 3))
  if (g.uv?.length) b.setAttribute('uv', new ke(g.uv, 2))
  if (g.s?.length) b.setAttribute('aS', new ke(g.s, 3))
  if (g.col?.length) b.setAttribute('color', new ke(g.col, 3))
  b.setIndex(g.idx)
  return b
}

const LOOK = {
  sky: { frame: 0xe2e2e0, dark: 0x2a2e34, lit: 0.18, day: [0.62, 0.66, 0.7], base: [0.45, 0.55, 0.7], strip: 3, warm: [2.1, 1.35, 0.7], cool: [1.3, 1.4, 1.5] },
  neon: { frame: 0x3a4146, dark: 0x101315, lit: 0.5, day: [0.02, 0.035, 0.04], base: [0.03, 0.05, 0.055], strip: 4.2, warm: [1.5, 0.86, 0.4], cool: [0.62, 0.92, 1.05] },
  orbit: { frame: 0xb9bec4, dark: 0x1a1d21, lit: 0.5, day: [0.1, 0.11, 0.13], base: [0.03, 0.04, 0.06], strip: 4.5, warm: [1.3, 1, 0.68], cool: [0.85, 1.05, 1.25] }
}

function facade(L) {
  const v = a => ({ value: new C(...a) }), m = new Ri({ color: 0xffffff, roughness: 0.1, metalness: 0 })
  const u = { ...still.u, uDay: v(L.day), uBase: v(L.base), uWarm: v(L.warm), uCool: v(L.cool), uLit: { value: L.lit }, uFrame: { value: new ve(L.dark) } }
  m.onBeforeCompile = o => {
    Object.assign(o.uniforms, u)
    o.vertexShader = o.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aS;flat varying vec3 vS;varying vec2 vF;varying vec3 vWp,vNw;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvS=aS;vF=uv;vWp=position;vNw=normal;')
    o.fragmentShader = o.fragmentShader.replace('#include <common>', `#include <common>
flat varying vec3 vS;varying vec2 vF;varying vec3 vWp,vNw;uniform samplerCube uProbe;uniform float uPK,uLit;uniform vec3 uPPos,uDay,uBase,uWarm,uCool,uFrame;
float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}`)
      .replace('#include <color_fragment>', `
bool shop=vS.z>4.;vec2 cs=vS.yz,cq=vF/cs,ci=floor(cq),cf=fract(cq),cw=fwidth(vF);
float mu=1.-smoothstep(.03,.03+cw.x*1.2,min(cf.x,1.-cf.x)*cs.x);
float sp=shop?1.-smoothstep(.28,.28+cw.y,cf.y*cs.y):1.-smoothstep(.62,.62+cw.y,cf.y*cs.y);
float tr=1.-smoothstep(.03,.03+cw.y,abs(cf.y*cs.y-(shop?3.1:.62)));
float fr=clamp(max(mu,tr)*(1.-smoothstep(.25,1.1,cw.x))+(shop?sp:0.),0.,1.);
diffuseColor.rgb=mix(vec3(.012),uFrame,fr);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.06,.38,fr);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=fr*.5;')
      .replace('#include <opaque_fragment>', `{
vec3 D=normalize(vWp-cameraPosition),N=normalize(vNw),T=normalize(cross(N,vec3(0.,1.,0.)));
float sd=vS.x,rw=cs.x*(shop?4.:2.),dp=shop?7.:4.6;
float ru=mod(vF.x,rw),rv=cf.y*cs.y;vec2 rid=vec2(floor(vF.x/rw)+sd*57.,ci.y+sd*13.);
vec3 d=vec3(dot(D,T),D.y,max(-dot(D,N),.04));d.xy+=step(abs(d.xy),vec2(1e-4))*2e-4;
vec3 th=vec3(((d.x>0.?rw:0.)-ru)/d.x,((d.y>0.?cs.y:0.)-rv)/d.y,dp/d.z);
float hd=min(th.x,min(th.y,th.z));vec3 hp=vec3(ru,rv,0.)+d*hd;
float r1=hs(rid),r2=hs(rid+7.3),r3=hs(rid+19.1);
float fl=hs(vec2(ci.y,sd*31.));
float on=shop?1.:step(1.-uLit*(.45+fl*1.1),r1);
vec3 lc=mix(uWarm,uCool,step(.6,hs(vec2(ci.y+2.,sd*9.))))*(.55+.75*r2)*on;
vec3 alb;float em=0.;
if(hd==th.y){if(d.y>0.){alb=vec3(.62);vec2 g=abs(fract(hp.xz/vec2(rw*.5,1.6))-.5);em=step(g.x,.3)*step(g.y,.09)*2.6;}else alb=mix(vec3(.12,.1,.09),vec3(.2,.2,.21),r3);}
else if(hd==th.x)alb=vec3(.5,.49,.47)*(.8+.3*r2);
else{alb=mix(vec3(.52,.5,.47),vec3(.24,.2,.17),step(.55,r3));
vec2 k=vec2(hp.x,hp.y);
if(shop){vec2 sh=k/vec2(.42,.52);float q=hs(floor(sh)+sd*7.);vec2 sf=fract(sh);
alb=mix(vec3(.2),mix(vec3(.3+.4*hs(floor(sh)+3.)),.42+.3*cos(6.28*(q*vec3(1.,1.1,.9)+vec3(0.,.33,.6))),.45),step(.12,sf.x)*step(sf.y,.8)*step(k.y,2.7)*step(.18,q));
em=step(2.85,k.y)*step(k.y,3.)*1.4;}
else{float ph=step(abs(k.x-rw*(.25+.5*r2)),.55)*step(abs(k.y-1.75),.38);alb=mix(alb,vec3(.1,.13,.16)+r1*.5,ph);
alb*=mix(1.,.35,step(k.y,.85)*step(.3,hs(floor(vec2(k.x*1.4,0.))+rid)));}}
float fo=exp(-hp.z*.16);
vec3 inr=alb*(lc*(.5+.5*fo)+uDay*exp(-hp.z*.55))+lc*em*.8;
float bl=shop?0.:step(.5,r3)*r2*.75;
if(cf.y>1.-bl)inr=vec3(.55,.53,.5)*(uDay*.9+lc*.22)*(.85+.15*step(.5,fract(vF.y*9.)));
float far=smoothstep(.35,1.5,max(cw.x,cw.y));
inr=mix(inr,vec3(.36)*(lc*.75+uDay*.4),far);
inr=mix(inr,vec3(.03)+uDay*.05,shop?0.:sp*.88);
vec2 jt=(vec2(hs(ci+sd*3.),hs(ci+sd*5.+9.))-.5)*.02+vec2(sin(vF.y*1.7+ci.x),cos(vF.x*1.3+ci.y))*.0011;
vec3 N2=normalize(N+T*jt.x+vec3(0.,jt.y,0.)),R=reflect(D,N2);
vec3 b1=(vec3(150.,120.,150.)-vWp)/R,b2=(vec3(-150.,-1.,-150.)-vWp)/R,bm=max(b1,b2);
vec3 Rb=vWp+R*min(bm.x,min(bm.y,bm.z))-uPPos;
vec3 rf=uPK>0.?min(textureLod(uProbe,Rb,.6).rgb,vec3(16.)):uBase*(.7+.6*max(R.y,0.));
float nv=max(-dot(D,N),0.),F0=shop?.07:.16+.2*fract(sd*7.7);
float F=F0+(1.-F0)*pow(1.-nv,4.);
vec3 tn=mix(vec3(.72,.86,.92),mix(vec3(.95,.84,.7),vec3(.8,.93,.86),step(.5,fract(sd*3.1))),step(.55,fract(sd*5.3)));
vec3 gl=inr*mix(vec3(1.),tn,.7)*(1.-F)+rf*F*mix(vec3(1.),tn,.45)+reflectedLight.directSpecular;
outgoingLight=mix(gl,outgoingLight,fr);}
#include <opaque_fragment>`)
  }
  m.customProgramCacheKey = () => 'facade'
  return m
}

let leafT, signT
function leaves() {
  if (leafT) return leafT
  const c = document.createElement('canvas'), x = c.getContext('2d'), r = mulberry(5)
  c.width = c.height = 256
  for (let i = 0; i < 90; i++) {
    const a = r() * TAU, d = Math.sqrt(r()) * 102, l = 24 + r() * 16, v = 150 + r() * 105 | 0
    x.save()
    x.translate(128 + Math.cos(a) * d, 128 + Math.sin(a) * d)
    x.rotate(r() * TAU)
    x.fillStyle = `rgb(${v},${v},${v * 0.92 | 0})`
    x.beginPath()
    x.moveTo(-l / 2, 0)
    x.quadraticCurveTo(0, -l * 0.42, l / 2, 0)
    x.quadraticCurveTo(0, l * 0.42, -l / 2, 0)
    x.fill()
    x.restore()
  }
  leafT = new Vi(c)
  leafT.colorSpace = kt
  leafT.anisotropy = 4
  return leafT
}

const SHOPS = [['KAFE 24', '#ffb067'], ['OTEL', '#ff5426'], ['GALERİ', '#f5f2ee'], ['MARKET', '#6dffb0'], ['ŞARJ', '#5fe9ff'], ['SİNEMA', '#ff4f6d'], ['KITE MOTORS', '#f5f2ee'], ['KLİNİK', '#8fd8ff']]
function signs() {
  if (signT) return signT
  const c = document.createElement('canvas'), x = c.getContext('2d')
  c.width = 1024
  c.height = 1024
  x.textAlign = 'center'
  x.textBaseline = 'middle'
  SHOPS.forEach(([t, k], i) => {
    x.font = '700 92px Saira, sans-serif'
    x.fontStretch = 'expanded'
    x.fillStyle = k
    x.fillText(t, 512, i * 128 + 68, 980)
  })
  signT = new Vi(c)
  signT.colorSpace = kt
  signT.anisotropy = 8
  return signT
}

function treeGeo() {
  const r = mulberry(11), trunk = solid(), crown = { pos: [], nor: [], uv: [], col: [], idx: [] }, m = new Pe()
  add(trunk, new $t(0.09, 0.15, 2.6, 8), m.makeTranslation(0, 1.5, 0))
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * TAU + 0.4
    add(trunk, new $t(0.03, 0.07, 1.7, 5), new Pe().makeTranslation(Math.cos(a) * 0.42, 3.2, Math.sin(a) * 0.42).multiply(new Pe().makeRotationY(-a)).multiply(new Pe().makeRotationZ(-0.62)))
  }
  const blobs = [[0, 4.3, 0, 1.35], [0.85, 3.7, 0.3, 0.95], [-0.75, 3.85, 0.5, 1], [0.1, 3.75, -0.9, 0.95], [-0.2, 5.15, 0.1, 0.95]], v = new C(), t = new C(), b = new C(), up = new C()
  for (const [x, y, z, s] of blobs) for (let i = 0; i < 40; i++) {
    const h = 1 - 2 * (i + 0.5) / 40, a = i * 2.39996 + s * 9, q = Math.sqrt(1 - h * h), k = crown.pos.length / 3, d = s * (0.62 + r() * 0.38), w = 0.56 + r() * 0.26
    v.set(Math.cos(a) * q, h, Math.sin(a) * q)
    up.set(r() - 0.5, r() - 0.5, r() - 0.5).normalize()
    t.crossVectors(up, v).normalize()
    b.crossVectors(v, t).applyAxisAngle(t, (r() - 0.5) * 1.3)
    const cx = x + v.x * d, cy = y + v.y * d * 0.85, cz = z + v.z * d, l = Math.min(1, 0.5 + Math.max(0, (cy - 3) / 3.2) * 0.5 + r() * 0.12)
    const ox = cx, oy = cy - 3.7, oz = cz, ol = Math.hypot(ox, oy, oz) || 1
    for (const [e, f] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      crown.pos.push(cx + (t.x * e + b.x * f) * w, cy + (t.y * e + b.y * f) * w, cz + (t.z * e + b.z * f) * w)
      crown.nor.push(ox / ol, oy / ol, oz / ol)
      crown.uv.push(e / 2 + 0.5, f / 2 + 0.5)
      crown.col.push(l, l, l)
    }
    crown.idx.push(k, k + 1, k + 2, k, k + 2, k + 3)
  }
  return [build(trunk), build(crown)]
}

export class Town {
  constructor(lay, theme, models, mats, blob, glow) {
    this.group = new At()
    const id = theme.id, L = LOOK[id], rnd = mulberry(77), W = wallGeo(), F = solid(), K = solid(), E = solid(), A = solid(), S = { pos: [], nor: [], uv: [], idx: [] }, G = [], self = this
    const blds = lay.boxes.filter(b => b.h)
    const shopSign = (x, y, z, a, i, w) => {
      const h = w / 8, c = Math.cos(a), s = Math.sin(a), k = S.pos.length / 3, v = 1 - (i + 1) / 8
      for (const [e, f] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        S.pos.push(x + c * e * w / 2, y + f * h / 2, z - s * e * w / 2)
        S.nor.push(s, 0, c)
        S.uv.push(e / 2 + 0.5, v + (f / 2 + 0.5) / 8)
      }
      S.idx.push(k, k + 1, k + 2, k, k + 2, k + 3)
    }
    const roof = (x, z, w, d, y, tall) => {
      slab(K, rr(w - 0.7, d - 0.7, 0.4), x, z, y, y + 0.12)
      slab(F, rr(w, d, 0.6), x, z, y - 0.5, y)
      for (let i = 0; i < 3; i++) box(K, x + (rnd() - 0.5) * w * 0.45, y + 0.8, z + (rnd() - 0.5) * d * 0.45, 1.6 + rnd() * 2, 1.5, 1.4 + rnd() * 1.6)
      if (tall) {
        box(K, x, y + 4, z, 0.16, 8, 0.16)
        box(A, x, y + 8.1, z, 0.3, 0.3, 0.3)
      }
    }
    const crownLine = (p, x, z, y) => slab(E, p, x, z, y, y + 0.09)
    const tower = (x, z, w, d, y0, h, kind, seed) => {
      const fh = 3.5, n = Math.max(1, Math.round((h - y0) / fh)), top = y0 + n * fh
      if (kind === 'round') {
        const p = rr(w, d, Math.min(w, d) * 0.3, 0, 8), q = rr(w + 0.7, d + 0.7, Math.min(w, d) * 0.3 + 0.35, 0, 8)
        glass(W, p, x, z, y0, top, seed, 1.5, fh)
        for (let i = 0; i <= n; i++) slab(F, q, x, z, y0 + i * fh - 0.16, y0 + i * fh + 0.16)
        crownLine(rr(w + 0.76, d + 0.76, Math.min(w, d) * 0.3 + 0.38, 0, 8), x, z, top + 0.18)
        roof(x, z, w * 0.72, d * 0.72, top + 1, h > 36)
      } else if (kind === 'fins') {
        glass(W, rr(w, d, 0.1, 0, 1), x, z, y0, top, seed, 1.6, fh)
        for (const [l, o, ax] of [[w, d, 1], [d, w, 0]]) {
          const c = Math.round(l / 1.6)
          for (let i = 0; i <= c; i++) for (const s of [-1, 1]) {
            const t = -l / 2 + l * i / c, e = s * (o / 2 + 0.22)
            box(F, x + (ax ? t : e), (y0 + top + 1.6) / 2, z + (ax ? e : t), ax ? 0.14 : 0.44, top + 1.6 - y0, ax ? 0.44 : 0.14)
          }
        }
        for (let i = 0; i <= n; i += 4) slab(K, rr(w + 0.3, d + 0.3, 0.1, 0, 1), x, z, y0 + i * fh - 0.2, y0 + i * fh + 0.2)
        crownLine(rr(w + 0.3, d + 0.3, 0.1, 0, 1), x, z, top + 0.2)
        roof(x, z, w - 1, d - 1, top + 0.6, h > 36)
      } else if (kind === 'twist') {
        for (let i = 0; i < n; i++) {
          const a = i * 0.055, k = 1 - 0.16 * Math.sin(i / n * Math.PI)
          glass(W, rr(w * k, d * k, 3.4, a, 6), x, z, y0 + i * fh, y0 + (i + 1) * fh, seed, 1.5, fh, i * fh)
          slab(F, rr(w * k + 1.1, d * k + 1.1, 3.9, a, 6), x, z, y0 + i * fh - 0.17, y0 + i * fh + 0.17)
          if (i % 6 === 5) crownLine(rr(w * k + 1.16, d * k + 1.16, 3.93, a, 6), x, z, y0 + i * fh + 0.18)
        }
        slab(F, rr(w + 1, d + 1, 3.8, n * 0.055, 6), x, z, top - 0.17, top + 0.3)
        crownLine(rr(w + 1.06, d + 1.06, 3.83, n * 0.055, 6), x, z, top + 0.32)
        roof(x, z, w * 0.55, d * 0.55, top + 1, true)
      } else {
        let y = y0, k = 1
        const tiers = 3, per = Math.max(1, Math.round(n / tiers))
        for (let t = 0; t < tiers; t++) {
          const m = t === tiers - 1 ? Math.max(1, n - per * 2) : per, tw = w * k, td = d * k, ox = x + (w - tw) * 0.3 * (seed > 0.5 ? 1 : -1), y2 = y + m * fh
          glass(W, rr(tw, td, 0.6, 0, 3), ox, z, y, y2, seed + t * 0.01, 1.5, fh)
          for (let i = 0; i <= m; i++) slab(F, rr(tw + 0.5, td + 0.5, 0.85, 0, 3), ox, z, y + i * fh - 0.14, y + i * fh + (i === m ? 0.7 : 0.14))
          if (t < tiers - 1 && id !== 'orbit') for (let i = 0; i < 9; i++) {
            const a = rnd() * TAU
            G.push([ox + Math.cos(a) * tw * 0.45, y2 - 1, z + Math.sin(a) * td * 0.45, 0.42 + rnd() * 0.2])
          }
          crownLine(rr(tw + 0.56, td + 0.56, 0.88, 0, 3), ox, z, y2 + 0.4)
          y = y2
          k *= 0.76
        }
        roof(x, z, w * 0.5, d * 0.5, y + 0.8, h > 40)
      }
    }
    blds.forEach((b, i) => {
      const w = b.hx * 2, d = b.hz * 2, seed = (i * 0.6180339 + 0.13) % 1, small = w < 9, ph = 4.7
      glass(W, rr(w - 0.3, d - 0.3, small ? 1.2 : 0.5, 0, 3), b.x, b.z, 0, ph, seed, 1.5, ph)
      slab(K, rr(w, d, small ? 1.3 : 0.6, 0, 3), b.x, b.z, 0, 0.2)
      slab(F, rr(w + 1.5, d + 1.5, small ? 1.8 : 1.1, 0, 4), b.x, b.z, ph, ph + 0.42)
      crownLine(rr(w + 1.54, d + 1.54, small ? 1.82 : 1.12, 0, 4), b.x, b.z, ph + 0.05)
      for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) box(K, b.x + sx * (w / 2 - 0.25), ph / 2, b.z + sz * (d / 2 - 0.25), 0.34, ph, 0.34)
      const kind = w > 24 && d > 24 ? 'twist' : small ? 'round' : ['round', 'fins', 'tier'][i % 3]
      tower(b.x, b.z, kind === 'twist' ? 19 : w - 1.6, kind === 'twist' ? 19 : d - 1.6, ph + 0.42, b.h, kind, seed)
      const s = i % 8, sw = Math.min(6.5, Math.max(w, 5) * 0.5)
      shopSign(b.x, ph + 1, b.z + d / 2 + 0.72, 0, s, sw)
      shopSign(b.x, ph + 1, b.z - d / 2 - 0.72, Math.PI, (s + 3) % 8, sw)
      const sd = Math.min(6.5, Math.max(d, 5) * 0.5)
      shopSign(b.x + w / 2 + 0.72, ph + 1, b.z, Math.PI / 2, (s + 5) % 8, sd)
      shopSign(b.x - w / 2 - 0.72, ph + 1, b.z, -Math.PI / 2, (s + 6) % 8, sd)
    })
    for (const [x, z] of [[-64, -64], [0, 64]]) for (const [o, y, ax] of [[-13, 15.6, 1], [13, 12.1, 0]]) {
      const w = ax ? 10.4 : 3.2, d = ax ? 3.2 : 10.4, cx = x + (ax ? 0 : o), cz = z + (ax ? o : 0)
      glass(W, rr(w, d, 0.05, 0, 1), cx, cz, y, y + 3.1, 0.37, 1.3, 3.1)
      slab(F, rr(w, d + (ax ? 0.5 : 0), 0.05, 0, 1), cx, cz, y - 0.3, y)
      slab(F, rr(w, d + (ax ? 0.5 : 0), 0.05, 0, 1), cx, cz, y + 3.1, y + 3.4)
      slab(E, rr(ax ? w : 0.12, ax ? 0.12 : d, 0.01, 0, 1), cx, cz, y - 0.36, y - 0.3)
    }
    const ring = (y, r, t) => {
      add(F, new tn(r, t, 10, 96), new Pe().makeTranslation(0, y, 0).multiply(new Pe().makeRotationX(Math.PI / 2)))
      add(E, new tn(r - t * 0.72, t * 0.42, 6, 96), new Pe().makeTranslation(0, y - t * 0.55, 0).multiply(new Pe().makeRotationX(Math.PI / 2)))
    }
    ring(7.4, 7.6, 0.3)
    ring(9.6, 4.4, 0.2)
    add(F, new $t(0.16, 0.4, 6.2, 16), new Pe().makeTranslation(0, 7.4, 0))
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * TAU
      add(K, new $t(0.035, 0.035, 7.9, 5), new Pe().makeTranslation(Math.cos(a) * 3.75, 8.85, Math.sin(a) * 3.75).multiply(new Pe().makeRotationY(-a)).multiply(new Pe().makeRotationZ(1.215)))
    }
    const heads = new Map()
    lay.bays.forEach((b, i) => {
      if (i % 2) return
      const s = Math.sin(b.r), c = Math.cos(b.r), x = b.x + s * (b.l / 2 + 0.12), z = b.z + c * (b.l / 2 + 0.12), k = Math.round(x) + ':' + Math.round(z)
      if (heads.has(k)) return
      heads.set(k, 1)
      slab(F, rr(0.42, 0.2, 0.08, -b.r, 3), x, z, 0, 1.45)
      slab(E, rr(0.3, 0.215, 0.05, -b.r, 2), x, z, 1.12, 1.18)
    })
    const acc = new ve(theme.accent), frame = new Ri({ color: L.frame, roughness: 0.42, metalness: 0.12 }), dark = new Ri({ color: L.dark, roughness: 0.4, metalness: 0.45 })
    const mesh = (g, m, cast, recv) => {
      if (!g.idx.length) return
      const q = new Fe(build(g), m)
      q.castShadow = cast
      q.receiveShadow = recv
      this.group.add(q)
    }
    const line = id === 'sky' ? new ve(1, 0.82, 0.6).multiplyScalar(L.strip) : acc.clone().lerp(new ve(1, 1, 1), 0.25).multiplyScalar(L.strip)
    mesh(W, facade(L), true, true)
    mesh(F, shine(frame, still.u), true, true)
    mesh(K, dark, true, true)
    mesh(E, new ct({ color: line }))
    mesh(A, new ct({ color: new ve(7, 0.5, 0.3) }))
    const k = id === 'sky' ? 1.5 : 2.6
    mesh(S, new ct({ map: signs(), color: new ve(k, k, k), transparent: true, depthWrite: false }))
    this.props = []
    const spots = lay.circles.filter(c => c.kind === 'tree'), M = new Pe(), Q = new Pe(), col = new ve()
    const inst = (g, m, n, cast, recv) => {
      const q = new Ui(g, m, n)
      q.castShadow = cast
      q.receiveShadow = recv
      q.frustumCulled = false
      this.group.add(q)
      this.props.push(q)
      return q
    }
    if (id === 'orbit') {
      const p = solid(), e = solid()
      add(p, new $t(0.5, 0.62, 0.7, 24), new Pe().makeTranslation(0, 0.35, 0))
      add(p, new $t(0.1, 0.14, 3, 12), new Pe().makeTranslation(0, 2, 0))
      add(e, new $t(0.17, 0.17, 1.2, 12), new Pe().makeTranslation(0, 2.6, 0))
      add(e, new $t(0.6, 0.6, 0.04, 24), new Pe().makeTranslation(0, 0.62, 0))
      const a = inst(build(p), frame, spots.length, true, true), b = inst(build(e), new ct({ color: line }), spots.length)
      spots.forEach((s, i) => {
        M.makeTranslation(s.x, 0, s.z)
        a.setMatrixAt(i, M)
        b.setMatrixAt(i, M)
      })
    } else if (spots.length) {
      const [tg, cg] = treeGeo(), pot = solid(), n = spots.length + G.length
      slab(pot, rr(1.36, 1.36, 0.22, 0, 3), 0, 0, 0, 0.4)
      const leaf = new Ri({ map: leaves(), color: 0xffffff, vertexColors: true, alphaTest: 0.42, side: Pt, roughness: 0.62, metalness: 0, envMapIntensity: 0.7 })
      leaf.alphaToCoverage = true
      leaf.onBeforeCompile = o => {
        o.fragmentShader = o.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')
      }
      leaf.customProgramCacheKey = () => 'leaf'
      const a = inst(tg, new Ri({ color: 0x54463a, roughness: 0.85 }), spots.length, true, true), b = inst(cg, leaf, n, true, true), c = inst(build(pot), dark, spots.length, true, true)
      spots.forEach((s, i) => {
        const h = 0.92 + rnd() * 0.42
        c.setMatrixAt(i, M.makeTranslation(s.x, 0, s.z))
        M.makeRotationY(rnd() * TAU).scale(new C(h, h, h)).setPosition(s.x, 0.1, s.z)
        a.setMatrixAt(i, M)
        b.setMatrixAt(i, M)
        const t = rnd()
        id === 'neon' && t < 0.4 ? col.setRGB(0.62, 0.2, 0.3) : col.setRGB(0.17 + t * 0.16, 0.36 + rnd() * 0.12, 0.09)
        b.setColorAt(i, col)
      })
      G.forEach(([x, y, z, h], i) => {
        M.makeRotationY(rnd() * TAU).scale(new C(h, h, h)).setPosition(x, y, z)
        b.setMatrixAt(spots.length + i, M)
        b.setColorAt(spots.length + i, col.setRGB(0.12 + rnd() * 0.1, 0.27, 0.07))
      })
    }
    this.items = lay.parked.map(p => ({ x: p.x, z: p.z, r: p.r, type: p.type, color: new ve(p.color) }))
    this.cap = 0
    this.models = models
    this.sets = new Map()
    this.mats = mats
    this.blob = blob
    this.glow = glow
    this.night = id === 'sky' ? 0 : 1
  }
  traffic(list, colors) {
    list.forEach((m, i) => this.items.push({ box: m.box, m, type: m.kind, color: new ve(colors[i % colors.length]), run: true }))
    const types = new Map()
    for (const p of this.items) types.set(p.type, (types.get(p.type) || 0) + 1)
    for (const [t, n] of types) {
      const g = this.models(t), ms = this.mats.map(([k, m]) => {
        const q = new Ui(g[k], m, n)
        q.castShadow = k === 'paint' || k === 'dark'
        q.receiveShadow = k === 'paint'
        q.frustumCulled = false
        if (k === 'paint') q.setColorAt(0, new ve())
        this.group.add(q)
        return q
      })
      const c = g.car, w = new Ui(g.wheel, g.wheelM, n * 4)
      w.castShadow = true
      w.frustumCulled = false
      this.group.add(w)
      this.sets.set(t, { ms, w, car: c, axles: [[c.zf, c.rf, c.wf, 1], [c.zr, c.rr, c.wr, 0]], n: 0, L: g.L, W: g.W })
    }
    const flat = new Mt(1, 1).rotateX(-Math.PI / 2)
    this.sh = new Ui(flat, this.blob, this.items.length)
    this.pool = new Ui(flat.clone(), new ct({ map: this.glow, color: new ve(0.16, 0.18, 0.2), transparent: true, blending: oi, depthWrite: false }), Math.max(1, list.length))
    for (const q of [this.sh, this.pool]) {
      q.layers.set(1)
      q.renderOrder = 3
      q.frustumCulled = false
      this.group.add(q)
    }
  }
  wheels(s, b, m) {
    const a = s.w.instanceMatrix.array, c = s.car, sr = Math.sin(b.r), cr = Math.cos(b.r)
    let k = s.n * 64
    for (const [z, r, w, front] of s.axles) {
      const y = b.r + (m && front ? m.steer : 0), sy = Math.sin(y), cy = Math.cos(y), q = m ? m.roll / r : 0, kr = r / c.rf, kw = w / c.wf, sq = Math.sin(q) * kr, cq = Math.cos(q) * kr, off = c.W / 2 - w / 2 - 0.025
      for (let d = 1; d > -2; d -= 2, k += 16) {
        a[k] = cy * d * kw
        a[k + 1] = 0
        a[k + 2] = -sy * d * kw
        a[k + 4] = sy * sq
        a[k + 5] = cq
        a[k + 6] = cy * sq
        a[k + 8] = sy * cq * d
        a[k + 9] = -sq * d
        a[k + 10] = cy * cq * d
        a[k + 12] = b.x + off * d * cr + z * sr
        a[k + 13] = r
        a[k + 14] = b.z - off * d * sr + z * cr
        a[k + 3] = a[k + 7] = a[k + 11] = 0
        a[k + 15] = 1
      }
    }
  }
  fill(x, z, max, fx, fz) {
    const M = this.M ||= new Pe(), v = this.v ||= new C(), near = Math.max(Math.abs(x), Math.abs(z)) < 320
    for (const q of this.props) q.visible = near
    for (const s of this.sets.values()) s.n = 0
    let n = 0, h = 0
    for (const p of this.items) {
      if (p.m && !p.m.active) continue
      const b = p.box || p, dx = b.x - x, dz = b.z - z, d = Math.hypot(dx, dz)
      if (d > max || fx !== undefined && d > 22 && (dx * fx + dz * fz) / d < 0.25) continue
      const s = this.sets.get(p.type)
      M.makeRotationY(b.r).setPosition(b.x, 0, b.z)
      for (const q of s.ms) M.toArray(q.instanceMatrix.array, s.n * 16)
      p.color.toArray(s.ms[0].instanceColor.array, s.n * 3)
      this.wheels(s, b, p.m)
      s.n++
      M.makeRotationY(b.r).scale(v.set(s.W * 1.32, 1, s.L * 1.2)).setPosition(b.x, 0.014, b.z)
      M.toArray(this.sh.instanceMatrix.array, n++ * 16)
      if (p.run && this.night) {
        M.makeRotationY(b.r).scale(v.set(5, 1, 11)).setPosition(b.x + Math.sin(b.r) * 6.6, 0.02, b.z + Math.cos(b.r) * 6.6)
        M.toArray(this.pool.instanceMatrix.array, h++ * 16)
      }
    }
    for (const s of this.sets.values()) for (const q of [...s.ms, s.w]) {
      q.count = q === s.w ? s.n * 4 : s.n
      q.visible = s.n > 0
      q.instanceMatrix.needsUpdate = true
      if (q.instanceColor) q.instanceColor.needsUpdate = true
    }
    this.sh.count = n
    this.pool.count = h
    this.pool.visible = h > 0
    this.sh.instanceMatrix.needsUpdate = this.pool.instanceMatrix.needsUpdate = true
  }
}

export function lap(H, c, s) {
  const L = 2 * (H - c), seg = L + Math.PI * c / 2, all = seg * 4
  s = (s % all + all) % all
  const k = Math.floor(s / seg), u = s - k * seg, a = Math.max(0, (u - L) / c)
  let x = u < L ? c - H + u : H - c + c * Math.sin(a), z = u < L ? -H : c - H - c * Math.cos(a), dx = Math.cos(a), dz = Math.sin(a)
  for (let i = 0; i < k; i++) [x, z, dx, dz] = [-z, x, -dz, dx]
  return { x, z, dx, dz, all }
}

export const CITYFLOOR = `vec2 p=vWP.xz;vec2 rel=p-(floor((p-32.)/64.+.5)*64.+32.);vec2 a=abs(rel);
float fwm=max(fwidth(p.x),fwidth(p.y));
#define LN(d,w) (1.-smoothstep((w),(w)+fwm*1.1,abs(d)))
#define BT(v,l,h) (smoothstep((l)-fwm*.6,(l)+fwm*.6,v)*(1.-smoothstep((h)-fwm*.6,(h)+fwm*.6,v)))
float e=min(a.x,a.y)-7.;float road=1.-smoothstep(-fwm*.5,fwm*.5,e);
vec2 bid=floor(p/64.+.5);
float lot=(bid==vec2(0.,-1.)||bid==vec2(1.,1.)||bid==vec2(1.,-1.)||bid==vec2(-1.,1.))?smoothstep(4.-fwm*.5,4.+fwm*.5,e):0.;
float outer=step(103.5,max(abs(p.x),abs(p.y)));lot=max(lot,outer*smoothstep(4.-fwm*.5,4.+fwm*.5,e));
float asph=max(road,lot);
bool ns=a.x<a.y;float lat=ns?a.x:a.y,al=(ns?a.y:a.x)-7.,run=ns?p.y:p.x;
float gr=n0.a*.55+n1.a*.45;
vec3 as=mix(vec3(.040,.042,.045),vec3(.074,.076,.078),gr)*(.72+.56*fract(sin(dot(floor(p*34.),vec2(12.98,78.23)))*43758.5)*(1.-smoothstep(.01,.05,fwm))+.14);
as*=1.-.22*smoothstep(.9,.0,abs(abs(lat-3.5)-.85))*road;
as=mix(as,as*.7,smoothstep(.62,.66,n2.a)*road*.7);
vec2 ps=e<4.?vec2(1.2,.6):vec2(2.4,2.4);vec2 g=p/ps;if(e<4.)g.x+=step(1.,mod(floor(g.y),2.))*.5;
vec2 gf=min(fract(g),1.-fract(g))*ps;float jn=max(LN(gf.x,.006),LN(gf.y,.006))*(1.-smoothstep(.12,.5,fwm));
float hh=fract(sin(dot(floor(g),vec2(41.3,289.1)))*4375.5);
vec3 st=mix(vec3(.25,.245,.24),vec3(.36,.35,.34),hh*.7+.3*n1.a)*(.86+.22*n0.a);
if(e>=4.)st=mix(vec3(.13,.132,.138),vec3(.21,.21,.215),hh)*(.88+.2*n0.a);
st=mix(st,st*.35,jn);
float curb=BT(e,0.,.32);st=mix(st,vec3(.42,.41,.4)*(.9+.15*n0.a),curb);
vec3 base=mix(st,as,asph);
float mk=0.;
if(al>0.&&road>.5){
mk=max(mk,BT(al,1.2,4.4)*BT(fract(lat/1.1+.25),.0,.5)*step(lat,6.5));
mk=max(mk,LN(lat,.07)*step(6.,al)*BT(fract(run/6.),.0,.5));
mk=max(mk,LN(lat-6.55,.06)*step(1.,al));
float sd=rel.x*rel.y*(ns?1.:-1.);mk=max(mk,BT(al,5.1,5.6)*step(.25,lat)*step(lat,6.4)*step(0.,sd));}
mk*=.62+.38*smoothstep(.25,.5,n0.a+n1.a*.4);
base=mix(base,vec3(.66,.66,.64),mk*.92);
float pud=smoothstep(.0,.13,n2.b+.16*(n1.a-.5)+.1*smoothstep(1.6,0.,abs(e+.5))-(1.02-uWet*.52))*mix(.45,1.,asph);
float damp=uWet*(.35+.65*smoothstep(.3,.6,n2.b))*mix(.6,1.,asph);
base*=mix(1.,.6,damp*.8)*mix(1.,.55,pud);
float rgh=mix(mix(.34+.16*n1.a+.12*hh,.60+.2*n0.a,asph),.5,mk*.5);
rgh=mix(min(rgh+.22*(1.-uWet),.85),.30,damp*.7);rgh=mix(rgh,.03,pud);
nrm=mix((n0.xy-.5)*mix(.14,1.0,asph)*(1.-damp*.45),vec2(0.),pud);
vec2 rp=vec2(0.);
if(uRain>0.)for(int i=0;i<2;i++){float sc=i==0?2.3:3.7;vec2 g2=vWP.xz*sc+float(i)*7.3;vec2 id=floor(g2);vec2 f=fract(g2)-.5;
float h2=fract(sin(dot(id,vec2(12.98,78.23)))*43758.5);float tt=fract(uTime*(1.1+h2*.5)+h2);
vec2 o=f-(vec2(h2,fract(h2*17.))-.5)*.4;float dd=length(o);float w=sin((dd-tt*.45)*62.)*smoothstep(.08,.0,abs(dd-tt*.45))*(1.-tt);
rp+=o/max(dd,.001)*w;}
nrm+=rp*.055*uRain*(.35+.65*pud);
vec3 emi=uAcc*(BT(e,.44,.5)+base*uNe*1.5/(1.+5.*(e-.47)*(e-.47)))*step(max(abs(p.x),abs(p.y)),103.);
float met=0.;`
