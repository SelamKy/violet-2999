import { px, g0, w0, br, ca, To, Si, An, En, nt, ke, Fe, yt, $, up, oi, C, ft, Ft, Dt, ec, cl, tp, nl, ci, Nt, ss, nr, rn, pi, nn, ei, ct, ve, lr, Gn, cn, Mt, bn, Bt, Pe, vi, pt, rp, sc, id, dd, ln, td, tc, al, yx, rr, Ri, zx, rc, ru, vd, nv, sp, rf, ws, tr, en, In, hx, Ge, Ti, wi, z0, fn, zf, zr, cs, $t, tl, x0, tn, wf, wr, Vi, Pt, os, At, kt, So, vr, vp, em, Ui, fl, wc, gl, ed, un, vx, ax, wx, Ot, mo, hl, lf, vf, vl, nx, ar, Bn, lx, Ln, zo, ko, xr, go, sg, sa, si, gm, eg, wh, bo, ld, Ba, ba, la, ip, il, el, On, is, M0, st, pd, ho, dn, mx, yo, fx, oo, rl, tg, Oi } from './three.js'
import { World, WD, THEMES } from './world.js'
import { Arena, AD } from './arena.js'
import { CARS } from './cars.js'
import { Mobile } from './mobile.js'
import { Swap } from './swap.js'
import { Dev } from './dev.js'
import { Coins } from './coin.js'
import { Cockpit } from './cockpit.js'
import { Ring, RINGFLOOR, GATES, ringMap, clearOf, atGate, BOUND } from './ring.js'
import { Town, CITYFLOOR, shine, still, live, lap } from './city.js'
import { TR, EN } from './lang.js'
import { fix, pack, unpack } from './save.js'
import { AO, AOBLUR, FINAL, OUT } from './post.js'
import { Passes, define } from './passes.js'
import { SSRGL, ssrOf } from './ssr.js'
import { Graphics, sane } from './gfx.js'
import { Wheels, lookOf, take, drop, tidyParts } from './wheels.js'
import { SIGN, cut, seeThru, signCanvas, tableCanvas, plateDraw } from './look.js'
var ht = (n, e, t) => n < e ? e : n > t ? t : n, hi = (n, e, t) => n + (e - n) * t, bl = (n, e, t) => {
  let i = ht((t - n) / (e - n), 0, 1);
  return i * i * (3 - 2 * i);
}, Qt = (n, e, t, i) => hi(n, e, 1 - Math.exp(-t * i)), fr = (n) => {
  for (; n > Math.PI; ) n -= Math.PI * 2;
  for (; n < -Math.PI; ) n += Math.PI * 2;
  return n;
}, ps = (n) => () => {
  n |= 0, n = n + 1831565813 | 0;
  let e = Math.imul(n ^ n >>> 15, 1 | n);
  return e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
};
function Kc(n) {
  let e = n.length;
  if (e === 1) return () => n[0][1];
  let t = n.map((o) => o[0]), i = n.map((o) => o[1]), r = [], s = [];
  for (let o = 0; o < e - 1; o++) r.push((i[o + 1] - i[o]) / (t[o + 1] - t[o]));
  s.push(r[0]);
  for (let o = 1; o < e - 1; o++) s.push(r[o - 1] * r[o] <= 0 ? 0 : (r[o - 1] + r[o]) / 2);
  s.push(r[e - 2]);
  for (let o = 0; o < e - 1; o++) {
    if (r[o] === 0) {
      s[o] = 0, s[o + 1] = 0;
      continue;
    }
    let a = s[o] / r[o], l = s[o + 1] / r[o], c = a * a + l * l;
    if (c > 9) {
      let h = 3 / Math.sqrt(c);
      s[o] = h * a * r[o], s[o + 1] = h * l * r[o];
    }
  }
  return (o) => {
    if (o <= t[0]) return i[0];
    if (o >= t[e - 1]) return i[e - 1];
    let a = 0;
    for (; o > t[a + 1]; ) a++;
    let l = t[a + 1] - t[a], c = (o - t[a]) / l, h = c * c, f = h * c;
    return i[a] * (2 * f - 3 * h + 1) + s[a] * l * (f - 2 * h + c) + i[a + 1] * (3 * h - 2 * f) + s[a + 1] * l * (f - h);
  };
}
var Bm = "varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}", rv = `varying vec2 vUv;uniform sampler2D tex;uniform vec2 px;uniform float first;
vec3 s(vec2 o){return min(texture2D(tex,vUv+o*px).rgb,vec3(60.));}
float k(vec3 c){return 1./(1.+max(c.r,max(c.g,c.b)));}
void main(){
vec3 a=s(vec2(-2.,2.)),b=s(vec2(0.,2.)),c=s(vec2(2.,2.)),d=s(vec2(-2.,0.)),e=s(vec2(0.)),f=s(vec2(2.,0.)),g=s(vec2(-2.,-2.)),h=s(vec2(0.,-2.)),i=s(vec2(2.,-2.));
vec3 j=s(vec2(-1.,1.)),l=s(vec2(1.,1.)),m=s(vec2(-1.,-1.)),n=s(vec2(1.,-1.));
vec3 o;
if(first>.5){
vec3 g0=(j+l+m+n)*.25,g1=(a+b+d+e)*.25,g2=(b+c+e+f)*.25,g3=(d+e+g+h)*.25,g4=(e+f+h+i)*.25;
float w0=k(g0)*.5,w1=k(g1)*.125,w2=k(g2)*.125,w3=k(g3)*.125,w4=k(g4)*.125;
o=(g0*w0+g1*w1+g2*w2+g3*w3+g4*w4)/(w0+w1+w2+w3+w4);
float br=max(o.r,max(o.g,o.b));
o*=smoothstep(.55,1.6,br);
}else o=e*.125+(a+c+g+i)*.03125+(b+d+f+h)*.0625+(j+l+m+n)*.125;
gl_FragColor=vec4(o,1.);}`, sv = `varying vec2 vUv;uniform sampler2D tex;uniform vec2 px;uniform float amt;
vec3 s(float x,float y){return texture2D(tex,vUv+vec2(x,y)*px).rgb;}
void main(){vec3 o=s(0.,0.)*4.+(s(-1.,0.)+s(1.,0.)+s(0.,-1.)+s(0.,1.))*2.+s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.);
gl_FragColor=vec4(o*amt/16.,1.);}`, av = `varying vec2 vUv;uniform sampler2D tex;uniform float exposure;
void main(){vec2 u=vec2(1.-vUv.x,vUv.y);vec3 c=texture2D(tex,u).rgb*exposure;c=c/(c+.55)*1.25;float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,.7);
c=pow(clamp(c,0.,1.),vec3(1./2.2));c*=.93+.07*sin(vUv.y*700.);gl_FragColor=vec4(c,1.);}`, El = class {
  constructor(e) {
    let t;
    try {
      t = new To({ canvas: e, antialias: false, alpha: false, stencil: false, depth: true, powerPreference: "high-performance" });
    } catch (err) {
      let n = document.createElement("p");
      throw n.className = "nogl", n.textContent = Ee("noGl"), document.getElementById("load").append(n), err;
    }
    this.half = t.extensions.has("EXT_color_buffer_float") || t.extensions.has("EXT_color_buffer_half_float") ? Dt : 1009, this.limit = 0;
    t.toneMapping = Si, t.shadowMap.enabled = true, t.shadowMap.type = An, t.info.autoReset = false, this.r = t, this.scale = 1, this.auto = true, this.cam = new En(-1, 1, 1, -1, 0, 1);
    let i = new nt();
    i.setAttribute("position", new ke([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)), this.quad = new Fe(i), this.quad.frustumCulled = false;
    let r = (s, o, a = {}) => new yt({ vertexShader: Bm, fragmentShader: s, uniforms: Object.fromEntries(Object.entries(o).map(([l, c]) => [l, { value: c }])), depthTest: false, depthWrite: false, ...a });
    this.down = r(rv, { tex: null, px: new $(), first: 0 }), this.up = r(sv, { tex: null, px: new $(), amt: 1 }, { blending: oi, transparent: true }), this.final = r(FINAL, { tex: null, bloom: null, ao: null, flare: null, vig: 0.5, aoK: 0, exposure: 1, bloomAmt: 0.5, time: 0, spd: 0, mb: 0, ca: 2e-3, flash: 0, sat: 1.08, fade: 0, tint: new C(1, 1, 1), shadow: new C(0, 0, 0) }), this.out = r(OUT, { tex: null, px: new $(), sharp: 0.3, grain: 0 }), this.out.uniforms.time = this.final.uniforms.time, this.out.uniforms.flash = this.final.uniforms.flash, this.out.uniforms.fade = this.final.uniforms.fade, this.aoM = r(AO, { dep: null, pr: new pt(), px: new $(), rad: 0.85 }, { defines: { TAPS: 12, TURNS: "5." } }), this.aoB = r(AOBLUR, { tex: null, px: new $() }), this.mips = [], this.ft = 16, this.best = 99, this.cap = 1, this.capT = 0, this.wait = 20, this.hold = 0, this.px = new Passes(this, r);
  }
  configure(e, q) {
    let o = this.q;
    this.qname = e, this.q = q, this.limit = q.fps, this.auto = !!q.adapt;
    if (!o || ["scale", "up", "aa", "ao", "refl", "rq", "adapt"].some((k) => o[k] !== q[k])) this.scale = 1, this.cap = 1, this.capT = 0, this.wait = 20;
    if (!o || o.msaa !== q.msaa) this.pip?.dispose(), this.pipM?.dispose(), this.pip = null;
    if (q.ao && this.aoM.defines.TAPS !== q.ao) this.aoM.defines.TAPS = q.ao, this.aoM.needsUpdate = true;
    define(this.final, { ...q.levels && q.bloom ? { BLOOM: 1 } : {}, ...q.flare ? { FLARE: 1 } : {}, ...q.tone ? { RICH: 1 } : {} });
    this.final.uniforms.vig.value = q.vig, this.out.uniforms.grain.value = q.grain, this.px.trim(q), this.grade(this.gr || {}), this.resize();
  }
  resize() {
    let e = window.innerWidth, t = window.innerHeight, n = Math.min(window.devicePixelRatio || 1, this.q.dpr, this.lim || 9);
    (this.w !== e || this.h !== t || this.dpr !== n) && (this.w = e, this.h = t, this.dpr = n, this.r.setPixelRatio(n), this.r.setSize(e, t, false)), this.alloc();
  }
  alloc() {
    let q = this.q, m = Math.min(8192, this.r.capabilities.maxTextureSize), k = this.dpr * this.scale * q.ss;
    k = Math.min(k, m / this.w, m / this.h, Math.sqrt((q.msaa > 4 ? 12e6 : 24e6) / (this.w * this.h)));
    let e = Math.max(2, Math.round(this.w * k)), t = Math.max(2, Math.round(this.h * k)), dw = Math.round(this.w * this.dpr), dh = Math.round(this.h * this.dpr), deep = q.ao > 0 || this.px.need(q);
    let key = [e, t, dw, dh, q.msaa, q.ao > 0, deep, q.levels, q.refl > 2, q.rq, q.beams || q.fog, q.mblur > 1 || q.dof, q.up > 0, q.aa > 0].join();
    if (this.rt && this.akey === key) return;
    this.akey = key, this.free(), this.rt = new Ft(e, t, { type: this.half, samples: q.msaa, depthBuffer: true }), this.ldr = new Ft(e, t, { depthBuffer: false }), this.mips = [];
    if (deep) this.rt.depthTexture = new Oi(e, t);
    if (q.ao) {
      let a = Math.max(2, e >> 1), l = Math.max(2, t >> 1);
      this.aoA = new Ft(a, l, { type: this.half, depthBuffer: false }), this.aoC = new Ft(a, l, { type: this.half, depthBuffer: false });
    }
    let i = e, r = t;
    for (let s = 0; s < q.levels; s++) i = Math.max(2, i >> 1), r = Math.max(2, r >> 1), this.mips.push(new Ft(i, r, { type: this.half, depthBuffer: false }));
    this.px.alloc(e, t, q, dw, dh);
    define(this.out, { MODE: this.px.big ? 2 : q.aa ? 1 : 0 }), this.out.uniforms.sharp.value = this.px.big ? q.sharp : q.sharp * 0.9 + 0.03;
  }
  free() {
    this.rt?.depthTexture?.dispose(), this.px.free();
    for (let e of [this.rt, this.ldr, this.aoA, this.aoC, ...this.mips]) e?.dispose();
    this.rt = this.ldr = this.aoA = this.aoC = null, this.mips = [];
  }
  adapt(e) {
    if (this.ft += (Math.min(e * 1e3, 60) - this.ft) * 0.05, !this.auto || (this.hold -= e, this.capT -= e, this.hold > 0)) return;
    let t = this.scale, k = this.slack;
    this.best = Math.min(this.best, this.ft), this.capT <= 0 && (this.cap = 1);
    if (this.ft > 20.5 * k) this.cap = Math.max(0.55, t * 0.97), this.capT = this.wait, this.wait = Math.min(240, this.wait * 2), t = ht(t * 0.88, 0.55, 1);
    else if (this.ft < Math.min(18.5 * k, this.best * 1.08 + 0.4) && t < this.cap) t = ht(t * 1.08, 0.55, this.cap);
    t !== this.scale && (this.scale = t, this.alloc()), this.hold = 1.2;
  }
  get slack() {
    return this.limit ? Math.max(1, 60 / this.limit) : 1;
  }
  pass(e, t, i = true) {
    this.quad.material = e, this.r.setRenderTarget(t), this.r.autoClear = i, this.r.render(this.quad, this.cam), this.r.autoClear = true;
  }
  render(e, t, i, cab) {
    let r = this.r, P = this.px;
    r.info.reset(), P.begin(t), r.setRenderTarget(this.rt), r.render(e, t), P.end(t);
    let { down: s, up: o, final: a, out: u, mips: l } = this;
    if (this.aoA) {
      let h = this.aoM.uniforms, f = t.projectionMatrix.elements;
      h.dep.value = this.rt.depthTexture, h.pr.value.set(f[0], f[5], f[10], f[14]), h.px.value.set(1 / this.aoA.width, 1 / this.aoA.height), this.pass(this.aoM, this.aoA), this.aoB.uniforms.tex.value = this.aoA.texture, this.aoB.uniforms.px.value.copy(h.px.value), this.pass(this.aoB, this.aoC), a.uniforms.ao.value = this.aoC.texture;
    }
    P.air(t);
    let src = P.move(t), c;
    cab ? (P.back(src), cab.draw(r, this.rt, this.aoA && this.aoC), src = this.rt) : src = P.lens(t, src), c = src;
    for (let h = 0; h < l.length; h++) s.uniforms.tex.value = c.texture, s.uniforms.px.value.set(1 / c.width, 1 / c.height), s.uniforms.first.value = h === 0 ? 1 : 0, this.pass(s, l[h]), c = l[h];
    for (let h = l.length - 1; h > 0; h--) o.uniforms.tex.value = l[h].texture, o.uniforms.px.value.set(1 / l[h].width, 1 / l[h].height), o.uniforms.amt.value = 0.82, this.pass(o, l[h - 1], false);
    a.uniforms.aoK.value = this.aoA ? 1 : 0, a.uniforms.tex.value = src.texture, l.length && (a.uniforms.bloom.value = l[0].texture, a.uniforms.flare.value = l[Math.min(2, l.length - 1)].texture), a.uniforms.time.value = i % 10, this.pass(a, this.ldr);
    let d = P.upscale(this.ldr);
    u.uniforms.tex.value = d.texture, u.uniforms.px.value.set(1 / d.width, 1 / d.height), this.pass(u, null);
  }
  inset(e, t, i, r, s, o) {
    let a = this.r;
    this.pip || (this.pip = new Ft(520, 240, { type: Dt, samples: this.q.msaa }), this.pipN = 0, this.pipM = new yt({ vertexShader: Bm, fragmentShader: av, uniforms: { tex: { value: this.pip.texture }, exposure: { value: 1 } }, depthTest: false, depthWrite: false }));
    if (this.pipN++ % 2 === 0) {
      let l = a.shadowMap.autoUpdate;
      a.shadowMap.autoUpdate = false, a.setRenderTarget(this.pip), a.render(e, t), a.shadowMap.autoUpdate = l;
    }
    this.pipM.uniforms.exposure.value = this.final.uniforms.exposure.value * 1.25, a.setRenderTarget(null), a.setScissorTest(true), a.setViewport(i, r, s, o), a.setScissor(i, r, s, o), this.pass(this.pipM, null, false), a.setScissorTest(false), a.setViewport(0, 0, this.w, this.h);
  }
  grade(e) {
    let t = this.final.uniforms;
    this.gr = e, t.exposure.value = e.exposure ?? 1, t.bloomAmt.value = (e.bloom ?? 0.5) * (this.q?.bloom ?? 1), t.sat.value = e.sat ?? 1.08, t.tint.value.set(...e.tint || [1, 1, 1]), t.shadow.value.set(...e.shadow || [0, 0, 0]);
  }
};
var cv = `
float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),
mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n3(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}
`, hv = `varying vec3 vDir;uniform vec3 sun;
${cv}
vec3 night(vec3 d){
float y=max(d.y,0.);
vec3 c=mix(vec3(.060,.105,.112),vec3(.004,.011,.018),pow(clamp(y*1.7,0.,1.),.55));
float az=atan(d.x,d.z);
float w=n3(vec3(sin(az)*2.2,cos(az)*2.2,4.));
c+=vec3(.36,.15,.045)*pow(1.-clamp(abs(d.y)*2.6,0.,1.),3.)*smoothstep(.35,.85,w);
c+=vec3(.02,.13,.15)*pow(1.-clamp(abs(d.y)*2.,0.,1.),2.)*smoothstep(.4,.9,n3(vec3(sin(az+2.)*2.,cos(az+2.)*2.,9.)));
if(d.y>.01){vec3 p=vec3(d.xz/(d.y+.18)*1.1,2.);float f=smoothstep(.42,.82,fbm(p+fbm(p*1.7)*.8));
c=mix(c,vec3(.055,.062,.060)+vec3(.13,.062,.025)*(1.-y)*w,f*.85*smoothstep(0.,.2,d.y));}
if(d.y<0.)c=mix(c,vec3(.012,.022,.026),clamp(-d.y*2.5,0.,1.));
return c;}
vec3 sunset(vec3 d){
float s=max(dot(d,sun),0.);
float y=d.y;
vec3 c=mix(vec3(1.05,.50,.24),vec3(.42,.42,.46),smoothstep(0.,.22,y));
c=mix(c,vec3(.085,.20,.36),smoothstep(.1,.75,y));
c=mix(c,c*vec3(.55,.68,.95),.55*(1.-s));
c+=vec3(1.5,.62,.2)*pow(s,7.)*.55+vec3(2.5,1.2,.5)*pow(s,70.)+vec3(60.,34.,16.)*smoothstep(.99945,.9997,s);
if(y>.02){vec3 p=vec3(d.xz/(y+.12)*vec2(.8,1.9),1.);float f=smoothstep(.47,.85,fbm(p));
c=mix(c,vec3(1.35,.66,.42)*(.55+s*1.2),f*.6*smoothstep(.02,.2,y));}
if(y<.03){float t=1./max(-y+.045,.02);vec2 q=d.xz*t*.55;
float a=fbm(vec3(q,3.)),b=fbm(vec3(q+sun.xz*.22,3.));
float l=clamp(.5+(a-b)*4.,0.,1.);
vec3 k=mix(vec3(.20,.22,.32),vec3(1.30,.72,.46),l*(.45+.75*s));
k=mix(k,vec3(.12,.15,.24),smoothstep(.5,.28,a)*.7);
float m=smoothstep(.03,-.05,y);
float fade=smoothstep(26.,6.,t);
c=mix(c,mix(vec3(1.05,.52,.27)*(.6+.7*s),k,fade),m);}
return c;}
vec3 orbit(vec3 d){
vec3 c=vec3(.0006,.0009,.0014);
vec3 g=d*190.;vec3 i=floor(g);float r=h1(i);
if(r>.9965){float q=length(fract(g)-.5);c+=vec3(1.,.95,.88)*smoothstep(.42,.0,q)*(r-.9965)*900.*mix(.3,1.,h1(i+7.));}
float band=exp(-pow(dot(d,normalize(vec3(.5,.55,-.4)))*3.2,2.));
c+=vec3(.020,.017,.015)*band*fbm(d*5.)*1.6*smoothstep(.3,.7,fbm(d*3.+4.));
vec3 ec=vec3(-.35,-.92,1.08);float R=1.;
float b=dot(d,ec);float D=b*b-dot(ec,ec)+R*R;
float cl=sqrt(max(dot(ec,ec)-b*b,0.));
if(b>0.){
float rim=max(cl-R,0.);
vec3 tp=normalize(d*b-ec);float lit=smoothstep(-.25,.5,dot(tp,sun));
c+=vec3(.10,.34,.85)*exp(-rim*34.)*1.5*lit+vec3(.25,.55,1.)*exp(-rim*130.)*1.6*lit;
if(D>0.){vec3 p=d*(b-sqrt(D))-ec;vec3 n=normalize(p);
float nl=dot(n,sun);float day=smoothstep(-.12,.25,nl);
float land=smoothstep(.50,.56,fbm(n*2.6+2.));
float mt=fbm(n*9.);
vec3 a=mix(vec3(.008,.035,.095),mix(vec3(.05,.085,.03),vec3(.24,.17,.09),mt),land);
vec3 v=-d;vec3 hh=normalize(v+sun);
vec3 col=a*max(nl,0.)*2.6+(1.-land)*vec3(1.,.85,.65)*pow(max(dot(n,hh),0.),90.)*1.4*day;
float cw=smoothstep(.46,.74,fbm(n*4.5+fbm(n*8.)*.9));
col=mix(col,vec3(1.05)*max(nl+.05,0.)*1.5,cw*.88);
float ci=smoothstep(.62,.9,n3(n*70.))*land*smoothstep(.45,.65,fbm(n*7.));
col+=vec3(1.4,.72,.26)*ci*(1.-day)*(1.-cw)*1.3;
float fr=pow(1.-max(dot(n,v),0.),3.);
col+=vec3(.16,.42,1.)*fr*1.25*day;
c=col;}}
float s=max(dot(d,sun),0.);
c+=vec3(120.,112.,100.)*smoothstep(.99965,.9998,s)+vec3(1.4,1.25,1.05)*pow(s,900.)+vec3(.12,.11,.1)*pow(s,60.);
return c;}
vec3 noon(vec3 d){
float s=max(dot(d,sun),0.),y=max(d.y,0.);
vec3 c=mix(vec3(.62,.72,.84),vec3(.10,.24,.56),pow(clamp(y*1.25,0.,1.),.6));
c=mix(c,vec3(1.,.86,.68),.55*pow(1.-clamp(y*2.4,0.,1.),4.)*(.35+.65*s));
c+=vec3(1.,.78,.5)*(pow(s,8.)*.22+pow(s,90.)*1.1)+vec3(70.,58.,42.)*smoothstep(.9994,.9997,s);
if(d.y>.015){vec2 q=d.xz/(d.y+.14);
vec3 p=vec3(q*vec2(.75,.95),1.);float f=fbm(p+fbm(p*1.6)*.55),g=fbm(p+vec3(sun.x,sun.z,0.)*.16+fbm(p*1.6)*.55);
float k=smoothstep(.47,.72,f)*smoothstep(.015,.16,d.y);
vec3 cl=mix(vec3(.60,.66,.76),vec3(1.5,1.38,1.22),clamp(.62+(f-g)*4.5,0.,1.));cl+=vec3(1.,.8,.55)*pow(s,14.)*.8;
c=mix(c,cl,k*.86);
c+=vec3(.5,.52,.55)*smoothstep(.5,.9,fbm(vec3(q.x*.35,q.y*2.1,7.)))*.22*smoothstep(.1,.4,d.y);}
if(d.y<0.)c=mix(c,vec3(.50,.56,.62),smoothstep(0.,-.12,d.y));
return c;}
vec3 vault(vec3 d){return mix(vec3(.020,.026,.028),vec3(.006,.008,.009),abs(d.y));}
vec3 studio(vec3 d){return mix(vec3(.060,.066,.074),vec3(.013,.015,.018),smoothstep(-.02,.55,d.y));}
void main(){vec3 d=normalize(vDir);

#if KIND==0
vec3 c=night(d);
#elif KIND==1
vec3 c=sunset(d);
#elif KIND==2
vec3 c=vault(d);
#elif KIND==3
vec3 c=orbit(d);
#elif KIND==5
vec3 c=noon(d);
#else
vec3 c=studio(d);
#endif
gl_FragColor=vec4(c,1.);}`, Zm0 = /* @__PURE__ */ new Map(), Zc = (n) => Zm0.get(n) || Zm0.set(n, Zn0(n)).get(n), Zn0 = (n) => new yt({ defines: { KIND: n }, vertexShader: "varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: hv, uniforms: { sun: { value: new C(0, 1, 0) } }, side: Nt, depthWrite: false });
function zm(n, e) {
  let q = Zc(e.sky);
  q.uniforms.sun.value.set(...e.sun).normalize();
  let t = new Fe(new ss(50, 48, 32), q), i = new nr();
  i.add(t);
  let r = new rn(e.sky === 3 ? 1536 : 1024, { type: Dt, generateMipmaps: true, minFilter: pi });
  new nn(0.1, 100, r).update(n, i);
  let o = [];
  for (let [h, f, u, p, g, x, d, m] of e.cards) {
    let _ = new Fe(new ei(p, g, x), new ct({ color: new ve(d).multiplyScalar(m) }));
    _.position.set(h, f, u), i.add(_), o.push(_);
  }
  let a = new Fe(new lr(40, 32), new ct({ color: new ve(...e.ground) }));
  a.rotation.x = -Math.PI / 2, a.position.y = -1.2, i.add(a);
  let l = new Gn(n), c = l.fromScene(i, 4e-3, 0.1, 100);
  return l.dispose(), o.push(a), o.forEach((h) => {
    h.geometry.dispose(), h.material.dispose();
  }), t.geometry.dispose(), { background: r.texture, env: c.texture, dispose: () => (r.dispose(), c.dispose()) };
}
function warm(n) {
  let e = new nr(), t = new ss(1, 4, 3), i = new Ft(4, 4, { type: Dt });
  for (let r of [5, 0, 1, 3, 2]) e.add(new Fe(t, Zc(r)));
  let r = n.getRenderTarget();
  return n.setRenderTarget(i), n.compile(e, new bn()), n.setRenderTarget(r), i.dispose(), t.dispose();
}
var Ao = null, AoK = [1024, 8], fine = { value: 0 }, neonK = { value: 0 };
function grit(n, e, t, list) {
  fine.value = e > 1024 ? 1 : 0;
  if (AoK[0] === e && AoK[1] === t) return;
  AoK = [e, t], Ao?.dispose(), Ao = null;
  for (let i of list) i && (i.userData.u.uNoise.value = uv(n));
}
function uv(n) {
  if (Ao) return Ao.texture;
  let size = AoK[0];
  Ao = new Ft(size, size, { generateMipmaps: true, minFilter: pi, wrapS: cn, wrapT: cn, anisotropy: AoK[1], depthBuffer: false });
  let e = new yt({ vertexShader: "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: `varying vec2 u;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p,float k){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(h(mod(i,k)),h(mod(i+vec2(1,0),k)),f.x),mix(h(mod(i+vec2(0,1),k)),h(mod(i+vec2(1,1),k)),f.x),f.y);}
float fb(vec2 p,float k,int o){float a=.5,s=0.;for(int i=0;i<o;i++){s+=a*n(p*k,k);k*=2.;a*=.5;}return s;}
float H(vec2 p){return fb(p,96.,${size > 1024 ? 4 : 3})*.8+fb(p+.3,16.,3)*.5;}
void main(){float e=1./1024.;float a=H(u),b=H(u+vec2(e,0)),c=H(u+vec2(0,e));
vec2 g=clamp(vec2(a-b,a-c)*2.6+.5,0.,1.);
gl_FragColor=vec4(g,smoothstep(.2,.8,fb(u,4.,6)),fb(u+.5,40.,5));}`, depthTest: false }), t = new Fe(new Mt(2, 2), e);
  t.frustumCulled = false;
  let i = n.getRenderTarget();
  return n.setRenderTarget(Ao), n.render(t, new bn()), n.setRenderTarget(i), e.dispose(), t.geometry.dispose(), Ao.texture;
}
var wl = class {
  constructor() {
    this.cam = new Bt(), this.cam.layers.set(0), this.matrix = new Pe(), this.rt = null, this.plane = new vi(), this.v4 = new pt(), this.q = new pt(), this.on = false;
  }
  resize(e, t, i) {
    this.on = i > 0, this.rt?.dispose(), this.rt = null, this.on && (this.rt = new Ft(Math.max(4, Math.round(e * i)), Math.max(4, Math.round(t * i)), { type: Dt, generateMipmaps: true, minFilter: pi }));
  }
  render(e, t, i) {
    if (!this.on) return;
    let r = this.cam;
    i.updateMatrixWorld();
    let s = i.matrixWorld.elements;
    r.matrixAutoUpdate = false, r.matrixWorldAutoUpdate = false, r.matrixWorld.set(s[0], -s[4], s[8], s[12], -s[1], s[5], -s[9], -s[13], s[2], -s[6], s[10], s[14], 0, 0, 0, 1), r.matrixWorldInverse.copy(r.matrixWorld).invert(), r.projectionMatrix.copy(i.projectionMatrix), r.projectionMatrixInverse.copy(i.projectionMatrixInverse), this.matrix.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1), this.matrix.multiply(r.projectionMatrix).multiply(r.matrixWorldInverse), this.plane.normal.set(0, 1, 0), this.plane.constant = -0, this.plane.applyMatrix4(r.matrixWorldInverse);
    let o = this.v4.set(this.plane.normal.x, this.plane.normal.y, this.plane.normal.z, this.plane.constant), a = r.projectionMatrix.elements, l = this.q;
    l.x = (Math.sign(o.x) + a[8]) / a[0], l.y = (Math.sign(o.y) + a[9]) / a[5], l.z = -1, l.w = (1 + a[10]) / a[14], o.multiplyScalar(2 / o.dot(l)), a[2] = o.x, a[6] = o.y, a[10] = o.z + 1, a[14] = o.w;
    let c = e.shadowMap.autoUpdate;
    e.shadowMap.autoUpdate = false, e.setRenderTarget(this.rt), e.render(t, r), e.shadowMap.autoUpdate = c;
  }
}, fv = [`float pud=smoothstep(.46,.62,n2.b+.10*(n1.a-.5));
vec3 base=mix(vec3(.030,.033,.034),vec3(.058,.060,.058),n1.a)*(.75+.5*n0.a);
base*=mix(1.,.42,pud);
float rgh=mix(.40+.22*n0.a,.045,pud);
nrm=mix(vec2(n0.xy-.5)*1.5,vec2(0.),pud);
vec2 rp=vec2(0.);
for(int i=0;i<2;i++){float sc=i==0?2.3:3.7;vec2 g=vWP.xz*sc+float(i)*7.3;vec2 id=floor(g);vec2 f=fract(g)-.5;
float hh=fract(sin(dot(id,vec2(12.98,78.23)))*43758.5);float tt=fract(uTime*(1.1+hh*.5)+hh);
vec2 o=f-(vec2(hh,fract(hh*17.))-.5)*.4;float dd=length(o);float w=sin((dd-tt*.45)*62.)*smoothstep(.08,.0,abs(dd-tt*.45))*(1.-tt);
rp+=o/max(dd,.001)*w;}
nrm+=rp*.055*uRain*(.35+.65*pud);
float met=0.;`, `vec2 g=vWP.xz/4.;vec2 fw=fwidth(g);vec2 e=abs(fract(g-.5)-.5)*4.;vec2 fw4=fw*4.;
float ln=1.-min(smoothstep(.012,.022+fw4.x,e.x),smoothstep(.012,.022+fw4.y,e.y));
vec2 id=floor(g);float hh=fract(sin(dot(id,vec2(41.3,289.1)))*4375.5);
vec3 base=mix(vec3(.33,.32,.305),vec3(.42,.41,.39),hh)*(.86+.24*n1.a)*(.94+.1*n0.a);
base=mix(base,base*.72,smoothstep(.55,.8,n2.b)*.6);
base=mix(base,vec3(.03),ln);
float rgh=.17+.20*n1.a+.10*hh+ln*.4;
nrm=(n0.xy-.5)*.18;float met=0.;`, `vec2 g=vWP.xz/6.;vec2 e=abs(fract(g-.5)-.5)*6.;vec2 fw4=fwidth(g)*6.;
float ln=1.-min(smoothstep(.010,.02+fw4.x,e.x),smoothstep(.010,.02+fw4.y,e.y));
vec3 base=mix(vec3(.085,.092,.092),vec3(.145,.150,.148),n1.a)*(.82+.3*n0.a);
base*=mix(1.,.6,smoothstep(.55,.8,n2.b));
base=mix(base,vec3(.015),ln);
float rgh=.13+.22*n1.a+.18*smoothstep(.5,.75,n2.b)+ln*.4;
nrm=(n0.xy-.5)*.22;float met=0.;`, `vec2 g=vWP.xz/vec2(2.4,4.8);g.x+=step(1.,mod(floor(g.y),2.))*.5;vec2 fr=fract(g);
vec2 e=min(fr,1.-fr)*vec2(2.4,4.8);vec2 fw4=fwidth(vWP.xz);
float ln=1.-min(smoothstep(.010,.02+fw4.x,e.x),smoothstep(.010,.02+fw4.y,e.y));
vec2 rv=abs(e-.12);float bolt=1.-smoothstep(.022,.03+fw4.x,length(e-.13));
float hh=fract(sin(dot(floor(g),vec2(41.3,289.1)))*4375.5);
vec3 base=mix(vec3(.17,.18,.185),vec3(.27,.28,.285),hh)*(.8+.35*n1.a);
base=mix(base,vec3(.012),ln);base=mix(base,vec3(.06),bolt);
vec2 td=vWP.xz*9.;vec2 tc=fract(td)-.5;float al=step(1.,mod(floor(td.x)+floor(td.y),2.));
vec2 tq=al>.5?tc:tc.yx;float tread=(1.-smoothstep(.05,.12,abs(tq.x+tq.y*.0)))*step(abs(tq.y),.36)*step(.62,hh);
nrm=(n0.xy-.5)*.25+tread*vec2(tq.x,tq.y)*1.4;
float rgh=.34+.22*n1.a+.12*hh+ln*.3;float met=.35;`, `float rr=length(vWP.xz);
vec3 base=vec3(.050,.053,.057)*(.75+.5*n1.a)*(.92+.16*n0.a);
float ring=1.-smoothstep(.0,.02,abs(rr-4.));
vec2 g=vWP.xz/2.;vec2 e=abs(fract(g-.5)-.5)*2.;vec2 fw4=fwidth(g)*2.;
float ln=(1.-min(smoothstep(.006,.012+fw4.x,e.x),smoothstep(.006,.012+fw4.y,e.y)))*step(4.,rr);
base=mix(base,vec3(.012),max(ln,ring));
float rgh=.16+.16*n1.a+.08*n2.b;
nrm=(n0.xy-.5)*.10;float met=0.;`, CITYFLOOR, RINGFLOOR];
function Tl(n, e, t, i = {}) {
  let r = { uNoise: { value: uv(n) }, uRefl: { value: null }, uReflM: { value: t.matrix }, uReflOn: { value: 0 }, uTime: { value: 0 }, uRain: { value: i.rain || 0 }, uReflK: { value: i.reflect ?? 1 }, uWet: { value: i.wet ?? 0 }, uAcc: { value: new C(...i.acc || [0, 0, 0]) }, uFine: fine, uNe: neonK, ...ssrOf(true) }, s = new Ri({ color: 16777215, roughness: 0.4, metalness: 0, envMapIntensity: i.env ?? 0.5 });
  return s.onBeforeCompile = (o) => {
    Object.assign(o.uniforms, r), o.vertexShader = o.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vWP;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vWP=(modelMatrix*vec4(position,1.)).xyz;`), o.fragmentShader = o.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vWP;uniform sampler2D uNoise,uRefl;uniform mat4 uReflM;uniform float uReflOn,uTime,uRain,uReflK,uWet,uFine,uNe;uniform vec3 uAcc;
${SSRGL}`).replace("#include <emissivemap_fragment>", e >= 5 ? "totalEmissiveRadiance+=emi;" : "").replace("#include <color_fragment>", `vec4 n0=texture2D(uNoise,vWP.xz*.42);vec4 n1=texture2D(uNoise,vWP.zx*.071+.3);vec4 n2=texture2D(uNoise,vWP.xz*.021+.6);vec2 nrm;
if(uFine>.5){vec4 nf=texture2D(uNoise,vWP.zx*1.93+.17);n0=mix(n0,nf,.38);}
${fv[e]}
diffuseColor.rgb*=base;`).replace("#include <roughnessmap_fragment>", "float roughnessFactor=rgh;").replace("#include <metalnessmap_fragment>", "float metalnessFactor=met;").replace("#include <normal_fragment_maps>", "vec3 wN=normalize(vec3(nrm.x,1.,nrm.y)/(vec3(1.+dot(cameraPosition-vWP,cameraPosition-vWP)*.004,1.,1.+dot(cameraPosition-vWP,cameraPosition-vWP)*.004)));normal=normalize((viewMatrix*vec4(wN,0.)).xyz);").replace("#include <opaque_fragment>", `if(uReflOn>.5||uSQ.x>.5){
vec3 V=cameraPosition-vWP;float vd=length(V);V/=vd;nrm/=1.+vd*vd*.006;float nv=max(dot(wN,V),0.);
float F=mix(.045,.32,met)+(1.-mix(.045,.32,met))*pow(1.-nv,4.2);
F*=(1.-rgh*.75)*uReflK;
if(uReflOn>.5){
vec4 rc=uReflM*vec4(vWP,1.);vec2 ru=rc.xy/rc.w;
ru+=nrm*vec2(.035,.06);
float sp=rgh*.06;vec2 tz=vec2(textureSize(uRefl,0));float lod=max(rgh*5.,log2(max(sp*tz.y,1.))+.8);vec2 tx=exp2(lod)/tz;vec3 rf=vec3(0.);float ws=0.;
float j0=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
for(int i=-4;i<=4;i++){float o=float(i)+(j0-.5)*.55;float jx=fract(j0+float(i+4)*.618034)-.5;float w=exp(-o*o*.13);rf+=min(textureLod(uRefl,ru+vec2(jx*tx.x*1.5,o*sp),lod).rgb,vec3(14.))*w;ws+=w;}
rf/=ws;
outgoingLight=mix(outgoingLight,rf,clamp(F,0.,.92));
}else if(F>.02){
vec3 sN=normalize(vec3(nrm.x*.5,1.,nrm.y*.5));vec4 sr=ssr(vWP,reflect(-V,sN),rgh);
outgoingLight=mix(outgoingLight,sr.rgb,clamp(F,0.,.92)*sr.a);}}
#include <opaque_fragment>`);
  }, s.customProgramCacheKey = () => "floor" + e, s.userData.u = r, s;
}
var km = { neon: { id: "neon", sky: 0, floor: 0, sun: [0.35, 0.8, -0.4], sunColor: 11126996, sunI: 1.1, hemi: [4020832, 1839624, 0.5], envI: 0.95, grip: 0.86, rain: 1, reflect: 1.15, fog: [726809, 65e-4], ground: [0.015, 0.022, 0.024], accent: 3532543, accent2: 16738847, line: 14214884, grade: { exposure: 1.18, bloom: 0.62, sat: 1.1, shadow: [0, 6e-3, 8e-3] }, cards: [[-7, 9, 0, 1.2, 0.2, 26, 13496319, 9], [7, 9, 0, 1.2, 0.2, 26, 13496319, 9], [-22, 6, 6, 0.4, 7, 9, 16742954, 7], [22, 5, -8, 0.4, 5, 12, 3135728, 6], [4, 4, 24, 16, 1.2, 0.4, 16756848, 5], [-6, 7, -24, 12, 5, 0.4, 4840682, 3.2]] }, sky: { id: "sky", sky: 1, floor: 1, sun: [-0.72, 0.235, 0.62], sunColor: 16760970, sunI: 4.6, hemi: [9416920, 10119760, 0.35], envI: 0.8, grip: 1, rain: 0, reflect: 0.8, fog: [15047274, 11e-4], ground: [0.3, 0.25, 0.22], accent: 2089160, accent2: 16734751, line: 1515807, grade: { exposure: 0.9, bloom: 0.3, sat: 1.14, tint: [1.02, 1, 0.98] }, cards: [] }, vault: { id: "vault", sky: 2, floor: 2, sun: [0.2, 1, 0.15], sunColor: 14675696, sunI: 1.25, hemi: [12176592, 2764592, 0.55], envI: 0.8, grip: 1.05, rain: 0, reflect: 1, fog: [790802, 7e-3], ground: [0.05, 0.055, 0.056], accent: 16758062, accent2: 16726815, line: 15331305, grade: { exposure: 1.05, bloom: 0.5, sat: 1.05 }, cards: [[-9, 6.5, 0, 0.7, 0.15, 60, 15399167, 11], [-3, 6.5, 0, 0.7, 0.15, 60, 15399167, 11], [3, 6.5, 0, 0.7, 0.15, 60, 15399167, 11], [9, 6.5, 0, 0.7, 0.15, 60, 15399167, 11], [-24, 2.5, 0, 0.3, 0.5, 50, 16758062, 6], [24, 2.5, 0, 0.3, 0.5, 50, 16758062, 6]] }, orbit: { id: "orbit", sky: 3, floor: 3, sun: [0.62, 0.42, 0.5], sunColor: 16773858, sunI: 3.4, hemi: [2771576, 1053720, 0.5], envI: 0.9, grip: 0.62, rain: 0, reflect: 0.9, fog: [0, 0], ground: [0.1, 0.105, 0.11], accent: 5092607, accent2: 16734751, line: 15922416, grade: { exposure: 0.95, bloom: 0.42, sat: 1.04 }, cards: [[-14, 8, 0, 0.5, 1.6, 30, 14676223, 5], [10, 12, -10, 8, 0.2, 2, 16777215, 6]] }, studio: { id: "studio", sky: 4, floor: 4, sun: [0.4, 1, 0.3], sunColor: 16777215, sunI: 2.2, hemi: [12241112, 3158580, 0.55], envI: 1.15, grip: 1, rain: 0, reflect: 0.9, fog: [4540749, 0.036], ground: [0.012, 0.014, 0.015], accent: 16777215, accent2: 16734751, line: 16777215, grade: { exposure: 1.15, bloom: 0.22, sat: 1.06 }, cards: [[0, 8, 0, 5, 0.1, 13, 16055295, 2], [-10, 5, 0, 0.1, 1.3, 20, 16777215, 4.5], [10, 5, 0, 0.1, 1.3, 20, 16777215, 4.5], [0, 3.5, 14, 14, 0.5, 0.1, 16777215, 3], [-9, 1.4, -10, 7, 0.3, 0.1, 16777215, 5], [9, 1.4, -10, 7, 0.3, 0.1, 16777215, 5]] } }, Al = ["neon", "sky", "vault", "orbit"];
km.day = { ...km.sky, sky: 5, far: "day", sun: [-0.62, 0.5, 0.62], sunColor: 16772050, sunI: 4.4, hemi: [11060470, 9074550, 0.5], envI: 0.85, reflect: 1, fog: [11582924, 14e-4], ground: [0.2, 0.2, 0.2], line: 15791080, grade: { exposure: 1.08, bloom: 0.24, sat: 1.14 } };
var Rl = Math.PI / 180, Ze = (n, e, t, i, r, s = [], o = 3, a = {}) => ({ x: n, z: e, axis: t, n: i, rot: r, empty: s, step: o, ...a }), Ro = (n, e, t, i, r) => Array.from({ length: r }, (s, o) => [n + (t - n) * o / (r - 1), e + (i - e) * o / (r - 1)]), pr = [{ theme: "neon", tr: "İlk Vardiya", en: "First Shift", size: [26, 46], start: [0, -17, 0], target: [0, 17, 0, "any"], par: 13, rows: [Ze(-9, 17, "x", 7, 0, [0, 3, 6])], chips: [[0, -4], [0, 4]] }, { theme: "neon", tr: "Dik Açı", en: "Right Angle", size: [28, 46], start: [0, -18, 0], target: [10.6, 6, 90, "any"], par: 16, rows: [Ze(10.6, -12, "z", 10, 90, [2, 6]), Ze(-10.6, -12, "z", 10, -90, [4, 9])], chips: [[0, -8], [0, 0], [3, 6]] }, { theme: "neon", tr: "Geri Vites", en: "In Reverse", size: [28, 48], start: [0, -19, 0], target: [-10.6, 3, -90, "out"], par: 22, rows: [Ze(10.6, -12, "z", 11, 90, [3]), Ze(-10.6, -12, "z", 11, -90, [5])], chips: [[0, -6], [2, 6], [0, 14]] }, { theme: "neon", tr: "Koni Dansı", en: "Cone Dance", size: [20, 66], start: [0, -28, 0], target: [-4.5, 28, 0, "any"], par: 24, rows: [Ze(-7.5, 28, "x", 6, 0, [1, 4])], cones: [...Ro(-9, -16, 1, -16, 7), ...Ro(-1, -4, 9, -4, 7), ...Ro(-9, 8, 1, 8, 7)], chips: [[5, -16], [-5, -4], [5, 8]] }, { theme: "neon", tr: "Kaldırım Kenarı", en: "Kerbside", size: [18, 58], start: [-1, -24, 0], target: [7.1, 7, 0, "any", 6.7], par: 24, rows: [Ze(7.1, -21, "z", 7, 0, [4], 7, { l: 6.7 }), Ze(-7.1, -21, "z", 7, 180, [0], 7, { l: 6.7 })], chips: [[0, -12], [0, 0], [0, 14]] }, { theme: "sky", tr: "Bulut Virajı", en: "Cloud Bend", size: [38, 58], start: [-14, -22, 90], target: [3, 22, 45, "any"], par: 34, walls: [[-5, -9, 28, 0.6], [5, 7, 28, 0.6]], rows: [Ze(-15, -5.9, "x", 6, 180, [2]), Ze(-9.6, 22, "x", 5, 45, [3], 4.2)], chips: [[14, -9], [0, 1], [-14, 7]] }, { theme: "sky", tr: "Servis Trafiği", en: "Service Traffic", size: [34, 62], start: [0, -26, 0], target: [0, 26.5, 0, "out"], par: 30, rows: [Ze(13.8, -18, "z", 11, 90, [1, 7]), Ze(-13.8, -18, "z", 11, -90, [4]), Ze(-9, 26.5, "x", 7, 0, [3])], movers: [{ t: "bot", a: [-9.4, -14], b: [9.4, -14], v: 4 }, { t: "bot", a: [9.4, -3], b: [-9.4, -3], v: 5 }, { t: "bot", a: [-9.4, 8], b: [9.4, 8], v: 6 }], chips: [[0, -14], [0, -3], [0, 8]] }, { theme: "sky", tr: "Kapı Zamanı", en: "Gate Timing", size: [28, 64], start: [0, -27, 0], target: [-7.5, 28, 0, "any"], par: 34, walls: [[-8.5, -11, 11, 0.6], [8.5, -11, 11, 0.6], [-4.5, 8, 19, 0.6]], rows: [Ze(-10.6, -7, "z", 5, -90, [2]), Ze(-10.5, 28, "x", 8, 0, [1, 6])], movers: [{ t: "gate", x: 0, z: -11, w: 6, p: 5.2, open: 0.5 }, { t: "gate", x: 9.4, z: 8, w: 8.8, p: 6, open: 0.5, off: 0.4 }], chips: [[0, -11], [9.4, 8], [0, 18]] }, { theme: "sky", tr: "U Dönüşü", en: "Hairpin", size: [32, 62], start: [-5, -26, 0], target: [12.6, -6, 90, "out"], par: 36, walls: [[0, -7, 0.6, 46]], rows: [Ze(12.6, -24, "z", 11, 90, [6]), Ze(-12.6, -24, "z", 12, -90, [3])], cones: [[-4, 6], [-6, 6], [5, 10], [3, 10]], chips: [[-5, 0], [0, 24], [5, 4]] }, { theme: "sky", tr: "Dar Boşluk", en: "Tight Gap", size: [19, 70], start: [-2, -30, 0], target: [7.6, 13.2, 0, "any", 6.3], par: 36, rows: [Ze(7.6, -26.4, "z", 9, 0, [6], 6.6, { l: 6.3 }), Ze(-7.6, -26.4, "z", 9, 180, [0, 7], 6.6, { l: 6.3 })], movers: [{ t: "bot", a: [-3.2, 30], b: [-3.2, -18], v: 5 }, { t: "bot", a: [2.6, -10], b: [2.6, 30], v: 3.6 }], chips: [[0, -14], [0, 0], [0, 26]] }, { theme: "vault", tr: "Kolon Ormanı", en: "Pillar Forest", size: [42, 52], start: [0, -21, 90], target: [-1.5, 2.8, 180, "any"], par: 36, rows: [Ze(-7.5, -2.8, "x", 6, 0, [4]), Ze(-7.5, 2.8, "x", 6, 180, [2]), Ze(17.6, -15, "z", 11, 90, [3, 8]), Ze(-17.6, -15, "z", 11, -90, [6])], pillars: [[10.6, 0], [-10.6, 0], [10.6, -12], [-10.6, -12], [10.6, 12], [-10.6, 12], [0, 12], [0, -12]], chips: [[13.5, -6], [6, 9], [-6, 9]] }, { theme: "vault", tr: "Lazer Hattı", en: "Laser Line", size: [22, 66], start: [0, -28, 0], target: [4.5, 28.5, 0, "out"], par: 34, rows: [Ze(-7.5, 28.5, "x", 6, 0, [4])], cones: [...Ro(-9, -8, -1, -8, 5), ...Ro(1, 4, 9, 4, 5)], movers: [{ t: "laser", x: 0, z: -16, w: 21, p: 3.6, on: 0.5 }, { t: "laser", x: 0, z: -2, w: 21, p: 3.2, on: 0.5, off: 0.5 }, { t: "laser", x: 0, z: 11, w: 21, p: 2.8, on: 0.5 }], chips: [[4, -8], [-4, 4], [0, 18]] }, { theme: "vault", tr: "Çıkmaz", en: "Dead End", size: [30, 52], start: [-8, 13, 0], target: [11.6, 9, 90, "out"], par: 36, walls: [[-10.6, 5, 0.5, 30], [-5.4, 5, 0.5, 30], [-8, 20, 5.7, 0.5]], rows: [Ze(11.6, -15, "z", 12, 90, [8]), Ze(-1.5, 22.6, "x", 4, 0, []), Ze(-8, -22.6, "x", 4, 180, [1])], chips: [[-8, 2], [-8, -8], [3, 0]] }, { theme: "vault", tr: "Dönen Kol", en: "The Spinner", size: [46, 46], start: [-12, -18.5, 90], target: [3, 19.6, 0, "any"], par: 24, rows: [Ze(-12, 19.6, "x", 9, 0, [5]), Ze(19.6, -12, "z", 9, 90, [2]), Ze(-19.6, -12, "z", 9, -90, [6])], movers: [{ t: "spin", x: 0, z: 0, l: 21, v: 0.7 }], cones: [[14, 14], [-14, 14]], chips: [[0, -6], [6, 0], [0, 7]] }, { theme: "vault", tr: "Tam Güvenlik", en: "Full Security", size: [28, 78], start: [0, -34, 0], target: [-10.6, 24, -90, "out"], par: 46, walls: [[-8.5, -20, 11, 0.6], [8.5, -20, 11, 0.6], [4.5, 12, 19, 0.6]], rows: [Ze(10.6, 18, "z", 6, 90, [4]), Ze(-10.6, 18, "z", 6, -90, [2]), Ze(10.6, -15, "z", 6, 90, [])], pillars: [[-4, -4], [2, 2]], movers: [{ t: "gate", x: 0, z: -20, w: 6, p: 5, open: 0.48 }, { t: "bot", a: [-9.5, -9], b: [6, -9], v: 5 }, { t: "laser", x: -9.4, z: 12, w: 8.8, p: 3.2, on: 0.5 }], chips: [[0, -20], [-8, 0], [-9.4, 12]] }, { theme: "orbit", tr: "Düşük Tutunma", en: "Low Traction", size: [44, 54], start: [0, -23, 0], target: [18.6, 9, 90, "any"], par: 26, rows: [Ze(18.6, -15, "z", 11, 90, [3, 8]), Ze(-18.6, -15, "z", 11, -90, [5]), Ze(-9, 23.5, "x", 7, 0, [3])], cones: [[-5, -8], [-3, -8], [3, -8], [5, -8], [-4, 4], [-2, 4], [0, 4], [2, 4]], chips: [[0, -8], [8, 2], [10, 9]] }, { theme: "orbit", tr: "İkiz Rotor", en: "Twin Rotors", size: [30, 72], start: [0, -32, 0], target: [-4.5, 31.5, 0, "out"], par: 36, rows: [Ze(-10.5, 31.5, "x", 8, 0, [2])], movers: [{ t: "spin", x: 0, z: -14, l: 17, v: 0.75 }, { t: "spin", x: 0, z: 8, l: 17, v: -0.9 }], walls: [[-10, -3, 9, 0.6], [10, -3, 9, 0.6]], chips: [[11, -14], [0, -3], [-11, 8]] }, { theme: "orbit", tr: "Halka", en: "The Ring", size: [54, 54], start: [-12, -21, 90], target: [-3, 10.4, 180, "any"], par: 28, walls: [[0, 0, 22, 14]], rows: [Ze(-9, 10.4, "x", 7, 180, [2]), Ze(-12, 23.6, "x", 9, 0, [6]), Ze(23.6, -12, "z", 9, 90, [1])], movers: [{ t: "bot", a: [16, -14], b: [16, 14], v: 6 }], chips: [[16, -20], [18, 0], [8, 17]] }, { theme: "orbit", tr: "Labirent", en: "Labyrinth", size: [44, 60], start: [16, -25, -90], target: [12, 25.5, 0, "out"], par: 56, walls: [[5, -17, 34, 0.6], [-5, -5, 34, 0.6], [5, 7, 34, 0.6], [-5, 18, 22, 0.6]], rows: [Ze(3, 25.5, "x", 6, 0, [3]), Ze(-15, -26, "x", 3, 180, [])], movers: [{ t: "laser", x: -17, z: -17, w: 9.4, p: 3.4, on: 0.5 }, { t: "laser", x: 17, z: -5, w: 9.4, p: 3, on: 0.5, off: 0.3 }, { t: "bot", a: [-8, 1], b: [10, 1], v: 6 }], chips: [[-17, -11], [17, 1], [-17, 12]] }, { theme: "orbit", tr: "Usta Vale", en: "Master Valet", size: [34, 92], start: [0, -42, 0], target: [13.6, 36, 90, "out"], par: 56, walls: [[-10, -30, 13, 0.6], [10, -30, 13, 0.6], [-6, 6, 21, 0.6], [6, 24, 21, 0.6]], rows: [Ze(13.6, 30, "z", 5, 90, [2]), Ze(-13.6, 27, "z", 6, -90, [1]), Ze(-13.6, 10, "z", 4, -90, [])], movers: [{ t: "gate", x: 0, z: -30, w: 7, p: 5, open: 0.48 }, { t: "spin", x: 0, z: -13, l: 19, v: 0.85 }, { t: "laser", x: 10.7, z: 6, w: 12.2, p: 3, on: 0.5 }, { t: "bot", a: [-9, 15], b: [12, 15], v: 6 }, { t: "laser", x: -10.7, z: 24, w: 12.2, p: 2.8, on: 0.5, off: 0.5 }], chips: [[0, -30], [11, 6], [-10, 24]] }], Gm = { size: [62, 62], start: [0, -8, 0], rows: [Ze(-16.5, 27.6, "x", 12, 0, [], 3), Ze(-16.5, -27.6, "x", 12, 180, [], 3), Ze(27.6, -16.5, "z", 12, 90, [], 3), Ze(-27.6, -16.5, "z", 12, -90, [], 3), Ze(-6, 11, "x", 5, 180, [], 3), Ze(-6, 5.4, "x", 5, 0, [], 3), Ze(13, -12, "z", 4, -90, [], 3), Ze(-13, -12, "z", 4, 90, [], 3)], cones: [[-16, 16], [16, 16], [-16, -20], [16, -20], [5, -14], [-5, -14]], movers: [{ t: "bot", a: [-19, 20.5], b: [19, 20.5], v: 5 }, { t: "bot", a: [19, -21], b: [-19, -21], v: 6 }, { t: "bot", a: [21, -16], b: [21, 16], v: 6 }, { t: "bot", a: [-21, 16], b: [-21, -16], v: 7 }] }, pv = 6, Hm = [9278873, 1711648, 5967894, 1192e3, 12106940, 2964016, 9062930, 805464, 3817282, 13685970];
function Vm(n, e = 1, t = false) {
  let i = ps(e * 977 + 13), r = [], s = [], o = [], a = [], l = [], c = [], [h, f] = n.size, u = (g, x, d, m, _ = 0, M = "wall") => r.push({ x: g, z: x, hx: d / 2, hz: m / 2, r: _, kind: M });
  if (n.ring) for (let [g, x, d, m] of [["e", h / 2 + 0.3, 0, f / 2 + 0.6], ["w", -h / 2 - 0.3, 0, f / 2 + 0.6], ["n", f / 2 + 0.3, 1, h / 2], ["s", -f / 2 - 0.3, 1, h / 2]]) for (let [_, M] of [[-m, GATES[g] - GATES.hw], [GATES[g] + GATES.hw, m]]) {
    let y = (_ + M) / 2, T = M - _;
    d ? u(y, x, T, 0.6, 0, "edge") : u(x, y, 0.6, T, 0, "edge");
  }
  else u(h / 2 + 0.3, 0, 0.6, f + 1.2, 0, "edge"), u(-h / 2 - 0.3, 0, 0.6, f + 1.2, 0, "edge"), u(0, f / 2 + 0.3, h, 0.6, 0, "edge"), u(0, -f / 2 - 0.3, h, 0.6, 0, "edge");
  for (let g of n.blds || []) u(g[0], g[1], g[2], g[3], 0, "bld"), r[r.length - 1].h = g[4];
  for (let g of n.walls || []) u(g[0], g[1], g[2], g[3], (g[4] || 0) * Rl);
  for (let [g, x] of n.pillars || []) s.push({ x: g, z: x, r: 0.62, kind: "pillar" });
  for (let [g, x] of n.trees || []) s.push({ x: g, z: x, r: 0.72, kind: "tree" });
  if (n.trees) for (let [g, x] of n.lamps) s.push({ x: g, z: x, r: 0.24, kind: "post" });
  for (let g of n.rows || []) for (let x = 0; x < g.n; x++) {
    let d = g.x + (g.axis === "x" ? x * g.step : 0), m = g.z + (g.axis === "z" ? x * g.step : 0), _ = { x: d, z: m, r: g.rot * Rl, w: 2.9, l: g.l || 5.4, free: true };
    a.push(_), (t ? i() < 0.52 : !g.empty.includes(x)) && (_.free = false, o.push({ x: d + (i() - 0.5) * 0.16, z: m + (i() - 0.5) * 0.16, r: _.r + (i() < 0.35 && !g.l ? Math.PI : 0) + (i() - 0.5) * 0.03, type: Math.floor(i() * pv), color: Hm[Math.floor(i() * Hm.length)] }));
  }
  for (let [g, x] of n.cones || []) l.push({ x: g, z: x });
  for (let g of n.movers || []) c.push({ ...g });
  let p = null;
  if (n.target) {
    let [g, x, d, m, _] = n.target;
    p = { x: g, z: x, r: d * Rl, w: 2.9, l: _ || 5.4, mode: m };
  }
  return { W: h, H: f, ring: !!n.ring, boxes: r, circles: s, parked: o, bays: a, cones: l, movers: c, target: p, lines: n.lines || [], lamps: n.lamps || [], start: { x: n.start[0], z: n.start[1], r: n.start[2] * Rl }, chips: (n.chips || []).map(([g, x]) => ({ x: g, z: x })) };
}
var Ke = () => ({ pos: [], nor: [], idx: [] });
function fe(n, e) {
  let t = n.pos.length / 3;
  for (let i = 0; i < e.pos.length; i++) n.pos.push(e.pos[i]), n.nor.push(e.nor[i]);
  for (let i = 0; i < e.idx.length; i++) n.idx.push(e.idx[i] + t);
  return n;
}
function Co(n) {
  let e = { pos: n.pos.slice(), nor: n.nor.slice(), idx: n.idx.slice() };
  for (let t = 0; t < e.pos.length; t += 3) e.pos[t] *= -1, e.nor[t] *= -1;
  for (let t = 0; t < e.idx.length; t += 3) {
    let i = e.idx[t];
    e.idx[t] = e.idx[t + 1], e.idx[t + 1] = i;
  }
  return e;
}
var Wn = new C(), Wm = new Ge();
function Po(n, e) {
  Wm.getNormalMatrix(e);
  let t = { pos: new Array(n.pos.length), nor: new Array(n.nor.length), idx: n.idx.slice() };
  for (let i = 0; i < n.pos.length; i += 3) Wn.set(n.pos[i], n.pos[i + 1], n.pos[i + 2]).applyMatrix4(e), t.pos[i] = Wn.x, t.pos[i + 1] = Wn.y, t.pos[i + 2] = Wn.z, Wn.set(n.nor[i], n.nor[i + 1], n.nor[i + 2]).applyMatrix3(Wm).normalize(), t.nor[i] = Wn.x, t.nor[i + 1] = Wn.y, t.nor[i + 2] = Wn.z;
  return t;
}
var dv = new Ti(), mv = new wi();
function me(n, e, t, i = 0, r = 0, s = 0, o = 1, a = 1, l = 1) {
  return new Pe().compose(new C(n, e, t), mv.setFromEuler(dv.set(i, r, s)).clone(), new C(o, a, l));
}
function gt(n, e) {
  let t = n.attributes.position.array, i = n.attributes.normal.array, r = { pos: Array.from(t), nor: Array.from(i), idx: n.index ? Array.from(n.index.array) : Array.from({ length: t.length / 3 }, (s, o) => o) };
  return n.dispose(), e ? Po(r, e) : r;
}
var Xe = (n, e, t, i) => gt(new ei(n, e, t), i);
function zt(n) {
  let e = new nt();
  return e.setAttribute("position", new ke(n.pos, 3)), e.setAttribute("normal", new ke(n.nor, 3)), e.setIndex(n.idx), e;
}
function ms(n, e = false) {
  let t = n.length, i = n[0].length, r = Ke();
  for (let s = 0; s < t; s++) for (let o = 0; o < i; o++) {
    let a = n[s][o], l = n[Math.max(s - 1, 0)][o], c = n[Math.min(s + 1, t - 1)][o], h = n[s][Math.max(o - 1, 0)], f = n[s][Math.min(o + 1, i - 1)], u = c[0] - l[0], p = c[1] - l[1], g = c[2] - l[2], x = f[0] - h[0], d = f[1] - h[1], m = f[2] - h[2], _ = p * m - g * d, M = g * x - u * m, y = u * d - p * x, T = Math.hypot(_, M, y) || 1, S = (e ? -1 : 1) / T;
    r.pos.push(a[0], a[1], a[2]), r.nor.push(_ * S, M * S, y * S);
  }
  for (let s = 0; s < t - 1; s++) for (let o = 0; o < i - 1; o++) {
    let a = s * i + o, l = a + i, c = a + 1, h = l + 1;
    e ? r.idx.push(a, c, l, l, c, h) : r.idx.push(a, l, c, l, h, c);
  }
  return r;
}
function dr(n, e) {
  let t = n.pos.length / 3, i = new Float64Array(t);
  for (let u = 0; u < t; u++) i[u] = e(n.pos[u * 3], n.pos[u * 3 + 1], n.pos[u * 3 + 2], n.nor[u * 3], n.nor[u * 3 + 1], n.nor[u * 3 + 2]), Math.abs(i[u]) < 1e-7 && (i[u] = 1e-7);
  let r = Ke(), s = Ke(), o = [], a = new Int32Array(t).fill(-1), l = new Int32Array(t).fill(-1), c = /* @__PURE__ */ new Map(), h = (u, p, g) => (p[g] < 0 && (p[g] = u.pos.length / 3, u.pos.push(n.pos[g * 3], n.pos[g * 3 + 1], n.pos[g * 3 + 2]), u.nor.push(n.nor[g * 3], n.nor[g * 3 + 1], n.nor[g * 3 + 2])), p[g]), f = (u, p) => {
    let g = u < p ? u * t + p : p * t + u, x = c.get(g);
    if (!x) {
      let d = i[u] / (i[u] - i[p]), m = [], _ = [];
      for (let y = 0; y < 3; y++) m.push(n.pos[u * 3 + y] + (n.pos[p * 3 + y] - n.pos[u * 3 + y]) * d), _.push(n.nor[u * 3 + y] + (n.nor[p * 3 + y] - n.nor[u * 3 + y]) * d);
      let M = Math.hypot(_[0], _[1], _[2]) || 1;
      _[0] /= M, _[1] /= M, _[2] /= M, x = [r.pos.length / 3, s.pos.length / 3, m, _], r.pos.push(...m), r.nor.push(..._), s.pos.push(...m), s.nor.push(..._), c.set(g, x);
    }
    return x;
  };
  for (let u = 0; u < n.idx.length; u += 3) {
    let p = n.idx[u], g = n.idx[u + 1], x = n.idx[u + 2], d = (i[p] < 0) + (i[g] < 0) + (i[x] < 0);
    if (d === 3) {
      r.idx.push(h(r, a, p), h(r, a, g), h(r, a, x));
      continue;
    }
    if (d === 0) {
      s.idx.push(h(s, l, p), h(s, l, g), h(s, l, x));
      continue;
    }
    let m = d === 1;
    for (; i[p] < 0 !== m; ) {
      let y = p;
      p = g, g = x, x = y;
    }
    let _ = f(p, g), M = f(p, x);
    if (m) {
      r.idx.push(h(r, a, p), _[0], M[0]);
      let y = h(s, l, g), T = h(s, l, x);
      s.idx.push(_[1], y, T, _[1], T, M[1]), o.push([_[2], M[2], _[3], M[3]]);
    } else {
      s.idx.push(h(s, l, p), _[1], M[1]);
      let y = h(r, a, g), T = h(r, a, x);
      r.idx.push(_[0], y, T, _[0], T, M[0]), o.push([M[2], _[2], M[3], _[3]]);
    }
  }
  return { inside: r, outside: s, edges: o };
}
function Cl(n, e) {
  let t = Ke();
  for (let [i, r, s, o] of n) {
    let a = e(i, s), l = e(r, o), c = [r[0] + l[0], r[1] + l[1], r[2] + l[2]], h = [i[0] + a[0], i[1] + a[1], i[2] + a[2]], f = r[0] - i[0], u = r[1] - i[1], p = r[2] - i[2], g = u * a[2] - p * a[1], x = p * a[0] - f * a[2], d = f * a[1] - u * a[0], m = Math.hypot(g, x, d) || 1;
    g /= m, x /= m, d /= m;
    let _ = t.pos.length / 3;
    t.pos.push(...i, ...r, ...c, ...h);
    for (let M = 0; M < 4; M++) t.nor.push(g, x, d);
    t.idx.push(_, _ + 1, _ + 2, _, _ + 2, _ + 3);
  }
  return t;
}
function Pl(n, e) {
  let t = { pos: n.pos.slice(), nor: n.nor.slice(), idx: n.idx.slice() };
  for (let i = 0; i < t.pos.length; i++) t.pos[i] -= t.nor[i] * e;
  return t;
}
function Jc(n) {
  let e = n.length;
  return (t, i) => {
    let r = 1e9, s = 1;
    for (let o = 0, a = e - 1; o < e; a = o++) {
      let l = n[a][0] - n[o][0], c = n[a][1] - n[o][1], h = t - n[o][0], f = i - n[o][1], u = Math.max(0, Math.min(1, (h * l + f * c) / (l * l + c * c))), p = h - l * u, g = f - c * u;
      r = Math.min(r, p * p + g * g);
      let x = i >= n[o][1], d = i < n[a][1], m = l * f > c * h;
      (x && d && m || !x && !d && !m) && (s = -s);
    }
    return s * Math.sqrt(r);
  };
}
var ds = class {
  constructor(e, t, i) {
    this.m = e, this.z0 = t, this.n = 80, this.k = this.n / (i - t), this.bins = Array.from({ length: this.n }, () => []), this.all = [];
    for (let r = 0; r < e.idx.length; r += 3) {
      let s = e.pos[e.idx[r] * 3 + 2], o = e.pos[e.idx[r + 1] * 3 + 2], a = e.pos[e.idx[r + 2] * 3 + 2], l = this.bin(Math.min(s, o, a)), c = this.bin(Math.max(s, o, a));
      for (let h = l; h <= c; h++) this.bins[h].push(r);
      this.all.push(r);
    }
  }
  bin(e) {
    return Math.max(0, Math.min(this.n - 1, Math.floor((e - this.z0) * this.k)));
  }
  cast(e, t) {
    let { pos: i, nor: r, idx: s } = this.m, o = t[2] === 0 ? this.bins[this.bin(e[2])] : this.all, a = 1e9, l = null;
    for (let c of o) {
      let h = s[c] * 3, f = s[c + 1] * 3, u = s[c + 2] * 3, p = i[f] - i[h], g = i[f + 1] - i[h + 1], x = i[f + 2] - i[h + 2], d = i[u] - i[h], m = i[u + 1] - i[h + 1], _ = i[u + 2] - i[h + 2], M = t[1] * _ - t[2] * m, y = t[2] * d - t[0] * _, T = t[0] * m - t[1] * d, S = p * M + g * y + x * T;
      if (S < 1e-10) continue;
      let v = e[0] - i[h], E = e[1] - i[h + 1], P = e[2] - i[h + 2], A = (v * M + E * y + P * T) / S;
      if (A < -1e-4 || A > 1.0001) continue;
      let I = E * x - P * g, O = P * p - v * x, N = v * g - E * p, B = (t[0] * I + t[1] * O + t[2] * N) / S;
      if (B < -1e-4 || A + B > 1.0001) continue;
      let z = (d * I + m * O + _ * N) / S;
      if (z < 0 || z >= a) continue;
      a = z;
      let Z = 1 - A - B, k = [r[h] * Z + r[f] * A + r[u] * B, r[h + 1] * Z + r[f + 1] * A + r[u + 1] * B, r[h + 2] * Z + r[f + 2] * A + r[u + 2] * B], ie = Math.hypot(...k) || 1;
      l = { p: [e[0] + t[0] * z, e[1] + t[1] * z, e[2] + t[2] * z], n: [k[0] / ie, k[1] / ie, k[2] / ie] };
    }
    return l;
  }
  line(e, t, i = 0.035) {
    let r = [];
    for (let o = 0; o < t.length - 1; o++) {
      let [a, l] = t[o], [c, h] = t[o + 1], f = Math.max(1, Math.ceil(Math.hypot(c - a, h - l) / i));
      for (let u = 0; u < f; u++) r.push([a + (c - a) * u / f, l + (h - l) * u / f]);
    }
    r.push(t[t.length - 1]);
    let s = [];
    for (let [o, a] of r) {
      let l = e === "side" ? this.cast([4, a, o], [-1, 0, 0]) : e === "top" ? this.cast([o, 4, a], [0, -1, 0]) : e === "front" ? this.cast([o, a, 8], [0, 0, -1]) : this.cast([o, a, -8], [0, 0, 1]);
      l && s.push(l);
    }
    return s;
  }
};
function Xm(n, e, t = 4e-3, i = 0) {
  let r = Ke(), s = n.length;
  if (s < 2) return r;
  for (let o = 0; o < s; o++) {
    let a = n[Math.max(0, o - 1)].p, l = n[Math.min(s - 1, o + 1)].p, { p: c, n: h } = n[o], f = l[0] - a[0], u = l[1] - a[1], p = l[2] - a[2], g = h[1] * p - h[2] * u, x = h[2] * f - h[0] * p, d = h[0] * u - h[1] * f, m = Math.hypot(g, x, d) || 1, _ = Math.min(o, s - 1 - o) / (s - 1), M = e / 2 * (i ? Math.min(1, 0.15 + _ / i) : 1);
    g *= M / m, x *= M / m, d *= M / m;
    for (let y of [-1, 1]) r.pos.push(c[0] + h[0] * t + g * y, c[1] + h[1] * t + x * y, c[2] + h[2] * t + d * y), r.nor.push(...h);
    if (o && Math.hypot(c[0] - a[0], c[1] - a[1], c[2] - a[2]) < 0.24) {
      let y = o * 2;
      r.idx.push(y - 2, y, y - 1, y - 1, y, y + 1);
    }
  }
  return r;
}
function $c(n, e, t) {
  let i = new ci();
  n.forEach(([s, o], a) => a ? i.lineTo(s, o) : i.moveTo(s, o));
  let r = new fn(i, { depth: t, bevelEnabled: false });
  return gt(r, new Pe().makeRotationX(Math.PI / 2).setPosition(0, e + t, 0));
}
function qm(n, e) {
  let t = n.length, i = [];
  for (let r = 0; r < t - 2; r++) {
    let s = r === 0 ? n[0] : [(n[r][0] + n[r + 1][0]) / 2, (n[r][1] + n[r + 1][1]) / 2], o = n[r + 1], a = r === t - 3 ? n[t - 1] : [(n[r + 1][0] + n[r + 2][0]) / 2, (n[r + 1][1] + n[r + 2][1]) / 2], l = o[2] || 1;
    for (let c = r === 0 ? 0 : 1; c <= e; c++) {
      let h = c / e, f = 1 - h, u = f * f, p = 2 * f * h * l, g = h * h, x = u + p + g;
      i.push([(s[0] * u + o[0] * p + a[0] * g) / x, (s[1] * u + o[1] * p + a[1] * g) / x]);
    }
  }
  return i;
}
var Qc = (n, e) => {
  let t = [];
  for (let i = 0; i < n.length; i++) t.push([-n[i][0], n[i][1], e(n[i][0])]);
  for (let i = n.length - 2; i >= 0; i--) t.push([n[i][0], n[i][1], e(n[i][0])]);
  return t;
};
var LOCK = 0.42, DROP = 0.04, LIFT = 0.26, smax = (n, e, t) => {
  let i = Math.max(t - Math.abs(n - e), 0) / t;
  return Math.max(n, e) + i * i * t * 0.25;
};
function archOf(n, front) {
  let e = front ? n.rf : n.rr, t = front ? n.wf : n.wr, i = front ? LOCK : 0, r = Math.cos(i), s = Math.sin(i), o = 0;
  for (let a = 0; a <= 1; a += 0.05) o = Math.max(o, Math.hypot(e * a * r + t / 2 * s, e * Math.sqrt(1 - a * a)));
  return o += DROP / 2 + 0.014, { z: front ? n.zf : n.zr, y: e + DROP / 2, R: o, xi: n.W / 2 - 0.07 - t / 2 - t / 2 * r - e * s, top: e + DROP / 2 + o + 0.022 + (n.archTrim === false ? 0 : n.archW || 0.014) };
}
function arcBlock(n, e, t, i, r, s, o) {
  let a = Ke(), l = (c, h) => [c, Math.cos(h), Math.sin(h)];
  for (let c = 0; c < o; c++) {
    let h = t + (i - t) * c / o, f = t + (i - t) * (c + 1) / o, [, u, p] = l(0, h), [, g, x] = l(0, f), d = (h + f) / 2, m = Math.cos(d), _ = Math.sin(d), M = (y, T) => {
      let S = a.pos.length / 3;
      for (let v of y) a.pos.push(...v), a.nor.push(...T);
      a.idx.push(S, S + 1, S + 2, S, S + 2, S + 3);
    };
    M([[r, u * e, p * e], [r, g * e, x * e], [s, g * e, x * e], [s, u * e, p * e]], [0, m, _]), M([[s, u * n, p * n], [s, u * e, p * e], [s, g * e, x * e], [s, g * n, x * n]], [1, 0, 0]), M([[r, u * e, p * e], [r, u * n, p * n], [r, g * n, x * n], [r, g * e, x * e]], [-1, 0, 0]);
    c === 0 && M([[r, u * n, p * n], [r, u * e, p * e], [s, u * e, p * e], [s, u * n, p * n]], [0, _, -m]), c === o - 1 && M([[s, g * n, x * n], [s, g * e, x * e], [r, g * e, x * e], [r, g * n, x * n]], [0, -_, m]);
  }
  return a;
}
function jc(n, e = true) {
  let arches = [archOf(n, true), archOf(n, false)], flare = n.flare ?? 0.022;
  let t = {}, i = (D, W) => {
    t[D] ||= Ke(), W && fe(t[D], W);
  }, r = (D, W) => {
    i(D, W), i(D, Co(W));
  }, s = n.L / 2, o = n.W / 2, a = {};
  for (let D of ["hw", "crest", "ctr", "yb", "tuck", "cw", "ct"]) a[D] = Kc(n[D]);
  let l = e ? 150 : 60, c = e ? 7 : 3, h = (D, W) => {
    let J = W / o * (W / o);
    return -n.bowF * J * bl(0.3, 1, D) + n.bowR * J * bl(0.45, 1, -D);
  }, f = (D) => {
    let W = a.hw(D), J = a.yb(D), se = a.crest(D), j = a.ctr(D), Ne = a.tuck(D);
    for (let we of arches) {
      let qe = D * s + h(D, W * 0.93) - we.z;
      se = smax(se, we.top + 0.035 - qe * qe / (2 * we.R), 0.06);
    }
    let pts = qm([[W - 0.1, J, 1], [W - 0.015, J + 0.05, 2], [W - Ne, hi(J, se, 0.42), 1], [W, hi(J, se, n.belt || 0.74), n.edge || 1.6], [W * 0.93, se, n.edge2 || 1.5], [W * 0.72, hi(se, j, 0.55), 1], [W * 0.45, j, 1], [0, j, 1]], c), top = 3 * c + Math.ceil(c / 2);
    return pts.map(([we, qe], it) => {
      let xt = D * s + h(D, we), F = we;
      for (let Ut of arches) {
        let dz = xt - Ut.z;
        if (it >= top) {
          let k = bl(Ut.xi - 0.22, Ut.xi - 0.02, we);
          k > 0 && (qe = hi(qe, smax(qe, Ut.top - dz * dz / (2 * Ut.R), 0.06), k));
        }
        it && (F += flare * (1 - bl(Ut.R - 0.04, Ut.R + 0.22, Math.hypot(qe - Ut.y, dz))) * bl(W * 0.72, W * 0.92, we));
      }
      return [F, qe];
    });
  }, u = [];
  for (let D = 0; D <= l; D++) {
    let W = -1 + 2 * D / l;
    W = Math.sign(W) * (1 - Math.pow(1 - Math.abs(W), 1.15)), u.push(Qc(f(W), (J) => W * s + h(W, J)));
  }
  let p = (D, W, J) => J.map(([se, j]) => {
    let Ne = f(D).map((we) => [we[0] * (1 - 0.12 * se), hi(we[1], W, se)]);
    return Qc(Ne, (we) => D * s + h(D, we) + j);
  }), g = a.yb(1), x = a.yb(-1), d = n.lipF ?? 0.14, m = p(1, g, [[0.02, 0.012], [0.05, 0.022], [d * 0.75, 0.028], [d, 0.026]]), _ = p(-1, x, [[0.1, -0.02], [0.07, -0.022], [0.035, -0.018], [0.012, -8e-3]]), M = ms([..._, ...u, ...m]), y = ms([...p(1, g, [[d, 0.026], [d + 0.03, -0.03], [d + 0.12, -0.05], [0.7, -0.06], [1, -0.06]])]), T = ms([...p(-1, x, [[1, 0.05], [0.8, 0.05], [0.5, 0.045], [0.2, 0.035], [0.13, 0.03], [0.1, -0.02]])]);
  i("black", y), i("black", T);
  for (let D of arches) {
    let W = dr(M, (J, se, j) => Math.max(Math.hypot(Math.max(0, se - D.y), j - D.z) - D.R, D.xi - Math.abs(J)));
    if (M = W.outside, i("well", Cl(W.edges, (J) => [-Math.sign(J[0]) * Math.max(0, Math.abs(J[0]) - D.xi), 0, 0])), n.archTrim !== false) {
      let J = dr(M, (se, j, Ne) => Math.max(Math.hypot(Math.max(0, j - D.y), Ne - D.z) - D.R - (n.archW || 0.014), o - 0.24 - Math.abs(se)));
      M = J.outside, i("carbon", J.inside);
    }
    let J = Ke(), se = e ? 28 : 12;
    J.pos.push(D.xi, D.y, D.z), J.nor.push(1, 0, 0);
    for (let j = 0; j <= se; j++) {
      let Ne = j / se * Math.PI * 2, we = Math.cos(Ne) < -1e-6;
      J.pos.push(D.xi, we ? n.clear : D.y + Math.cos(Ne) * (D.R + 6e-3), D.z + (we ? Math.sign(Math.sin(Ne)) : Math.sin(Ne)) * (D.R + 6e-3)), J.nor.push(1, 0, 0), j && J.idx.push(0, j, j + 1);
    }
    r("well", J);
  }
  let guard = (D, W, J, se) => Math.max(...arches.map((j) => Math.min(Math.abs(D) - j.xi + 0.02, j.R + se + 0.014 - Math.hypot(W - j.y, J - j.z))));
  if (n.lower) {
    let D = Kc(n.lower), W = dr(M, (J, se, j) => se - D(j / s));
    M = W.outside, i("carbon", W.inside);
  }
  let v = Ke();
  for (let D of n.zones || []) {
    if (!e && D.fine) continue;
    let W = Jc(D.poly), J = D.view === "side" ? (we, qe, it) => Math.max(W(it, qe), 0.35 - Math.abs(we)) : D.view === "top" ? (we, qe, it, xt, F) => Math.max(W(Math.abs(we), it), (D.minY ?? 0.3) - qe, -F - 0.02) : (we, qe, it, xt, F, Ut) => Math.max(W(Math.abs(we), qe), D.view === "front" ? 0.2 * s - it : it + 0.5 * s), j = D.depth ?? 0.03, se = dr(M, j ? (we, qe, it, xt, F, Ut) => Math.max(J(we, qe, it, xt, F, Ut), guard(we, qe, it, j)) : J);
    M = se.outside;
    j && i(D.wall || "black", Cl(se.edges, (we, qe) => [-qe[0] * j, -qe[1] * j, -qe[2] * j]));
    let Ne = j ? Pl(se.inside, j) : se.inside;
    i(D.slot || "black", Ne), fe(v, Ne);
  }
  i("paint", M);
  let E = e ? 72 : 32, [P, A] = n.cs, I = [];
  for (let D = 0; D <= E; D++) {
    let W = hi(P, A, D / E), J = a.cw(W), se = a.ct(W), j = Math.min(se - 0.02, a.ctr(W) - 0.12), Ne = se - j, we = qm([[J, j, 1], [J * 0.985, j + Ne * 0.5, 1.2], [J * (n.tumble || 0.8), se - 0.035 * Math.min(1, Ne * 3), n.roofEdge || 1.5], [J * 0.42, se, 1], [0, se, 1]], e ? 8 : 4);
    I.push(Qc(we, (qe) => W * s - n.bowC * (qe / J) * (qe / J) * bl(P + (A - P) * 0.35, A, W)));
  }
  let O = ms(I);
  if (e) {
    let D = new ds(M, -s - 0.3, s + 0.3), W = dr(O, (J, se, j) => {
      let Ne = D.cast([J, 4, j], [0, -1, 0]);
      return Ne ? Math.max(-0.3, Math.min(0.3, se - Ne.p[1])) : 0.3;
    });
    O = W.outside, i("black", Cl(W.edges, (J, se) => {
      let j = Math.hypot(1 - se[1] * se[1], se[0] * se[1], se[2] * se[1]) || 1, Ne = 0.02 / j;
      return [-se[0] * se[1] * Ne + se[0] * 5e-3, (1 - se[1] * se[1]) * Ne + se[1] * 5e-3, -se[2] * se[1] * Ne + se[2] * 5e-3];
    }));
  }
  for (let D of n.roof || []) {
    let W = Jc(D.poly), J = dr(O, D.view === "side" ? (se, j, Ne) => Math.max(W(Ne, j), 0.1 - Math.abs(se)) : (se, j, Ne, we, qe) => Math.max(W(Math.abs(se), Ne), 0.35 - qe));
    O = J.outside, i(D.slot || "paint", Pl(J.inside, -(D.raise ?? 6e-3))), e && i(D.slot || "paint", Cl(J.edges, (se, j) => [j[0] * 6e-3, j[1] * 6e-3, j[2] * 6e-3]));
  }
  i("glass", O);
  for (let D of n.panels || []) {
    let W = Jc(D.poly), J = dr(D.face === "front" ? y : T, (j, Ne, we) => W(Math.abs(j), Ne)), se = D.depth ?? 0.014;
    i(D.slot || "paint", Pl(J.inside, -se)), i(D.slot || "paint", Cl(J.edges, (j, Ne) => [Ne[0] * se, Ne[1] * se, Ne[2] * se]));
  }
  let N = Ke();
  fe(N, M), fe(N, v), t.carbon && fe(N, t.carbon);
  let B = new ds(N, -s - 0.3, s + 0.3), z = new ds(fe(fe(Ke(), O), t.paint), -s - 0.3, s + 0.3), Z = new ds(fe(fe(Ke(), y), T), -s - 0.3, s + 0.3);
  for (let D of n.lines || []) {
    if (!e && (D.slot === "seam" || D.fine)) continue;
    let J = (D.on === "glass" ? z : D.on === "face" ? Z : B).line(D.view, D.pts, e ? 0.03 : 0.12), se = Xm(J, D.w || 7e-3, D.off ?? (D.on === "face" ? 0.011 : 5e-3), D.taper || 0);
    D.single ? i(D.slot, se) : r(D.slot, se);
  }
  if (e) for (let D of n.grille || []) {
    for (let W = 0; W < D.n; W++) {
      let J = hi(D.y[0], D.y[1], D.n > 1 ? W / (D.n - 1) : 0.5);
      i(D.slot || "trim", Xm(Z.line(D.face || "front", [[-D.x, J], [D.x, J]], 0.05), D.w || 8e-3, 5e-3));
    }
    for (let W = 0; W < (D.v || 0); W++) {
      let J = hi(-D.x, D.x, W / (D.v - 1));
      i(D.slot || "trim", Xm(Z.line(D.face || "front", [[J, D.y[0]], [J, D.y[1]]], 0.03), D.w || 8e-3, 6e-3));
    }
  }
  let k = [], ie = e ? 90 : 40;
  for (let D = 0; D <= ie; D++) {
    let W = hi(-0.86, 1, D / ie);
    let J = a.hw(W) - 0.05, se = W * s + h(W, J);
    for (let j of arches) Math.abs(se - j.z) < j.R + 0.06 && (J = Math.min(J, j.xi - 0.01));
    k.push([J, se]);
  }
  let q = [...k, [0, s * 0.99], ...k.slice().reverse().map(([D, W]) => [-D, W])];
  i("well", $c(q, n.clear - 5e-3, 0.03));
  let ne = [];
  for (let D = 0; D <= 14; D++) {
    let W = hi(0, a.hw(1) + 0.03, D / 14);
    ne.push([W, s + h(1, W) + (n.splitter ?? 0.05)]);
  }
  let H = arches[0].z + arches[0].R + 0.03, ae = [...ne, [a.hw(0.8) + 0.02, H], [-a.hw(0.8) - 0.02, H], ...ne.slice(1).reverse().map(([D, W]) => [-D, W])];
  i("carbon", $c(ae, n.clear - 0.02, 0.014));
  let Te = arches[1].z + arches[1].R + 0.03, Y = arches[0].z - arches[0].R - 0.03, sk = [], sl = e ? 16 : 6;
  for (let D = 0; D <= sl; D++) {
    let W = hi(Te, Y, D / sl), J = n.skirt ?? 0.02;
    sk.push([a.hw(W / s) + J * Math.sin(Math.PI * Math.min(1, 0.25 + D / sl * 0.75)), W]);
  }
  r("carbon", $c([...sk, ...sk.slice().reverse().map(([D, W]) => [D - 0.16, W])], n.clear - 0.012, 0.022));
  n.skirt !== 0 && r("carbon", $c([[sk[0][0] + 2e-3, Te + 0.02], [sk[0][0] - 0.01, Te + 0.02], [a.hw((Te + 0.24) / s) - 0.01, Te + 0.24], [a.hw((Te + 0.24) / s) + 0.012, Te + 0.24]], n.clear, 0.07));
  let oe = -s + 0.05, ue = a.yb(-1), De = Math.atan2(ue - n.clear, 0.66), dw = Math.min(a.hw(-1) * 0.8, arches[1].xi - 0.02);
  i("carbon", Xe(dw * 2, 0.014, 0.74, me(0, (ue + n.clear) / 2, oe + 0.31, De)));
  let de = n.fins || 5;
  for (let D = 0; D < de; D++) {
    let W = hi(-1, 1, D / (de - 1)) * dw * 0.94;
    i("carbon", Xe(0.012, 0.15, 0.56, me(W, (ue + n.clear) / 2 + 0, oe + 0.24, De * 0.6)));
  }
  for (let D of n.exhaust || []) {
    let [W, J, se] = D, j = -s - 0.02, Ne = gt(new $t(se, se * 0.94, 0.12, e ? 24 : 10, 1, true), me(W, J, j + 0.03, Math.PI / 2)), we = gt(new $t(se * 0.84, se * 0.8, 0.12, e ? 24 : 10, 1, true), me(W, J, j + 0.032, Math.PI / 2)), qe = gt(new nl(se * 0.84, se, e ? 24 : 10), me(W, J, j - 0.03, 0, Math.PI)), it = gt(new lr(se * 0.8, 16), me(W, J, j + 0.05, 0, Math.PI));
    for (let xt of W ? [0, 1] : [0]) {
      let F = (Ut) => xt ? Co(Ut) : Ut;
      i("metal", F(Ne)), i("metal", F(we)), i("metal", F(qe)), i("thrust", F(it));
    }
  }
  for (let [D, W, J, se] of n.louvers || []) i("carbon", Xe(W, 0.012, J, me(0, se, D, n.louverTilt ?? -0.35)));
  let ze = n.mirror[0], bt = n.mirror[1], Ve = n.mirror[2], rt = gt(new ss(1, e ? 20 : 8, e ? 12 : 6), me(Ve + 0.1, bt + 0.035, ze, 0, 0.12, -0.08, 0.105, 0.042, 0.075)), et = dr(rt, (D, W, J) => ze - 0.022 - J);
  if (r("paint", et.inside), r("black", Pl(et.outside, 2e-3)), r("carbon", Xe(0.16, 0.014, 0.05, me(Ve - 0.02, bt + 5e-3, ze + 5e-3, 0, 0, 0.28))), r("lampF", Xe(0.07, 5e-3, 4e-3, me(Ve + 0.115, bt + 0.036, ze + 0.0755, 0, 0.12, -0.08))), n.wing && gv(n.wing, i, r, s), n.fin) {
    let [D, W, J, se] = n.fin, j = new ci();
    j.moveTo(W, J), j.quadraticCurveTo(hi(D, W, 0.4), J + se * 0.55, D + 0.08, J + se), j.lineTo(D, J + se), j.lineTo(D + 0.02, J - 0.25), j.lineTo(W, J - 0.15);
    let Ne = new fn(j, { depth: 0.014, bevelEnabled: false });
    i("carbon", gt(Ne, new Pe().makeRotationY(-Math.PI / 2).setPosition(7e-3, 0, 0)));
  }
  for (let D of n.boxes || []) {
    let W = Xe(D.s[0], D.s[1], D.s[2], me(D.p[0], D.p[1], D.p[2], ...D.r || [0, 0, 0]));
    D.p[0] ? r(D.slot, W) : i(D.slot, W);
  }
  return t;
}
function gv(n, e, t, i) {
  let { y: r, z: s, span: o, chord: a, tilt: l = 0.12, end: c = 0.12, sweep: h = 0, gull: f = 0, posts: u = 0.42, postY: p, light: g } = n, x = [], d = 12;
  for (let M = 0; M <= d; M++) {
    let y = M / d;
    x.push([y, 0.012 + 0.075 * Math.sin(Math.PI * Math.pow(y, 0.65)) * (1 - y * 0.6)]);
  }
  for (let M = d; M >= 0; M--) x.push([M / d, 0 + 0.02 * Math.sin(Math.PI * M / d)]);
  x.push(x[0]);
  let m = [], _ = 20;
  for (let M = 0; M <= _; M++) {
    let y = -1 + 2 * M / _, T = y * o, S = Math.abs(y);
    m.push(x.map(([v, E]) => {
      let P = (0.5 - v) * a, A = E * a * 1.3, I = Math.cos(l), O = Math.sin(l);
      return [T, r + f * S * S + A * I - P * O, s - h * S * S + P * I + A * O];
    }));
  }
  if (e(n.slot || "carbon", ms(m)), c && t(n.slot || "carbon", Xe(0.014, c, a * 1.12, me(o, r + f - c * 0.2, s - h, l * 0.5))), u && p !== void 0) {
    let M = r - p;
    t("carbon", Xe(0.018, M + 0.03, a * 0.42, me(u, p + M / 2 - 0.01, s + 0.05, -0.3)));
  }
  g && e("lampR", Xe(o * 1.9, 0.012, 6e-3, me(0, r + f * 0.3 + a * Math.sin(l) * 0.5 + 0.012, s - a * 0.5 * Math.cos(l) - 2e-3)));
}
var th = new Pe().makeRotationZ(-Math.PI / 2), eh = (n, e) => gt(new tl(n.map((t) => new $(t[0], t[1])), e), th);
function wn(n, e) {
  let { r0: t, r1: i, a0: r = 0, a1: s = 0, w0: o, w1: a, x0: l, x1: c, dish: h = 0, th: f = 0.03, n: u = 5 } = e, p = [];
  for (let g = 0; g <= u; g++) {
    let x = g / u, d = t + (i - t) * x, m = r + (s - r) * x * x, _ = (o + (a - o) * x) / 2, M = l + (c - l) * x - h * Math.sin(x * Math.PI), y = Math.cos(m), T = Math.sin(m), S = (v, E) => [v, d * y - E * T, d * T + E * y];
    p.push([S(M - f, -_), S(M, -_ * 0.72), S(M, _ * 0.72), S(M - f, _)]);
  }
  for (let g = 0; g < u; g++) for (let x = 0; x < 3; x++) {
    let d = p[g][x], m = p[g + 1][x], _ = p[g + 1][x + 1], M = p[g][x + 1], y = [m[0] - d[0], m[1] - d[1], m[2] - d[2]], T = [M[0] - d[0], M[1] - d[1], M[2] - d[2]], S = [y[1] * T[2] - y[2] * T[1], y[2] * T[0] - y[0] * T[2], y[0] * T[1] - y[1] * T[0]], v = Math.hypot(...S) || 1, E = n.pos.length / 3;
    n.pos.push(...d, ...m, ..._, ...M);
    for (let P = 0; P < 4; P++) n.nor.push(S[0] / v, S[1] / v, S[2] / v);
    n.idx.push(E, E + 1, E + 2, E, E + 2, E + 3);
  }
}
function Ll(n, e, t, i = true, k = 0.79, deep = false, side = "plain") {
  let P = (m) => n * (k + (1 - k) * m), r = i ? 56 : 20, s = e / 2, o = eh(i ? [[n * k, -s * 0.9], [P(0.095), -s * 0.98], [P(0.524), -s], [P(0.833), -s * 0.95], [n * 0.992, -s * 0.84], [n, -s * 0.62], [n, -s * 0.5], [n * 0.984, -s * 0.49], [n * 0.984, -s * 0.43], [n, -s * 0.42], [n, -s * 0.05], [n * 0.984, -s * 0.04], [n * 0.984, s * 0.04], [n, s * 0.05], [n, s * 0.42], [n * 0.984, s * 0.43], [n * 0.984, s * 0.49], [n, s * 0.5], [n, s * 0.62], [n * 0.992, s * 0.84], [P(0.833), s * 0.95], [P(0.524), s], [P(0.167), s * 0.985], [P(0.095), s * 0.94], [n * k, s * 0.9]] : [[n * k, -s * 0.9], [n * 0.95, -s], [n, -s * 0.6], [n, s * 0.6], [n * 0.95, s], [n * k, s * 0.9]], r), a = eh([[n * (k + 0.018), s * 0.9], [n * (k + 0.012), s * 0.98], [n * (k - 0.012), s * 0.97], [n * (k - 0.03), s * 0.82], [n * (k - 0.045), s * 0.72], [n * (k - 0.055), s * 0.1], [n * (k - 0.065), -s * 0.55]], r), l = eh([[n * (k - 0.055), -s * 0.5], [n * 0.01, -s * 0.5]], i ? 28 : 12), c = Ke(), h = s * 0.84, f = s * 0.56, u = n * (k - 0.025), p = (m, _) => {
    for (let M = 0; M < m; M++) _(M / m * Math.PI * 2, M);
  }, g = i ? 5 : 2;
  let lip = (m, _) => fe(a, eh([[n * (k - 0.03), s * 0.95], [n * (k - 0.05), s * 0.8], [n * (k - 0.06), s * (_ + 0.06)], [m, s * _], [m * 0.97, s * (_ - 0.1)]], r)), V = (m, _, M, y, T, S, v, E, A = g) => wn(a, { r0: m, r1: _, a0: M, a1: y, w0: T, w1: S, x0: v, x1: E, dish: 0.012, th: Math.min(0.034, T + 0.004), n: A });
  t === "x-five" ? p(5, (m) => wn(a, { r0: n * 0.08, r1: u, a0: m, a1: m, w0: 0.058, w1: 0.04, x0: f, x1: h, dish: 0.03, th: 0.04, n: g })) : t === "x-multi" ? p(16, (m) => V(n * 0.1, u, m, m, 0.016, 0.02, f, h)) : t === "x-lattice" ? p(12, (m) => {
    V(n * 0.12, u, m, m + 0.42, 0.015, 0.014, f, h), V(n * 0.12, u, m, m - 0.42, 0.015, 0.014, f - 3e-3, h - 3e-3);
  }) : t === "x-dish" ? (lip(u * 0.74, 0.5), p(6, (m) => wn(a, { r0: n * 0.08, r1: u * 0.75, a0: m, a1: m, w0: 0.06, w1: 0.044, x0: s * 0.5, x1: s * 0.5, dish: 0, th: 0.026, n: g })), p(24, (m) => fe(a, gt(new $t(n * 0.014, n * 0.014, 0.012, 6), new Pe().makeTranslation(s * 0.53, Math.cos(m) * u * 0.79, Math.sin(m) * u * 0.79).multiply(th))))) : t === "x-fan" ? (p(18, (m) => wn(a, { r0: n * 0.24, r1: u * 0.93, a0: m, a1: m + 0.42, w0: 0.05, w1: u * 0.26, x0: f + 0.012, x1: h, dish: -6e-3, th: 0.018, n: g })), fe(a, eh([[u, h + 2e-3], [u * 0.88, h + 4e-3], [u * 0.86, h - 8e-3]], r)), fe(a, eh([[n * 0.3, f + 2e-3], [n * 0.27, f + 0.022], [n * 0.02, f + 0.028]], 28))) : t === "x-disc" ? (fe(a, eh([[u, h - 4e-3], [u * 0.94, h + 2e-3], [n * 0.5, s * 0.9], [n * 0.16, s * 0.84], [n * 0.01, s * 0.84]], r)), p(6, (m) => wn(l, { r0: n * 0.42, r1: u * 0.84, a0: m, a1: m + 0.12, w0: 0.016, w1: 0.03, x0: s * 0.9 + 4e-3, x1: s * 0.885 + 5e-3, th: 4e-3, n: g }))) : t === "x-nova" ? p(5, (m) => wn(a, { r0: n * 0.07, r1: u, a0: m, a1: m, w0: 0.17, w1: 0.022, x0: f + 6e-3, x1: h, dish: -0.01, th: 0.03, n: g })) : t === "x-split" ? p(7, (m) => {
    let _ = (f + h) / 2;
    V(n * 0.08, u * 0.52, m, m, 0.042, 0.034, f, _), V(u * 0.48, u, m, m + 0.2, 0.024, 0.02, _, h), V(u * 0.48, u, m, m - 0.2, 0.024, 0.02, _, h);
  }) : t === "x-wire" ? (lip(u * 0.9, 0.42), p(30, (m) => {
    wn(a, { r0: n * 0.13, r1: u * 0.92, a0: m, a1: m + 0.5, w0: 5e-3, w1: 5e-3, x0: s * 0.8, x1: s * 0.42, th: 4e-3, n: 2 }), wn(a, { r0: n * 0.13, r1: u * 0.92, a0: m + 0.1, a1: m - 0.4, w0: 5e-3, w1: 5e-3, x0: s * 0.62, x1: s * 0.44, th: 4e-3, n: 2 });
  }), fe(a, gt(new $t(n * 0.12, n * 0.15, s * 0.42, 24), new Pe().makeTranslation(s * 0.66, 0, 0).multiply(th))), p(3, (m) => wn(a, { r0: n * 0.03, r1: n * 0.26, a0: m, a1: m + 0.3, w0: 0.05, w1: 0.022, x0: s * 0.94, x1: s * 0.9, th: 0.012, n: 2 }))) : t === "x-lock" ? (p(8, (m) => wn(a, { r0: n * 0.1, r1: u, a0: m, a1: m, w0: 0.066, w1: 0.1, x0: f, x1: s * 0.78, dish: 0.02, th: 0.05, n: g })), fe(a, eh([[n * (k + 0.012), s * 0.93], [n * (k + 6e-3), s * 0.985], [n * (k - 0.07), s * 0.985], [n * (k - 0.085), s * 0.86]], r)), p(20, (m) => fe(a, gt(new $t(n * 0.02, n * 0.022, 8e-3, 6), new Pe().makeTranslation(s * 0.985, Math.cos(m) * n * (k - 0.032), Math.sin(m) * n * (k - 0.032)).multiply(th))))) : t === "twin" ? p(5, (m) => {
    wn(a, { r0: n * 0.1, r1: u, a0: m - 0.1, a1: m - 0.2, w0: 0.046, w1: 0.03, x0: f, x1: h, dish: 0.022, n: g }), wn(a, { r0: n * 0.1, r1: u, a0: m + 0.1, a1: m + 0.2, w0: 0.046, w1: 0.03, x0: f, x1: h, dish: 0.022, n: g });
  }) : t === "turbine" ? p(i ? 14 : 8, (m) => wn(a, { r0: n * 0.12, r1: u, a0: m, a1: m + 0.55, w0: 0.024, w1: 0.046, x0: f, x1: h, dish: 0.02, th: 0.028, n: g })) : t === "star" ? p(5, (m) => wn(a, { r0: n * 0.1, r1: u, a0: m, a1: m, w0: 0.1, w1: 0.056, x0: f, x1: h, dish: 0.035, th: 0.045, n: g })) : t === "mesh" ? p(10, (m) => {
    wn(a, { r0: n * 0.12, r1: u, a0: m, a1: m + 0.34, w0: 0.03, w1: 0.019, x0: f, x1: h, dish: 0.022, n: g }), wn(a, { r0: n * 0.12, r1: u, a0: m, a1: m - 0.34, w0: 0.03, w1: 0.019, x0: f - 4e-3, x1: h - 4e-3, dish: 0.022, n: g });
  }) : t === "steel" ? p(6, (m) => wn(a, { r0: n * 0.14, r1: u, a0: m, a1: m, w0: 0.12, w1: n * 0.42, x0: f * 0.7, x1: h * 0.7, dish: -0.02, th: 0.04, n: g })) : t === "aero" ? p(5, (m) => {
    wn(a, { r0: n * 0.08, r1: u, a0: m, a1: m + 0.12, w0: 0.09, w1: n * 0.48, x0: f, x1: h, dish: 0.014, n: g });
  }) : p(3, (m) => {
    for (let _ of [-0.24, 0.24]) wn(a, { r0: n * 0.08, r1: u, a0: m + _ * 0.5, a1: m + 0.4 + _, w0: 0.06, w1: n * 0.16, x0: f, x1: h, dish: -0.012, n: g });
    wn(c, { r0: n * 0.3, r1: u * 0.96, a0: m + 0.06, a1: m + 0.4, w0: 0.01, w1: 0.014, x0: f - 4e-3, x1: h - 0.014, dish: -0.012, th: 4e-3, n: g });
  });
  let b = (m, _, M, y, T, S = 0, v = 0) => gt(new $t(m, _, M, T), new Pe().makeTranslation(y, S, v).multiply(th));
  if (fe(a, b(n * 0.095, n * 0.16, 0.04, f + 0.012, i ? 24 : 8)), i) {
    fe(a, b(n * 0.055, n * 0.06, 0.02, f + 0.04, 16));
    for (let m = 0; m < 5; m++) {
      let _ = (m + 0.5) / 5 * Math.PI * 2;
      fe(a, b(n * 0.018, n * 0.02, 0.016, f + 0.03, 6, Math.cos(_) * n * 0.105, Math.sin(_) * n * 0.105));
    }
  }
  fe(c, gt(new tn(n * (k - 0.004), 35e-4, 5, r), new Pe().makeTranslation(s * 0.972, 0, 0).multiply(new Pe().makeRotationY(Math.PI / 2))));
  let x = Ke(), d = Ke(), z = Math.min(1, (k - 0.075) / 0.69), B = deep ? -s * 0.16 : 0;
  if (i) {
    for (let [m, _] of [[-s * 0.2, -s * 0.1], [s * 0.02, s * 0.12]]) fe(x, arcBlock(n * 0.3 * z, n * 0.62 * z, 0, Math.PI * 2, m, _, 36));
    fe(x, arcBlock(n * 0.3 * z, n * 0.58 * z, 0, Math.PI * 2, -s * 0.1, s * 0.02, 18)), fe(x, b(n * 0.3 * z, n * 0.32 * z, s * 0.5, s * 0.12, 24));
    fe(d, arcBlock(n * 0.38 * z, n * 0.68 * z, 0.2, 1.15, -s * 0.38 + B, s * 0.3 + B, 8)), fe(d, arcBlock(n * 0.44 * z, n * 0.6 * z, 0.34, 1.01, s * 0.3 + B, s * 0.37 + B, 6));
  } else fe(x, b(n * 0.6, n * 0.6, 0.028, -s * 0.12, 14));
  let out = { tire: o, rim: a, dark: l, disc: x, neon: c, caliper: d }, span = { white: [0.68, 0.2], stripe: [0.58, 0.46], neon: [0.56, 0.36] }[side];
  if (span) out.wall = eh([0, 0.33, 0.66, 1].map((m) => span[0] + (span[1] - span[0]) * m).map((m) => [P(m), wallX(m, s) + 2e-3]), 72);
  return out;
}
function wallX(n, e) {
  let t = [[0.095, 0.94], [0.167, 0.985], [0.524, 1], [0.833, 0.95], [1, 0.8]], i = 0;
  for (; i < t.length - 2 && n > t[i + 1][0]; ) i++;
  return e * hi(t[i][1], t[i + 1][1], ht((n - t[i][0]) / (t[i + 1][0] - t[i][0]), 0, 1));
}
function wallText(n, e, t, i) {
  let r = new nt(), s = [], o = [], a = [], l = [], c = 96, h = [0.2, 0.52, 0.76];
  for (let f = 0; f <= c; f++) for (let u = 0; u < 3; u++) {
    let p = f / c * Math.PI * 2, g = n * (t + (1 - t) * h[u]);
    s.push(i * (wallX(h[u], e / 2) + 25e-4), Math.cos(p) * g, -i * Math.sin(p) * g), o.push(i, 0, 0), a.push(f / c * 2, u / 2);
    if (f < c && u < 2) {
      let x = f * 3 + u;
      l.push(x, x + 3, x + 1, x + 1, x + 3, x + 4);
    }
  }
  return r.setAttribute("position", new ke(s, 3)), r.setAttribute("normal", new ke(o, 3)), r.setAttribute("uv", new ke(a, 2)), r.setIndex(l), r;
}
function wallMat(n) {
  if (n !== "letter") return sn({ color: n === "white" ? 15263449 : 13838368, roughness: 0.72, metalness: 0, side: Pt });
  let e = document.createElement("canvas"), t = e.getContext("2d");
  e.width = 2048, e.height = 80, t.fillStyle = "#f1efe9", t.textAlign = "center", t.textBaseline = "middle", t.fontStretch = "expanded", t.font = "800 74px Saira, sans-serif", t.fillText("VALET 2099", 512, 44), t.fillText("EMBER GT", 1536, 44);
  let i = new Vi(e);
  return i.colorSpace = kt, i.wrapS = cn, i.anisotropy = 8, sn({ map: i, transparent: true, depthWrite: false, roughness: 0.72, metalness: 0, side: Pt, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
}
function wheelSet(n, e, t) {
  let i = Ll(n, e, t.rim, true, t.k, t.deep, t.side), r = (s, o) => {
    let a = { tire: zt(fe(fe(Ke(), s.tire), s.dark)), rim: zt(s.rim), neon: zt(s.neon), disc: zt(s.disc), caliper: zt(s.caliper) };
    return s.wall && (a.wall = zt(s.wall)), t.side === "letter" && (a.wall = wallText(n, e, t.k, o)), a;
  };
  return [r(i, 1), r(Dl(i), -1)];
}
var Dl = (n) => Object.fromEntries(Object.entries(n).map(([e, t]) => [e, Co(t)]));
var mr = [{ id: "kite", name: "Kite S", cls: "sport", price: 0, stats: { vmax: 150 / 3.6, low: 22, pull: 0.72, acc: 9, grip: 1, steer: 0.68, mass: 1 }, paint: 0, wheel: "twin", L: 4.1, W: 1.86, clear: 0.115, zf: 1.25, zr: -1.21, rf: 0.335, rr: 0.345, wf: 0.225, wr: 0.25, hw: [[-1, 0.8], [-0.8, 0.89], [-0.58, 0.93], [-0.3, 0.89], [0, 0.865], [0.35, 0.89], [0.61, 0.92], [0.82, 0.87], [1, 0.7]], crest: [[-1, 0.79], [-0.75, 0.85], [-0.58, 0.89], [-0.2, 0.795], [0.15, 0.79], [0.45, 0.795], [0.61, 0.835], [0.82, 0.73], [1, 0.55]], ctr: [[-1, 0.87], [-0.85, 0.87], [-0.5, 0.86], [0.2, 0.83], [0.45, 0.8], [0.75, 0.7], [1, 0.52]], yb: [[-1, 0.33], [-0.88, 0.24], [-0.74, 0.14], [0, 0.135], [0.8, 0.135], [1, 0.16]], tuck: [[-1, 0.02], [-0.58, 0], [-0.25, 0.07], [0, 0.095], [0.3, 0.07], [0.6, 0], [1, 0.02]], cs: [-0.93, 0.44], cw: [[-0.93, 0.5], [-0.6, 0.6], [-0.1, 0.68], [0.2, 0.7], [0.44, 0.62]], ct: [[-0.93, 0.84], [-0.7, 1.02], [-0.4, 1.17], [-0.1, 1.225], [0.05, 1.205], [0.2, 1.08], [0.44, 0.79]], bowF: 0.3, bowR: 0.14, bowC: 0.34, lipF: 0.36, tumble: 0.78, lower: [[-1, 0.4], [-0.6, 0.3], [0, 0.23], [0.6, 0.23], [1, 0.22]], roof: [{ view: "top", poly: [[-0.1, 0.16], [0.44, 0.09], [0.5, -0.5], [0.44, -1.02], [-0.1, -0.98]] }], zones: [{ view: "top", poly: [[0.36, 1.98], [0.66, 1.76], [0.8, 1.42], [0.76, 1.36], [0.6, 1.62], [0.34, 1.86]], depth: 0.022 }, { view: "side", poly: [[-0.72, 0.42], [-0.7, 0.68], [-0.42, 0.62], [-0.5, 0.45]], depth: 0.05 }, { view: "top", poly: [[0.2, 0.98], [0.4, 0.94], [0.42, 1.06], [0.22, 1.12]], depth: 0.02, fine: true }], lines: [{ view: "top", pts: [[0.4, 1.905], [0.62, 1.71], [0.76, 1.43]], w: 0.02, slot: "lampF", off: 6e-3 }, { view: "top", pts: [[0.45, 1.8], [0.57, 1.68]], w: 0.045, slot: "lampF", off: 5e-3 }, { on: "face", view: "front", pts: [[0.05, 0.27], [0.62, 0.27]], w: 8e-3, slot: "neon" }, { on: "face", view: "rear", pts: [[-0.52, 0.74], [0.52, 0.74]], w: 0.014, slot: "lampR", single: true }, { on: "face", view: "rear", pts: [[0.42, 0.68], [0.66, 0.7], [0.7, 0.62], [0.5, 0.6]], w: 0.024, slot: "lampR" }, { view: "side", pts: [[0.66, 0.2], [0.72, 0.5], [0.6, 0.76]], slot: "seam" }, { view: "side", pts: [[-0.38, 0.2], [-0.36, 0.55], [-0.5, 0.8]], slot: "seam" }, { view: "side", pts: [[-0.38, 0.6], [-0.18, 0.605]], slot: "seam", w: 0.022 }, { view: "top", pts: [[0.62, 0.78], [0.56, 1.3], [0.3, 1.82]], slot: "seam" }, { view: "side", pts: [[-0.66, 0.2], [0.72, 0.2]], w: 0.012, slot: "neon", off: 8e-3 }], exhaust: [[0.44, 0.3, 0.042]], mirror: [0.5, 0.86, 0.74], edge: 2, edge2: 1.8, grille: [{ x: 0.66, y: [0.2, 0.44], n: 6 }], panels: [{ poly: [[0.28, 0.3], [0.86, 0.3], [0.86, 0.54], [0.33, 0.54]] }], splitter: 0.03, fins: 4, plateY: 0.52, wing: { y: 0.965, z: -1.93, span: 0.66, chord: 0.2, tilt: 0.16, end: 0, posts: 0, sweep: -0.1 } }, { id: "nyx", name: "Nyx GT", cls: "sport", price: 1500, stats: { vmax: 194 / 3.6, low: 24.5, pull: 0.8, acc: 10, grip: 0.95, steer: 0.62, mass: 1.15 }, paint: 3, wheel: "mesh", L: 4.62, W: 1.94, clear: 0.12, zf: 1.42, zr: -1.36, rf: 0.355, rr: 0.365, wf: 0.24, wr: 0.29, hw: [[-1, 0.82], [-0.8, 0.92], [-0.59, 0.97], [-0.3, 0.92], [0, 0.885], [0.35, 0.915], [0.61, 0.945], [0.82, 0.9], [1, 0.74]], crest: [[-1, 0.8], [-0.8, 0.87], [-0.59, 0.9], [-0.2, 0.83], [0.1, 0.8], [0.45, 0.85], [0.61, 0.865], [0.82, 0.76], [1, 0.54]], ctr: [[-1, 0.9], [-0.85, 0.89], [-0.5, 0.87], [0, 0.85], [0.3, 0.845], [0.6, 0.8], [0.8, 0.71], [1, 0.52]], yb: [[-1, 0.33], [-0.88, 0.24], [-0.74, 0.135], [0, 0.13], [0.8, 0.13], [1, 0.15]], tuck: [[-1, 0.02], [-0.59, 0], [-0.25, 0.08], [0, 0.11], [0.3, 0.08], [0.6, 0], [1, 0.02]], cs: [-0.96, 0.24], cw: [[-0.96, 0.34], [-0.7, 0.52], [-0.3, 0.68], [0, 0.71], [0.24, 0.63]], ct: [[-0.96, 0.87], [-0.7, 1.04], [-0.45, 1.18], [-0.24, 1.24], [-0.1, 1.215], [0.04, 1.06], [0.24, 0.82]], bowF: 0.33, bowR: 0.2, bowC: 0.36, lipF: 0.2, tumble: 0.76, lower: [[-1, 0.38], [-0.6, 0.28], [0, 0.21], [0.6, 0.21], [1, 0.2]], roof: [{ view: "top", poly: [[0.3, -0.12], [0.47, -0.16], [0.52, -0.6], [0.36, -1.75], [0.28, -1.75], [0.36, -0.8]] }, { view: "top", poly: [[-0.1, -0.13], [0.028, -0.13], [0.028, -1.85], [-0.1, -1.85]] }], zones: [{ view: "top", poly: [[0.44, 2.12], [0.72, 1.86], [0.84, 1.5], [0.8, 1.46], [0.67, 1.76], [0.42, 2.03]], depth: 0.022 }, { view: "side", poly: [[0.78, 0.34], [0.94, 0.72], [0.76, 0.7], [0.5, 0.46]], depth: 0.045 }, { view: "top", poly: [[0.24, 1], [0.46, 0.92], [0.44, 1.2], [0.28, 1.42]], depth: 0.022, fine: true }], lines: [{ view: "top", pts: [[0.47, 2.06], [0.69, 1.82], [0.81, 1.51]], w: 0.014, slot: "lampF", off: 6e-3 }, { view: "top", pts: [[0.52, 1.99], [0.58, 1.92]], w: 0.05, slot: "lampF", off: 5e-3 }, { view: "top", pts: [[0.62, 1.88], [0.67, 1.8]], w: 0.05, slot: "lampF", off: 5e-3 }, { on: "face", view: "front", pts: [[-0.56, 0.42], [0.56, 0.42]], w: 0.012, slot: "lampF", single: true }, { on: "face", view: "rear", pts: [[-0.72, 0.72], [-0.4, 0.78], [0.4, 0.78], [0.72, 0.72]], w: 0.02, slot: "lampR", single: true }, { on: "face", view: "rear", pts: [[0.72, 0.72], [0.66, 0.62], [0.42, 0.62]], w: 0.012, slot: "lampR" }, { view: "side", pts: [[0.42, 0.2], [0.44, 0.55], [0.3, 0.8]], slot: "seam" }, { view: "side", pts: [[-0.74, 0.2], [-0.66, 0.55], [-0.78, 0.82]], slot: "seam" }, { view: "side", pts: [[-0.68, 0.64], [-0.46, 0.645]], slot: "seam", w: 0.022 }, { view: "top", pts: [[0.66, 0.6], [0.6, 1.3], [0.4, 1.98]], slot: "seam" }, { view: "top", pts: [[0.12, 0.62], [0.16, 1.5], [0.1, 2.1]], slot: "seam", w: 5e-3 }, { view: "side", pts: [[-0.8, 0.185], [0.9, 0.185]], w: 0.012, slot: "neon", off: 8e-3 }], exhaust: [[0.5, 0.3, 0.046], [0.38, 0.3, 0.046]], mirror: [0.24, 0.87, 0.76], edge: 2, edge2: 1.8, rimC: 9211028, grille: [{ x: 0.68, y: [0.19, 0.37], n: 5, v: 9 }], panels: [{ poly: [[0.28, 0.3], [0.9, 0.3], [0.9, 0.56], [0.33, 0.56]] }], splitter: 0.035, fins: 5, plateY: 0.52 }, { id: "ronin", name: "Ronin R", cls: "sport", price: 3500, stats: { vmax: 238 / 3.6, low: 26, pull: 0.9, acc: 11.2, grip: 1.15, steer: 0.68, mass: 0.98 }, paint: 5, wheel: "star", L: 4.5, W: 2, clear: 0.1, zf: 1.36, zr: -1.3, rf: 0.35, rr: 0.365, wf: 0.27, wr: 0.33, hw: [[-1, 0.88], [-0.82, 0.97], [-0.58, 1], [-0.3, 0.93], [0, 0.89], [0.33, 0.93], [0.6, 0.985], [0.82, 0.94], [1, 0.78]], crest: [[-1, 0.82], [-0.8, 0.89], [-0.58, 0.915], [-0.22, 0.8], [0.1, 0.77], [0.4, 0.85], [0.6, 0.88], [0.8, 0.75], [1, 0.5]], ctr: [[-1, 0.87], [-0.7, 0.88], [-0.3, 0.86], [0.2, 0.79], [0.45, 0.73], [0.7, 0.62], [1, 0.45]], yb: [[-1, 0.38], [-0.86, 0.27], [-0.72, 0.125], [0, 0.115], [0.8, 0.115], [1, 0.14]], tuck: [[-1, 0.02], [-0.58, 0], [-0.28, 0.1], [0, 0.13], [0.32, 0.09], [0.6, 0], [1, 0.03]], cs: [-0.86, 0.46], cw: [[-0.86, 0.36], [-0.5, 0.55], [-0.1, 0.67], [0.18, 0.7], [0.46, 0.62]], ct: [[-0.86, 0.87], [-0.55, 1.05], [-0.25, 1.165], [-0.02, 1.19], [0.1, 1.15], [0.25, 0.99], [0.46, 0.72]], bowF: 0.36, bowR: 0.12, bowC: 0.4, lipF: 0.16, tumble: 0.77, archW: 0.025, lower: [[-1, 0.44], [-0.6, 0.32], [0, 0.27], [0.6, 0.26], [1, 0.24]], roof: [{ view: "top", poly: [[-0.1, 0.12], [0.45, 0.04], [0.48, -0.5], [0.4, -0.72], [-0.1, -0.7]], slot: "paint" }], zones: [{ view: "top", poly: [[0.46, 2.06], [0.84, 1.72], [0.9, 1.44], [0.85, 1.42], [0.76, 1.64], [0.46, 1.94]], depth: 0.026 }, { view: "side", poly: [[-0.8, 0.36], [-0.76, 0.76], [-0.34, 0.62], [-0.52, 0.38]], depth: 0.1 }, { view: "top", poly: [[-0.1, 1.2], [0.36, 1.12], [0.42, 1.36], [-0.1, 1.5]], depth: 0.04 }, { view: "top", poly: [[0.66, 1.18], [0.84, 1.14], [0.84, 1.2], [0.66, 1.24]], depth: 0.02, minY: 0.6, fine: true }, { view: "top", poly: [[0.66, 1.28], [0.84, 1.24], [0.84, 1.3], [0.66, 1.34]], depth: 0.02, minY: 0.6, fine: true }, { view: "top", poly: [[0.66, 1.38], [0.84, 1.34], [0.84, 1.4], [0.66, 1.44]], depth: 0.02, minY: 0.6, fine: true }], lines: [{ view: "top", pts: [[0.5, 1.99], [0.79, 1.69], [0.87, 1.46]], w: 0.016, slot: "lampF", off: 6e-3 }, { view: "top", pts: [[0.55, 1.89], [0.76, 1.68]], w: 0.03, slot: "lampF", off: 5e-3 }, { on: "face", view: "front", pts: [[0.3, 0.24], [0.62, 0.36]], w: 0.012, slot: "neon" }, { on: "face", view: "rear", pts: [[0.3, 0.76], [0.8, 0.78]], w: 0.018, slot: "lampR" }, { on: "face", view: "rear", pts: [[0.34, 0.7], [0.78, 0.72]], w: 0.018, slot: "lampR" }, { on: "face", view: "rear", pts: [[0.38, 0.64], [0.76, 0.66]], w: 0.018, slot: "lampR" }, { view: "side", pts: [[0.62, 0.24], [0.68, 0.55], [0.56, 0.74]], slot: "seam" }, { view: "side", pts: [[-0.3, 0.26], [-0.24, 0.55], [-0.36, 0.76]], slot: "seam" }, { view: "side", pts: [[-0.24, 0.58], [-0.04, 0.585]], slot: "seam", w: 0.022 }, { view: "top", pts: [[0.6, 0.86], [0.58, 1.3], [0.42, 1.94]], slot: "seam" }, { view: "side", pts: [[-0.8, 0.2], [0.86, 0.2]], w: 0.012, slot: "neon", off: 8e-3 }], exhaust: [[0.1, 0.5, 0.05]], mirror: [0.52, 0.83, 0.74], edge: 2.2, edge2: 2, rim: 0.8, rimC: 4078156, flare: 0.032, skirt: 0.04, grille: [{ x: 0.26, y: [0.18, 0.4], n: 6 }], panels: [{ poly: [[0.34, 0.34], [0.95, 0.34], [0.95, 0.58], [0.39, 0.58]] }], splitter: 0.09, fins: 6, plateY: 0.62, wing: { y: 1.22, z: -2.06, span: 0.94, chord: 0.36, tilt: 0.16, end: 0.2, posts: 0.44, postY: 0.86, sweep: -0.06 }, louvers: [[-1, 0.62, 0.1, 1.105], [-1.15, 0.58, 0.1, 1.06], [-1.3, 0.54, 0.1, 1.01], [-1.45, 0.5, 0.1, 0.965]] }, { id: "helion", name: "Helion V", cls: "super", price: 6500, stats: { vmax: 282 / 3.6, low: 28, pull: 0.92, acc: 12, grip: 1.2, steer: 0.66, mass: 1.05 }, paint: 1, wheel: "turbine", L: 4.6, W: 2.02, clear: 0.1, zf: 1.38, zr: -1.32, rf: 0.35, rr: 0.375, wf: 0.26, wr: 0.34, hw: [[-1, 0.9], [-0.78, 0.98], [-0.57, 1.01], [-0.3, 0.955], [0, 0.9], [0.3, 0.925], [0.6, 0.97], [0.82, 0.93], [1, 0.78]], crest: [[-1, 0.8], [-0.78, 0.875], [-0.57, 0.93], [-0.2, 0.8], [0.08, 0.745], [0.35, 0.82], [0.6, 0.86], [0.8, 0.72], [1, 0.42]], ctr: [[-1, 0.855], [-0.7, 0.87], [-0.3, 0.83], [0.2, 0.74], [0.45, 0.66], [0.7, 0.54], [1, 0.37]], yb: [[-1, 0.38], [-0.86, 0.26], [-0.72, 0.12], [0, 0.115], [0.8, 0.115], [1, 0.14]], tuck: [[-1, 0.02], [-0.57, 0], [-0.3, 0.07], [0, 0.1], [0.3, 0.06], [0.58, 0], [1, 0.02]], cs: [-0.84, 0.52], cw: [[-0.84, 0.26], [-0.5, 0.48], [-0.1, 0.64], [0.2, 0.69], [0.52, 0.6]], ct: [[-0.84, 0.84], [-0.5, 1], [-0.22, 1.09], [0, 1.12], [0.12, 1.085], [0.28, 0.93], [0.52, 0.62]], bowF: 0.4, bowR: 0.1, bowC: 0.44, lipF: 0.22, tumble: 0.74, lower: [[-1, 0.46], [-0.6, 0.34], [-0.1, 0.27], [0.6, 0.23], [1, 0.2]], roof: [{ view: "top", poly: [[0.38, 1], [0.5, 1], [0.59, 0.5], [0.58, 0], [0.5, -0.7], [0.3, -1.7], [0.24, -1.7], [0.43, -0.7], [0.5, 0], [0.5, 0.45]] }], zones: [{ view: "top", poly: [[0.4, 2.12], [0.78, 1.8], [0.9, 1.4], [0.86, 1.38], [0.71, 1.74], [0.4, 2.02]], depth: 0.024 }, { view: "side", poly: [[-0.82, 0.38], [-0.78, 0.78], [-0.3, 0.64], [0.1, 0.44], [-0.5, 0.4]], depth: 0.11 }, { view: "top", poly: [[0.2, 1.28], [0.48, 1.1], [0.52, 1.36], [0.34, 1.7]], depth: 0.035 }], lines: [{ view: "top", pts: [[0.44, 2.07], [0.745, 1.77], [0.87, 1.42]], w: 0.016, slot: "lampF", off: 6e-3 }, { view: "top", pts: [[0.6, 1.915], [0.7, 1.81], [0.63, 1.8]], w: 0.012, slot: "lampF", off: 6e-3 }, { on: "face", view: "front", pts: [[0.06, 0.2], [0.66, 0.26]], w: 0.01, slot: "neon" }, { on: "face", view: "rear", pts: [[-0.82, 0.66], [-0.6, 0.77], [0.6, 0.77], [0.82, 0.66]], w: 0.022, slot: "lampR", single: true }, { on: "face", view: "rear", pts: [[0.82, 0.66], [0.7, 0.56], [0.5, 0.56]], w: 0.012, slot: "lampR" }, { view: "side", pts: [[0.7, 0.22], [0.78, 0.5], [0.66, 0.72]], slot: "seam" }, { view: "side", pts: [[-0.26, 0.28], [-0.14, 0.44]], slot: "seam" }, { view: "side", pts: [[-0.12, 0.6], [-0.2, 0.79]], slot: "seam" }, { view: "top", pts: [[0.62, 1], [0.6, 1.4], [0.36, 2.02]], slot: "seam" }, { view: "side", pts: [[-0.82, 0.19], [0.88, 0.19]], w: 0.012, slot: "neon", off: 8e-3 }], exhaust: [[0.13, 0.5, 0.052], [0.27, 0.5, 0.052]], mirror: [0.6, 0.8, 0.74], edge: 2, edge2: 1.9, rim: 0.8, cal: 13013766, flare: 0.028, skirt: 0.035, grille: [{ x: 0.64, y: [0.17, 0.33], n: 4 }], panels: [{ poly: [[0.38, 0.34], [0.96, 0.34], [0.96, 0.5], [0.43, 0.5]] }], splitter: 0.07, fins: 7, plateY: 0.64, wing: { y: 0.98, z: -2.12, span: 0.86, chord: 0.24, tilt: 0.14, end: 0.07, posts: 0.5, postY: 0.84, sweep: -0.1, gull: -0.03 }, louvers: [[-0.95, 0.5, 0.11, 1.035], [-1.12, 0.45, 0.11, 0.995], [-1.29, 0.4, 0.11, 0.95], [-1.46, 0.35, 0.11, 0.91]] }, { id: "vanta", name: "Vanta LM", cls: "super", price: 11e3, stats: { vmax: 326 / 3.6, low: 31, pull: 0.98, acc: 13.5, grip: 1.35, steer: 0.64, mass: 0.95 }, paint: 2, wheel: "aero", L: 4.86, W: 2.06, clear: 0.085, zf: 1.42, zr: -1.4, rf: 0.35, rr: 0.375, wf: 0.28, wr: 0.36, hw: [[-1, 0.96], [-0.78, 1.01], [-0.58, 1.03], [-0.3, 0.93], [0, 0.84], [0.3, 0.88], [0.58, 1], [0.82, 0.985], [1, 0.86]], crest: [[-1, 0.76], [-0.78, 0.86], [-0.58, 0.905], [-0.25, 0.74], [0.02, 0.66], [0.3, 0.72], [0.58, 0.85], [0.8, 0.73], [1, 0.38]], ctr: [[-1, 0.8], [-0.7, 0.8], [-0.3, 0.76], [0.2, 0.66], [0.45, 0.57], [0.7, 0.44], [1, 0.31]], yb: [[-1, 0.4], [-0.86, 0.28], [-0.7, 0.11], [0, 0.1], [0.8, 0.1], [1, 0.12]], tuck: [[-1, 0.02], [-0.58, 0], [-0.3, 0.1], [0, 0.13], [0.3, 0.09], [0.58, 0], [1, 0.02]], cs: [-0.92, 0.5], cw: [[-0.92, 0.16], [-0.5, 0.36], [-0.1, 0.56], [0.2, 0.63], [0.5, 0.52]], ct: [[-0.92, 0.77], [-0.5, 0.95], [-0.22, 1.04], [0.02, 1.075], [0.14, 1.04], [0.3, 0.86], [0.5, 0.53]], bowF: 0.3, bowR: 0.06, bowC: 0.46, lipF: 0.12, tumble: 0.72, edge2: 2.2, archTrim: false, lower: [[-1, 0.46], [-0.6, 0.36], [-0.15, 0.36], [0.1, 0.34], [0.6, 0.24], [1, 0.18]], zones: [{ view: "top", poly: [[0.62, 2.12], [0.92, 1.92], [0.97, 1.66], [0.9, 1.62], [0.8, 1.82], [0.6, 1.98]], depth: 0.03 }, { view: "side", poly: [[-0.92, 0.42], [-0.88, 0.74], [-0.3, 0.6], [-0.4, 0.42]], depth: 0.12 }, { view: "top", poly: [[0.56, 0.95], [0.8, 0.85], [0.84, 1.16], [0.64, 1.24]], depth: 0.04, minY: 0.45 }, { view: "top", poly: [[0.74, -1.62], [0.9, -1.62], [0.9, -1.56], [0.74, -1.56]], depth: 0.02, fine: true }, { view: "top", poly: [[0.74, -1.5], [0.9, -1.5], [0.9, -1.44], [0.74, -1.44]], depth: 0.02, fine: true }, { view: "top", poly: [[0.74, -1.38], [0.9, -1.38], [0.9, -1.32], [0.74, -1.32]], depth: 0.02, fine: true }], lines: [{ view: "top", pts: [[0.66, 2.04], [0.86, 1.88], [0.93, 1.68]], w: 0.012, slot: "lampF", off: 6e-3 }, { view: "top", pts: [[0.7, 1.95], [0.74, 1.92]], w: 0.055, slot: "lampF", off: 5e-3 }, { view: "top", pts: [[0.78, 1.89], [0.82, 1.85]], w: 0.055, slot: "lampF", off: 5e-3 }, { on: "face", view: "front", pts: [[-0.7, 0.22], [0.7, 0.22]], w: 8e-3, slot: "neon", single: true }, { on: "face", view: "rear", pts: [[0.62, 0.72], [0.88, 0.7], [0.88, 0.52], [0.62, 0.54], [0.62, 0.72]], w: 0.016, slot: "lampR" }, { on: "face", view: "rear", pts: [[0, 0.7], [0.5, 0.7]], w: 6e-3, slot: "lampR" }, { view: "side", pts: [[0.62, 0.3], [0.66, 0.6]], slot: "seam" }, { view: "top", pts: [[0.5, 1.05], [0.52, 1.5], [0.4, 2.1]], slot: "seam" }, { view: "side", pts: [[-0.88, 0.17], [0.92, 0.17]], w: 0.012, slot: "neon", off: 8e-3 }, { on: "glass", view: "top", pts: [[0.3, 0.95], [0.46, 0.4], [0.46, -0.2], [0.3, -1.3], [0.12, -2.1]], w: 0.012, slot: "neon", off: 6e-3, fine: true }], exhaust: [[0, 0.56, 0.085]], mirror: [0.56, 0.74, 0.7], rim: 0.8, rimC: 3551806, flare: 0.03, skirt: 0.05, grille: [{ x: 0.74, y: [0.15, 0.3], n: 3, v: 7 }], panels: [{ poly: [[0.28, 0.36], [1, 0.36], [1, 0.47], [0.33, 0.47]] }], splitter: 0.1, fins: 7, plateY: 0.44, plateZ: 0.02, fin: [-2.36, -0.5, 0.9, 0.22], wing: { y: 1.1, z: -2.3, span: 1, chord: 0.32, tilt: 0.12, end: 0.34, posts: 0, sweep: 0, light: true } }, { id: "zero", name: "Zero", cls: "super", price: 18e3, stats: { vmax: 370 / 3.6, low: 34, pull: 1, acc: 15.5, grip: 1.45, steer: 0.7, mass: 0.9 }, paint: 9, wheel: "halo", L: 4.74, W: 2.08, clear: 0.085, zf: 1.44, zr: -1.38, rf: 0.355, rr: 0.375, wf: 0.27, wr: 0.35, hw: [[-1, 0.86], [-0.78, 1], [-0.58, 1.04], [-0.28, 0.9], [0, 0.8], [0.3, 0.87], [0.6, 1], [0.82, 0.95], [1, 0.72]], crest: [[-1, 0.86], [-0.8, 0.93], [-0.58, 0.945], [-0.25, 0.76], [0.02, 0.66], [0.32, 0.76], [0.6, 0.875], [0.8, 0.71], [1, 0.36]], ctr: [[-1, 0.72], [-0.75, 0.74], [-0.35, 0.74], [0.2, 0.64], [0.45, 0.54], [0.7, 0.42], [1, 0.3]], yb: [[-1, 0.42], [-0.86, 0.3], [-0.7, 0.115], [0, 0.1], [0.8, 0.1], [1, 0.12]], tuck: [[-1, 0.03], [-0.58, 0], [-0.3, 0.12], [0, 0.16], [0.3, 0.1], [0.6, 0], [1, 0.03]], cs: [-0.9, 0.62], cw: [[-0.9, 0.14], [-0.5, 0.36], [-0.05, 0.56], [0.22, 0.6], [0.62, 0.42]], ct: [[-0.9, 0.71], [-0.5, 0.93], [-0.15, 1.05], [0.06, 1.06], [0.22, 0.98], [0.42, 0.74], [0.62, 0.44]], bowF: 0.52, bowR: 0.22, bowC: 0.4, lipF: 0.18, tumble: 0.7, edge: 2.2, edge2: 2.4, archTrim: false, lower: [[-1, 0.5], [-0.6, 0.4], [-0.15, 0.4], [0.1, 0.36], [0.6, 0.26], [1, 0.17]], zones: [{ view: "top", poly: [[0.3, 2.22], [0.72, 1.92], [0.93, 1.46], [0.89, 1.44], [0.66, 1.85], [0.3, 2.12]], depth: 0.02 }, { view: "side", poly: [[-0.92, 0.44], [-0.9, 0.82], [-0.45, 0.68], [0.2, 0.46], [-0.5, 0.44]], depth: 0.15 }, { view: "top", poly: [[0.42, 0.98], [0.62, 0.86], [0.7, 1.3], [0.56, 1.62], [0.46, 1.5]], depth: 0.06, minY: 0.35 }], lines: [{ view: "top", pts: [[0.34, 2.165], [0.69, 1.885], [0.9, 1.48]], w: 0.014, slot: "lampF", off: 6e-3 }, { on: "face", view: "front", pts: [[-0.5, 0.2], [0.5, 0.2]], w: 8e-3, slot: "neon", single: true }, { view: "top", pts: [[0, 1.55], [0, 2.3]], w: 0.012, slot: "neon", single: true, off: 5e-3 }, { on: "face", view: "rear", pts: [[0, 0.6], [0.52, 0.66], [0.8, 0.8], [0.76, 0.62], [0.52, 0.54], [0, 0.52]], w: 0.014, slot: "lampR" }, { view: "side", pts: [[0.7, 0.28], [0.74, 0.6]], slot: "seam" }, { view: "top", pts: [[0.36, 1.45], [0.36, 1.8], [0.28, 2.16]], slot: "seam" }, { view: "side", pts: [[-0.86, 0.17], [0.94, 0.17]], w: 0.014, slot: "neon", off: 8e-3 }, { on: "glass", view: "top", pts: [[0.2, 1.2], [0.4, 0.6], [0.42, 0.1], [0.3, -0.8], [0.12, -1.9]], w: 0.014, slot: "neon", off: 6e-3, fine: true }, { view: "side", pts: [[-2.1, 0.9], [-1.4, 0.92], [-0.95, 0.86]], w: 0.01, slot: "neon", off: 6e-3, fine: true }], exhaust: [[0.18, 0.5, 0.06]], mirror: [0.72, 0.72, 0.68], rim: 0.81, rimC: 5593956, cal: 13985302, flare: 0.03, skirt: 0.04, grille: [{ x: 0.52, y: [0.14, 0.28], n: 3 }], panels: [{ poly: [[0.3, 0.36], [0.92, 0.36], [0.92, 0.47], [0.35, 0.47]] }], splitter: 0.08, fins: 9, plateY: 0.6, plateZ: 0.03, belt: 0.72, fin: [-2.2, -0.4, 0.88, 0.14], wing: { y: 1, z: -2.14, span: 0.9, chord: 0.26, tilt: 0.14, end: 0.1, posts: 0, sweep: -0.22, gull: 0.1, light: true } }, ...CARS], Xn = [{ id: "ember", color: 14693386, metal: 0.12, rough: 0.36 }, { id: "acid", color: 10800144, metal: 0.1, rough: 0.36 }, { id: "ghost", color: 13883354, metal: 0.08, rough: 0.34 }, { id: "abyss", color: 671322, metal: 0.38, rough: 0.34 }, { id: "crimson", color: 10553621, metal: 0.28, rough: 0.34 }, { id: "cyan", color: 35244, metal: 0.3, rough: 0.34 }, { id: "gold", color: 12880936, metal: 0.58, rough: 0.34 }, { id: "stealth", color: 1382426, metal: 0.4, rough: 0.62, coat: 0.12, price: 600 }, { id: "chrome", color: 14212064, metal: 1, rough: 0.09, price: 1500 }, { id: "prism", color: 2568509, metal: 0.78, rough: 0.26, irid: 1, price: 2200 }], Lo = [13172526, 3532543, 16731418, 16777215, 16723566, 4029439], Do = (n) => mr.find((e) => e.id === n) || mr[0];
var Ym = /* @__PURE__ */ new Map();
function xv(n) {
  let e = Ym.get(n.id);
  if (e) return e;
  let t = jc(n, true);
  e = { body: {} };
  for (let o in t) e.body[o] = zt(t[o]);
  return Ym.set(n.id, e), e;
}
var vv = null, _v = null;
function Km(n, e = 128, t = 256) {
  let i = document.createElement("canvas");
  i.width = e, i.height = t;
  let r = i.getContext("2d"), s = r.createImageData(e, t);
  for (let o = 0; o < t; o++) for (let a = 0; a < e; a++) {
    let l = Math.abs((a + 0.5) / e - 0.5) * 2, c = Math.abs((o + 0.5) / t - 0.5) * 2, h = n(l, c), f = (o * e + a) * 4;
    s.data[f] = s.data[f + 1] = s.data[f + 2] = 255, s.data[f + 3] = ht(h, 0, 1) * 255;
  }
  return r.putImageData(s, 0, 0), new Vi(i);
}
var Zm = (n, e, t, i, r) => {
  let s = Math.max(n - t, 0), o = Math.max(e - i, 0);
  return Math.hypot(s, o) / r;
}, ih = () => vv ||= Km((n, e) => Math.pow(ht(1 - Zm(n, e, 0.42, 0.6, 0.56), 0, 1), 2.4)), Ul = () => _v ||= Km((n, e) => Math.pow(ht(1 - Zm(n, e, 0.55, 0.68, 0.42), 0, 1), 1.5) * 0.92), sn = (n) => new Ri(n), gs = { black: sn({ color: 329223, roughness: 0.22, metalness: 0.1, side: Pt }), carbon: sn({ color: 855824, roughness: 0.42, metalness: 0.25, side: Pt }), well: new ct({ color: 65793, side: Pt }), glass: sn({ color: 4410191, roughness: 0.03, metalness: 1, envMapIntensity: 1.15 }), metal: sn({ color: 9410459, roughness: 0.25, metalness: 1, side: Pt }), tire: sn({ color: 723724, roughness: 0.86, metalness: 0 }), disc: sn({ color: 7896966, roughness: 0.32, metalness: 1, side: Pt }), seam: sn({ color: 131843, roughness: 0.7, metalness: 0 }), trim: sn({ color: 3817792, roughness: 0.38, metalness: 0.85, side: Pt }) }, Mv = () => new os({ color: 16777215, metalness: 0.4, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.035, iridescenceIOR: 1.9, iridescenceThicknessMinimum: 260, iridescenceThicknessMaximum: 260 });
function yv(n, e) {
  n.color.set(e.color), n.metalness = e.metal, n.roughness = e.rough, n.clearcoat = e.coat ?? 1, n.iridescence = e.irid ?? 0, n.needsUpdate = true;
}
var Il = class {
  constructor(e, near = false, wh = null) {
    let pu = near ? live.u : still.u;
    this.own = near ? { glass: shine(gs.glass.clone(), pu), black: shine(gs.black.clone(), pu) } : {};
    this.spec = e, this.root = new At(), this.body = new At(), this.root.add(this.body), this.paint = shine(Mv(), pu, true), this.neon = new ct({ color: 16777215 }), this.lampF = new ct({ color: 16777215 }), this.lampR = new ct({ color: 16711680 }), this.thrust = new ct({ color: 0 });
    let t = { ...gs, ...this.own, paint: this.paint, neon: this.neon, lampF: this.lampF, lampR: this.lampR, thrust: this.thrust }, i = xv(e);
    for (let o in i.body) {
      let a = new Fe(i.body[o], t[o]);
      a.castShadow = o === "paint" || o === "carbon" || o === "glass", a.receiveShadow = o === "paint" || o === "carbon", this.body.add(a);
    }
    this.near = near, this.wheels = [], this.keys = [], this.wear(wh);
    this.glow = new Fe(new Mt(e.W * 1.9, e.L * 1.42), new ct({ map: ih(), transparent: true, depthWrite: false, blending: oi, opacity: 0.13 })), this.glow.rotation.x = -Math.PI / 2, this.glow.position.y = 0.022, this.glow.layers.set(1), this.glow.renderOrder = 4, this.blob = new Fe(new Mt(e.W * 1.32, e.L * 1.2), new ct({ map: Ul(), color: 0, transparent: true, depthWrite: false })), this.blob.rotation.x = -Math.PI / 2, this.blob.position.y = 0.014, this.blob.layers.set(1), this.blob.renderOrder = 3, this.root.add(this.glow, this.blob), this.plateCanvas = document.createElement("canvas"), this.plateCanvas.width = 512, this.plateCanvas.height = 116, this.plateTex = new Vi(this.plateCanvas), this.plateTex.colorSpace = kt, this.plateTex.anisotropy = 8;
    let s = new Fe(new Mt(0.46, 0.104), new ct({ map: this.plateTex, color: new ve(0.62, 0.64, 0.66) }));
    s.position.set(0, e.plateY, -e.L / 2 + 0.018 + (e.plateZ || 0)), s.rotation.y = Math.PI, this.body.add(s), this.heads = new At(), this.spot = new So(15135999, 0, 34, 0.62, 0.75, 1.6), this.spot.position.set(0, 0.7, e.L / 2 - 0.5), this.spot.target.position.set(0, -0.6, e.L / 2 + 9), this.root.add(this.spot, this.spot.target), near && (this.under = new So(16777215, 0, 11, 1.44, 1, 1.15), this.under.position.set(0, 0.52, 0), this.under.target.position.set(0, 0, 0), this.under.visible = false, this.root.add(this.under, this.under.target)), this.brake = 0, this.boost = 0, this.roll = 0, this.pitch = 0, this.vr = 0, this.vp = 0, this.spinA = 0, this.on = 1, this.setPaint(Xn[e.paint]), this.setNeon(16777215), this.setPlate("VLT-2099"), this.lights(0, 0);
  }
  wear(w) {
    let e = this.spec, t = lookOf(e, w), i = this.near ? "n" : "f", old = this.keys, spin = this.wheels.map((s) => s.spin.rotation.x), keys = this.keys = [], got = (s, o) => (keys.push(s), take(s, o));
    for (let s of this.wheels) s.steer.removeFromParent();
    this.wheels.length = 0;
    this.rim = got(["rim", t.c, t.m, t.r, i].join(), () => shine(sn({ color: t.c, roughness: t.r, metalness: t.m, side: Pt }), this.near ? live.u : still.u)), this.caliper = got("cal," + t.cal, () => sn({ color: t.cal, roughness: 0.38, metalness: 0.15 }));
    let wall = t.side === "neon" ? this.neon : t.side === "plain" ? null : got("wall," + t.side, () => wallMat(t.side));
    for (let [s, o, a] of [[e.zf, e.rf, e.wf], [e.zr, e.rr, e.wr]]) {
      let l = got(["set", o, a, t.rim, t.k.toFixed(3), t.side].join(), () => wheelSet(o, a, t));
      for (let c of [0, 1]) {
        let h = l[c], f = new At(), u = new At(), p = (e.W / 2 - a / 2 - 0.025) * (c ? -1 : 1), g = (x, d, m, _) => {
          let M = new Fe(d, m);
          M.castShadow = !!_, x.add(M);
        };
        f.position.set(p, o, s), u.rotation.x = spin[this.wheels.length] || 0, g(u, h.tire, gs.tire, true), g(u, h.rim, this.rim), g(u, h.neon, this.neon), g(u, h.disc, gs.disc), h.wall && g(u, h.wall, wall), g(f, h.caliper, this.caliper), f.add(u), this.root.add(f), this.wheels.push({ steer: f, spin: u, r: o, front: s === e.zf, y: o, x: p, z: s });
      }
    }
    old.forEach(drop);
  }
  setPaint(e) {
    yv(this.paint, e);
  }
  setNeon(e) {
    this.neonC = new ve(e), this.shade();
  }
  hue(e) {
    this.neonC.setHSL(e, 1, 0.55), this.shade();
  }
  shade() {
    this.neon.color.copy(this.neonC).multiplyScalar(1.5 / (0.75 + this.neonC.r * 0.2126 + this.neonC.g * 0.7152 + this.neonC.b * 0.0722)), this.glow.material.color.copy(this.neonC), this.under?.color.copy(this.neonC);
  }
  setPlate(e) {
    let t = this.plateCanvas.getContext("2d");
    plateDraw(t, e), this.plateTex.needsUpdate = true;
  }
  lights(e, t) {
    this.lampF.color.setRGB(2.5, 2.7, 2.85).multiplyScalar(this.on);
    let i = 0.95 + e * 3.4;
    this.lampR.color.setRGB(i, i * 0.035, i * 0.02), this.thrust.color.setRGB(0.04 + t * 1.4, 0.05 + t * 2.8, 0.06 + t * 4.6);
  }
  update(e, t) {
    this.brake = Qt(this.brake, t.brake ? 1 : 0, 18, e), this.boost = Qt(this.boost, t.boost || 0, 10, e), this.lights(this.brake, this.boost);
    let i = ht(t.lat * 58e-4, -0.06, 0.06), r = ht(-t.lon * 42e-4, -0.034, 0.04), s = Math.abs(t.v || 0);
    t.kick && (this.vp += t.kick * 0.32), this.hv = (this.hv || 0) + ((-Math.min(0.03, s * s * 3e-6) - Math.abs(t.lon) * 9e-4 - (this.hy || 0)) * 150 - (this.hv || 0) * 11) * e, this.hy = ht((this.hy || 0) + this.hv * e, -0.05, 0.03), this.bt = (this.bt || 0) + s * e;
    this.vr += ((i - this.roll) * 130 - this.vr * 13) * e, this.vp += ((r - this.pitch) * 130 - this.vp * 12) * e, this.roll += this.vr * e, this.pitch += this.vp * e, this.pose(t.h, Math.abs(this.roll) * -0.12 + this.hy + (Math.sin(this.bt * 0.9) + Math.sin(this.bt * 0.37 + 1)) * Math.min(25e-4, s * 4e-5));
    let y = t.y || 0;
    this.glow.position.y = 0.022 - y, this.blob.position.y = 0.014 - y, this.blob.material.opacity = 1 / (1 + y * 0.6);
    for (let s of this.wheels) s.front && (s.steer.rotation.y = ht(t.steer * 0.72, -LOCK, LOCK)), !s.front && t.hand || (s.spin.rotation.x += t.v / s.r * e);
  }
  pose(e, t) {
    let i = this.spec, r = 0, s = 0, o = 0, a = -1;
    if (e) {
      let p = (e[0] + e[1]) / 2, g = (e[2] + e[3]) / 2;
      r = (g - p) / (i.zf - i.zr), s = (e[0] + e[2] - e[1] - e[3]) / 4 / this.wheels[2].x, o = (p + g) / 2 + (i.zf + i.zr) / 2 * r, a = 0.035 - i.clear + Math.abs(s) * i.W / 2 + Math.abs(r) * i.L / 2;
    }
    let l = this.pitch + r, c = this.roll + s, h = Math.max(t + o, a, Math.abs(c) * i.W / 2 + Math.max(l * i.zf, l * i.zr) - DROP), f = i.rf - Math.max(0, o);
    this.body.rotation.set(l, 0, c), this.body.position.set(f * c, h, -f * l);
    for (let u of this.wheels) u.steer.position.y = u.r + Math.max(0, h + u.x * c - u.z * l - LIFT);
  }
  dispose() {
    for (let e of [...Object.values(this.own), this.paint, this.neon, this.lampF, this.lampR, this.thrust, this.glow.material, this.blob.material]) e.dispose();
    this.keys.forEach(drop), this.keys = [], this.plateTex.dispose(), this.spot.dispose(), this.under?.dispose(), this.glow.geometry.dispose(), this.blob.geometry.dispose();
  }
}, Nl = /* @__PURE__ */ new Map();
function Sv(n, split = false) {
  let key = n.id + (split ? "-w" : ""), e = Nl.get(key);
  if (e) return e;
  let t = jc(n, false), i = Ke(), r = Ke(), s = Ke(), o = [];
  for (let c of ["black", "carbon", "well", "seam", "trim"]) t[c] && fe(i, t[c]);
  t.metal && fe(r, t.metal);
  let a = (c, h, f, u) => {
    fe(s, c);
    for (let p = 0; p < c.pos.length / 3; p++) o.push(h, f, u);
  };
  t.lampF && a(t.lampF, 0.75, 0.9, 1), t.lampR && a(t.lampR, 0.95, 0.03, 0.02);
  let wheel = null;
  if (split) {
    let c = Ll(n.rf, n.wf, n.wheel, false, n.rim), h = Ke(), f = [];
    for (let [u, p, g, x] of [[c.tire, 0.012, 0.012, 0.013], [c.dark, 0.012, 0.012, 0.013], [c.rim, 0.24, 0.255, 0.27]]) {
      fe(h, u);
      for (let d = 0; d < u.pos.length / 3; d++) f.push(p, g, x);
    }
    wheel = zt(h), wheel.setAttribute("color", new ke(f, 3));
  } else for (let [c, h, f] of [[n.zf, n.rf, n.wf], [n.zr, n.rr, n.wr]]) {
    let u = Ll(h, f, n.wheel, false, n.rim), p = Dl(u), g = n.W / 2 - f / 2 - 0.025;
    for (let [x, d] of [[u, 1], [p, -1]]) {
      let m = new Pe().makeTranslation(g * d, h, c);
      fe(i, Po(x.tire, m)), fe(i, Po(x.dark, m)), fe(r, Po(x.rim, m));
    }
  }
  let l = zt(s);
  return l.setAttribute("color", new ke(o, 3)), e = { paint: zt(t.paint), dark: zt(i), glass: zt(t.glass), rim: zt(r), em: l }, wheel && (e.wheel = wheel), Nl.set(key, e), e;
}
var Io = { dark: sn({ color: 723981, roughness: 0.5, metalness: 0.15, side: Pt }), rim: sn({ color: 8226442, roughness: 0.28, metalness: 1, side: Pt }), em: new ct({ vertexColors: true }), wheel: sn({ vertexColors: true, roughness: 0.28, metalness: 1, side: Pt }) }, nh = new os({ color: 16777215, metalness: 0.45, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05 }), Fl = new ct({ color: 0, transparent: true, depthWrite: false });
for (let n of [nh, gs.glass, Io.rim, Io.wheel]) shine(n, still.u);
var wheelShine = Io.wheel.onBeforeCompile;
Io.wheel.onBeforeCompile = (n) => {
  wheelShine(n), n.fragmentShader = n.fragmentShader.replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\nfloat rk=step(.1,vColor.r);metalnessFactor*=rk;roughnessFactor=mix(.7,roughnessFactor,rk);");
}, Io.wheel.customProgramCacheKey = () => "wheel";
function Jm(n, e) {
  let t = new At(), i = /* @__PURE__ */ new Map();
  for (let l of n) i.has(l.type) || i.set(l.type, []), i.get(l.type).push(l);
  let r = new Pe(), s = new ve();
  for (let [l, c] of i) {
    let h = Sv(e[l]);
    for (let [f, u] of [["paint", nh], ["dark", Io.dark], ["glass", gs.glass], ["rim", Io.rim], ["em", Io.em]]) {
      let p = new Ui(h[f], u, c.length);
      c.forEach((g, x) => {
        p.setMatrixAt(x, r.makeRotationY(g.r).setPosition(g.x, 0, g.z)), f === "paint" && p.setColorAt(x, s.set(g.color));
      }), p.castShadow = f === "paint" || f === "dark", p.receiveShadow = f === "paint", p.computeBoundingSphere(), t.add(p);
    }
  }
  Fl.map ||= Ul();
  let o = new Mt(1, 1).rotateX(-Math.PI / 2), a = new Ui(o, Fl, Math.max(1, n.length));
  return a.count = n.length, n.forEach((l, c) => {
    let h = e[l.type];
    r.makeRotationY(l.r).scale(new C(h.W * 1.32, 1, h.L * 1.2)).setPosition(l.x, 0.014, l.z), a.setMatrixAt(c, r);
  }), a.layers.set(1), a.renderOrder = 3, a.computeBoundingSphere(), t.add(a), t;
}
var bv = `attribute float aSeed;varying vec3 vW,vN,vL;flat varying float vS;flat varying vec3 vSc;
void main(){vS=aSeed;vL=position;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vW=w.xyz;
vSc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
vN=normalize(mat3(instanceMatrix)*(normal/(vSc*vSc)));gl_Position=projectionMatrix*viewMatrix*w;}`, Ev = `varying vec3 vW,vN,vL;flat varying float vS;flat varying vec3 vSc;
uniform vec3 fogC,sun,sunC,amb,body,winA,winB,neonA,neonB;uniform float fogK,lit,haze,time;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){
vec3 N=normalize(vN);vec3 V=normalize(cameraPosition-vW);
bool top=abs(vN.y)>.5;
vec2 l=abs(vL.x)>.499?vec2(vL.z*vSc.z,vL.y*vSc.y):vec2(vL.x*vSc.x,vL.y*vSc.y);
vec2 cs=mix(vec2(1.5,3.1),vec2(3.2,3.4),step(.5,fract(vS*7.3)));
vec2 g=l/cs;vec2 id=floor(g);vec2 f=fract(g);vec2 fw=fwidth(g);
float w=smoothstep(.08-fw.x,.08+fw.x,f.x)*smoothstep(.92+fw.x,.92-fw.x,f.x)*smoothstep(.22-fw.y,.22+fw.y,f.y)*smoothstep(.86+fw.y,.86-fw.y,f.y);
float blur=clamp(max(fw.x,fw.y)*1.4-.3,0.,1.);w=mix(w,.5,blur);
float r=h(id+vS*91.);float fl=h(vec2(id.y,vS*13.));
float on=step(1.-lit*(.35+fl*1.1),r);on=mix(on,lit*.8,blur);
vec3 wc=mix(winA,winB,step(.62,h(id.yy+vS*3.)));
float dif=max(dot(N,sun),0.);float fr=pow(1.-max(dot(N,V),0.),3.);
vec3 c=body*(amb+sunC*dif)*(.7+.5*h(vec2(vS,2.)));
vec3 gl=mix(body*.35*(amb+sunC*dif*.6),fogC*1.1,.18+.7*fr);
if(!top){c=mix(c,gl,w);c+=wc*on*w*(.12+.62*h(id*1.7+vS)*h(id*2.3+vS*5.));
float ed=min(vSc.x>vSc.z?1.:1.,1.);vec2 le=vec2(abs(vL.x)>.499?vL.z:vL.x,vL.y);
float k=fract(vS*17.7);
float strip=k<.24?1.-smoothstep(.006,.012+fwidth(le.x),abs(abs(le.x)-.485)):k<.34?1.-smoothstep(.012,.02+fwidth(le.x),abs(le.x)):0.;
float crown=k>.34&&k<.6?smoothstep(.985,.99,le.y+.5)+0.:0.;
c+=mix(neonA,neonB,step(.5,fract(vS*31.)))*(strip+crown);}
float d=length(cameraPosition-vW);
float fg=1.-exp(-d*fogK);fg=max(fg,smoothstep(haze+26.,haze-34.,vW.y));
c=mix(c,fogC,clamp(fg,0.,1.));
gl_FragColor=vec4(c,1.);}`, wv = { neon: { n: 300, body: [0.05, 0.062, 0.066], amb: [0.45, 0.6, 0.62], sunC: [0.12, 0.15, 0.16], winA: [2.2, 1.35, 0.62], winB: [0.75, 1.5, 1.7], neonA: [0.2, 2.4, 2.7], neonB: [3.2, 1, 0.2], fog: [0.052, 0.088, 0.092], k: 42e-4, lit: 0.42, haze: -48, rMin: 34, rMax: 330, hMin: -4, hMax: 92 }, sky: { n: 90, body: [0.42, 0.4, 0.4], amb: [0.42, 0.46, 0.58], sunC: [2.1, 1.2, 0.72], winA: [1.2, 0.8, 0.45], winB: [0.4, 0.6, 0.7], neonA: [0.2, 1.6, 1.4], neonB: [2.4, 0.8, 0.3], fog: [0.95, 0.52, 0.33], k: 26e-4, lit: 0.06, haze: -20, rMin: 60, rMax: 420, hMin: -14, hMax: 70 } };
wv.day = { ...wv.sky, n: 150, body: [0.46, 0.47, 0.49], amb: [0.42, 0.5, 0.62], sunC: [1.6, 1.42, 1.15], fog: [0.60, 0.70, 0.82], winA: [0.6, 0.55, 0.45], winB: [0.4, 0.55, 0.7], neonA: [0, 0, 0], neonB: [0, 0, 0], k: 24e-4, lit: 0.03, hMax: 110 };
function Qm(n, e, t, i, k) {
  let r = new At(), s = wv[n.far || n.id], o = ps(4711);
  if (s) {
    let a = [], l = Math.hypot(e, t) / 2;
    let far = k ? 1650 : s.rMax, max = k ? s.n * 4.2 : s.n;
    for (let x = 0; x < max * 4 && a.length < max; x++) {
      let d = o() * Math.PI * 2, m = Math.pow(o(), 0.72), _ = l * 0.8 + s.rMin * 0.6 + m * (far - s.rMin), M = Math.sin(d) * _, y = Math.cos(d) * _, T = 9 + o() * 17, S = 9 + o() * 17;
      if (Math.abs(M) < e / 2 + T / 2 + 14 && Math.abs(y) < t / 2 + S / 2 + 14 || k && !clearOf(M, y, Math.max(T, S) * 0.75 + 5) || a.some((P) => Math.abs(P.x - M) < (P.w + T) * 0.5 && Math.abs(P.z - y) < (P.d + S) * 0.5)) continue;
      let v = Math.max(0, 1 - m * 2.4), E = s.hMin + (s.hMax - s.hMin) * Math.pow(o(), 1.7) * (0.35 + m * 0.9) - v * 8;
      a.push({ x: M, z: y, w: T, d: S, top: E });
    }
    let c = [];
    for (let x of a) {
      let d = o();
      c.push([x.x, x.z, x.w, x.d, -130, x.top, d]), o() < 0.55 && c.push([x.x + (o() - 0.5) * x.w * 0.2, x.z, x.w * 0.62, x.d * 0.62, x.top, x.top + 5 + o() * 16, d + 0.01]), o() < 0.35 && c.push([x.x, x.z, 0.5, 0.5, x.top, x.top + 14 + o() * 12, 0.7]);
    }
    let h = new ei(1, 1, 1);
    h.setAttribute("aSeed", new un(new Float32Array(c.map((x) => x[6])), 1));
    let f = (x) => ({ value: new C(...x) }), u = new yt({ vertexShader: bv, fragmentShader: Ev, uniforms: { fogC: f(s.fog), sun: { value: new C(...n.sun).normalize() }, sunC: f(s.sunC), amb: f(s.amb), body: f(s.body), winA: f(s.winA), winB: f(s.winB), neonA: f(s.neonA), neonB: f(s.neonB), fogK: { value: s.k * (k ? 0.5 : 1) }, lit: { value: s.lit }, haze: { value: s.haze }, time: i } }), p = new Ui(h, u, c.length), g = new Pe();
    c.forEach((x, d) => p.setMatrixAt(d, g.makeScale(x[2], x[5] - x[4], x[3]).setPosition(x[0], (x[4] + x[5]) / 2, x[1]))), p.frustumCulled = false, r.add(p), r.userData.city = p, r.userData.all = c.length, r.add(r.userData.air = $m(n, e, t, i, o, k));
  }
  if (n.id === "orbit") {
    let a = Tv(e, t, o);
    k && (a.position.y = -16), r.add(a, r.userData.air = $m(n, e, t, i, o, k));
  }
  return r;
}
function $m(n, e, t, i, r, k) {
  let s = n.id === "neon" ? 340 : 90, o = new ei(0.55, 0.22, 1.9), a = new Float32Array(s * 4), l = new Float32Array(s * 4), c = 12;
  for (let g = 0; g < s; g++) {
    let x = g % c, d = x & 1, m = x & 2 ? 1 : -1, _ = (d ? t : e) / 2 + 22 + (x >> 2) * 24 + (r() - 0.5) * 2.4;
    a.set([d ? 0 : _ * m, (k ? 7 : -9) + (x >> 2) * 9 + x % 3 * 5 + (r() - 0.5) * 0.6, d ? _ * m : 0, r()], g * 4), l.set([d ? 1 : 0, x % 4 < 2 ? 1 : -1, 14 + r() * 9, r()], g * 4);
  }
  o.setAttribute("aA", new un(a, 4)), o.setAttribute("aB", new un(l, 4));
  let h = n.id === "sky" ? 0.35 : 1, f = new yt({ uniforms: { time: i, day: { value: h } }, vertexShader: `attribute vec4 aA,aB;uniform float time;varying vec3 vN;varying float vF;varying float vZ;
void main(){float L=520.;float t=fract(time*aB.z/L+aA.w)*L-L*.5;vec3 p=position;float dir=aB.y;vZ=p.z;vN=normal;
p.z*=dir;vec3 o=aA.xyz;if(aB.x>.5){p=p.zyx;o.x+=t*dir;}else o.z+=t*dir;
vF=smoothstep(L*.5,L*.36,abs(t));gl_Position=projectionMatrix*viewMatrix*vec4(p*vec3(1.6)+o,1.);}`, fragmentShader: `varying vec3 vN;varying float vF;varying float vZ;uniform float day;
void main(){vec3 c=vec3(.03,.035,.04);if(vN.z>.5)c=vec3(5.,5.6,6.2);if(vN.z<-.5)c=vec3(6.,.35,.12);
if(abs(vN.x)>.5||abs(vN.y)>.5)c+=vZ>.6?vec3(1.6,1.8,2.):vZ<-.6?vec3(2.,.1,.04):vec3(0.);
gl_FragColor=vec4(c*vF*day+vec3(.02)*day,1.);}` }), u = new Ui(o, f, s), p = new Pe();
  for (let g = 0; g < s; g++) u.setMatrixAt(g, p);
  return u.frustumCulled = false, u;
}
function Tv(n, e, t) {
  let i = new At(), r = Ke(), s = Ke(), o = Ke(), a = Math.max(n, e) / 2 + 46, l = 72;
  for (let f = 0; f < l; f++) {
    let u = f / l * Math.PI * 2, p = Math.PI * 2 * a / l, g = Math.sin(u) * a, x = Math.cos(u) * a, d = f % 6 === 0 ? 1.35 : 1;
    fe(r, Xe(p * 0.97, 5 * d, 6 * d, me(g, 0, x, 0, u))), f % 2 === 0 && fe(s, Xe(p * 0.6, 0.22, 0.1, me(Math.sin(u) * (a - 3.05 * d), 0.9, Math.cos(u) * (a - 3.05 * d), 0, u))), f % 6 === 3 && fe(s, Xe(p * 0.2, 2.2, 0.1, me(Math.sin(u) * (a - 3.05), -0.6, Math.cos(u) * (a - 3.05), 0, u)));
  }
  for (let f = 0; f < 4; f++) {
    let u = f / 4 * Math.PI * 2 + Math.PI / 4, p = Math.hypot(n, e) / 2 - 2, g = a - p;
    fe(r, Xe(2.4, 1.6, g, me(Math.sin(u) * (p + g / 2), -3.4, Math.cos(u) * (p + g / 2), 0, u)));
  }
  let c = new Pe().makeRotationZ(0.42).multiply(new Pe().makeRotationX(0.3)).setPosition(-30, 26, 20);
  fe(r, gt(new tn(a * 1.8, 5, 12, 120), c.clone().multiply(new Pe().makeRotationX(Math.PI / 2)))), fe(s, gt(new tn(a * 1.8 - 5, 0.3, 4, 120), c.clone().multiply(new Pe().makeRotationX(Math.PI / 2))));
  for (let f of [-1, 1]) {
    for (let u = 0; u < 5; u++) fe(o, Xe(16, 0.25, 30, me(f * (a + 14 + u * 18), 6 + u * 1.5, -20 + u * 8, 0.25, 0, f * 0.18)));
    fe(r, Xe(96, 0.9, 0.9, me(f * (a + 48), 8.4, -6, 0, f * 0.42, f * 0.08)));
  }
  let h = (f) => new Ri(f);
  return i.add(new Fe(zt(r), h({ color: 10397354, roughness: 0.55, metalness: 0.35 })), new Fe(zt(o), h({ color: 729920, roughness: 0.2, metalness: 0.75 })), new Fe(zt(s), new ct({ color: new ve(1.6, 2.6, 3.6) }))), i;
}
var gr = (n) => new Ri(n), rh = (n, e) => new ve(n).multiplyScalar(e), Av = { neon: { wall: { color: 2304299, roughness: 0.5, metalness: 0.3 }, cap: 1053460 }, sky: { wall: { color: 13223615, roughness: 0.45, metalness: 0.05 }, cap: 2764593 }, vault: { wall: { color: 3817795, roughness: 0.55, metalness: 0.2 }, cap: 1316890 }, orbit: { wall: { color: 11120819, roughness: 0.4, metalness: 0.4 }, cap: 1843235 } };
function Rv(n, e, t, i, p) {
  let r = document.createElement("canvas");
  r.width = 1024, r.height = 512;
  let s = r.getContext("2d");
  s.fillStyle = t, s.fillRect(0, 0, 1024, 512), s.fillStyle = i, s.textBaseline = "alphabetic";
  let x = 64;
  if (p) s.drawImage(signCanvas(320, "#ffffff", null), 64, 96), x = 440;
  s.fontStretch = "expanded", s.font = "700 170px Saira, sans-serif", s.fillText(n, x, 290, 960 - x), s.font = "500 58px Saira, sans-serif", s.fillText(e, x + 6, 388, 954 - x);
  let a = new Vi(r);
  return a.colorSpace = kt, a.anisotropy = 8, a;
}
var Ol = class {
  constructor(e, t, i, r, s, o) {
    this.group = new At(), this.time = s, this.disposables = [];
    let l = this.group, { W: c, H: h } = t, f = Av[i.id], u = 3.4, city = t.boxes.some((H) => H.h);
    let wet = { wet: { neon: 1, sky: 0.72, orbit: 0.1 }[i.id], acc: { neon: [0.3, 3, 3.4], sky: [1.5, 1.1, 0.7], orbit: [0.9, 2, 3.4] }[i.id], rain: i.rain, reflect: i.reflect, env: { sky: 0.62, neon: 0.2, vault: 0.62, orbit: 0.7 }[i.id] };
    this.floorMat = Tl(e, city ? 5 : i.floor, r, wet);
    if (t.ring) {
      let H = Tl(e, 6, r, wet), ae = this.floorMat.userData.u;
      Object.assign(H.userData.u, { uRefl: ae.uRefl, uReflOn: ae.uReflOn, uTime: ae.uTime }), this.ring = new Ring(i, H), l.add(this.ring.group);
    }
    let p = new Fe(new Mt(c + u * 2, h + u * 2).rotateX(-Math.PI / 2), this.floorMat);
    p.receiveShadow = true, p.layers.set(1), l.add(p);
    let g = Ke(), x = Ke(), d = Ke(), m = Ke(), _ = (H) => {
      let ae = H.hx * 2, Te = H.hz * 2;
      if (H.h) return;
      if (Math.min(ae, Te) > 3) {
        fe(g, Xe(ae, 2.6, Te, me(H.x, 1.3, H.z, 0, H.r))), fe(x, Xe(ae * 0.9, 0.3, Te * 0.86, me(H.x, 2.75, H.z, 0, H.r)));
        for (let et of [0.7, 2.2]) fe(d, Xe(ae + 0.04, 0.05, Te + 0.04, me(H.x, et, H.z, 0, H.r)));
        return;
      }
      let Y = ae > Te, oe = Y ? ae : Te, ue = H.kind === "edge" ? 0.78 : 0.92, De = Math.min(ae, Te), de = new ci();
      for (let [et, D] of [[-De / 2, 0], [De / 2, 0], [De / 2, ue * 0.24], [De * 0.28, ue * 0.5], [De * 0.2, ue], [-De * 0.2, ue], [-De * 0.28, ue * 0.5], [-De / 2, ue * 0.24]].entries()) et ? de.lineTo(D[0], D[1]) : de.moveTo(D[0], D[1]);
      let ze = new fn(de, { depth: oe, bevelEnabled: false }), bt = me(H.x, 0, H.z, 0, H.r + (Y ? Math.PI / 2 : 0)).multiply(new Pe().makeTranslation(0, 0, -oe / 2));
      fe(g, gt(ze, bt));
      let Ve = me(H.x, 0, H.z, 0, H.r + (Y ? Math.PI / 2 : 0));
      fe(x, Xe(De * 0.46, 0.05, oe + 0.02, Ve.clone().multiply(me(0, ue + 0.02, 0))));
      for (let et of [-1, 1]) fe(H.kind === "edge" ? d : m, Xe(0.02, 0.045, oe * 0.985, Ve.clone().multiply(me(et * De * 0.235, ue * 0.76, 0))));
      let rt = Math.floor(oe / 4);
      for (let et = 1; et < rt; et++) fe(x, Xe(De * 1.03, ue * 0.25, 0.05, Ve.clone().multiply(me(0, ue * 0.13, -oe / 2 + et * oe / rt))));
    };
    t.boxes.forEach(_);
    for (let H of t.circles) if (H.kind === "pillar") fe(g, gt(new $t(H.r * 0.8, H.r * 0.8, 4.4, 24), me(H.x, 2.2, H.z))), fe(x, gt(new $t(H.r, H.r * 1.05, 0.5, 24), me(H.x, 0.25, H.z))), fe(m, gt(new $t(H.r * 0.82, H.r * 0.82, 0.06, 24), me(H.x, 1.25, H.z))), fe(m, gt(new $t(H.r * 0.82, H.r * 0.82, 0.06, 24), me(H.x, 3.9, H.z)));
    fe(g, Xe(c + u * 2, 1.6, h + u * 2, me(0, -0.83, 0)));
    for (let H of [-0.35, -1.25]) fe(d, Xe(c + u * 2 + 0.06, 0.06, h + u * 2 + 0.06, me(0, H, 0)));
    fe(g, Xe(c * 0.6, 5, h * 0.6, me(0, -4, 0)));
    let M = Ke(), y = Ke(), T = Ke(), S = (H, ae, Te, Y, oe, ue, De = 6e-3) => fe(H, gt(new Mt(Y, oe), me(ae, De, Te, 0, ue).multiply(new Pe().makeRotationX(-Math.PI / 2))));
    for (let H of t.bays) {
      let ae = Math.sin(H.r), Te = Math.cos(H.r), Y = (oe, ue) => [H.x + oe * Te + ue * ae, H.z - oe * ae + ue * Te];
      for (let oe of [-1, 1]) S(M, ...Y(oe * 3 / 2, 0), 0.1, H.l, H.r);
      if (S(M, ...Y(0, H.l / 2), 3.1, 0.1, H.r), H.l > 6) S(M, ...Y(0, -H.l / 2), 3.1, 0.1, H.r);
      else {
        let oe = Y(0, H.l / 2 - 0.02);
        fe(y, Xe(1.9, 0.12, 0.16, me(oe[0], 0.06, oe[1], 0, H.r))), fe(T, Xe(1.5, 0.025, 0.02, me(...[Y(0, H.l / 2 - 0.105)].map((ue) => [ue[0], 0.08, ue[1]])[0], 0, H.r)));
      }
    }
    for (let H of [[c - 0.8, h - 0.8]]) for (let ae of [-1, 1]) S(M, ae * H[0] / 2, 0, 0.07, H[1], 0), S(M, 0, ae * H[1] / 2, H[0], 0.07, 0);
    for (let H of t.lines) S(M, H[0], H[1], H[2], H[3], H[4] || 0);
    let v = Ke(), E = Ke(), P = [], A = (H, ae, Te) => {
      let Y = me(H, 0, ae, 0, Te);
      fe(v, Xe(0.16, 5.6, 0.26, Y.clone().multiply(me(0, 2.8, 0)))), fe(v, Xe(0.1, 0.12, 2.9, Y.clone().multiply(me(0, 5.72, 1.25, -0.1)))), fe(v, Xe(0.42, 0.5, 0.5, Y.clone().multiply(me(0, 0.25, 0)))), fe(E, Xe(0.14, 0.035, 2.3, Y.clone().multiply(me(0, 5.66, 1.45, -0.1)))), fe(E, Xe(0.03, 2.4, 0.02, Y.clone().multiply(me(0, 2.6, 0.14)))), P.push([H + Math.sin(Te) * 2.4, ae + Math.cos(Te) * 2.4]);
    }, edge = (H, ae, Te) => t.ring && atGate(H, ae) || A(H, ae, Te), I = Math.max(2, Math.round(h / 15)), O = Math.max(1, Math.round(c / 17));
    for (let H of t.lamps) A(...H);
    if (i.id !== "vault") {
      for (let H = 0; H < I; H++) {
        let ae = -h / 2 + h * (H + 0.5) / I;
        edge(c / 2 + 1.6, ae, -Math.PI / 2), edge(-c / 2 - 1.6, ae, Math.PI / 2);
      }
      for (let H = 0; H < O; H++) {
        let ae = -c / 2 + c * (H + 0.5) / O;
        edge(ae, h / 2 + 1.6, Math.PI), edge(ae, -h / 2 - 1.6, 0);
      }
    } else this.room(c, h, u, E, d, i, P);
    let N = seeThru(gr(f.wall)), B = seeThru(gr({ color: f.cap, roughness: 0.5, metalness: 0.3 })), z = seeThru(new ct({ color: rh(i.accent, 2.4) })), Z = seeThru(new ct({ color: rh(i.accent2, 2.6) })), k = i.id === "sky" ? 1.6 : 7, ie = seeThru(new ct({ color: new ve(0.92 * k, 1 * k, 1.02 * k) })), q = (H, ae, Te, Y, oe) => {
      if (!H.idx.length) return null;
      let ue = new Fe(zt(H), ae);
      return ue.castShadow = !!Te, ue.receiveShadow = !!Y, oe && ue.layers.set(oe), l.add(ue), ue;
    };
    q(g, N, true, true), q(x, B, false, true), q(d, z), q(m, Z), q(v, B, true, false), q(E, ie), q(y, B, false, true, 1), q(T, z);
    let ne = gr({ color: i.line, roughness: 0.6, metalness: 0, emissive: i.line, emissiveIntensity: i.id === "sky" ? 0 : 0.12, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    if (q(M, ne, false, true, 1), i.id !== "sky") {
      let H = new Mt(1, 1).rotateX(-Math.PI / 2), ae = new ct({ map: ih(), color: rh(i.id === "neon" ? 8366512 : 12108996, i.id === "orbit" ? 0.05 : 0.17), transparent: true, blending: oi, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }), Te = new Ui(H, ae, P.length), Y = new Pe();
      P.forEach(([oe, ue, De = 13, de = 13], ze) => Te.setMatrixAt(ze, Y.makeScale(De, 1, de).setPosition(oe, 0.01, ue))), Te.layers.set(1), Te.frustumCulled = false, l.add(Te);
    }
    city ? (this.town = new Town(t, i, (H) => ({ ...Sv(o[H], true), car: o[H], wheelM: Io.wheel, L: o[H].L, W: o[H].W }), [["paint", nh], ["dark", Io.dark], ["glass", gs.glass], ["rim", Io.rim], ["em", Io.em]], (Fl.map ||= Ul(), Fl), ih()), l.add(this.town.group)) : t.parked.length && l.add(Jm(t.parked, o)), l.add(this.sky = Qm(i, c, h, s, t.ring)), this.cones(t.cones, i), i.id !== "vault" && this.boards(c, h, i), this.lamps = P, this.lampY = i.id === "vault" ? 7 : 5.5, this.wet = wet.wet || 0, i.rain && this.rain();
  }
  room(e, t, i, r, s, o, a) {
    let l = e + i * 2, c = t + i * 2, h = gr({ color: 4870740, roughness: 0.7, metalness: 0.05 }), f = Ke(), u = 7.2;
    for (let [d, m, _, M] of [[0, -c / 2, l, 0], [0, c / 2, l, Math.PI], [-l / 2, 0, c, Math.PI / 2], [l / 2, 0, c, -Math.PI / 2]]) {
      fe(f, gt(new Mt(_, u), me(d, u / 2, m, 0, M)));
      let y = Math.floor(_ / 5);
      for (let T = 0; T <= y; T++) {
        let S = -_ / 2 + T * _ / y, v = d + Math.cos(M) * S, E = m - Math.sin(M) * S;
        fe(f, gt(new Mt(0.5, u), me(v + Math.sin(M) * 0.25, u / 2, E + Math.cos(M) * 0.25, 0, M)));
      }
      fe(s, gt(new Mt(_, 0.07), me(d + Math.sin(M) * 0.3, 2.3, m + Math.cos(M) * 0.3, 0, M))), fe(s, gt(new Mt(_, 0.03), me(d + Math.sin(M) * 0.3, 2.1, m + Math.cos(M) * 0.3, 0, M)));
    }
    let p = new Fe(zt(f), h);
    p.receiveShadow = true, this.group.add(p);
    let g = new Fe(new Mt(l, c).rotateX(Math.PI / 2), gr({ color: 1843490, roughness: 0.9 }));
    g.position.y = u, this.group.add(g);
    let x = Math.max(2, Math.round(e / 7));
    for (let d = 0; d < x; d++) {
      let m = -e / 2 + e * (d + 0.5) / x;
      fe(r, gt(new Mt(0.42, t * 0.94).rotateX(Math.PI / 2), me(m, u - 0.2, 0)));
      let _ = Math.round(t / 12);
      for (let M = 0; M < _; M++) a.push([m, -t / 2 + t * (M + 0.5) / _, 11, 18]);
    }
  }
  boards(e, t, i) {
    let r = [["Otopark", "Boş yer: 88", "#e8400c", "#ffffff", 1], ["Zero", "Yeni nesil, garajda", "#eceff2", "#15181d"], ["Helion V", "Deneme sürüşüne gel", "#f0a91e", "#130c00"], ["Valet 2099", "Şehrin vale servisi", "#1c2128", "#ffffff"]], s = [[0, t / 2 + 20, Math.PI], [e / 2 + 22, t * 0.22, -Math.PI / 2], [-e / 2 - 22, -t * 0.08, Math.PI / 2], [0, -t / 2 - 20, 0]], o = Ke();
    r.forEach((a, l) => {
      let [c, h, f] = s[l], u = new Fe(new Mt(17, 8.5), new yt({ uniforms: { map: { value: Rv(...a) }, time: this.time, k: { value: i.id === "sky" ? 0.8 : 0.9 } }, vertexShader: "varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `varying vec2 u;uniform sampler2D map;uniform float time,k;
void main(){vec2 g=fract(u*vec2(256.,128.))-.5;float f=fwidth(u.x)*256.;float s=mix(1.-smoothstep(.2,.5,length(g))*.55,.78,clamp(f*1.6,0.,1.));
gl_FragColor=vec4(texture2D(map,u).rgb*s*k*1.25,1.);}` }));
      u.position.set(c, 8.6, h), u.rotation.y = f, this.group.add(u), fe(o, Xe(17.5, 9, 0.5, me(c - Math.sin(f) * 0.3, 8.6, h - Math.cos(f) * 0.3, 0, f))), fe(o, Xe(1.2, 50, 1.2, me(c - Math.sin(f) * 1, -18, h - Math.cos(f) * 1, 0, f)));
    }), this.group.add(new Fe(zt(o), gr({ color: 1382682, roughness: 0.6, metalness: 0.4 })));
  }
  cones(e) {
    if (this.coneData = e.map((r) => ({ x: r.x, y: 0, z: r.z, vx: 0, vy: 0, vz: 0, ax: 0, az: 0, wx: 0, wz: 0, hit: false, live: false })), !e.length) return;
    let t = Ke(), i = Ke();
    fe(t, Xe(0.42, 0.04, 0.42, me(0, 0.02, 0))), fe(t, gt(new $t(0.035, 0.16, 0.66, 18), me(0, 0.37, 0))), fe(i, gt(new $t(0.093, 0.115, 0.11, 18, 1, true), me(0, 0.34, 0))), fe(i, gt(new $t(0.056, 0.071, 0.07, 18, 1, true), me(0, 0.55, 0))), this.coneB = new Ui(zt(t), gr({ color: 16730642, roughness: 0.5 }), e.length), this.coneE = new Ui(zt(i), new ct({ color: new ve(2.4, 2.5, 2.4) }), e.length), this.coneB.castShadow = true, this.coneB.frustumCulled = this.coneE.frustumCulled = false, this.group.add(this.coneB, this.coneE), this.syncCones();
  }
  syncCones() {
    let e = new Pe();
    this.coneData.forEach((t, i) => {
      e.copy(me(t.x, t.y, t.z, t.ax, 0, t.az)), this.coneB.setMatrixAt(i, e), this.coneE.setMatrixAt(i, e);
    }), this.coneB.instanceMatrix.needsUpdate = this.coneE.instanceMatrix.needsUpdate = true;
  }
  updateCones(e) {
    let t = false;
    for (let i of this.coneData) {
      if (!i.live) continue;
      t = true, i.vy -= 14 * e, i.x += i.vx * e, i.y += i.vy * e, i.z += i.vz * e, i.ax += i.wx * e, i.az += i.wz * e;
      let r = Math.min(1, Math.hypot(Math.sin(i.ax), Math.sin(i.az))), s = r * 0.14;
      i.y < s && (i.y = s, i.vy = Math.abs(i.vy) * 0.35, i.vx *= 0.72, i.vz *= 0.72, i.wx *= 0.7, i.wz *= 0.7, Math.hypot(i.vx, i.vz) < 0.15 && i.vy < 0.4 && (i.live = false, r > 0.35 && (i.ax = Math.sign(Math.sin(i.ax) || 1) * 1.45)));
    }
    t && this.syncCones();
  }
  rain() {
    let t = 2600, i = ps(99), r = new Float32Array(t * 6), s = new Float32Array(t * 2);
    for (let c = 0; c < t; c++) {
      let h = i() * 44, f = i() * 18, u = i() * 44;
      r.set([h, f, u, h, f, u], c * 6), s.set([0, 1], c * 2);
    }
    let o = new nt();
    o.setAttribute("position", new Ot(r, 3)), o.setAttribute("e", new Ot(s, 1));
    let a = new yt({ uniforms: { time: this.time }, vertexShader: `attribute float e;uniform float time;varying float a;
void main(){vec3 p=position;vec3 o=vec3(cameraPosition.x,0.,cameraPosition.z)-vec3(22.,1.,22.);
p.y=mod(p.y-time*17.,18.);p.x=mod(p.x-o.x+p.y*.06,44.)+o.x;p.z=mod(p.z-o.z,44.)+o.z;
p.y+=e*.55-1.;p.x+=e*.035;a=(1.-e)*.8+.2;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`, fragmentShader: "varying float a;void main(){gl_FragColor=vec4(vec3(.55,.68,.70)*.16*a,1.);}", transparent: true, depthWrite: false, blending: oi }), l = new mo(o, a);
    l.frustumCulled = false, l.layers.set(1), this.group.add(this.drops = l);
  }
  dispose(e) {
    this.ring?.dispose(), this.group.traverse((t) => {
      t.geometry && !e.has(t.geometry) && t.geometry.dispose(), t.isInstancedMesh && t.dispose();
      let i = t.material ? Array.isArray(t.material) ? t.material : [t.material] : [];
      for (let r of i) e.has(r) || (r.uniforms?.map?.value?.dispose?.(), r.dispose());
    }), this.group.removeFromParent();
  }
};
var GEARS = [0.13, 0.24, 0.37, 0.52, 0.68, 0.85, 1.04], PULL = [[0, 9], [0.162, 8.2], [0.27, 7.3], [0.541, 4.1], [0.811, 1.9], [0.946, 0.65], [1, 0.085], [1.01, 0], [1.1, -3]], pullAt = (n) => {
  for (let e = 1; e < PULL.length; e++) if (n < PULL[e][0]) {
    let [t, i] = PULL[e - 1], [r, s] = PULL[e];
    return i + (s - i) * (n - t) / (r - t);
  }
  return -3;
}, Bl = class {
  constructor(e) {
    this.setSpec(e), this.reset(0, 0, 0);
  }
  setSpec(e) {
    this.spec = e, this.s = e.stats, this.hl = e.L / 2 - 0.04, this.hw = e.W / 2 - 0.03, this.lf = e.zf, this.lr = -e.zr, this.wb = this.lf + this.lr, this.inertia = 1.35, this.vm = this.s.vmax, this.mod ??= null;
  }
  reset(e, t, i) {
    this.x = e, this.z = t, this.r = i, this.vx = this.vz = this.w = 0, this.steer = this.throttle = this.lon = this.lat = 0, this.vf = this.vl = 0, this.slip = 0, this.hand = false, this.braking = false, this.gear = 1, this.boost = 0, this.nitro = 1, this.cog = 0, this.rpm = 0.16, this.cut = 0, this.shifts = 0, this.downs = 0, this.limT = 0, this.lim = false, this.pk = 1, this.drift = 0, this.driftT = 0, this.driftE = 0, this.kick = 0, this.exit = 0, this.tow = 0, this.y = this.vy = this.land = 0;
  }
  get speed() {
    return Math.hypot(this.vx, this.vz);
  }
  shift(e, t, i) {
    let r = Math.abs(t) / this.vm;
    if (this.cut -= e, this.man) this.cog > 0 && r < GEARS[this.cog - 1] * 0.3 && this.cog--;
    else if (t > 0.3 && this.cog < 6 && this.cut < -0.3 && r > GEARS[this.cog] * (i > 0.5 ? 1 : 0.86)) this.cog++, i > 0.3 && (this.cut = 0.09, this.shifts++);
    else for (; this.cog > 0 && r < GEARS[this.cog - 1] * 0.78; ) this.cog--, this.downs++;
    let o = Math.max(t, 0) / this.vm / GEARS[this.cog];
    this.pk = !this.man ? 1 : o >= 1 ? 0 : this.cog && o < 0.45 ? 0.3 + o * 1.55 : 1, this.limT = (this.limT + e) % 0.1, this.lim = !this.pk && i > 0.1 && this.limT < 0.05;
    let s = t < -0.3 ? 0.16 + Math.min(0.5, Math.abs(t) / 18) : this.cog ? r / GEARS[this.cog] : 0.16 + 0.84 * r / GEARS[0];
    this.rpm = Qt(this.rpm, ht(Math.max(s, 0.16 + (Math.abs(t) < 4 ? 0.22 * Math.abs(i) : 0)), 0.16, 1), this.cut > 0 ? 34 : 18, e);
  }
  ask(e) {
    if (!this.man) return;
    if (e > 0) this.cog < 6 && this.gear > 0 && (this.cog++, this.cut = 0.09, this.shifts++);
    else this.cog > 0 && Math.max(0, this.vf) / this.vm < GEARS[this.cog - 1] * 1.05 && (this.cog--, this.downs++);
  }
  fly(e, t) {
    let i = this.mod, r = t.boost && this.nitro > 0.02;
    this.throttle = Qt(this.throttle, t.throttle, 6, e), this.vy -= (i ? i.grav : 9.81) * e, this.y += this.vy * e, this.steer = Qt(this.steer, t.steer * this.s.steer * 0.5, 6, e), this.w = Qt(this.w, t.steer * 1.3, 2.5, e), this.boost = Qt(this.boost, r ? 1 : 0, 9, e), this.nitro = i && i.nitro ? 1 : ht(this.nitro + (r ? -e * 0.42 : e * 0.1), 0, 1), this.r = fr(this.r + this.w * e);
    let s = Math.sin(this.r), o = Math.cos(this.r), a = r && this.speed < this.vm ? 9 * e : 0;
    this.vx += s * a, this.vz += o * a, this.x += this.vx * e, this.z += this.vz * e, this.vf = this.vx * s + this.vz * o, this.vl = this.vx * o - this.vz * s, this.lon = Qt(this.lon, 0, 8, e), this.lat = Qt(this.lat, 0, 8, e), this.slip = this.drift = this.driftT = 0, this.hand = !!t.hand, this.braking = false, this.shift(e, this.vf, r ? 1 : this.throttle), this.y <= 0 && (this.land = -this.vy, this.y = this.vy = 0);
  }
  step(e, t, i) {
    let dv = this.mod, mul = dv ? dv.mul : 1;
    if (this.vm = mul > 1 ? Math.max(this.s.vmax, Math.min(this.s.vmax * mul, 140)) : this.s.vmax, this.y > 0 || this.vy > 0) return this.fly(e, t);
    let r = this.s, s = 9.81, o = Math.sin(this.r), a = Math.cos(this.r), l = this.vx * o + this.vz * a, c = this.vx * a - this.vz * o, h = Math.abs(l), f = t.throttle;
    this.throttle += ht(f - this.throttle, -e * 9, e * (Math.abs(f) > 0.02 ? 4.2 : 9));
    let u = h > 3 ? Math.atan2(c, h) : 0, over = Math.max(0, h - 16.7), fast = Math.min(1, over / 30), hv = bl(18, 45, h), on = bl(16.7, 24, h), d = i * (dv ? dv.grip : 1) * r.grip * 1.18 * (1 + 0.22 * Math.min(1, over / 80)), p = r.steer / (1 + Math.max(0, h - 4) * 0.052) / (1 + over * 0.11);
    p += (Math.min(p, this.wb * 1.3 * d * s / Math.max(1, h * h) + 2e-3) - p) * hv;
    let g = t.steer * p;
    h > 6 && (g = ht(g - u * -0.55 * Math.sign(l), -r.steer, r.steer));
    let x = (t.analog ? 6.5 : t.steer === 0 ? 4.6 : 2.9) * (1 - Math.min(0.35, h * 0.012)) / (1 + over * 0.06);
    x += (Math.min(x, (t.steer === 0 ? 8 : 5) * p + Math.abs(u) * 8) - x) * hv, this.steer += ht(g - this.steer, -x * e, x * e);
    let m = t.boost && this.nitro > 0.02 && l > -0.5;
    this.kick = Math.max(0, this.kick - e), this.boost = Qt(this.boost, m ? 1 : this.kick > 0 ? 0.6 : 0, 9, e), this.nitro = dv && dv.nitro ? 1 : ht(this.nitro + (m ? -e * 0.42 : e * 0.1), 0, 1);
    let _ = 0;
    this.braking = false;
    let M = m ? 1 : this.throttle, y = this.vm * (m ? 1.06 : 1) * (1 + this.tow * 0.05), dr = h < 16.7 ? 0.012 * h * h : 3.35 + over * 0.02, ex = fast * r.vmax * 0.11;
    if (this.shift(e, l, M), M > 0.01 ? l < -0.35 ? (_ = 15 * M, this.braking = true) : _ = r.acc * (m ? 1.6 : 1) * M * Math.max(0, 1 - Math.pow(Math.max(l, 0) / (r.low * (m ? 1.22 : 1)), 1.7)) : M < -0.01 && (l > 0.35 ? (_ = (16 + ex) * M, this.braking = true) : _ = r.acc * 0.62 * M * Math.max(0, 1 - Math.abs(l) / 9)), _ = ht(_, -d * s - ex, Math.max(d * s, r.acc * 1.1)), M > 0.01 && l > 9) {
      let q = pullAt(l / y);
      q > 0 && (q *= r.pull * mul * (m ? 1.45 : 1)), this.kick > 0 && (q += 5 * Math.max(0, 1 - l / (y * 1.05))), _ = Math.max(_, bl(9, 18, l) * M * Math.max(0, q + this.tow * 0.9 + dr)), this.cut > 0 && l > 16.7 && (_ *= 0.15);
    }
    this.man && M > 0.01 && l > -0.35 && (_ *= this.pk);
    if (l += _ * e, Math.abs(M) < 0.02) {
      let q = (1.9 + Math.min(h, 16.7) * 0.12) * (1 - 0.75 * hv) * e;
      l = Math.abs(l) < q ? 0 : l - Math.sign(l) * q;
    }
    if (l -= Math.sign(l) * Math.min(Math.abs(l), (dr + Math.min(1, over / 6) * (0.012 * Math.abs(this.w * l) + 0.25 * Math.max(0, this.slip - 1.5))) * e), this.hand = !!t.hand, this.hand) {
      let q = d * s * (0.95 - Math.min(0.43, Math.max(0, h - 5) * 0.11)) * (1 - 0.72 * on) * e;
      l = Math.abs(l) < q ? 0 : l - Math.sign(l) * q;
    }
    this.drift = this.hand ? Math.min(1, this.drift + e * 7 * on) : Math.max(0, this.drift - e * (M > 0.3 && Math.abs(u) > 0.12 ? 0.9 : 3.2));
    let T = Math.min(0.9, Math.abs(_) / (d * s)) * (1 - fast * 0.5), S = d * s * 0.56 * e, v = this.hand ? 0.2 + 0.3 * on : Math.sqrt(1 - T * T * (_ > 0 ? 0.62 : 0.35)) * (1 - 0.42 * this.drift * on), E = d * s * 0.58 * v * e * (1 + fast * 0.25) * (dv && dv.drift ? 0.42 : 1), P = this.inertia, A = Math.sin(this.steer), I = Math.cos(this.steer), O = 1 / (1 + this.lf * this.lf / P), N = 1 / (1 + this.lr * this.lr / P), B = this.w, z = 0, Z = 0, k = 0;
    for (let q = 0; q < 4; q++) {
      let ne = (c + B * this.lf) * I - l * A, H = ht(Z - ne * O, -S, S), ae = H - Z;
      Z = H, c += ae * I, l -= ae * A * 0.5, B += ae * I * this.lf / P;
      let Te = c - B * this.lr, Y = ht(k - Te * N, -E, E), oe = Y - k;
      k = Y, c += oe, B -= oe * this.lr / P;
    }
    z = Math.abs(c - B * this.lr), B *= 1 - Math.min(1, e * ((this.hand ? 0.5 : 0.9 + z * 0.12) + fast * 1.5));
    let ie = this.vf, an = Math.abs(u);
    dv && dv.drift && l > 3 && an > 0.65 && B * c < 0 && (B *= Math.max(0, 1 - e * 10 * (an - 0.65)));
    if (on > 0 && l > 0 && an > 0.5 && B * c < 0 && (B *= Math.max(0, 1 - e * 14 * (an - 0.5) * on)), l > 15 && an > 0.13 && z > 1.6) this.driftT += e, this.driftE = 0.25;
    else if (this.driftT > 0 && (this.driftE -= e, this.driftE <= 0)) this.driftT > 0.7 && l > 16.7 && (this.kick = Math.min(1.3, 0.45 + this.driftT * 0.3), this.exit = this.driftT), this.driftT = 0;
    this.slip = z, this.lon = Qt(this.lon, (l - ie) / e, 14, e), this.lat = Qt(this.lat, B * l, 14, e), this.vf = l, this.vl = c, this.w = B, this.r = fr(this.r + B * e), this.vx = l * o + c * a, this.vz = l * a - c * o, this.x += this.vx * e, this.z += this.vz * e, l > 0.3 ? this.gear = 1 : l < -0.3 && (this.gear = -1);
  }
}, ni = { hit: false, nx: 0, nz: 0, d: 0, px: 0, pz: 0 };
function sh(n, e) {
  let t = Math.sin(n.r), i = Math.cos(n.r), r = Math.sin(e.r || 0), s = Math.cos(e.r || 0), o = e.x - n.x, a = e.z - n.z, l = Math.hypot(n.hl, n.hw) + Math.hypot(e.hx, e.hz);
  if (ni.hit = false, o * o + a * a > l * l) return ni;
  let c = [i, -t, t, i], h = [s, -r, r, s], f = 1e9, u = 0, p = 0, g = 0;
  for (let A = 0; A < 4; A++) {
    let I = A < 2 ? c[A * 2] : h[(A - 2) * 2], O = A < 2 ? c[A * 2 + 1] : h[(A - 2) * 2 + 1], N = Math.abs(I * i - O * t) * n.hw + Math.abs(I * t + O * i) * n.hl, B = Math.abs(I * s - O * r) * e.hx + Math.abs(I * r + O * s) * e.hz, z = I * o + O * a, Z = N + B - Math.abs(z);
    if (Z <= 0) return ni;
    if (Z < f) {
      f = Z;
      let k = z > 0 ? -1 : 1;
      u = I * k, p = O * k, g = A;
    }
  }
  ni.hit = true, ni.nx = u, ni.nz = p, ni.d = f;
  let x = 0, d = 0, m = 0, _ = -1e9, M = g >= 2, y = M ? n : e, T = M ? n.hw : e.hx, S = M ? n.hl : e.hz, v = M ? t : r, E = M ? i : s, P = M ? -1 : 1;
  for (let A = 0; A < 4; A++) {
    let I = A & 1 ? T : -T, O = A & 2 ? S : -S, N = y.x + I * E + O * v, B = y.z - I * v + O * E, z = (N * u + B * p) * P;
    z > _ + 0.03 ? (_ = z, x = N, d = B, m = 1) : z > _ - 0.03 && (x += N, d += B, m++);
  }
  return ni.px = x / m, ni.pz = d / m, ni;
}
function oh(n, e, t, i) {
  let r = Math.sin(n.r), s = Math.cos(n.r), o = e - n.x, a = t - n.z, l = o * s - a * r, c = o * r + a * s, h = ht(l, -n.hw, n.hw), f = ht(c, -n.hl, n.hl), u = l - h, p = c - f, g = Math.hypot(u, p);
  if (ni.hit = false, g > i) return ni;
  let x;
  if (g < 1e-5) {
    let d = n.hw - Math.abs(l), m = n.hl - Math.abs(c);
    d < m ? (u = Math.sign(l) || 1, p = 0, x = i + d) : (u = 0, p = Math.sign(c) || 1, x = i + m), g = 1;
  } else x = i - g;
  return u /= g, p /= g, ni.hit = true, ni.nx = -(u * s + p * r), ni.nz = -(-u * r + p * s), ni.d = x, ni.px = n.x + h * s + f * r, ni.pz = n.z - h * r + f * s, ni;
}
function zl(n, e, t = 0, i = 0, r = 0.22) {
  n.x += e.nx * (e.d + 2e-3), n.z += e.nz * (e.d + 2e-3);
  let s = e.px - n.x, o = e.pz - n.z, a = n.vx + n.w * o - t, l = n.vz - n.w * s - i, c = a * e.nx + l * e.nz;
  if (c >= 0) return 0;
  let h = n.inertia * 1.3, f = o * e.nx - s * e.nz, u = -(1 + r) * c / (1 + f * f / h);
  n.vx += u * e.nx, n.vz += u * e.nz, n.w += f * u / h;
  let p = -e.nz, g = e.nx, x = a * p + l * g, d = o * p - s * g, m = ht(-x / (1 + d * d / h), -u * 0.3, u * 0.3);
  return n.vx += m * p, n.vz += m * g, n.w += d * m / h, n.w = ht(n.w, -4, 4), -c;
}
function jm(n, e, t, i, r, s) {
  let o = Math.sin(r.r || 0), a = Math.cos(r.r || 0), l = n - r.x, c = e - r.z, h = l * a - c * o, f = l * o + c * a, u = t * a - i * o, p = t * o + i * a, g = 0, x = s;
  for (let [d, m, _] of [[h, u, r.hx], [f, p, r.hz]]) if (Math.abs(m) < 1e-6) {
    if (Math.abs(d) > _) return s;
  } else {
    let M = (-_ - d) / m, y = (_ - d) / m;
    if (M > y) {
      let T = M;
      M = y, y = T;
    }
    if (g = Math.max(g, M), x = Math.min(x, y), g > x) return s;
  }
  return g;
}
var ah = (n) => new Ri(n), kl = class {
  constructor(e, t) {
    this.group = new At(), this.shell = ah({ color: 14673122, roughness: 0.35, metalness: 0.1 }), this.dark = ah({ color: 1185304, roughness: 0.45, metalness: 0.4 }), this.warn = new ct({ color: new ve(5, 1.1, 0.2) }), this.cool = new ct({ color: new ve(t.accent).multiplyScalar(2.6) }), this.hazard = ah({ map: Cv(), roughness: 0.5, metalness: 0.2 }), this.items = e.map((i) => this.make(i)), this.t = 0, this.update(0, 0);
  }
  add(e, t, i, r = true) {
    let s = new Fe(zt(t), i);
    return s.castShadow = r, s.receiveShadow = r, e.add(s), s;
  }
  make(e) {
    let t = new At();
    this.group.add(t);
    let i = { ...e, g: t, box: null, vx: 0, vz: 0, w: 0, gw: e.w, active: true };
    if (e.t === "cab") {
      let r = mr[e.kind];
      i.box = { x: 0, z: 0, hx: r.W / 2 - 0.05, hz: r.L / 2 - 0.05, r: 0 }, i.pos = i.home = lap(e.h, e.c, 0).all * e.off, i.cur = e.v, i.roll = i.steer = 0;
    } else if (e.t === "bot") {
      let r = Ke(), s = Ke(), o = Ke(), a = Ke();
      fe(r, Xe(1.5, 0.55, 2.1, me(0, 0.72, 0))), fe(r, Xe(1.3, 0.16, 1.8, me(0, 1.06, 0))), fe(s, Xe(1.62, 0.34, 2.3, me(0, 0.32, 0))), fe(s, Xe(1.1, 0.5, 1.2, me(0, 1.35, -0.2))), fe(o, Xe(1.3, 0.07, 0.03, me(0, 0.78, 1.06))), fe(o, Xe(1.3, 0.07, 0.03, me(0, 0.78, -1.06))), fe(o, gt(new $t(0.09, 0.09, 0.1, 12), me(0, 1.66, -0.2))), fe(a, Xe(1.64, 0.035, 2.32, me(0, 0.47, 0))), this.add(t, r, this.shell), this.add(t, s, this.dark), this.add(t, o, this.warn, false), this.add(t, a, this.cool, false);
      let l = new Fe(new Mt(2.4, 3.1).rotateX(-Math.PI / 2), new ct({ map: Ul(), color: 0, transparent: true, depthWrite: false }));
      l.position.y = 0.012, l.layers.set(1), t.add(l);
      let c = e.b[0] - e.a[0], h = e.b[1] - e.a[1];
      i.len = Math.hypot(c, h), i.r = Math.atan2(c, h), i.u = [c / i.len, h / i.len], t.rotation.y = i.r, i.box = { x: 0, z: 0, hx: 0.8, hz: 1.14, r: i.r }, i.pos = 0, i.dir = 1, i.cur = e.v, i.wait = 0;
    } else if (e.t === "gate") {
      let r = Ke(), s = Ke(), o = Ke(), a = new Mt(e.w - 0.1, 0.72);
      a.attributes.uv.array.forEach((c, h, f) => h % 2 === 0 && (f[h] = c * e.w / 1.2));
      for (let c of [0, 1]) {
        let h = new Fe(a, this.hazard);
        h.position.set(0, 0.5, c ? 0.12 : -0.12), h.rotation.y = c ? 0 : Math.PI, h.castShadow = true, t.add(h);
      }
      fe(s, Xe(e.w, 0.12, 0.26, me(0, 0.92, 0))), fe(s, Xe(e.w, 0.1, 0.26, me(0, 0.1, 0))), fe(o, Xe(e.w, 0.05, 0.05, me(0, 1, 0))), this.add(t, s, this.dark), i.led = this.add(t, o, this.warn, false);
      let l = Ke();
      for (let c of [-1, 1]) fe(r, Xe(0.3, 1.5, 0.75, me(e.x + c * (e.w / 2 + 0.12), 0.75, e.z)));
      for (let c of [-1, 1]) for (let h of [-1, 1]) fe(l, Xe(0.06, 1.3, 0.02, me(e.x + c * (e.w / 2 + 0.12), 0.75, e.z + h * 0.385)));
      this.add(this.group, r, this.dark), i.post = this.add(this.group, l, this.warn, false), i.box = { x: e.x, z: e.z, hx: e.w / 2, hz: 0.16, r: 0 }, i.k = 0;
    } else if (e.t === "laser") {
      let r = Ke(), s = Ke();
      for (let a of [-1, 1]) fe(r, Xe(0.26, 1.35, 0.4, me(e.x + a * (e.w / 2), 0.67, e.z)));
      for (let a of [0.28, 0.6, 0.92]) fe(s, Xe(e.w - 0.2, 0.028, 0.028, me(e.x, a, e.z)));
      this.add(this.group, r, this.dark), i.mat = new ct({ color: new ve(9, 0.5, 0.25), transparent: true, blending: oi, depthWrite: false }), i.beam = this.add(this.group, s, i.mat, false);
      let o = new Fe(new Mt(e.w, 1.6).rotateX(-Math.PI / 2), new ct({ color: 16719880, transparent: true, opacity: 0.12, blending: oi, depthWrite: false }));
      o.position.set(e.x, 0.015, e.z), o.layers.set(1), i.strip = o, this.group.add(o), i.on0 = e.on, i.on = false, i.box = { x: e.x, z: e.z, hx: e.w / 2 - 0.1, hz: 0.05, r: 0 };
    } else {
      let r = Ke(), s = Ke(), o = Ke();
      fe(r, Xe(e.l, 0.34, 0.34, me(0, 0.58, 0))), fe(s, gt(new $t(0.62, 0.74, 1.15, 28), me(0, 0.57, 0)));
      for (let a of [-1, 1]) fe(s, Xe(0.7, 0.46, 0.46, me(a * (e.l - 0.7) / 2, 0.58, 0))), fe(o, Xe(e.l - 1.4, 0.05, 0.02, me(0, 0.58, a * 0.18))), fe(o, Xe(0.02, 0.3, 0.3, me(a * (e.l + 0.02) / 2, 0.58, 0)));
      fe(o, gt(new $t(0.66, 0.66, 0.06, 28), me(0, 0.95, 0))), this.add(t, r, this.shell), this.add(t, s, this.dark), this.add(t, o, this.warn, false), t.position.set(e.x, 0, e.z), i.a = 0.4, i.w = e.v, i.box = { x: e.x, z: e.z, hx: e.l / 2, hz: 0.2, r: 0 }, i.hub = { x: e.x, z: e.z, r: 0.72 };
    }
    return i;
  }
  update(e, t = 1e3, i = 1e3) {
    this.t += e;
    for (let r of this.items) if (r.active) if (r.t === "cab") {
      let s = r.box, o = Math.sin(s.r), a = Math.cos(s.r), l = t - s.x, c = i - s.z, h = l * o + c * a, f = h > 0 && h < 11 && Math.abs(l * a - c * o) < 2.5;
      for (let g of this.items) if (!f && g !== r && g.active && g.t === "cab" && g.h === r.h) {
        let x = g.box.x - s.x, d = g.box.z - s.z;
        f = Math.hypot(x, d) < 10 && x * o + d * a > 0;
      }
      r.cur += Math.max(-e * 14, Math.min(e * 4, (f ? 0 : r.v) - r.cur)), r.pos += r.cur * r.d * e;
      let u = lap(r.h, r.c, r.pos), b = s.r, p = r.cur * e;
      s.x = u.x, s.z = u.z, s.r = Math.atan2(u.dx * r.d, u.dz * r.d), r.roll += p, p > 1e-4 && (r.steer = Qt(r.steer, ht(Math.atan(fr(s.r - b) / p * (mr[r.kind].zf - mr[r.kind].zr)), -LOCK, LOCK), 7, e)), r.vx = u.dx * r.d * r.cur, r.vz = u.dz * r.d * r.cur;
    } else if (r.t === "bot") {
      let s = r.a[0] + r.u[0] * r.pos, o = r.a[1] + r.u[1] * r.pos, a = t - s, l = i - o, c = (a * r.u[0] + l * r.u[1]) * r.dir, h = Math.abs(a * r.u[1] - l * r.u[0]), f = c > 0 && c < 5.2 && h < 2.6, u = Math.min(r.pos, r.len - r.pos), p = r.wait > 0 || f ? 0 : r.v * Math.min(1, 0.25 + u * 0.5);
      r.wait -= e, r.cur += Math.max(-e * 12, Math.min(e * 5, p - r.cur)), r.pos += r.cur * r.dir * e, (r.pos > r.len || r.pos < 0) && (r.pos = Math.max(0, Math.min(r.len, r.pos)), r.dir *= -1, r.wait = 0.5, r.cur = 0), r.box.x = r.a[0] + r.u[0] * r.pos, r.box.z = r.a[1] + r.u[1] * r.pos, r.vx = r.u[0] * r.cur * r.dir, r.vz = r.u[1] * r.cur * r.dir, r.g.position.set(r.box.x, Math.sin(this.t * 5) * 0.012, r.box.z);
    } else if (r.t === "gate") {
      let o = (this.t / r.p + (r.off || 0)) % 1 < r.open, a = !o && Math.abs(i - r.z) < 3.1 && Math.abs(t - r.x) < r.gw / 2 + 1, l = o || a && r.k > 0.5 ? 1 : 0, c = r.k;
      r.k += Math.max(-e * 1.5, Math.min(e * 1.5, l - r.k));
      let h = r.k * r.k * (3 - 2 * r.k);
      r.vx = e ? (h - c * c * (3 - 2 * c)) / e * r.gw : 0, r.g.position.set(r.x + h * (r.gw + 0.1), 0, r.z), r.box.x = r.g.position.x, r.led.material = r.post.material = r.k > 0.9 ? this.cool : this.warn;
    } else if (r.t === "laser") {
      let s = (this.t / r.p + (r.off || 0)) % 1;
      r.on = s < r.on0;
      let o = s > 1 - 0.55 / r.p, a = r.on ? 1 : o ? Math.sin(this.t * 50) > 0 ? 0.22 : 0.05 : 0.035;
      r.mat.opacity = a, r.strip.material.opacity = r.on ? 0.3 : o ? 0.14 : 0.03;
    } else r.a += r.v * e, r.g.rotation.y = r.a, r.box.r = r.a;
  }
};
function Cv() {
  let n = document.createElement("canvas");
  n.width = 128, n.height = 64;
  let e = n.getContext("2d");
  e.fillStyle = "#14181a", e.fillRect(0, 0, 128, 64), e.fillStyle = "#ff5a1f";
  for (let i = -1; i < 3; i++) e.beginPath(), e.moveTo(i * 64, 64), e.lineTo(i * 64 + 32, 64), e.lineTo(i * 64 + 64, 0), e.lineTo(i * 64 + 32, 0), e.fill();
  let t = new Vi(n);
  return t.wrapS = cn, t.colorSpace = kt, t.anisotropy = 4, t;
}
var Pv = `varying vec2 u;uniform float time,prog,near,dir;uniform vec3 col,ok;uniform vec2 size;
void main(){vec2 p=(u-.5)*size;vec2 h=size*.5;vec3 c=mix(col,ok,near);
float ed=min(h.x-abs(p.x),h.y-abs(p.y));
float line=smoothstep(.10,.07,ed)*smoothstep(-.005,.01,ed);
float cor=step(.0,ed)*smoothstep(.16,.14,ed)*step(h.x-.75,abs(p.x))*step(h.y-.75,abs(p.y));
float y=p.y*dir;
float ch=fract((y+abs(p.x)*.55)*.95-time*.9);float ar=smoothstep(.0,.05,ch)*smoothstep(.36,.31,ch)*step(abs(p.x),h.x-.45)*step(.35,ed);
float fill=step(u.y,prog)*step(.0,ed);
float a=line*1.6+cor*2.2+ar*.34*(1.-prog)+fill*.42+.05*step(0.,ed)+.12*smoothstep(.7,0.,ed)*step(0.,ed);
gl_FragColor=vec4(c*a*mix(1.7,.85,near),1.);}`, Lv = `varying vec2 u;uniform float time,near;uniform vec3 col,ok;
void main(){float a=pow(max(1.-u.y,0.),2.4)*.42;a+=smoothstep(.02,.0,abs(fract(u.y*1.-time*.35)-.5))*.10*(1.-u.y);
gl_FragColor=vec4(mix(col,ok,near)*a,1.);}`, Dv = `varying vec2 u;uniform vec3 col;uniform float fade;
void main(){float x=abs(u.x-.5)*2.;float a=pow(max(1.-x,0.),2.)*pow(max(1.-u.y,0.),1.3)*.55+smoothstep(.06,.0,x)*pow(max(1.-u.y,0.),1.6)*.8;gl_FragColor=vec4(col*a*fade,1.);}`, Iv = "varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", Hl = class {
  constructor(e) {
    this.group = new At();
    let t = this.u = { time: e, prog: { value: 0 }, near: { value: 0 }, dir: { value: 1 }, col: { value: new C(0.1, 0.95, 0.46) }, ok: { value: new C(0.5, 1, 0.72) }, size: { value: new $(2.9, 5.4) }, fade: { value: 1 } }, i = { transparent: true, depthWrite: false, blending: oi, side: Pt }, r = (a) => new yt({ vertexShader: Iv, fragmentShader: a, uniforms: t, ...i });
    this.floor = new Fe(new Mt(1, 1).rotateX(-Math.PI / 2).rotateY(Math.PI), r(Pv)), this.floor.position.y = 0.018, this.floor.renderOrder = 2, this.walls = [0, 1, 2].map(() => new Fe(new Mt(1, 1), r(Lv))), this.beam = new Fe(new Mt(2.6, 26), r(Dv)), this.beam.position.y = 13;
    this.icon = new Fe(new Mt(1.5, 1.5), this.iconM = new ct({ transparent: true, fog: false })), this.icon.position.y = 2.9, this.icon.renderOrder = 7, this.group.add(this.floor, ...this.walls, this.beam, this.icon), this.floor.layers.set(1);
  }
  paint() {
    let e = new Vi(signCanvas(256));
    e.colorSpace = kt, e.anisotropy = 8, this.iconM.map?.dispose(), this.iconM.map = e, this.iconM.needsUpdate = true;
  }
  place(e) {
    this.t = e, this.group.visible = true, this.group.position.set(e.x, 0, e.z), this.group.rotation.y = e.r, this.floor.scale.set(e.w, 1, e.l), this.u.size.value.set(e.w, e.l), this.u.dir.value = 1;
    let t = 1.25;
    this.walls[0].scale.set(e.l, t, 1), this.walls[0].rotation.y = Math.PI / 2, this.walls[0].position.set(e.w / 2, t / 2, 0), this.walls[1].scale.copy(this.walls[0].scale), this.walls[1].rotation.y = Math.PI / 2, this.walls[1].position.set(-e.w / 2, t / 2, 0), this.walls[2].scale.set(e.w, t, 1), this.walls[2].position.set(0, t / 2, e.l / 2), this.u.prog.value = 0, this.u.near.value = 0;
  }
  update(e, t, i, r, s, o) {
    this.u.near.value = Qt(this.u.near.value, r, 10, e), this.u.prog.value = s, this.u.fade.value = Qt(this.u.fade.value, o < 9 ? 0.12 : 1, 5, e), this.icon.position.y = 2.9 + Math.sin(i * 2) * 0.12;
    let a = Qt(this.icon.scale.x, o < 7 ? 1e-3 : 1, 7, e);
    this.icon.scale.setScalar(a), this.beam.rotation.y = Math.atan2(t.position.x - this.group.position.x, t.position.z - this.group.position.z) - this.group.rotation.y, this.icon.rotation.y = this.beam.rotation.y;
  }
};
function e0(n, e) {
  let t = Math.sin(e.r), i = Math.cos(e.r), r = n.x - e.x, s = n.z - e.z, o = r * i - s * t, a = r * t + s * i, l = n.r - e.r;
  l = Math.atan2(Math.sin(l), Math.cos(l));
  let c = Math.abs(l) > Math.PI / 2, h = c ? Math.atan2(Math.sin(l + Math.PI), Math.cos(l + Math.PI)) : l, f = e.mode === "any" || e.mode === "out" === c, u = Math.abs(Math.cos(h)) * n.hw + Math.abs(Math.sin(h)) * n.hl, p = Math.abs(Math.cos(h)) * n.hl + Math.abs(Math.sin(h)) * n.hw, g = Math.abs(o) + u < e.w / 2 + 0.17 && Math.abs(a) + p < e.l / 2 + 0.22 && Math.abs(h) < 0.17, x = Math.min(1, Math.abs(o) / 0.55), d = Math.min(1, Math.abs(a) / 0.75), m = Math.min(1, Math.abs(h) / 0.17), _ = Math.max(0, 1 - (x * 0.4 + d * 0.25 + m * 0.35));
  return { lx: o, lz: a, a: h, flip: c, okDir: f, inside: g, ok: g && f, precision: _, dist: Math.hypot(r, s) };
}
var xs = 900, Gl = 700, Vl = class {
  constructor(e, t) {
    this.scene = e, this.p = Array.from({ length: xs }, () => ({ life: 0 })), this.next = 0;
    let i = this.g = new nt();
    this.pos = new Float32Array(xs * 3), this.dat = new Float32Array(xs * 2), this.col = new Float32Array(xs * 4), i.setAttribute("position", new Ot(this.pos, 3).setUsage(Ln)), i.setAttribute("d", new Ot(this.dat, 2).setUsage(Ln)), i.setAttribute("c", new Ot(this.col, 4).setUsage(Ln));
    let r = new yt({ uniforms: { h: { value: 900 } }, vertexShader: `attribute vec2 d;attribute vec4 c;varying vec4 vC;varying float vK;uniform float h;
void main(){vC=c;vK=d.y;vec4 p=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=d.x*h/max(-p.z,.1);}`, fragmentShader: `varying vec4 vC;varying float vK;
void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.;float a=vK>.5?smoothstep(1.,.0,r):pow(max(1.-r,0.),1.4);
a*=vC.a;gl_FragColor=vec4(vC.rgb*a,vK>.5?0.:a);}`, transparent: true, depthWrite: false, blending: zo, blendSrc: ko, blendDst: xr });
    this.pts = new go(i, r), this.pts.frustumCulled = false, this.pts.layers.set(1), this.pts.renderOrder = 9, this.light = t;
    let s = this.sg = new nt();
    this.sp = new Float32Array(Gl * 12), this.sa = new Float32Array(Gl * 4);
    let o = [];
    for (let l = 0; l < Gl; l++) o.push(l * 4, l * 4 + 2, l * 4 + 1, l * 4 + 1, l * 4 + 2, l * 4 + 3);
    s.setAttribute("position", new Ot(this.sp, 3).setUsage(Ln)), s.setAttribute("a", new Ot(this.sa, 1).setUsage(Ln)), s.setIndex(o);
    let a = new yt({ vertexShader: "attribute float a;varying float v;void main(){v=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying float v;void main(){gl_FragColor=vec4(0.,0.,0.,v);}", transparent: true, depthWrite: false, side: Pt, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
    this.skids = new Fe(s, a), this.skids.frustumCulled = false, this.skids.layers.set(1), this.skids.renderOrder = 1, this.si = 0, this.last = [null, null, null, null], e.add(this.pts, this.skids);
  }
  spawn(e, t, i, r, s, o, a, l, c, h, f, u, p, g, x) {
    let k = this.k ?? 1;
    if (k < 1 && Math.random() > k) return;
    k > 1 && Math.random() < k - 1 && this.put(e, t, i, r * (0.7 + Math.random() * 0.6), s * (0.7 + Math.random() * 0.6), o * (0.7 + Math.random() * 0.6), a, l, c, h, f, u, p, g, x), this.put(e, t, i, r, s, o, a, l, c, h, f, u, p, g, x);
  }
  put(e, t, i, r, s, o, a, l, c, h, f, u, p, g, x) {
    let d = this.p[this.next];
    this.next = (this.next + 1) % xs, Object.assign(d, { x: e, y: t, z: i, vx: r, vy: s, vz: o, life: a, max: a, size: l, grow: c, r: h, g: f, b: u, a: p, add: g, grav: x });
  }
  smoke(e, t, i, r, s) {
    let o = this.light;
    this.spawn(e + (Math.random() - 0.5) * 0.3, 0.14, t + (Math.random() - 0.5) * 0.3, i * 0.15 + (Math.random() - 0.5), 0.5 + Math.random() * 0.6, r * 0.15 + (Math.random() - 0.5), 0.8 + Math.random() * 0.6, 0.5, 2.6, o[0], o[1], o[2], 0.15 * s, 0, -0.4);
  }
  sparks(e, t, i, r, s) {
    for (let o = 0; o < s; o++) {
      let a = 2 + Math.random() * 6, l = (Math.random() - 0.5) * 2.4, c = Math.cos(l), h = Math.sin(l);
      this.spawn(e, 0.35 + Math.random() * 0.3, t, (i * c - r * h) * a, Math.random() * 4.5, (i * h + r * c) * a, 0.25 + Math.random() * 0.45, 0.07, -0.05, 6, 2.6 + Math.random() * 1.6, 0.5, 1, 1, 13);
    }
  }
  scrape(e, t, i, r, s, o, a) {
    for (let l = 0; l < a; l++) {
      let c = 0.45 + Math.random() * 0.5;
      this.spawn(e, 0.2 + Math.random() * 0.6, t, s * c + i * (1 + Math.random() * 3) + (Math.random() - 0.5) * 3, 0.5 + Math.random() * 3.5, o * c + r * (1 + Math.random() * 3) + (Math.random() - 0.5) * 3, 0.2 + Math.random() * 0.45, 0.075, -0.05, 6.5, 2.4 + Math.random() * 1.8, 0.5, 1, 1, 12);
    }
  }
  flame(e, t, i, r, s, o) {
    this.spawn(e, t, i, r, 0.15, s, 0.1 + Math.random() * 0.07, 0.2 + o * 0.16, -0.5, 5, 1.5 + Math.random() * 1.1, 0.3, 0.85, 1, 0);
  }
  burst(e, t, i) {
    for (let r = 0; r < 130; r++) {
      let s = Math.random() * Math.PI * 2, o = 1.5 + Math.random() * 5;
      this.spawn(e + Math.sin(s) * 1.4, 0.1 + Math.random() * 0.5, t + Math.cos(s) * 2.4, Math.sin(s) * o, 3 + Math.random() * 7, Math.cos(s) * o, 0.9 + Math.random() * 1.2, 0.09 + Math.random() * 0.1, -0.04, i.r * 4, i.g * 4, i.b * 4, 1, 1, 6.5);
    }
  }
  pop(e, t, i, r, s) {
    for (let o = 0; o < 22; o++) {
      let a = Math.random() * Math.PI * 2;
      this.spawn(e, 0.8, t, Math.sin(a) * 3, 1 + Math.random() * 3, Math.cos(a) * 3, 0.5, 0.12, -0.1, i, r, s, 1, 1, 6);
    }
  }
  thrust(e, t, i, r, s, o, a, l) {
    this.spawn(e, t, i, r, 0.1, s, 0.16, 0.2, -0.6, o, a, l, 0.7, 1, 0);
  }
  skid(e, t, i, r, s, o) {
    let a = Math.cos(r) * s, l = -Math.sin(r) * s, c = [t + a, i + l, t - a, i - l, o], h = this.last[e];
    if (!(o > 0 && h && Math.hypot(h[0] - c[0], h[1] - c[1]) < 0.1)) {
      if (o > 0 && h && h[4] > 0 && Math.hypot(h[0] - c[0], h[1] - c[1]) < 6) {
        let f = this.si * 12, u = 7e-3;
        this.sp.set([h[0], u, h[1], h[2], u, h[3], c[0], u, c[1], c[2], u, c[3]], f), this.sa.set([h[4], h[4], o, o], this.si * 4), this.si = (this.si + 1) % Gl, this.dirty = true;
      }
      this.last[e] = o > 0 ? c : null;
    }
  }
  clear() {
    this.sa.fill(0), this.sp.fill(0), this.dirty = true, this.last.fill(null);
    for (let e of this.p) e.life = 0;
  }
  update(e) {
    let n = 0;
    for (let t = 0; t < xs; t++) {
      let i = this.p[t];
      if (i.life <= 0) {
        this.dat[t * 2] = 0;
        continue;
      }
      n++, i.life -= e, i.vy -= i.grav * e, i.x += i.vx * e, i.y += i.vy * e, i.z += i.vz * e, i.y < 0.04 && i.add && (i.y = 0.04, i.vy *= -0.4, i.vx *= 0.6, i.vz *= 0.6), i.size = Math.max(0, i.size + i.grow * e);
      let r = Math.max(0, i.life / i.max);
      this.pos[t * 3] = i.x, this.pos[t * 3 + 1] = i.y, this.pos[t * 3 + 2] = i.z, this.dat[t * 2] = i.life > 0 ? i.size : 0, this.dat[t * 2 + 1] = i.add, this.col[t * 4] = i.r, this.col[t * 4 + 1] = i.g, this.col[t * 4 + 2] = i.b, this.col[t * 4 + 3] = i.a * (i.add ? r : r * Math.min(1, (1 - r) * 6));
    }
    (n || this.live) && (this.g.attributes.position.needsUpdate = this.g.attributes.d.needsUpdate = this.g.attributes.c.needsUpdate = true), this.live = n, this.pts.visible = n > 0, this.dirty && (this.sg.attributes.position.needsUpdate = this.sg.attributes.a.needsUpdate = true, this.dirty = false);
  }
}, Wl = class {
  constructor(e) {
    this.n = 26;
    let t = this.g = new nt();
    this.p = new Float32Array(this.n * 2 * 2 * 3), this.a = new Float32Array(this.n * 2 * 2);
    let i = [];
    for (let r = 0; r < 2; r++) for (let s = 0; s < this.n - 1; s++) {
      let o = (r * this.n + s) * 2;
      i.push(o, o + 1, o + 2, o + 1, o + 3, o + 2);
    }
    t.setAttribute("position", new Ot(this.p, 3).setUsage(Ln)), t.setAttribute("a", new Ot(this.a, 1).setUsage(Ln)), t.setIndex(i), this.m = new yt({ uniforms: { col: { value: new C(1.3, 0.92, 0.12) }, k: { value: 1 } }, vertexShader: "attribute float a;varying float v;void main(){v=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying float v;uniform vec3 col;uniform float k;void main(){float d=step(.3,fract(v*9.));gl_FragColor=vec4(col*(1.-v)*k*(.35+.65*d),1.);}", transparent: true, depthWrite: false, blending: oi, side: Pt, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), this.mesh = new Fe(t, this.m), this.mesh.frustumCulled = false, this.mesh.layers.set(1), this.mesh.renderOrder = 5, e.add(this.mesh);
  }
  update(e, t, i) {
    if (this.mesh.visible = t, !t) return;
    let r = e.gear < 0, s = 6.2, o = this.m.uniforms;
    i ? o.col.value.set(2.2, 0.35, 0.08) : o.col.value.set(1.3, 0.92, 0.12);
    let a = e.x - Math.sin(e.r) * e.lr, l = e.z - Math.cos(e.r) * e.lr, c = e.r, h = r ? -1 : 1, f = r ? e.hl - e.lr : e.hl + e.lr, u = s / (this.n - 1), p = e.hw + 0.02;
    for (let g = 0; g < this.n; g++) {
      let x = Math.sin(c), d = Math.cos(c), m = a + x * f * h, _ = l + d * f * h;
      for (let M = 0; M < 2; M++) {
        let y = M ? -1 : 1, T = (M * this.n + g) * 2;
        for (let S = 0; S < 2; S++) {
          let v = y * (p - S * 0.08);
          this.p.set([m + d * v, 0.016, _ - x * v], (T + S) * 3), this.a[T + S] = g / (this.n - 1);
        }
      }
      c += u * h / e.wb * Math.tan(e.steer), a += Math.sin(c) * u * h, l += Math.cos(c) * u * h;
    }
    this.g.attributes.position.needsUpdate = this.g.attributes.a.needsUpdate = true;
  }
};
var Xl = class {
  constructor(e) {
    this.cam = new Bt(52, e, 0.12, 4800), this.cam.layers.enable(1), this.mode = 0, this.yaw = 0, this.off = 0, this.pit = 0, this.idle = 9, this.zoom = 1, this.shake = 0, this.look = new C(), this.pos = new C(), this.tmp = new C(), this.cine = 0;
  }
  snap(e) {
    this.yaw = e.r, this.off = this.pit = 0, this.first = true, this.cine = 0;
  }
  drag(e, t) {
    this.off = fr(this.off - e * 5e-3), this.pit = ht(this.pit + t * 4e-3, -0.28, 0.75), this.idle = 0;
  }
  update(e, t, i) {
    let r = this.cam;
    this.idle += e, this.idle > 1.6 && Math.abs(t.vf) > 1.2 && (this.off = Qt(this.off, 0, 2.4, e), this.pit = Qt(this.pit, 0, 2.4, e));
    let s = Math.abs(t.vf), o = ht(t.vl * 0.035, -0.4, 0.4);
    this.yaw = fr(this.yaw + fr(t.r + o * Math.sign(t.vf || 1) - this.yaw) * (1 - Math.exp(-(3.4 + s * 0.12) * e)));
    let g = r.aspect < 1 ? hi(1.5, 1, r.aspect) : 1, a = 50 + bl(8, 95, s) * 7 + t.boost * 2, n = ht(Math.tan(25 * g * Math.PI / 180) / Math.tan(r.fov * Math.PI / 360), 0.8, 1), l = this.tmp, c = this.look, h = 18;
    if (this.cine > 0) {
      this.cine += e;
      let x = this.cineA + 0.62 + Math.sin(this.cine * 0.28) * 0.3, d = 7.2 - Math.min(1, this.cine * 0.4) * 1.1, m = r.aspect > 1.2 ? 1.5 : 0;
      l.set(Math.sin(x) * d, 2.1 + Math.sin(this.cine * 0.4) * 0.3, Math.cos(x) * d), c.set(-Math.cos(x) * m, 0.55, Math.sin(x) * m), a = 40, h = 2.6;
    } else if (this.mode === 0) {
      let x = this.yaw + this.off, d = 7 * this.zoom * n, m = 0.36 + this.pit;
      l.set(-Math.sin(x) * d * Math.cos(m), 0.9 + d * Math.sin(m), -Math.cos(x) * d * Math.cos(m)), c.set(Math.sin(x) * 1.7, 0.85, Math.cos(x) * 1.7);
    } else if (this.mode === 1) {
      let x = this.yaw + this.off, d = 13 * this.zoom * n, m = 0.92 + this.pit * 0.6;
      l.set(-Math.sin(x) * d * Math.cos(m), d * Math.sin(m), -Math.cos(x) * d * Math.cos(m)), c.set(Math.sin(x) * 1.8, 0, Math.cos(x) * 1.8);
    } else if (this.mode === 2) {
      l.set(0, 23 * this.zoom, -0.6), c.set(0, 0, 0), a = 44;
    } else {
      let x = Math.sin(t.r), d = Math.cos(t.r), m = t.r + this.off;
      l.set(x * 0.15, t.spec.ct[3][1] + 0.12, d * 0.15), c.set(l.x + Math.sin(m) * 8, 0.35, l.z + Math.cos(m) * 8), a = 59 + bl(8, 95, s) * 5, h = 1e3;
    }
    this.lk ||= new C(), this.rel ||= new C(), this.first && (this.pos.copy(l), this.rel.copy(c), this.first = false);
    let u = 1 - Math.exp(-h * e);
    this.pos.lerp(l, u), this.rel.lerp(c, u), this.shake = Qt(this.shake, 0, 7, e), this.lk.set(t.x + this.rel.x, this.rel.y + (t.y || 0) * 0.92, t.z + this.rel.z), r.position.set(t.x + this.pos.x, this.pos.y + (t.y || 0) * 0.92, t.z + this.pos.z);
    if (this.fx !== false) {
      let x = this.shake, d = (bl(38, 103, s) + t.boost * 0.25) * (this.mode === 3 ? 4e-3 : 0.014);
      x > 2e-3 && (r.position.x += Math.sin(i * 71) * x * 0.16, r.position.y += Math.sin(i * 83 + 1) * x * 0.12), d > 1e-4 && (r.position.x += (Math.sin(i * 67) + Math.sin(i * 43 + 2)) * d * 0.5, r.position.y += (Math.sin(i * 79 + 1) + Math.sin(i * 53)) * d * 0.5);
    }
    r.lookAt(this.lk), r.fov = Qt(r.fov, Math.min(95, a * g), 6, e), r.updateProjectionMatrix(), this.cab && this.cab.place(e, r, t, this);
  }
};
var ql = class {
  constructor() {
    this.k = {}, this.t = {}, this.touchSteer = 0, this.press = () => {
    }, this.analog = false, addEventListener("keydown", (e) => {
      e.target.tagName === "INPUT" && e.target.type !== "range" || (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code) && e.target.tagName !== "BUTTON" && e.target.tagName !== "INPUT" && e.preventDefault(), e.repeat || this.press(e.code), this.k[e.code] = 1);
    }), addEventListener("keyup", (e) => this.k[e.code] = 0), addEventListener("blur", () => this.k = {}), this.pad = {};
  }
  read() {
    let e = this.k, t = this.t, i = (e.KeyA || e.ArrowLeft || t.left ? 1 : 0) - (e.KeyD || e.ArrowRight || t.right ? 1 : 0), r = (e.KeyW || e.ArrowUp || t.gas ? 1 : 0) - (e.KeyS || e.ArrowDown || t.brake ? 1 : 0), s = e.Space || t.hand, o = (this.hyd ? e.KeyQ : e.ShiftLeft || e.ShiftRight) || t.boost, a = false;
    this.touchSteer && (i = this.touchSteer, a = true);
    let l = navigator.getGamepads?.()?.[0];
    if (l?.connected) {
      let c = l.axes[0] || 0;
      Math.abs(c) > 0.12 && (i = -Math.sign(c) * Math.pow((Math.abs(c) - 0.12) / 0.88, 1.4), a = true);
      let h = (l.buttons[7]?.value || 0) - (l.buttons[6]?.value || 0);
      Math.abs(h) > 0.04 && (r = h), s ||= l.buttons[0]?.pressed, o ||= l.buttons[2]?.pressed || !this.man && l.buttons[5]?.pressed;
      for (let [f, u] of [[3, "KeyC"], [9, "Escape"], [1, "KeyE"], [8, "KeyR"], [4, "KeyZ"], [5, "KeyX"]]) {
        let p = l.buttons[f]?.pressed;
        p && !this.pad[f] && this.press(u), this.pad[f] = p;
      }
    }
    return { steer: i, throttle: r, hand: !!s, boost: !!o, analog: a, pop: !!(this.hyd && (e.ShiftLeft || e.ShiftRight || t.pop)), horn: !!(e.KeyH || t.horn || l?.connected && l.buttons[10]?.pressed) };
  }
};
var HORN = { city: [[587, 740], 0.1, 5200], sport: [[440, 554], 0.45, 4600], super: [[494, 622], 0.4, 5600], hyper: [[466, 587, 698], 0.45, 6e3], muscle: [[330, 415], 0.8, 3800], retro: [[370, 440], 0.5, 3200], pickup: [[262, 330], 1, 3e3], armor: [[139, 175, 208], 1.5, 2200] }, TONE = { city: 1.2, sport: 1, super: 1.1, hyper: 1.24, muscle: 0.76, retro: 0.92, pickup: 0.7, armor: 0.56 }, on = (n) => 440 * Math.pow(2, (n - 69) / 12), Yl = class {
  constructor() {
    this.sfx = 0.8, this.mus = 0.5, this.ready = false, this.key = 0;
  }
  unlock() {
    if (this.ready) {
      this.c.state === "suspended" && this.c.resume().catch(() => {
      });
      return;
    }
    let e = window.AudioContext || window.webkitAudioContext;
    if (!e) return;
    let t = this.c = new e();
    this.out = t.createDynamicsCompressor(), this.out.threshold.value = -14, this.out.connect(t.destination), this.gs = t.createGain(), this.gm = t.createGain(), this.gs.connect(this.out), this.gm.connect(this.out);
    let i = t.createBuffer(1, t.sampleRate * 2, t.sampleRate), r = i.getChannelData(0);
    for (let s = 0; s < r.length; s++) r[s] = Math.random() * 2 - 1;
    this.noise = i, this.engine(), this.ready = true, this.volumes(this.sfx, this.mus), this.step = 0, this.nextT = t.currentTime + 0.1, setInterval(() => this.sched(), 60);
  }
  volumes(e, t) {
    this.sfx = e, this.mus = t, this.ready && (this.gs.gain.setTargetAtTime(e, this.c.currentTime, 0.05), this.gm.gain.setTargetAtTime(t * 0.55, this.c.currentTime, 0.05));
  }
  engine() {
    let e = this.c, t = this.eg = e.createGain();
    t.gain.value = 0;
    let i = this.elp = e.createBiquadFilter();
    i.type = "lowpass", i.frequency.value = 400, i.Q.value = 3;
    let r = (o, a) => {
      let l = e.createOscillator();
      l.type = o;
      let c = e.createGain();
      return c.gain.value = a, l.connect(c), c.connect(i), l.start(), this.e4g = c, l;
    };
    this.e1 = r("sawtooth", 0.32), this.e2 = r("sawtooth", 0.24), this.e3 = r("square", 0.16), this.e4 = r("triangle", 0.04, 1), i.connect(t), this.wh = e.createOscillator(), this.wh.type = "sine", this.whg = e.createGain(), this.whg.gain.value = 0, this.wh.connect(this.whg), this.whg.connect(this.gs), this.wh.start(), t.connect(this.gs);
    let s = (o, a, l = "bandpass") => {
      let c = e.createBufferSource();
      c.buffer = this.noise, c.loop = true;
      let h = e.createBiquadFilter();
      h.type = l, h.frequency.value = o, h.Q.value = a;
      let f = e.createGain();
      return f.gain.value = 0, c.connect(h), h.connect(f), f.connect(this.gs), c.start(), { b: h, a: f };
    };
    this.sq = s(1150, 9), this.sq2 = s(780, 14), this.wind = s(420, 0.6), this.bo = s(900, 0.8), this.road = s(160, 0.7, "lowpass");
  }
  drive(e, t, i, r, s, o) {
    if (!this.ready) return;
    let a = this.c.currentTime, l = Math.abs(t), h = o.rpm ?? 0.16, n = o.cut > 0 || o.lim, w = o.tow || 0, p = (36 + h * 128 + (o.cog || 0) * 3) * (TONE[o.spec?.cls] || 1), g = n ? 0.018 : 0.035, k = e ? 1 : 0;
    this.e1.frequency.setTargetAtTime(p, a, g), this.e2.frequency.setTargetAtTime(p * 1.507, a, g), this.e3.frequency.setTargetAtTime(p * 0.5, a, g), this.e4.frequency.setTargetAtTime(p * 3.01, a, g), this.e4g.gain.setTargetAtTime(0.04 + h * h * 0.2 * i, a, 0.05), this.elp.frequency.setTargetAtTime(240 + h * 1100 + i * (900 + h * 1500), a, g), this.eg.gain.setTargetAtTime(k * (0.09 + h * 0.05 + i * 0.13) * (n ? 0.3 : 1), a, n ? 0.012 : 0.06);
    this.wh.frequency.setTargetAtTime(420 + h * 1500 + Math.min(l, 103) * 9 + s * 500, a, g), this.whg.gain.setTargetAtTime(k * (ht(l * 6e-4, 0, 0.012) + h * i * 0.012 + s * 0.02), a, 0.08);
    let x = k * ht((r - 1.1) * 0.16, 0, 0.32);
    this.sq.a.gain.setTargetAtTime(x, a, 0.05), this.sq2.a.gain.setTargetAtTime(x * 0.7, a, 0.05), this.sq.b.frequency.setTargetAtTime(1e3 + Math.min(l, 50) * 18, a, 0.1), this.wind.a.gain.setTargetAtTime(k * (ht(l * 1e-3 + l * l * 26e-6, 0, 0.36) * (1 - w * 0.45)), a, 0.12), this.wind.b.frequency.setTargetAtTime(360 + l * 8 - w * 160, a, 0.12), this.road.a.gain.setTargetAtTime(k * ht(l * 32e-4, 0, 0.24), a, 0.1), this.road.b.frequency.setTargetAtTime(120 + l * 4.5, a, 0.1), this.bo.a.gain.setTargetAtTime(k * s * 0.22, a, 0.06);
  }
  gear(e) {
    this.burst(420 + e * 260, 0.11, 0.16 + e * 0.12, 0.9, "lowpass"), this.burst(2600, 0.14, 0.035 + e * 0.03, 1.2, "bandpass", 0.03);
  }
  down(e) {
    this.burst(520 + e * 300, 0.09, 0.12 + e * 0.1, 0.9, "lowpass"), this.burst(1500, 0.16, 0.03 + e * 0.05, 1.6, "bandpass", 0.02);
  }
  horns(e) {
    if (!this.ready) return;
    let t = this.c, i = t.currentTime, r = this.hornV ||= /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
    for (let [o, a, l, c, h] of e) {
      s.add(o);
      let f = r.get(o), [u, p, g] = HORN[a] || HORN.sport;
      if (!f) {
        let x = (d, m) => {
          let _ = t.createBiquadFilter();
          return _.type = d, _.frequency.value = m, _;
        };
        f = { g: t.createGain(), lp: x("lowpass", g), pan: t.createStereoPanner?.(), o: [], k: -1 }, f.g.gain.value = 0;
        let d = t.createGain(), m = t.createWaveShaper(), _ = x("highpass", u[0] * 0.75), M = x("peaking", u[0] * 4.2), y = x("peaking", u[0] * 1.02);
        d.gain.value = 1.7 / u.length, M.gain.value = 8, M.Q.value = 1.1, y.gain.value = p * 5, y.Q.value = 1.4, m.curve = Float32Array.from({ length: 513 }, (T, S) => Math.tanh((S / 256 - 1) * 2.4)), m.oversample = "2x";
        for (let T of u) for (let [S, v, E] of [["sawtooth", -4, 0.42], ["sawtooth", 5, 0.42], ["square", 1, 0.2]]) {
          let P = t.createOscillator(), A = t.createGain();
          P.type = S, P.detune.value = v, P.frequency.setValueAtTime(T * 0.965, i), P.frequency.setTargetAtTime(T, i, 0.018), A.gain.value = E, P.connect(A), A.connect(d), P.start(i), f.o.push(P);
        }
        d.connect(m), m.connect(_), _.connect(y), y.connect(M), M.connect(f.lp), f.lp.connect(f.g), f.pan ? (f.g.connect(f.pan), f.pan.connect(this.gs)) : f.g.connect(this.gs), r.set(o, f);
      }
      Math.abs(l - f.k) > 4e-3 && (f.g.gain.setTargetAtTime(l * 0.17 * (0.8 + p * 0.3), i, f.k < 0 ? 0.014 : 0.06), f.lp.frequency.setTargetAtTime(g * (0.22 + 0.78 * l), i, 0.05), f.k = l), f.pan && f.pan.pan.setTargetAtTime(c, i, 0.05);
    }
    for (let [o, a] of r) if (!s.has(o)) {
      r.delete(o), a.g.gain.cancelScheduledValues(i), a.g.gain.setTargetAtTime(0, i, 0.055), a.lp.frequency.setTargetAtTime(700, i, 0.09);
      for (let l of a.o) l.frequency.setTargetAtTime(l.frequency.value * 0.97, i, 0.08), l.stop(i + 0.55);
      a.o[0].onended = () => {
        a.g.disconnect(), a.pan?.disconnect();
      };
    }
  }
  tone(e, t, i = "sine", r = 0.2, s = 0, o = 0, a = this.gs) {
    if (!this.ready) return;
    let l = this.c, c = l.currentTime + s, h = l.createOscillator(), f = l.createGain();
    h.type = i, h.frequency.setValueAtTime(e, c), o && h.frequency.exponentialRampToValueAtTime(o, c + t), f.gain.setValueAtTime(1e-4, c), f.gain.exponentialRampToValueAtTime(r, c + 6e-3), f.gain.exponentialRampToValueAtTime(1e-4, c + t), h.connect(f), f.connect(a), h.start(c), h.stop(c + t + 0.02);
  }
  burst(e, t, i, r = 0.8, s = "lowpass", o = 0, a = this.gs) {
    if (!this.ready) return;
    let l = this.c, c = l.currentTime + o, h = l.createBufferSource(), f = l.createBiquadFilter(), u = l.createGain();
    h.buffer = this.noise, f.type = s, f.frequency.value = e, f.Q.value = r, u.gain.setValueAtTime(i, c), u.gain.exponentialRampToValueAtTime(1e-4, c + t), h.connect(f), f.connect(u), u.connect(a), h.start(c, Math.random()), h.stop(c + t + 0.02);
  }
  hit(e) {
    this.burst(700 + e * 200, 0.28, ht(0.2 + e * 0.09, 0, 0.8)), this.tone(120, 0.25, "sine", ht(0.2 + e * 0.08, 0, 0.7), 0, 42), this.burst(3800, 0.12, 0.14, 2, "bandpass");
  }
  cone() {
    this.tone(320, 0.12, "triangle", 0.25, 0, 140), this.burst(1800, 0.07, 0.2, 1, "bandpass");
  }
  zap() {
    this.tone(1400, 0.35, "sawtooth", 0.22, 0, 90), this.burst(5e3, 0.25, 0.25, 1, "highpass");
  }
  beep(e = 1500) {
    this.tone(e, 0.055, "square", 0.045);
  }
  click() {
    this.tone(880, 0.06, "triangle", 0.14, 0, 1320);
  }
  hover() {
    this.tone(1250, 0.03, "sine", 0.04);
  }
  deny() {
    this.tone(180, 0.18, "square", 0.1, 0, 120);
  }
  coin() {
    this.tone(on(76), 0.07, "square", 0.045, 0, on(88)), this.tone(on(88), 0.16, "triangle", 0.17, 0.045), this.tone(on(95), 0.36, "sine", 0.13, 0.09), this.tone(on(100), 0.3, "sine", 0.05, 0.12);
  }
  chip() {
    this.tone(on(83), 0.09, "triangle", 0.18), this.tone(on(90), 0.2, "triangle", 0.18, 0.06);
  }
  star(e) {
    this.tone(on([76, 80, 83][e]), 0.4, "triangle", 0.26), this.tone(on([88, 92, 95][e]), 0.5, "sine", 0.1, 0.02);
  }
  win() {
    [64, 68, 71, 76, 80].forEach((e, t) => {
      this.tone(on(e), 0.5, "triangle", 0.2, t * 0.075), this.tone(on(e + 12), 0.4, "sine", 0.08, t * 0.075);
    }), this.burst(6e3, 0.9, 0.06, 0.5, "highpass", 0.3);
  }
  lose() {
    [64, 60, 57, 52].forEach((e, t) => this.tone(on(e), 0.45, "sawtooth", 0.09, t * 0.14));
  }
  buy() {
    [71, 76, 83, 88].forEach((e, t) => this.tone(on(e), 0.3, "square", 0.06, t * 0.05));
  }
  sched() {
    let e = this.c;
    if (e.state !== "running") return;
    this.nextT < e.currentTime - 0.3 && (this.nextT = e.currentTime + 0.05);
    let t = 60 / 104 / 4;
    for (; this.nextT < e.currentTime + 0.2; ) this.dance ? this.groove(this.step, this.nextT - e.currentTime) : this.note(this.step, this.nextT - e.currentTime), this.step = (this.step + 1) % 256, this.nextT += t;
  }
  beat() {
    return !this.ready || this.c.state !== "running" ? null : (this.step / 4 - (this.nextT - this.c.currentTime) / (60 / 104) + 64) % 64;
  }
  groove(e, t) {
    let i = e % 16, r = [33, 33, 36, 31][Math.floor(e / 16) % 4];
    i % 4 === 0 && this.tone(150, 0.2, "sine", 0.42, t, 42), (i === 4 || i === 12) && this.burst(1900, 0.14, 0.16, 0.7, "bandpass", t), i % 2 && this.burst(8500, 0.04, 0.045, 0.7, "highpass", t);
    let s = [0, , , 0, , 12, 0, , 0, , 10, 0, , 12, , 7][i];
    if (s !== void 0 && this.tone(on(r + 12 + s), 0.14, "sawtooth", 0.1, t), i % 4 === 2) for (let o of [0, 3, 7, 10]) this.tone(on(r + 36 + o), 0.12, "square", 0.022, t);
  }
  pump(e) {
    this.tone(e ? 150 : 260, 0.16, "sawtooth", 0.07, 0, e ? 330 : 110), this.burst(e ? 1500 : 900, 0.2, 0.1, 1.4, "bandpass");
  }
  slam(e) {
    this.tone(95, 0.22, "sine", 0.25 + e * 0.3, 0, 38), this.burst(1500, 0.16, 0.08 + e * 0.16, 1.1, "bandpass"), this.burst(5200, 0.1, 0.05 + e * 0.07, 1.4, "highpass");
  }
  leap() {
    this.tone(170, 0.4, "triangle", 0.22, 0, 720), this.burst(1100, 0.32, 0.14, 0.8, "bandpass");
  }
  note(e, t) {
    if (this.mus < 0.01) return;
    let i = this.gm, r = this.key, s = Math.floor(e / 16) % 16, o = e % 16, a = [[45, [57, 60, 64, 67]], [41, [57, 60, 65, 69]], [48, [55, 60, 64, 71]], [43, [55, 59, 62, 69]]][Math.floor(s / 2) % 4], [l, c] = a;
    if (o === 0 && s % 2 === 0) for (let h of c) this.pad(on(h + r), t, 60 / 104 * 8);
    if (s >= 2 && [0, 3, 6, 8, 11, 14].includes(o) && this.bass(on(l + r - 12 + (o === 14 ? 12 : 0)), t), s >= 4 && (o % 8 === 0 && this.tone(130, 0.22, "sine", 0.5, t, 40, i), (o === 4 || o === 12) && (this.burst(1900, 0.16, 0.2, 0.7, "bandpass", t, i), this.burst(6e3, 0.1, 0.09, 0.7, "highpass", t, i)), o % 2 === 0 && this.burst(8500, o % 4 === 2 ? 0.07 : 0.03, 0.055, 0.7, "highpass", t, i)), s >= 6 || s < 2) {
      let h = [0, 2, 1, 3, 2, 1, 3, 2][(o >> 1) % 8];
      o % 2 === 0 && this.tone(on(c[h] + 12 + r + (s % 4 === 3 && o > 8 ? 12 : 0)), 0.2, "triangle", 0.055, t, 0, i);
    }
  }
  pad(e, t, i) {
    let r = this.c, s = r.currentTime + t, o = r.createGain(), a = r.createBiquadFilter();
    a.type = "lowpass", a.frequency.setValueAtTime(500, s), a.frequency.linearRampToValueAtTime(1300, s + i * 0.5), a.frequency.linearRampToValueAtTime(450, s + i), o.gain.setValueAtTime(1e-4, s), o.gain.linearRampToValueAtTime(0.04, s + 0.5), o.gain.setValueAtTime(0.04, s + i - 0.4), o.gain.linearRampToValueAtTime(1e-4, s + i + 0.2);
    for (let l of [-6, 6]) {
      let c = r.createOscillator();
      c.type = "sawtooth", c.frequency.value = e, c.detune.value = l, c.connect(a), c.start(s), c.stop(s + i + 0.25);
    }
    a.connect(o), o.connect(this.gm);
  }
  bass(e, t) {
    let i = this.c, r = i.currentTime + t, s = i.createOscillator(), o = i.createBiquadFilter(), a = i.createGain();
    s.type = "sawtooth", s.frequency.value = e, o.type = "lowpass", o.Q.value = 7, o.frequency.setValueAtTime(900, r), o.frequency.exponentialRampToValueAtTime(130, r + 0.22), a.gain.setValueAtTime(0.2, r), a.gain.exponentialRampToValueAtTime(1e-3, r + 0.26), s.connect(o), o.connect(a), a.connect(this.gm), s.start(r), s.stop(r + 0.3);
  }
};
var t0 = { tr: { career: "Kariyer", rush: "Rush modu", garage: "Garaj", settings: "Ayarlar", back: "Geri", play: "Oyna", credits: "kredi", careerS: "20 görev, 4 bölge", rushS: "Süre bitmeden park et", garageS: "6 araç, boya ve neon", settingsS: "Grafik, ses, dil", sport: "Spor", super: "Süper spor", select: "Seç", selected: "Seçili", buy: "Satın al", locked: "Kilitli", missing: "Kredi yetersiz", vmax: "Hız", acc: "İvme", grip: "Tutuş", steer: "Dönüş", paint: "Boya", neon: "Neon", plate: "Plaka", neonD: "Neon Bölgesi", skyD: "Gök Limanı", vaultD: "Yeraltı Kasası", orbitD: "Yörünge Halkası", needStars: "yıldız gerekli", best: "En iyi", quality: "Grafik", auto: "Otomatik", low: "Düşük", medium: "Orta", high: "Yüksek", sound: "Efekt sesi", music: "Müzik", lang: "Dil", guide: "Rota çizgileri", on: "Açık", off: "Kapalı", reset: "İlerlemeyi sıfırla", resetQ: "Emin misin? Tekrar bas", paused: "Duraklatıldı", resume: "Devam et", restart: "Baştan başla", menu: "Ana menü", levels: "Görevler", next: "Sonraki görev", again: "Tekrar oyna", parked: "Park edildi", perfect: "Kusursuz park", wrecked: "Araç hurdaya çıktı", wreckedS: "Kalkan tükendi. Daha sakin sür.", timeup: "Süre doldu", sPark: "Park et", sTime: "Süre altında", sClean: "Hasarsız", time: "Süre", hits: "Çarpma", precision: "Hassasiyet", style: "Stil", earned: "Kazanç", score: "Skor", parks: "Park", combo: "Kombo", record: "Yeni rekor", shield: "Kalkan", nitro: "Nitro", objAny: "İşaretli alana park et", objOut: "Geri geri park et, burun dışarı", turn: "Ters yöndesin, arabayı çevir", hold: "Dur ve bekle", stop: "Yavaşla ve dur", drift: "Drift", near: "Kıl payı", chip: "Çip", laser: "Lazer", cone: "Koni", crash: "Çarpma", bonus: "Süre", t1: "W ile ilerle, A ve D ile yön ver. Yeşil alana gir ve dur.", t2: "Dar dönüşte Boşluk ile el freni çek.", t3: "S ile geri git. Geri görüş kamerası üstte açılır.", t4: "C ile kamerayı değiştir. Shift nitro verir.", t5: "Alanı biraz geç, sonra geri gelerek gir.", ctl: ["W A S D / oklar", "Sür ve yön ver", "Boşluk", "El freni", "Shift", "Nitro", "C", "Kamera", "Fare sürükle", "Etrafa bak", "R", "Baştan başla", "H", "Korna", "Esc", "Duraklat"], controls: "Kontroller", rear: "Geri görüş", loading: "Yükleniyor", gas: "Gaz", brake: "Fren", hand: "El freni", stars: "yıldız" }, en: { career: "Career", rush: "Rush mode", garage: "Garage", settings: "Settings", back: "Back", play: "Play", credits: "credits", careerS: "20 jobs, 4 districts", rushS: "Park before time runs out", garageS: "6 cars, paint and neon", settingsS: "Graphics, sound, language", sport: "Sport", super: "Supersport", select: "Select", selected: "Selected", buy: "Buy", locked: "Locked", missing: "Not enough credits", vmax: "Speed", acc: "Launch", grip: "Grip", steer: "Turning", paint: "Paint", neon: "Neon", plate: "Plate", neonD: "Neon District", skyD: "Skyport", vaultD: "The Vault", orbitD: "Orbital Ring", needStars: "stars needed", best: "Best", quality: "Graphics", auto: "Auto", low: "Low", medium: "Medium", high: "High", sound: "Effects", music: "Music", lang: "Language", guide: "Path lines", on: "On", off: "Off", reset: "Reset progress", resetQ: "Sure? Press again", paused: "Paused", resume: "Resume", restart: "Restart", menu: "Main menu", levels: "Jobs", next: "Next job", again: "Play again", parked: "Parked", perfect: "Perfect park", wrecked: "Car wrecked", wreckedS: "Shield is gone. Take it slower.", timeup: "Time is up", sPark: "Park it", sTime: "Under time", sClean: "No damage", time: "Time", hits: "Hits", precision: "Precision", style: "Style", earned: "Earned", score: "Score", parks: "Parks", combo: "Combo", record: "New record", shield: "Shield", nitro: "Nitro", objAny: "Park in the marked bay", objOut: "Back in, nose facing out", turn: "Wrong way round, turn the car", hold: "Stop and hold", stop: "Slow down and stop", drift: "Drift", near: "Near miss", chip: "Chip", laser: "Laser", cone: "Cone", crash: "Crash", bonus: "Time", t1: "W drives, A and D steer. Roll into the green bay and stop.", t2: "Hold Space for the handbrake in tight turns.", t3: "S reverses. The rear camera opens at the top.", t4: "C changes camera. Shift fires the nitro.", t5: "Drive a little past the bay, then back into it.", ctl: ["W A S D / arrows", "Drive and steer", "Space", "Handbrake", "Shift", "Nitro", "C", "Camera", "Drag mouse", "Look around", "R", "Restart", "H", "Horn", "Esc", "Pause"], controls: "Controls", rear: "Rear camera", loading: "Loading", gas: "Gas", brake: "Brake", hand: "Handbrake", stars: "stars" } }, Kl = "tr", LX = [[t0.tr, TR], [t0.en, EN]].map(([n, e]) => Object.assign(n, e, { ctl: [...n.ctl, ...e.ctl2] })), lh = (n) => {
  Kl = t0[n] ? n : "tr", document.documentElement.lang = Kl;
}, No = () => Kl, Ee = (n) => t0[Kl][n] ?? n;
var at = (n, e = document) => e.querySelector(n), ch = (n) => String(n).replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`), Lk = '<svg viewBox="0 0 15 17" fill="none" stroke="currentColor" stroke-width="2"><rect x="1.5" y="7.5" width="12" height="8.5" rx="1.5" fill="currentColor" stroke="none"/><path d="M4 8V5a3.5 3.5 0 0 1 7 0v3"/></svg>', Coin = '<i class="coin"><svg viewBox="0 0 20 22"><path d="M10 1.6l8.2 4.7v9.4L10 20.4l-8.2-4.7V6.3z"/><path d="M6 7.4l4 7.6 4-7.6"/></svg></i>', Fo = [0, 7, 16, 26], Fv = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4m7-7l-7 7 7 7"/></svg>', i0 = (n) => "#" + n.toString(16).padStart(6, "0"), Uo = (n) => {
  let e = Math.floor(n / 60), t = n - e * 60;
  return e + ":" + t.toFixed(1).padStart(4, "0");
}, Zl = class {
  constructor(e) {
    this.g = e, this.el = at("#ui"), this.cur = null, this.build();
  }
  build() {
    let e = this.g, t = (o, a = "home") => `<div class="top"><button class="bk" data-a="${a}" aria-label="${Ee("back")}">${Fv}</button><h2>${Ee(o)}</h2></div>`;
    this.el.innerHTML = `
<div class="scr" id="hud">
<canvas id="map"></canvas>
<div class="obj"><b class="num"></b><div><strong></strong><span></span></div></div>
<div class="clock">${Coin}<b class="num"></b><span class="num"></span></div>
<button class="pz" data-a="pause" aria-label="${Ee("paused")}"><svg width="16" height="18"><path fill="currentColor" d="M1 0h4v18H1zM11 0h4v18h-4z"/></svg></button>
<button class="pz st2" data-a="settings" aria-label="${Ee("settings")}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="3.4"/><path d="M10.2 2h3.6l.6 3 2 1.1 2.8-1 1.8 3.1-2.2 2v2.3l2.2 2-1.8 3.1-2.8-1-2 1.2-.6 3h-3.6l-.6-3-2-1.2-2.8 1L3 14.500l2.200-2v-2.300L3 8.200l1.800-3.100 2.800 1 2-1.100z"/></svg></button>
<div id="duel"><div class="sb"></div><div class="ars"></div><button class="it" data-a="a-use"></button></div>
<div class="cnt num"></div>
<div id="res"></div>
<div class="cam"><svg viewBox="0 0 390 180" fill="none" stroke-width="4"><path stroke="#ff3348" d="M112 172h166"/><path stroke="#ffb13d" d="M132 128h126"/><path stroke="#2fe08a" d="M150 92h90M112 172L156 80M278 172L234 80"/></svg><span>${Ee("rear")}</span></div>
<div class="msg"></div>
<div class="hold"><span></span><i><b></b></i></div>
<div class="hint"></div>
<div class="tow">${Ee("tow")}<i><b></b></i></div>
<canvas id="pad"></canvas>
  <div id="soc"><div class="dr"><div class="race"></div><div class="trap"></div><div class="room"></div><div class="emo">${["👋", "😂", "🔥", "👍"].map((o, a) => `<button data-a="w-emo" data-v="${a}">${o}</button>`).join("")}<button data-a="w-say">${e.mob.on ? "\u{1F4AC}" : "T"}</button></div></div><div class="log"></div></div>
  <input id="say" maxlength="80" autocomplete="off" placeholder="${Ee("say")}">
<div class="spd"><div class="tach"><i></i></div><div class="v"><b class="num">0</b><small>km/h</small><div class="gr">${["P", "R", "D"].map((o) => `<em data-g="${o}">${o}</em>`).join("")}</div></div>
  <div class="bar">${Ee("nitro")}<i><b></b></i></div><div class="bar sh">${Ee("shield")}<i><b></b></i></div></div>
</div>
<div class="scr" id="home">
<div class="brand"><h1>Valet <em>2099</em></h1></div>
<nav></nav>
<div class="car"><h2 lang="en"></h2><p></p><div class="lic"><span></span></div></div>
</div>
<div class="scr" id="garage">${t("garage")}
<div class="side"><div class="tabs"></div><div class="gp"><div id="stats" style="display:grid;gap:9px"></div>
  <div><span class="lab">${Ee("paint")}</span><div class="sw" id="paints"></div></div>
  <div><span class="lab">${Ee("neon")}</span><div class="sw n" id="neons"></div></div>
  <div><label class="lab" for="plate">${Ee("plate")}</label><input id="plate" maxlength="9" autocomplete="off" spellcheck="false"></div></div><div class="whl"></div></div>
<div class="strip"><div class="cars"></div><button class="cta" data-a="take"></button></div>
</div>
<div class="scr" id="career">${t("career")}<div class="wrap"></div></div>
<div class="scr" id="world">${t("world")}<div class="cols"></div></div>
<div class="scr" id="rush">${t("rush")}<div class="cols"></div></div>
<div class="scr" id="lobby">${t("rushO", "a-leave")}<div class="cols"><div class="panel"></div></div></div>
<div class="scr" id="crew">${t("crew")}<div class="cols"><p class="lab">${Ee("crewS")}</p>${[["abdulselam", "Abdulselam Kaya"], ["enes", "Serhat Enes Uçan"]].map(([id, name]) => `<figure class="dev hit"><span class="ph ph-${id}" role="img" aria-label="${name}"><i></i></span><figcaption>${name}</figcaption></figure>`).join("")}</div></div>
<div class="scr" id="settings">${t("settings", "closeset")}<div class="cols"><div class="panel" id="opts"></div>
${e.mob.on ? `<div class="panel" id="tset"></div>` : `<div class="panel"><h2>${Ee("controls")}</h2><div class="keys">${Ee("ctl").map((o, a) => a % 2 ? `<span>${o}</span>` : `<b>${o}</b>`).join("")}</div></div>`}</div></div>
<div class="scr modal" id="pause"><div class="box"><h2>${Ee("paused")}</h2><div class="btns"><button class="p" data-a="resume">${Ee("resume")}</button><button class="rs" data-a="restart">${Ee("restart")}</button>${e.swap.button("cs")}${e.dev.button("ds", "dvT")}<button data-a="settings">${Ee("settings")}</button><button data-a="quit">${Ee("menu")}</button></div></div></div>
<div class="scr" id="dev">${t("dvT", "d-close")}<div class="cols"></div></div>
<div class="scr" id="gfx">${t("gxT", "g-close")}<div class="cols"></div></div>
<div class="scr" id="swap">${t("swapT", "c-close")}<div class="cols"><div class="tabs"></div><p class="lab"></p><div class="cars"></div><div class="whl"></div></div></div>
<div class="scr modal" id="result"><div class="box"></div></div>
<div class="wallet num"></div>
<div id="touch"></div>`;
    let i = at("#hud");
    this.h = { obj: at(".obj", i), num: at(".obj b", i), ttl: at(".obj strong", i), sub: at(".obj span", i), clock: at(".clock", i), clk: at(".clock b", i), csub: at(".clock span", i), tac: at(".tach i", i), v: at(".spd .v b", i), gear: [...i.querySelectorAll(".gr em")], nit: at(".bar i b", i), sh: at(".bar.sh", i), shb: at(".bar.sh i b", i), msg: at(".msg", i), hold: at(".hold", i), holdT: at(".hold span", i), holdB: at(".hold i b", i), hint: at(".hint", i), tow: at(".tow", i), towB: at(".tow b", i), tach: at(".tach", i), gd: at(".gr [data-g=D]", i), cam: at(".cam", i), map: at("#map"), pad: at("#pad") }, this.c = {};
    let r = this.h.pad, s = Math.min(2, devicePixelRatio || 1);
    r.width = r.height = 196 * s, r.style.width = r.style.height = "196px", this.pd = s, this.px = r.getContext("2d"), at("#plate").addEventListener("input", (o) => e.setPlate(o.target.value)), e.mob.bind(), e.world.bind(), this.cur && this.show(this.cur);
  }
  bind() {
    let e = this.g;
    this.el.addEventListener("click", (t) => {
      let i = t.target.closest("[data-a]");
      !i || i.disabled || (e.audio.unlock(), e.audio.click(), i.blur(), e.action(i.dataset.a, i.dataset.v));
    }), this.el.addEventListener("pointerover", (t) => {
      let i = t.target.closest("button");
      i && i !== this.ho && e.audio.hover(), this.ho = i;
    }), this.el.addEventListener("input", (t) => {
      t.target.dataset.g ? e.gx.slide(t.target.dataset.g, +t.target.value) : t.target.dataset.s && e.setting(t.target.dataset.s, +t.target.value);
    });
  }
  show(e) {
    this.g.rims.show(), this.cur = e;
    for (let t of this.el.querySelectorAll(".scr")) t.classList.toggle("on", t.id === e);
    at(".wallet").classList.toggle("on", ["home", "garage", "career", "result", "settings", "world", "rush", "lobby", "dev", "swap"].includes(e)), at("#pause .rs").style.display = this.g.duel ? "none" : "", at("#touch").classList.toggle("on", e === "hud"), this.wallet(), e === "home" && this.home(), e === "garage" && this.garage(), e === "career" && this.career(), e === "settings" && this.settings(), e === "world" && this.g.world.menu(), e === "rush" && this.g.arena.menu(), e === "lobby" && this.g.arena.lobby(), this.g.swap.show(e), this.g.dev.show(e), this.g.gx.show(e), this.g.mob.screen(e);
  }
  wallet() {
    let e = this.g.save.credits.toLocaleString(No() === "tr" ? "tr-TR" : "en-US"), t = at(".wallet");
    t.innerHTML = Coin + e, t.title = `${e} ${Ee("credits")}`;
  }
  home() {
    let e = this.g.spec, t = this.g.save, i = t.stars.findIndex((r, s) => !r && this.g.unlocked(s)), n = t.stars.reduce((r, s) => r + s, 0), a = [["career", `${n}/60 ${Ee("stars")}`], ["world", Ee("worldS")], ["rush", t.rush ? `${Ee("record1")} ${t.rush}` : Ee("rushS")], ["garage", `${t.owned.length}/${mr.length} ${Ee("cars")}`], ["settings", ""], ["crew", ""]];
    this.g.mob.install && a.push(["m-inst", Ee("instS")]);
    at("#home nav").innerHTML = (i < 0 ? "" : `<button class="go" data-a="level" data-v="${i}"><div><b>${Ee(n ? "cont" : "first")}</b><span class="num">${i + 1}. ${ch(pr[i][No()])}</span></div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-7-7l7 7-7 7"/></svg></button>`) + a.map(([r, s]) => `<button data-a="${r}"><b>${Ee(r)}</b><span class="num">${s}</span></button>`).join("");
    at("#home .car h2").textContent = e.name, at("#home .car p").textContent = Ee(e.cls), at("#home .lic span").textContent = t.plate.toLocaleUpperCase("tr-TR");
  }
  garage() {
    let e = this.g.save, t = this.g.view, i = e.owned.includes(t.id), r = { vmax: 103, acc: 16.5, grip: 1.55, steer: 0.75, mass: 2.8 }, s = { vmax: 27, acc: 6.5, grip: 0.6, steer: 0.45, mass: 0.3 }, o = at("#stats");
    o.children.length || (o.innerHTML = Object.keys(r).map((l) => `<div class="stat">${Ee(l)}<i><b data-st="${l}"></b></i></div>`).join(""));
    for (let l in r) at(`[data-st=${l}]`).style.width = (t.stats[l] - s[l]) / (r[l] - s[l]) * 100 + "%";
    at("#paints").innerHTML = Xn.map((l, c) => `<button data-a="paint" data-v="${c}" class="${this.g.paintOf(t) === c ? "on" : ""}" style="background:${l.irid ? "linear-gradient(120deg,#2a7f8f,#7a3f9a 45%,#b8862f)" : l.rough < 0.1 ? "linear-gradient(160deg,#fff,#6d7a80 55%,#e4ecf0)" : i0(l.color)}" aria-label="${l.id}">${l.price && !e.paints.includes(c) ? `<span class="num">${l.price}</span>` : ""}</button>`).join(""), at("#neons").innerHTML = Lo.map((l, c) => `<button data-a="neon" data-v="${c}" class="${e.neon === c ? "on" : ""}" style="background:${i0(l)}" aria-label="${Ee("neon")} ${c + 1}"></button>`).join(""), document.activeElement !== at("#plate") && (at("#plate").value = e.plate), at("#garage .cars").innerHTML = mr.map((l) => `<button data-a="view" data-v="${l.id}" class="${l === t ? "on" : ""} ${e.owned.includes(l.id) ? "own" : ""}"><b>${l.name}</b><span class="num">${e.car === l.id ? Ee("selected") : e.owned.includes(l.id) ? Ee(l.cls) : Coin + l.price.toLocaleString("tr-TR")}</span></button>`).join("");
    at("#garage .cars .on")?.scrollIntoView({ block: "nearest", inline: "nearest" }), this.g.rims.draw();
    let a = at("#garage .cta");
    a.disabled = i && e.car === t.id || !i && e.credits < t.price, a.textContent = i ? e.car === t.id ? Ee("selected") : Ee("select") : e.credits < t.price ? Ee("missing") : Ee("buy");
  }
  career() {
    let e = this.g.save, t = e.stars.reduce((i, r) => i + r, 0);
    let n = e.stars.findIndex((i, r) => !i && this.g.unlocked(r));
    at("#career .wrap").innerHTML = Al.map((i, r) => {
      let s = t >= Fo[r], o = e.stars.slice(r * 5, r * 5 + 5).reduce((a, l) => a + l, 0);
      return `<div class="dist ${s ? "" : "off"}"><div class="d-${i}"><b>${Ee(i + "D")}</b><span class="num">${s ? `${o}/15 ${Ee("stars")}` : `${Fo[r]} ${Ee("needStars")}`}</span></div><section>${pr.slice(r * 5, r * 5 + 5).map((a, l) => {
        let c = r * 5 + l, h = this.g.unlocked(c);
        return `<button class="lv ${c === n ? "nx" : ""}" data-a="level" data-v="${c}" ${h ? "" : "disabled"}><b class="num">${c + 1}</b><span>${ch(a[No()])}</span><div class="stars">${h ? [0, 1, 2].map((f) => `<i class="${e.stars[c] > f ? "on" : ""}"></i>`).join("") : Lk}</div></button>`;
      }).join("")}</section></div>`;
    }).join("");
  }
  settings() {
    let e = this.g.save.set, t = (i, r) => `<div class="seg">${r.map(([s, o]) => `<button data-a="set" data-v="${i}:${s}" class="${String(e[i]) === String(s) ? "on" : ""}">${o}</button>`).join("")}</div>`;
    let m = this.g.state === "menu";
    at("#opts").innerHTML = `${this.g.swap.here ? `<div class="opt"><span>${Ee("carT")}</span>${this.g.swap.button("sv")}</div>` : ""}${this.g.save.dev.on ? `<div class="opt"><span>${Ee("dvL")}</span>${this.g.dev.button("sv", "dvO")}</div>` : ""}<div class="opt"><span>${Ee("quality")}</span>${t("quality", this.g.gx.names().map((i) => [i, Ee(i)]))}</div>
<div class="opt"><span>${Ee("gxL")}</span><button class="sv" data-a="g-open">${Ee("gxO")}</button></div>
<div class="opt"><label for="sfx">${Ee("sound")}</label><input id="sfx" type="range" min="0" max="1" step=".05" value="${e.sfx}" data-s="sfx"></div>
<div class="opt"><label for="mus">${Ee("music")}</label><input id="mus" type="range" min="0" max="1" step=".05" value="${e.mus}" data-s="mus"></div>
<div class="opt"><span>${Ee("guide")}</span>${t("guide", [[1, Ee("on")], [0, Ee("off")]])}</div>
<div class="opt"><span>${Ee("gearT")}</span>${t("gear", [["auto", Ee("auto")], ["man", Ee("man")]])}</div>
<div class="opt"><span>${Ee("fxT")}</span>${t("fx", [[1, Ee("on")], [0, Ee("off")]])}</div>
<div class="opt"><span>${Ee("lang")}</span>${t("lang", [["tr", "Türkçe"], ["en", "English"]])}</div>
${m ? `<div class="opt"><label for="code">${Ee("code")}</label><div class="cd2"><input id="code" class="txt" autocomplete="off" spellcheck="false" placeholder="${Ee("codeH")}"><button data-a="code">${Ee("apply")}</button></div></div>` : ""}
<div class="opt"><span>${Ee("saveL")}</span><button class="sv" data-a="savecopy">${Ee("saveC")}</button></div>
<p id="codem"></p>
${m ? `<button class="ghost" data-a="reset">${Ee(this.g.askReset ? "resetQ" : "reset")}</button>` : ""}`, at("#code")?.addEventListener("keydown", (i) => i.key === "Enter" && this.g.action("code")), this.g.mob.on && (at("#tset").innerHTML = this.g.mob.panel(t)), this.g.swap.sync();
  }
  set(e, t, i, r = "textContent") {
    this.c[e] !== i && (this.c[e] = i, t[r] = i);
  }
  cls(e, t, i, r) {
    this.c[e] !== r && (this.c[e] = r, t.classList.toggle(i, r));
  }
  hud(e) {
    let t = this.h;
    this.g.mob.sync(e);
    this.set("num", t.num, e.num), this.set("ttl", t.ttl, e.title), this.set("sub", t.sub, e.sub), this.cls("warn", t.obj, "warn", e.warn), this.set("clk", t.clk, e.clock), this.set("csub", t.csub, e.csub), this.cls("low", t.clock, "low", e.low), this.cls("cr", t.clock, "cr", !!e.coin), this.set("v", t.v, String(e.kmh)), this.set("tac", t.tac.style, Math.round(this.g.v.rpm * 34) / 34 * 100 + "%", "width"), this.cls("red", t.tach, "red", this.g.v.rpm > 0.93), this.set("gd", t.gd, e.gear === "D" ? (this.g.v.man ? "M" : "D") + (this.g.v.cog + 1) : "D"), this.cls("tow", t.tow, "on", this.g.v.tow > 0.2), this.set("towB", t.towB.style, Math.round(this.g.v.tow * 20) * 5 + "%", "width"), this.c.gear !== e.gear && (this.c.gear = e.gear, t.gear.forEach((i) => i.classList.toggle("on", i.dataset.g === e.gear))), this.set("nit", t.nit.style, Math.round(e.nitro * 100) + "%", "width"), this.set("shw", t.shb.style, Math.round(e.shield) + "%", "width"), this.cls("shl", t.sh, "low", e.shield < 35), this.cls("cam", t.cam, "on", e.cam), this.cls("hold", t.hold, "on", !!e.hold), e.hold && this.set("holdT", t.holdT, e.hold), this.set("holdB", t.holdB.style, Math.round(e.prog * 100) + "%", "width"), this.set("hint", t.hint, e.hint || ""), this.set("hinto", t.hint.style, e.hint ? "1" : "0", "opacity");
  }
  pop(e, t = "") {
    let i = this.h.msg;
    for (; i.children.length > 3; ) i.firstChild.remove();
    let r = document.createElement("div");
    r.className = "pop " + t, r.textContent = e, i.append(r), setTimeout(() => r.remove(), 1260);
  }
  mapInit(e) {
    let t = this.h.map, i = this.pd, r = Math.min(150 / e.W, 210 / e.H), s = Math.round(e.W * r) + 12, o = Math.round(e.H * r) + 12;
    t.width = s * i, t.height = o * i, t.style.width = s + "px", t.style.height = o + "px", this.mk = { k: r, w: s, h: o };
    let a = this.ms = document.createElement("canvas");
    a.width = t.width, a.height = t.height;
    let l = a.getContext("2d");
    l.scale(i, i), l.fillStyle = "rgba(9,10,13,.78)", l.fillRect(0, 0, s, o);
    let c = (h, f, u, p) => {
      l.save(), l.translate(s / 2 - h.x * r, o / 2 - h.z * r), l.rotate(-(h.r || 0)), l.fillStyle = p, l.fillRect(-f * r, -u * r, f * 2 * r, u * 2 * r), l.restore();
    };
    for (let h of e.bays) c(h, 1.3, h.l / 2 - 0.2, "#2f343d");
    for (let h of e.parked) c(h, 0.9, 2.1, "#7d8792");
    for (let h of e.boxes) h.kind !== "edge" && c(h, Math.max(h.hx, 0.4), Math.max(h.hz, 0.4), "#c3cad1");
    l.fillStyle = "#c3cad1";
    for (let h of e.circles) h.kind !== "post" && (l.fillStyle = h.kind === "tree" ? "#2c6b45" : "#c3cad1"), h.kind !== "post" && (l.beginPath(), l.arc(s / 2 - h.x * r, o / 2 - h.z * r, h.kind === "tree" ? 1.3 : 2, 0, 7), l.fill());
    this.mx = t.getContext("2d"), this.maps = null;
    if (e.ring) {
      let h = this.pd, f = 214 / (BOUND[0] * 2), u = 226, p = Math.round(BOUND[1] * 2 * f) + 12, g = document.createElement("canvas"), x = g.getContext("2d");
      g.width = u * h, g.height = p * h, x.scale(h, h), x.fillStyle = "rgba(9,10,13,.78)", x.fillRect(0, 0, u, p), ringMap(x, f, (d, m) => [u / 2 - d * f, p / 2 - m * f]), this.maps = [{ ms: a, mk: this.mk }, { ms: g, mk: { k: f, w: u, h: p } }], this.mapN = 0;
    }
    this.g.mob.fit();
  }
  mapSwap(e) {
    let t = this.h.map, { ms: i, mk: r } = this.maps[e];
    this.mapN = e, this.ms = i, this.mk = r, t.width = i.width, t.height = i.height, t.style.width = r.w + "px", t.style.height = r.h + "px", this.g.mob.fit();
  }
  mapDraw(e, t, i, r) {
    let n = this.g.free && this.g.world.out ? 1 : 0;
    this.maps && n !== this.mapN && this.mapSwap(n);
    let s = this.mx, { k: o, w: a, h: l } = this.mk;
    s.setTransform(1, 0, 0, 1, 0, 0), s.clearRect(0, 0, this.ms.width, this.ms.height), s.drawImage(this.ms, 0, 0), s.scale(this.pd, this.pd);
    let c = (h, f) => [a / 2 - h * o, l / 2 - f * o];
    s.fillStyle = SIGN.red;
    for (let h of i) !h.active || h.t === "laser" && !h.on || (s.save(), s.translate(...c(h.box.x, h.box.z)), s.rotate(-h.box.r), s.fillRect(-h.box.hx * o, -Math.max(h.box.hz * o, 1), h.box.hx * 2 * o, Math.max(h.box.hz * 2 * o, 2)), s.restore());
    if (t) {
      s.save(), s.translate(...c(t.x, t.z)), s.rotate(-t.r), s.fillStyle = SIGN.green;
      let h = r ? 1.25 : 1;
      s.fillRect(-1.4 * o * h, -2.7 * o * h, 2.8 * o * h, 5.4 * o * h), s.restore();
    }
    this.g.free && this.g.world.map(s, c), this.g.duel && this.g.arena.map(s, c), s.save(), s.translate(...c(e.x, e.z)), s.rotate(-e.r), s.fillStyle = "#fff", s.beginPath(), s.moveTo(0, -6.5), s.lineTo(4.4, 5), s.lineTo(0, 2.6), s.lineTo(-4.4, 5), s.fill(), s.restore();
  }
  padDraw(e, t, i, r) {
    let s = this.px, o = 196;
    s.setTransform(this.pd, 0, 0, this.pd, 0, 0), s.clearRect(0, 0, o, o), s.fillStyle = "rgba(9,10,13,.66)", s.beginPath(), s.arc(98, 98, 98, 0, 7), s.fill(), s.strokeStyle = "rgba(255,255,255,.3)", s.lineWidth = 8, s.setLineDash([2, 97 * Math.PI / 30 - 2]), s.beginPath(), s.arc(98, 98, 93, 0, 7), s.stroke(), s.setLineDash([]), s.save(), s.clip(), s.translate(98, 98);
    let a = 15;
    if (t && i.dist < 11) {
      let h = t.x - e.x, f = t.z - e.z, u = Math.sin(e.r), p = Math.cos(e.r), g = h * p - f * u, x = h * u + f * p;
      s.save(), s.translate(-g * a, -x * a), s.rotate(-(t.r - e.r)), s.lineWidth = 3, s.strokeStyle = s.fillStyle = i.ok ? SIGN.green : SIGN.white, s.strokeRect(-t.w / 2 * a, -t.l / 2 * a, t.w * a, t.l * a), s.globalAlpha = i.ok ? 0.34 : 0.1, s.fillRect(-t.w / 2 * a, -t.l / 2 * a, t.w * a, t.l * a), s.restore();
    }
    let l = e.hw * a, c = e.hl * a;
    s.fillStyle = SIGN.white, s.beginPath(), s.roundRect(-l, -c, l * 2, c * 2, [11, 11, 7, 7]), s.fill(), s.fillStyle = "#59636e", s.beginPath(), s.moveTo(-l * 0.74, -c * 0.34), s.quadraticCurveTo(0, -c * 0.54, l * 0.74, -c * 0.34), s.lineTo(l * 0.6, -c * 0.04), s.lineTo(-l * 0.6, -c * 0.04), s.fill(), s.beginPath(), s.moveTo(-l * 0.6, c * 0.44), s.lineTo(l * 0.6, c * 0.44), s.lineTo(l * 0.72, c * 0.64), s.lineTo(-l * 0.72, c * 0.64), s.fill(), s.lineWidth = 5, s.lineCap = "round";
    for (let h of r) {
      if (h.d > 2.6) continue;
      let f = h.d < 0.45 ? 3 : h.d < 1.1 ? 2 : 1;
      s.strokeStyle = f === 3 ? SIGN.red : f === 2 ? SIGN.yellow : "#7d8792";
      let u = -h.lx * a, p = -h.lz * a, g = -h.nx, x = -h.nz, d = 7 + Math.min(h.d, 2.6) * 11;
      s.beginPath(), s.moveTo(u + g * d - x * 11, p + x * d + g * 11), s.lineTo(u + g * d + x * 11, p + x * d - g * 11), s.stroke();
    }
    s.restore();
  }
  result(e) {
    let t = at("#result");
    t.classList.toggle("bad", !e.win && !e.rush);
    let i = (s, o, a = "") => `<div class="${a}"><span>${s}</span><b class="num">${o}</b></div>`, r = e.win && !e.rush && e.next ? `<button class="p" data-a="next">${Ee("next")}</button><button data-a="restart">${Ee("again")}</button>` : `<button class="p" data-a="restart">${Ee(e.win || e.rush ? "again" : "restart")}</button>`;
    if (at(".box", t).innerHTML = `<div class="tk"><header><h2>${ch(e.title)}</h2><span class="num">${e.tag || ""}</span></header>${e.sub ? `<p>${ch(e.sub)}</p>` : ""}
${e.win && !e.rush ? `<div class="big">${["sPark", "sTime", "sClean"].map((s) => `<div><i></i>${Ee(s)}</div>`).join("")}</div>` : ""}
${e.rows ? `<div class="rows">${e.rows.map((s) => i(...s)).join("")}${i(Ee("earned"), Coin + e.earned.toLocaleString(No() === "tr" ? "tr-TR" : "en-US"), "tot")}</div>` : ""}</div>
<div class="btns">${r}${e.rush ? "" : `<button data-a="career">${Ee("levels")}</button>`}<button data-a="quit">${Ee("menu")}</button></div>`, this.show("result"), e.stars) {
      let s = t.querySelectorAll(".big div"), o = 0;
      e.stars.forEach((a, l) => a && setTimeout(() => {
        s[l]?.classList.add("on"), this.g.audio.star(o++);
      }, 260 + l * 330));
    }
  }
};
var n0 = "valet2099", Jl = 1 / 120, r0 = () => ({ credits: 0, owned: ["kite"], car: "kite", paint: {}, paints: [], wheels: {}, parts: tidyParts(), neon: 3, plate: "VLT-2099", name: "", stars: pr.map(() => 0), best: pr.map(() => 0), rush: 0, race: { v: 2, top: 0, sprint: 0, lap: 0 }, dev: { on: 0, nitro: 0, hydro: 0, rain: 0, jump: 0, grav: 0, drift: 0, speed: 1 }, set: { quality: "auto", gx: sane(), sfx: 0.8, mus: 0.5, guide: 1, fx: 1, gear: "auto", steer: "slider", bsize: 1, bop: 0.8, world: "sky", lang: (navigator.language || "tr").startsWith("tr") ? "tr" : "en" } });
var tidy = (n) => fix(n, r0(), { cars: mr.map((e) => e.id), paints: Xn.length, neons: Lo.length, themes: THEMES });
function Uv() {
  let n = r0();
  try {
    let e = JSON.parse(localStorage.getItem(n0));
    if (e) return tidy(e);
  } catch {
  }
  return n;
}
var hh = class {
  constructor() {
    this.save = Uv(), this.world = new World(this), this.swap = new Swap(this), this.dev = new Dev(this), this.gx = new Graphics(this), this.rims = new Wheels(this), this.arena = new Arena(this), lh(this.save.set.lang), this.input = new ql(), this.audio = new Yl(), this.audio.volumes(this.save.set.sfx, this.save.set.mus), this.gfx = new El(document.getElementById("c")), this.scene = new nr(), this.time = { value: 0 }, this.rig = new Xl(innerWidth / innerHeight), this.mirror = new wl(), this.skies = /* @__PURE__ */ new Map(), this.hemi = new yo(), this.sun = new bo(), this.sun.castShadow = true;
    let e = this.sun.shadow;
    e.camera.near = 1, e.camera.far = 90, e.bias = -5e-4, e.normalBias = 0.03, e.radius = 2, this.scene.add(this.hemi, this.sun, this.sun.target), this.state = "boot", this.spec = Do(this.save.car), this.view = this.spec, this.fx = new Vl(this.scene, [0.3, 0.32, 0.33]), this.guide = new Wl(this.scene), this.guide.mesh.visible = false, this.target = new Hl(this.time), this.target.group.visible = false, this.scene.add(this.target.group), this.arrow = this.makeArrow(), this.scene.add(this.arrow), this.rear = new Bt(78, 520 / 240, 0.05, 900), this.rear.layers.enable(1), this.menuCam = { p: new C(0, 1.4, 9), l: new C(0, 0.7, 0) }, this.menuYaw = -0.62, this.fade = 1, this.fadeTo = 0, this.v = new Bl(this.spec), this.mob = new Mobile(this), this.quality(), this.ui = new Zl(this), this.ui.bind(), this.events();
  }
  store() {
    try {
      localStorage.setItem(n0, JSON.stringify(this.save));
    } catch {
    }
  }
  quality() {
    this.gx.safe = false, this.gx.apply();
  }
  sizes() {
    let e = this.gfx;
    this.mirror.resize(e.w * e.dpr, e.h * e.dpr, e.q.reflect), this.rig.cam.aspect = e.w / e.h, this.rig.cam.updateProjectionMatrix(), this.fx.pts.material.uniforms.h.value = e.h * e.dpr * 0.9, this.zoom = ht(Math.min(e.h / 760, e.w / 1280), 1, 2.4), document.getElementById("ui").style.zoom = this.zoom, this.camBox = null, this.mob.fit();
  }
  events() {
    addEventListener("resize", () => {
      this.gfx.resize(), this.sizes(), this.still = 0;
    }), document.addEventListener("visibilitychange", () => document.hidden && this.state === "play" && this.pause()), this.input.press = (r) => {
      this.audio.unlock(), (r === "Escape" || r === "KeyP") && this.escape(), r === "Enter" && this.ui.cur === "result" && document.activeElement?.tagName !== "BUTTON" && this.ui.el.querySelector("#result .p")?.click(), this.state === "play" && !this.block && !(this.free && this.world.key(r)) && !(this.duel && this.arena.key(r)) && (r === "KeyR" && this.restart(), r === "KeyC" && (this.rig.mode = (this.rig.mode + 1) % 4, this.audio.click()), (r === "KeyZ" || r === "KeyX") && this.v.ask(r === "KeyX" ? 1 : -1));
    };
    let e = this.gfx.r.domElement, t = null;
    e.addEventListener("pointerdown", (r) => {
      this.audio.unlock(), document.activeElement?.blur?.(), t && t[2] !== r.pointerId || (t = [r.clientX, r.clientY, r.pointerId]), e.setPointerCapture(r.pointerId);
    }), e.addEventListener("pointermove", (r) => {
      if (!t || t[2] !== r.pointerId) return;
      let s = r.clientX - t[0], o = r.clientY - t[1];
      t = [r.clientX, r.clientY, r.pointerId], this.state === "menu" ? (this.menuYaw += s * 8e-3, this.spun = 3) : this.rig.drag(s, o);
    });
    let i = (r) => t && t[2] === r.pointerId && (t = null);
    e.addEventListener("pointerup", i), e.addEventListener("pointercancel", i), e.addEventListener("wheel", (r) => this.rig.zoom = ht(this.rig.zoom * (1 + r.deltaY * 8e-4), 0.65, 1.7), { passive: true }), e.addEventListener("webglcontextlost", (r) => {
      r.preventDefault(), this.gx.lost();
    }), e.addEventListener("webglcontextrestored", () => {
      Ao = null, this.skies.clear(), this.gx.found(), this.state === "menu" ? this.menu(this.ui.cur) : this.start(this.duel ? "duel" : this.free ? "world" : this.rush ? "rush" : this.idx);
    });
  }
  setTheme(e) {
    still.u.uPK.value = live.u.uPK.value = 0;
    let t = this.theme = km[e], i = this.skies.get(e);
    i || (i = zm(this.gfx.r, t), this.skies.set(e, i)), this.scene.background = i.background, this.scene.environment = i.env, this.scene.environmentIntensity = t.envI, this.scene.fog = t.fog[1] ? new oo(t.fog[0], t.fog[1]) : null, this.hemi.color.set(t.hemi[0]), this.hemi.groundColor.set(t.hemi[1]), this.hemi.intensity = t.hemi[2], this.sun.color.set(t.sunColor), this.sun.intensity = t.sunI, this.sunDir = new C(...t.sun).normalize(), this.fogB = t.fog[1], this.gfx.grade(t.grade);
    let r = t.id === "sky" ? [0.75, 0.6, 0.5] : t.id === "orbit" ? [0.42, 0.44, 0.46] : [0.2, 0.23, 0.24];
    this.fx.light = r;
  }
  paintOf(e) {
    return this.save.paint[e.id] ?? e.paint;
  }
  cabin() {
    let e = this.rig.mode === 3 && !(this.rig.cine > 0) && !(this.rims.open && this.state !== "menu");
    this.cab && (!e || this.cab.q !== this.gfx.qname) && this.dropCab(), e && !this.cab && (this.cab = this.rig.cab = new Cockpit(this), this.ui.el.classList.add("ckp"));
  }
  dropCab() {
    this.cab && (this.cab.dispose(), this.cab = this.rig.cab = null, this.ui.el.classList.remove("ckp"));
  }
  horns() {
    let e = this.v, t = [], i = Math.cos(e.r), r = Math.sin(e.r);
    this.hornOn = this.state === "play" && !this.block && this.input.horn, this.hornOn && t.push([0, this.spec.cls, 1, 0]);
    let s = this.state === "menu" ? null : this.free ? this.world.rivals : this.duel ? this.arena.rivals : null;
    if (s) for (let [o, a] of s) {
      if (!a.honk || !a.seen) continue;
      let l = a.box.x - e.x, c = a.box.z - e.z, h = Math.hypot(l, c), f = (1 - bl(70, 170, h)) / (1 + Math.pow(h / 24, 1.6));
      f > 0.01 && t.push([o, a.spec.cls, f, h > 1 ? ht((c * r - l * i) / h, -1, 1) * 0.75 : 0]);
    }
    this.audio.horns(t);
  }
  setCar(e) {
    this.dropCab();
    this.car && (this.car.root.removeFromParent(), this.car.dispose()), this.car = new Il(e, true, this.rims.of(e.id)), this.car.setPaint(Xn[this.paintOf(e)]), this.car.setNeon(Lo[this.save.neon]), this.car.setPlate(this.save.plate), this.scene.add(this.car.root), this.gx.glow();
  }
  setPlate(e) {
    this.save.plate = e.trim() || "VLT-2099", this.car.setPlate(this.save.plate), this.store();
  }
  makeArrow() {
    let e = new ci();
    e.moveTo(-0.42, -0.42), e.lineTo(0, -0.2), e.lineTo(0.42, -0.42), e.lineTo(0, 0.72);
    let t = new rl(e).rotateX(-Math.PI / 2).rotateY(Math.PI), i = new Fe(t, new ct({ color: new ve(1.7, 1.15, 0.12), transparent: true, side: Pt, depthWrite: false }));
    return i.layers.set(1), i.renderOrder = 6, i.visible = false, i;
  }
  keep() {
    let e = /* @__PURE__ */ new Set([...Object.values(gs), ...Object.values(Io), nh, Fl]);
    for (let t of Nl.values()) Object.values(t).forEach((i) => e.add(i));
    return e;
  }
  clear() {
    this.level?.dispose(this.keep()), this.level = null, this.movers && (this.movers.group.traverse((e) => e.geometry?.dispose()), this.movers.group.removeFromParent(), this.movers = null), this.stage && (this.stage.traverse((e) => {
      e.geometry?.dispose(), e.material?.map?.dispose(), e.material?.dispose();
    }), this.stage.removeFromParent(), this.stage = null), this.coins?.dispose(), this.coins = null, this.chips = [], this.fx.clear(), this.target.group.visible = false, this.guide.mesh.visible = false, this.arrow.visible = false;
  }
  wallText() {
    let t = this.wallC.getContext("2d");
    t.clearRect(0, 0, 2048, 512), t.fontStretch = "expanded", t.font = "700 340px Saira, sans-serif", t.textBaseline = "middle", t.textAlign = "center", t.fillStyle = "#fff", t.save(), t.translate(1024, 276);
    let i = this.view.name;
    t.scale(Math.min(1, 1960 / t.measureText(i.toUpperCase()).width), 1), t.fillText(i.toUpperCase(), 0, 0), t.restore(), this.wallT.needsUpdate = true;
  }
  buildStudio() {
    let e = this.stage = new At();
    this.floorMat = Tl(this.gfx.r, 4, this.mirror, { reflect: 1.25, env: 0.3 }), this.floorMat.envMap = this.scene.environment;
    let t = new Fe(new Mt(70, 70).rotateX(-Math.PI / 2), this.floorMat);
    t.receiveShadow = true, t.layers.set(1), e.add(t);
    this.tableT = new Vi(tableCanvas()), this.tableT.colorSpace = kt, this.tableT.anisotropy = 8;
    let i = new Fe(new Mt(9, 9).rotateX(-Math.PI / 2), gr({ map: this.tableT, transparent: true, roughness: 0.7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    i.position.y = 6e-3, i.receiveShadow = true, i.layers.set(1), i.renderOrder = 1, e.add(i), this.wallC = document.createElement("canvas"), this.wallC.width = 2048, this.wallC.height = 512, this.wallT = new Vi(this.wallC), this.wallT.colorSpace = kt, this.wallT.anisotropy = 8;
    let s = new Fe(new Mt(11.6, 2.9), this.wallM = new ct({ map: this.wallT, transparent: true, opacity: 0, color: new ve(0.3, 0.32, 0.35), fog: false }));
    s.position.set(-1.15, 2.1, -7.5), e.add(s);
    let o = new ct({ color: new ve(2.2, 2.25, 2.3), fog: false });
    for (let a of [-1, 1]) {
      let l = new Fe(new ei(0.7, 4.6, 0.1), o);
      l.position.set(a * 11.5, 3.2, -4), l.rotation.y = -a * 0.7, e.add(l);
    }
    this.scene.add(e), this.wallText(), this.gx.tune();
  }
  menu(e = "home") {
    this.go(() => {
      this.world.quit(), e === "lobby" ? this.arena.leave() : this.arena.quit(), this.free = this.duel = this.block = false, this.clear(), this.setTheme("studio"), this.buildStudio(), this.view = this.spec, this.setCar(this.spec), this.wallText(), this.v.setSpec(this.spec), this.v.reset(0, 0, 0), this.state = "menu", this.audio.key = 0, this.ui.show(e);
    });
  }
  go(e) {
    this.busy = true, this.fadeTo = 1, this.after = e;
  }
  unlocked(e) {
    return this.save.stars.reduce((i, r) => i + r, 0) >= Fo[Math.floor(e / 5)] && (e % 5 === 0 || this.save.stars[e - 1] > 0);
  }
  start(e) {
    e === "duel" || this.arena.quit(), this.go(() => {
      this.world.leave(), this.arena.leave(), this.clear(), this.idx = e, this.rush = e === "rush", this.free = e === "world", this.duel = e === "duel", this.block = false;
      let t = this.duel ? AD : this.free ? WD : this.rush ? Gm : pr[e], i = this.duel ? this.arena.theme : this.free ? this.world.theme : t.theme;
      if (this.rush) {
        let l = this.save.stars.reduce((h, f) => h + f, 0), c = Al.filter((h, f) => l >= Fo[f]);
        this.rt = ((this.rt ?? -1) + 1) % c.length, i = c[this.rt];
      }
      this.def = t, this.setTheme(this.free && i === "sky" ? "day" : i), this.free && (this.fogB *= 0.42);
      let r = this.lay = Vm(t, this.rush ? Math.floor(Math.random() * 1e6) : this.free || this.duel ? 99 : e + 1, this.rush), s = mr;
      this.level = new Ol(this.gfx.r, r, this.theme, this.mirror, this.time, s), this.floorMat = this.level.floorMat, this.floorMat.envMap = this.scene.environment, this.level.ring && (this.level.ring.floor.material.envMap = this.scene.environment), this.scene.add(this.level.group), this.movers = new kl(r.movers, this.theme), this.level.town?.traffic(this.movers.items.filter((l) => l.t === "cab"), Hm), this.scene.add(this.movers.group), this.rush && this.movers.items.forEach((l, c) => this.activate(l, c < 1)), this.boxes = [...r.boxes, ...r.parked.map((l) => ({ x: l.x, z: l.z, r: l.r, hx: s[l.type].W / 2 - 0.05, hz: s[l.type].L / 2 - 0.05, kind: "car" }))], this.circles = [...r.circles, ...this.movers.items.filter((l) => l.hub).map((l) => l.hub)];
      this.coins = new Coins(r.chips), this.chips = this.coins.items, this.scene.add(this.coins.group), this.spec = Do(this.save.car), this.view = this.spec, this.setCar(this.spec), this.car.spot.intensity = { neon: 140, vault: 70, orbit: 80, sky: 0 }[i], this.car.on = i === "sky" ? 0.75 : 1, this.audio.key = { neon: 0, sky: 3, vault: -2, orbit: 5 }[i], this.ui.mapInit(r), this.reset(), this.ui.show("hud"), this.free && this.world.enter(), this.duel && this.arena.enter(), this.gx.tune(), this.probes();
    });
  }
  probes() {
    let e = this.gfx.q.probe, t = this.level.town;
    if (live.size(e), live.fresh = true, still.size(t ? e * 2 : 0), !t || !e) return;
    let i = this.car.root.visible;
    this.car.root.visible = false, this.floorMat.userData.u.uReflOn.value = 0, t.fill(0, 0, 400), this.scene.updateMatrixWorld(), still.full(this.gfx.r, this.scene, 0, 9, 30), this.car.root.visible = i;
  }
  activate(e, t) {
    e.active = t, e.g.visible = t;
  }
  reset() {
    let e = this.lay.start;
    this.v.setSpec(this.spec), this.v.reset(e.x, e.z, e.r), this.prev = { x: e.x, z: e.z, r: e.r }, this.rig.snap(this.v), this.fx.clear(), this.movers.t = 0;
    for (let t of this.movers.items) t.t === "bot" && Object.assign(t, { pos: 0, dir: 1, cur: t.v, wait: 0 });
    this.level.coneData.forEach((t, i) => Object.assign(t, { x: this.lay.cones[i].x, y: 0, z: this.lay.cones[i].z, ax: 0, az: 0, hit: false, live: false })), this.level.coneData.length && this.level.syncCones(), this.coins.reset(), this.clock = this.rush ? 45 : 0, this.started = false, this.hits = 0, this.shield = 100, this.style = 0, this.got = 0, this.hold = 0, this.cool = 0, this.zapC = 0, this.driftP = 0, this.nearC = 0, this.nearP = 0, this.score = 0, this.combo = 1, this.parks = 0, this.comboHits = 0, this.acc = 0, this.endT = 0, this.sens = [], this.sensT = 0, this.beepT = 0, this.st = { dist: 99, ok: false }, this.tg = this.duel ? null : this.rush || this.free ? this.pick() : this.lay.target, this.tg && this.target.place(this.tg), this.state = "play", this.audio.unlock();
  }
  restart() {
    if (this.duel) return this.resume();
    if (this.rush) return this.start("rush");
    if (this.free) return this.world.redo(), this.block = false, this.shield = 100, this.state = "play", this.ui.show("hud");
    this.reset(), this.ui.show("hud");
  }
  pick() {
    let e = this.v, t = this.lay.bays.filter((o) => o.free && o !== this.lastBay), i = t.filter((o) => {
      let a = Math.hypot(o.x - e.x, o.z - e.z);
      return this.free ? a > 25 && a < 110 : a > 10 && a < 24 + this.parks * 2;
    }), r = i.length ? i : t, s = r[Math.floor(Math.random() * r.length)];
    return this.lastBay = s, { x: s.x, z: s.z, r: s.r, w: s.w, l: s.l, mode: this.parks > 5 && Math.random() < 0.3 ? "out" : "any" };
  }
  get online() {
    return !!this.duel || !!this.free && !!this.world.net;
  }
  hush() {
    this.online ? this.block = true : this.state = "pause";
  }
  pause() {
    this.state !== "play" || this.busy || (this.hush(), this.ui.show("pause"));
  }
  resume() {
    this.state = "play", this.block = false, this.ui.show("hud");
  }
  escape() {
    let e = this.ui.cur;
    if (this.busy) return;
    if (e === "settings") return this.closeSet();
    if (e === "swap") return this.swap.close();
    if (e === "dev") return this.dev.close();
    if (e === "gfx") return this.gx.close();
    if (e === "lobby") return this.arena.act("a-leave");
    this.state === "pause" || this.block ? this.resume() : this.state === "play" ? this.pause() : this.state === "menu" && e !== "home" && this.action("home");
  }
  openSet() {
    let e = this.ui.cur;
    if (e === "settings" || e === "hud" && this.state !== "play") return;
    this.setFrom = e, e === "hud" && this.hush(), this.codeMsg = "", this.ui.show("settings");
  }
  closeSet() {
    let e = this.setFrom || "home";
    this.askReset = false, e === "hud" ? this.resume() : this.ui.show(e);
  }
  relang() {
    this.state === "menu" || !this.level || (this.ui.mapInit(this.lay), this.free && this.world.on && this.world.redraw(), this.duel && this.arena.redraw());
  }
  action(e, t) {
    let i = this.save;
    if (!this.busy) {
      if (e !== "reset" && (this.askReset = false), e === "home") this.world.quit(), this.arena.quit(), this.view !== this.spec && (this.view = this.spec, this.setCar(this.spec), this.wallText()), this.previewPaint(), this.ui.show("home");
      else if (e === "career") this.state === "menu" ? this.ui.show("career") : this.menu("career");
      else if (e === "garage" || e === "world" || e === "rush" || e === "crew") this.codeMsg = "", this.ui.show(e);
      else if (e === "settings") this.openSet();
      else if (e === "closeset") this.closeSet();
      else if (e.startsWith("m-")) this.mob.act(e);
      else if (e.startsWith("c-")) this.swap.act(e, t);
      else if (e.startsWith("d-")) this.dev.act(e, t);
      else if (e.startsWith("g-")) this.gx.act(e, t);
      else if (e.startsWith("r-")) this.rims.act(e, t);
      else if (e.startsWith("a-")) this.arena.act(e, t);
      else if (e.startsWith("w-")) this.world.act(e, t);
      else if (e === "code") this.code(at("#code").value.trim());
      else if (e === "savecopy") this.copy(pack(this.save)), this.codeNote(Ee("saveCp"));
      else if (e === "level") this.start(+t);
      else if (e === "next") this.unlocked(this.idx + 1) ? this.start(this.idx + 1) : this.menu("career");
      else if (e === "restart") this.restart();
      else if (e === "pause") this.pause();
      else if (e === "resume") this.resume();
      else if (e === "quit") this.menu();
      else if (e === "view") this.view = Do(t), this.setCar(this.view), this.wallText(), this.ui.garage();
      else if (e === "take") {
        let r = this.view;
        if (!i.owned.includes(r.id)) {
          if (i.credits < r.price) return this.audio.deny();
          i.credits -= r.price, i.owned.push(r.id), this.audio.buy(), this.gfx.final.uniforms.flash.value = 0.5;
        }
        i.car = r.id, this.spec = r, this.store(), this.ui.wallet(), this.ui.garage();
      } else if (e === "paint") {
        let r = +t, s = Xn[r];
        if (this.car.setPaint(s), s.price && !i.paints.includes(r)) {
          if (i.credits < s.price) return this.audio.deny();
          i.credits -= s.price, i.paints.push(r), this.audio.buy();
        }
        i.paint[this.view.id] = r, this.store(), this.ui.wallet(), this.ui.garage();
      } else if (e === "neon") i.neon = +t, this.car.setNeon(Lo[i.neon]), this.store(), this.ui.garage();
      else if (e === "set") {
        let [r, s] = t.split(":");
        i.set[r] = isNaN(+s) ? s : +s, this.still = 0, r === "quality" && this.quality(), r === "lang" && (lh(s), this.ui.build(), this.relang(), this.ui.show("settings")), this.mob.apply(), this.store(), this.ui.settings();
      } else if (e === "reset") {
        if (!this.askReset) return this.askReset = true, this.ui.settings();
        this.askReset = false, this.save = { ...r0(), set: i.set }, this.store(), this.spec = Do("kite"), this.menu();
      }
    }
  }
  copy(e) {
    let t = () => {
      let i = document.createElement("textarea");
      i.value = e, document.body.append(i), i.select(), document.execCommand("copy"), i.remove();
    };
    navigator.clipboard?.writeText ? navigator.clipboard.writeText(e).catch(t) : t();
  }
  codeNote(e, t) {
    let i = at("#codem");
    i.textContent = e, i.classList.toggle("bad", !!t), i.scrollIntoView({ block: "nearest" });
  }
  code(e) {
    if (e.toLowerCase() === "enes2027") return this.save.credits = 5555555, this.dev.unlock(), this.store(), this.ui.wallet(), this.audio.buy(), this.ui.settings(), this.codeNote(`${Ee("credOk")}. ${Ee("dvOk")}`);
    let t = unpack(e);
    if (!t) return this.audio.deny(), this.codeNote(Ee("codeNo"), true);
    this.save = tidy(t), this.store(), lh(this.save.set.lang), this.audio.volumes(this.save.set.sfx, this.save.set.mus), this.quality(), this.spec = this.view = Do(this.save.car), this.setCar(this.spec), this.wallText(), this.ui.build(), this.ui.show("settings"), this.audio.buy(), this.codeNote(Ee("saveOk"));
  }
  previewPaint() {
    this.car.setPaint(Xn[this.paintOf(this.view)]);
  }
  setting(e, t) {
    this.save.set[e] = t, this.audio.unlock(), this.audio.volumes(this.save.set.sfx, this.save.set.mus), this.mob.tune(e), this.store();
  }
  damage(e, t, i, r, s, o) {
    e > 0.75 && (this.v.driftT = this.v.kick = 0);
    this.rig.shake = Math.min(1.4, this.rig.shake + e * 0.11), !(this.cool > 0 && e < 3) && (e < 0.75 || (this.cool = 0.55, this.hits++, this.comboHits++, this.shield = Math.max(0, this.shield - Math.min(88, 3 + e * 3.4)), this.audio.hit(e), this.fx.sparks(t, i, r, s, Math.min(34, 8 + e * 4)), this.nearP = 0, this.driftP = 0, this.ui.pop(Ee("crash"), "b"), this.rush && (this.clock -= 2, this.combo = 1)));
  }
  step(e, t) {
    let i = this.v;
    this.prev.x = i.x, this.prev.z = i.z, this.prev.r = i.r, this.prev.y = i.y;
    let n = Math.max(1, Math.ceil(i.speed * e / 0.2));
    for (let r = 0; r < n; r++) this.sub(e / n, t);
  }
  sub(e, t) {
    let i = this.v;
    let far = this.free && this.world.out;
    i.step(e, t, this.free ? this.world.grip(this.theme.grip) : this.duel ? this.arena.grip(this.theme.grip) : this.theme.grip), this.cool -= e, this.zapC -= e, this.free && this.world.fence(e);
    if (!far) for (let r of this.boxes) {
      if (i.y > 1.5 && r.kind === "car") continue;
      let s = sh(i, r);
      s.hit && (this.scrape(e, s), this.damage(zl(i, s), s.px, s.pz, s.nx, s.nz, r.kind));
    }
    if (!far) for (let r of this.circles) {
      let s = oh(i, r.x, r.z, r.r);
      s.hit && this.damage(zl(i, s), s.px, s.pz, s.nx, s.nz, "pillar");
    }
    if (!far) for (let r of this.movers.items) {
      if (!r.active || i.y > 1.7) continue;
      let s = sh(i, r.box);
      if (!s.hit) continue;
      if (r.t === "laser") {
        r.on && this.zapC <= 0 && (this.zapC = 1.2, this.hits++, this.comboHits++, this.shield = Math.max(0, this.shield - 24), this.audio.zap(), this.fx.sparks(i.x, r.z, 0, 1, 26), this.rig.shake = 0.9, this.ui.pop(Ee("laser"), "b"), this.rush && (this.combo = 1), this.duel && this.arena.zap());
        continue;
      }
      let o = r.t === "spin" ? r.w * (s.pz - r.box.z) : r.vx, a = r.t === "spin" ? -r.w * (s.px - r.box.x) : r.vz;
      this.damage(zl(i, s, o, a), s.px, s.pz, s.nx, s.nz, r.t);
    }
    this.duel && this.arena.contact(i);
    if (this.free) for (let r of this.world.rivals.values()) {
      if (!r.seen || r.ghost || Math.abs(i.y - r.y) > 1.4) continue;
      let s = sh(i, r.box);
      s.hit && this.damage(zl(i, s, r.vx, r.vz) * 0.5, s.px, s.pz, s.nx, s.nz, "car");
    }
    for (let r of this.level.coneData) {
      if (r.hit) continue;
      let s = oh(i, r.x, r.z, 0.2);
      if (!s.hit) continue;
      r.hit = r.live = true;
      let o = ht(i.speed, 1.4, 26), a = 0.9 * Math.min(1, 26 / Math.max(i.speed, 1));
      r.vx = i.vx * a - s.nx * o * 0.35, r.vz = i.vz * a - s.nz * o * 0.35, r.vy = 1.6 + o * 0.28, r.wx = r.vz * 1.6, r.wz = -r.vx * 1.6, this.hits++, this.comboHits++, this.shield = Math.max(0, this.shield - 4), this.audio.cone(), this.ui.pop(Ee("cone"), "b");
    }
  }
  scrape(e, t) {
    let i = this.v;
    i.speed > 7 && Math.random() < e * 45 && this.fx.scrape(t.px, t.pz, t.nx, t.nz, i.vx, i.vz, i.speed > 40 && !this.mob.on ? 3 : 2);
  }
  draft(e) {
    let t = this.v, i = 0, r = Math.sin(t.r), s = Math.cos(t.r);
    if (t.vf > 22) for (let o of (this.free ? this.world : this.duel ? this.arena : { rivals: new Map() }).rivals.values()) {
      if (!o.seen || o.vx * r + o.vz * s < 18) continue;
      let a = o.box.x - t.x, l = o.box.z - t.z, c = a * r + l * s, h = Math.abs(a * s - l * r);
      c > 3 && c < 45 && h < 2.6 && (i = Math.max(i, Math.min(1, (45 - c) / 30) * Math.min(1, (2.6 - h) / 1.2)));
    }
    t.tow = Qt(t.tow, i, i > t.tow ? 2.5 : 5, e);
  }
  sensors() {
    let e = this.v, t = [], i = Math.sin(e.r), r = Math.cos(e.r), s = [...this.boxes, ...this.free ? this.world.boxes() : this.duel ? this.arena.boxes() : [], ...this.movers.items.filter((o) => o.active && o.t !== "laser").map((o) => o.box), ...this.circles.map((o) => ({ x: o.x, z: o.z, r: 0, hx: o.r, hz: o.r })), ...this.level.coneData.filter((o) => !o.hit).map((o) => ({ x: o.x, z: o.z, r: 0, hx: 0.2, hz: 0.2 }))].filter((o) => Math.hypot(o.x - e.x, o.z - e.z) < 6 + Math.hypot(o.hx, o.hz));
    for (let [o, a, l, c] of [[-0.7, 1, 0, 1], [0, 1, 0, 1], [0.7, 1, 0, 1], [-0.7, -1, 0, -1], [0, -1, 0, -1], [0.7, -1, 0, -1], [1, 0.55, 1, 0], [1, -0.55, 1, 0], [-1, 0.55, -1, 0], [-1, -0.55, -1, 0]]) {
      let h = o * e.hw, f = a * e.hl, u = e.x + h * r + f * i, p = e.z - h * i + f * r, g = l * r + c * i, x = -l * i + c * r, d = 3;
      for (let m of s) d = Math.min(d, jm(u, p, g, x, m, 3));
      t.push({ lx: h, lz: f, nx: l, nz: c, d });
    }
    this.sens = t;
  }
  finish() {
    this.state = "done", this.endT = 0, this.rig.cine = 1e-3, this.rig.cineA = this.tg.r + Math.PI, this.audio.win(), this.fx.burst(this.tg.x, this.tg.z, this.car.neonC), this.gfx.final.uniforms.flash.value = 0.25, this.target.group.visible = false, this.guide.mesh.visible = false, this.arrow.visible = false, this.result = { p: this.st.precision, time: this.clock };
  }
  fail(e) {
    this.state = "fail", this.endT = 0, this.failK = e, this.audio.lose(), this.guide.mesh.visible = false, this.arrow.visible = false;
  }
  showResult() {
    let e = this.save;
    if (this.rush) {
      let c = this.score > e.rush;
      e.rush = Math.max(e.rush, this.score);
      let h = Math.round(this.score * 0.34);
      e.credits += h, this.store(), this.ui.result({ rush: true, tag: Ee("rush"), win: c, title: Ee(c ? "record" : this.failK === "wreck" ? "wrecked" : "timeup"), earned: h, rows: [[Ee("score"), this.score], [Ee("best"), e.rush], [Ee("parks"), this.parks], [Ee("style"), Math.round(this.style)]] });
      return;
    }
    if (this.failK) {
      this.ui.result({ win: false, tag: `${this.idx + 1}. ${this.def[No()]}`, title: Ee("wrecked"), sub: Ee("wreckedS") });
      return;
    }
    let t = this.result, i = this.idx, r = [true, t.time <= this.def.par, this.hits === 0], s = r.filter(Boolean).length, o = e.stars[i], a = 140 + i * 28, l = Math.round((o ? a * 0.35 : a) + Math.max(0, s - o) * 110 + t.p * 120 + this.style * 0.5 + this.got * 45);
    e.stars[i] = Math.max(o, s), e.best[i] = e.best[i] ? Math.min(e.best[i], t.time) : t.time, e.credits += l, this.store(), this.ui.result({ win: true, tag: `${i + 1}. ${this.def[No()]}`, stars: r, next: i < pr.length - 1, title: Ee(t.p > 0.8 ? "perfect" : "parked"), earned: l, rows: [[Ee("time"), `${Uo(t.time)} / ${Uo(this.def.par)}`], [Ee("precision"), "%" + Math.round(t.p * 100)], [Ee("hits"), this.hits], [Ee("style"), Math.round(this.style)], [Ee("chip"), `${this.got}/${this.chips.length}`]] });
  }
  play(e) {
    this.v.man = this.input.man = this.save.set.gear === "man", this.dev.pre();
    let t = this.v, i = this.input.read(), r = this.state === "play";
    this.input.horn = i.horn;
    for (r || Object.assign(i, { steer: 0, throttle: 0, boost: false, hand: true }), this.block && Object.assign(i, { steer: 0, throttle: 0, boost: false, hand: false }), (this.free && this.world.held || this.duel && this.arena.held) && Object.assign(i, { throttle: 0, boost: false, hand: true }), r && !this.started && (i.throttle || i.boost) && (this.started = true), this.draft(e), this.movers.update(e, t.x, t.z), this.acc += e; this.acc >= Jl; ) this.step(Jl, i), this.acc -= Jl;
    let s = this.acc / Jl, o = hi(this.prev.x, t.x, s), a = hi(this.prev.z, t.z, s), l = this.prev.r + fr(t.r - this.prev.r) * s, c = this.car;
    let sf = t.shifts !== this.shiftN && t.shifts > 0 && (t.man || t.vf > 13), df = t.downs !== this.downN && t.downs > 0 && (t.man || t.vf > 10);
    this.downN = t.downs, df && this.audio.down(t.rpm);
    this.shiftN = t.shifts, this.flameT = (this.flameT || 0) - e, sf && (this.flameT = 0.1, this.audio.gear(t.rpm), this.rig.shake += 0.03 + bl(15, 60, t.vf) * 0.07), t.exit > 0 && (t.exit = 0, t.nitro = Math.min(1, t.nitro + 0.12), this.ui.pop(Ee("driftX"), "g"), this.audio.chip()), this.dev.sim(e, i.pop);
    let ry = hi(this.prev.y || 0, t.y, s);
    c.root.position.set(o, ry, a), c.root.rotation.y = l, c.update(e, { h: this.dev.h, y: ry, kick: sf ? 1 : 0, brake: t.braking || t.hand && t.speed > 0.3 || !r, boost: t.boost, lat: t.lat, lon: t.lon, steer: t.steer, v: t.vf, hand: t.hand });
    let h = Math.sin(l), f = Math.cos(l), u = !t.y && (t.slip > 1.5 || t.hand && t.speed > 2.5);
    for (let T = 0; T < 2; T++) {
      let S = (T ? -1 : 1) * (t.hw - 0.18), v = o + S * f - t.lr * h, E = a - S * h - t.lr * f;
      this.fx.skid(T, v, E, l, 0.14, u ? ht(t.slip * 0.12 + 0.12, 0, 0.5) : 0), u && Math.random() < e * (this.mob.on ? 30 : 46 + t.drift * 30) && this.fx.smoke(v, E, t.vx, t.vz, ht(t.slip * 0.3 + 0.2, 0, 1.2));
    }
    if (this.flameT > 0 || t.boost > 0.5 && (t.mod?.nitro || Math.random() < 0.4)) {
      let T = this.spec.exhaust[0], S = this.flameT > 0 || t.mod?.nitro ? 1 : 0.4;
      for (let v of T[0] ? [-1, 1] : [0]) this.fx.flame(o - h * (t.hl + 0.12) + f * T[0] * v, T[1] + ry, a - f * (t.hl + 0.12) - h * T[0] * v, t.vx - h * 4, t.vz - f * 4, S);
    }
    if (t.boost > 0.3) {
      let T = c.neonC, S = this.spec.exhaust[0];
      for (let v of S[0] ? [-1, 1] : [0]) Math.random() < 0.8 && this.fx.thrust(o - h * (t.hl + 0.1) + f * S[0] * v, S[1] + ry, a - f * (t.hl + 0.1) - h * S[0] * v, t.vx - h * 6, t.vz - f * 6, T.r * 2.4, T.g * 2.4, T.b * 2.4);
    }
    this.level.updateCones(e), this.fx.update(e), this.coins.tick(e, this.time.value);
    this.cabin(), this.cab && (sf && this.cab.shift(1), df && this.cab.shift(-1), this.cab.tick(e, t, { horn: this.hornOn, hand: i.hand && r }));
    let p = this.pv || (this.pv = Object.create(t));
    if (Object.setPrototypeOf(p, t), p.x = o, p.y = ry, p.z = a, p.r = l, this.rig.fx = !!this.save.set.fx, this.rig.update(e, p, this.time.value), this.audio.drive(true, t.vf, Math.abs(t.throttle), t.slip + (t.hand && t.speed > 2 ? 1.4 : 0), t.boost, t), !r) {
      this.endT += e, this.endT > (this.state === "done" ? 1.5 : 0.9) && !this.shown && (this.shown = true, this.showResult());
      return;
    }
    this.shown = false, this.failK = null, this.started && (this.clock += this.rush ? -e : e);
    for (let T of this.chips) T.got || Math.hypot(T.x - t.x, T.z - t.z) < 2 + t.speed * e * 0.5 && (T.got = true, this.got++, this.audio.coin(), this.fx.pop(T.x, T.z, 5, 0.9, 0.18), this.fx.pop(T.x, T.z, 4.6, 1.7, 0.5), this.ui.pop(`${Ee("chip")} +45`, "c"));
    t.slip > 1.9 && t.speed > 5 ? this.driftP += t.slip * e * 26 : this.driftP > 0 && t.slip < 1 && (this.driftP > 25 && this.award("drift", Math.round(this.driftP)), this.driftP = 0), this.sensT -= e, this.sensT <= 0 && (this.sensT = 0.05, this.sensors()), this.nearC -= e;
    let g = Math.min(this.sens[6].d, this.sens[7].d, this.sens[8].d, this.sens[9].d);
    this.nearC <= 0 && g < 0.5 && Math.abs(t.vf) > 6 && this.cool <= 0 && (this.nearP = 0.35, this.nearC = 1.4), this.nearP > 0 && (this.nearP -= e, this.nearP <= 0 && this.award("near", 40));
    if (this.duel) return this.arena.play(e, p);
    let x = this.st = e0(t, this.tg), d = t.speed < (this.rush ? 1.1 : 0.5);
    if (x.ok && d && !t.y ? this.hold += e / (this.rush ? 0.3 : 1) : this.hold = Math.max(0, this.hold - e * 3), this.target.update(e, this.rig.cam, this.time.value, x.ok ? 1 : 0, ht(this.hold, 0, 1), x.dist), this.hold >= 1 && (this.rush ? this.scored(x) : this.free ? this.world.parked(x) : this.finish()), this.state !== "play") return;
    if (this.shield <= 0) return this.free ? this.world.wreck() : this.fail("wreck");
    if (this.rush && this.clock <= 0) return this.fail("time");
    let m = Math.min(this.sens[0].d, this.sens[1].d, this.sens[2].d), _ = Math.min(this.sens[3].d, this.sens[4].d, this.sens[5].d), M = t.gear < 0 ? _ : m;
    Math.abs(t.vf) > 0.15 && Math.abs(t.vf) < 7 && M < 1.7 ? (this.beepT -= e, this.beepT <= 0 && (this.audio.beep(t.gear < 0 ? 1180 : 1560), this.beepT = 0.07 + M * 0.26)) : this.beepT = 0, this.guide.update(p, !!this.save.set.guide && x.dist < 18 && t.speed < 9, M < 0.7 && Math.abs(t.vf) > 0.2);
    let y = x.dist > 8.5 && !(this.free && this.world.out);
    if (this.arrow.visible = y && this.rig.mode !== 3, y) {
      let T = Math.atan2(this.tg.x - o, this.tg.z - a), S = 3.4 + Math.sin(this.time.value * 5) * 0.12;
      this.arrow.position.set(o + Math.sin(T) * S, 0.03, a + Math.cos(T) * S), this.arrow.rotation.y = T;
    }
    this.hudT = (this.hudT || 0) - e, this.hudT <= 0 && (this.hudT = 1 / 32, this.hudDraw(x));
  }
  award(e, t) {
    if (this.duel) return;
    this.free && (t = Math.max(1, Math.round(t * 0.5)), this.world.pay(t)), this.style += t, this.rush && (this.score += t), this.ui.pop(`${Ee(e)} +${t}`, "g");
  }
  scored(e) {
    this.parks++, this.comboHits || (this.combo = Math.min(9, this.combo + (this.parks > 1 ? 1 : 0))), this.comboHits = 0;
    let t = Math.round((100 + e.precision * 100 + (this.tg.mode === "out" ? 80 : 0)) * this.combo);
    this.score += t;
    let i = this.tg;
    this.audio.star(this.parks % 3), this.audio.chip(), this.fx.burst(i.x, i.z, this.car.neonC), this.gfx.final.uniforms.flash.value = 0.12, this.tg = this.pick();
    let r = Math.max(5, 12.5 - this.parks * 0.35) + Math.hypot(i.x - this.tg.x, i.z - this.tg.z) * 0.12;
    this.clock = Math.min(75, this.clock + r), this.ui.pop(`+${t}${this.combo > 1 ? ` x${this.combo}` : ""}`, "g"), this.ui.pop(`${Ee("bonus")} +${r.toFixed(0)}`), this.hold = 0, this.shield = Math.min(100, this.shield + 8), this.target.place(this.tg);
    let s = this.movers.items[Math.floor(this.parks / 3)];
    s && !s.active && Math.hypot(s.a[0] - this.v.x, s.a[1] - this.v.z) > 5 && this.activate(s, true);
  }
  hudDraw(e) {
    if (this.free) return this.world.hud(e);
    let t = this.v, i = this.rush, r = e.dist < 6 && e.inside && !e.okDir, s = t.gear < 0 && this.rig.mode < 2 && Math.abs(t.vf) > 0.05;
    this.showCam = s;
    let o = this.idx, a = { 0: this.clock < 9 ? "t1" : this.clock < 16 ? "t4" : null, 1: this.clock < 8 ? "t2" : null, 2: this.clock < 11 ? "t3" : null, 4: this.clock < 10 ? "t5" : null };
    this.ui.hud({ num: i ? "x" + this.combo : o + 1, title: i ? `${Ee("score")} ${this.score}` : this.def[No()], sub: r ? Ee("turn") : this.tg.mode === "out" ? Ee("objOut") : Ee("objAny"), warn: r, clock: Uo(Math.max(0, this.clock)), csub: i ? `${Ee("parks")} ${this.parks}` : `/ ${Uo(this.def.par)}`, low: i ? this.clock < 10 : this.clock > this.def.par, kmh: Math.round(Math.abs(t.vf) * 3.6), gear: Math.abs(t.vf) < 0.1 && !this.input.k.KeyW && !t.throttle ? "P" : t.gear < 0 ? "R" : "D", nitro: t.nitro, shield: this.shield, cam: s, hold: e.ok ? t.speed < 0.5 || i ? Ee("hold") : Ee("stop") : "", prog: ht(this.hold, 0, 1), hint: i || e.ok ? "" : a[o] ? Ee((this.mob.on ? "m" : "") + a[o]) : "" }), this.ui.mapDraw(t, this.tg, this.movers.items, Math.sin(this.time.value * 6) > 0), this.ui.padDraw(t, this.tg, e, this.sens);
  }
  menuTick(e) {
    let t = this.ui.cur, i = this.gfx.w / this.gfx.h, r = ht((i - 1) / 0.75, 0, 1), s = { home: [-1.75, 1.25, 7.4, -1.75, 0.95], garage: [1.15, 1.5, 7.4, 1.15, 0.62], career: [0, 2.2, 9.5, 0, 1], lobby: [-1.75, 1.25, 7.4, -1.75, 0.95], settings: [0, 2.2, 9.5, 0, 1] }[t] || [0, 1.5, 8, 0, 0.8], o = hi(1.75, 1, r), a = this.menuCam, n = this.tmpV ||= new C(), l = Math.sin(this.time.value * 0.22) * 0.25;
    let wh = this.rims.open;
    wh ? this.rims.menu(e, r, o, a) : (a.p.lerp(n.set(s[0] * r + l, s[1], s[2] * o), 1 - Math.exp(-4 * e)), a.l.lerp(n.set(s[3] * r, s[4] - (1 - r) * (t === "garage" ? 2.7 : 0.5), 0), 1 - Math.exp(-4 * e)));
    let c = this.rig.cam;
    c.position.copy(a.p), c.lookAt(a.l), c.fov = Qt(c.fov, 36, 6, e), c.updateProjectionMatrix(), this.wallM.opacity = Qt(this.wallM.opacity, t === "garage" && !wh && r > 0.35 ? 1 : 0, 6, e), this.spun = Math.max(0, (this.spun || 0) - e), this.spun || wh || (this.menuYaw += e * 0.16), this.car.root.position.set(0, 0, 0), this.car.root.rotation.y = this.menuYaw, this.car.update(e, { brake: false, boost: 0, lat: 0, lon: 0, steer: 0.28, v: 0, hand: false }), this.fx.update(e), this.audio.drive(false, 0, 0, 0, 0, 1);
  }
  frame(e) {
    if (this.gx.skip(e)) return;
    let t = (e - (this.last || e)) / 1e3;
    this.last = e;
    let i = ht(t, 0, 0.05), r = this.gfx.final.uniforms;
    if (this.fade = ht(this.fade + Math.sign(this.fadeTo - this.fade) * i * 5, 0, 1), r.fade.value = this.fade, r.flash.value = Qt(r.flash.value, 0, 6, i), r.spd.value = Qt(r.spd.value, this.state === "play" && this.save.set.fx ? Math.min(1, bl(36, 103, this.v.speed) * 0.85 + (this.v.speed > 14 ? this.v.boost * 0.22 : 0) + this.v.tow * 0.25) : 0, 5, i), r.mb.value = this.mob.on || this.gfx.q.mblur !== 1 ? 0 : r.spd.value * 0.05, this.after && this.fade >= 1) {
      let o = this.after;
      this.after = null, o(), this.wait = true, at("#load").classList.remove("gone"), this.ui.el.classList.add("busy"), this.prep().then(() => {
        at("#load").classList.add("gone"), this.ui.el.classList.remove("busy"), this.wait = false, this.fadeTo = 0, this.busy = false, this.last = performance.now(), this.gfx.hold = 1.5;
      });
    }
    if (this.state === "boot" || this.wait) return;
    let s = this.state === "pause";
    s || (this.time.value += i), this.state === "menu" ? this.menuTick(i) : s ? this.audio.drive(false, 0, 0, 0, 0, 1) : this.play(i), this.free && this.world.tick(i), this.duel && this.arena.tick(i), this.horns(), this.gfx.adapt(t), this.save.set.quality === "auto" && this.gfx.scale <= 0.56 && this.gfx.ft > 21 * this.gfx.slack && this.gfx.qname !== "low" && (this.autoQ = this.gfx.qname === "high" ? "medium" : "low", this.gx.apply());
    this.rims.tick(i);
    if (s && !this.free && this.fade === this.fadeTo && r.flash.value < 0.01) {
      if (this.still > 2) return;
      this.still++;
    } else this.still = 0;
    this.gx.feed(i), this.draw();
  }
  draw() {
    let e = this.gfx, t = this.rig.cam, i = this.car.root.position, r = this.sun, w = this.state !== "menu" && this.level?.town, far = w && this.world.out, sd = this.state === "menu" ? 1 : e.q.sd, s = (this.state === "menu" ? 8 : far ? 92 : w ? 62 : 24) * sd, fk = Math.max(1, sd), o = r.shadow.camera;
    o.right !== s && (o.left = o.bottom = -s, o.right = o.top = s, o.far = (w ? 380 : 90) * fk, r.shadow.bias = w ? -2e-4 : -5e-4, r.shadow.normalBias = (w ? 0.05 : 0.03) * fk, o.updateProjectionMatrix());
    let a = s * 2 / r.shadow.mapSize.x * 8, fill = e.q.fill, dx = Math.sin(this.car.root.rotation.y), dz = Math.cos(this.car.root.rotation.y);
    w && (dx = t.matrixWorld.elements[8] * -5, dz = t.matrixWorld.elements[10] * -5);
    let l = this.state === "menu" ? 0 : i.x + dx * 7, c = this.state === "menu" ? 0 : i.z + dz * 7;
    r.target.position.set(Math.round(l / a) * a, 0, Math.round(c / a) * a), r.position.copy(r.target.position).addScaledVector(this.sunDir, (w ? 220 : 45) * fk);
    this.state === "menu" || this.rig.mode === 3 ? cut.uCar.value.set(0, -999, 0) : cut.uCar.value.set(i.x, 1, i.z);
    w && this.level.ring?.cull(i.x, i.z);
    let h = this.floorMat.userData.u;
    h.uReflOn.value = 0;
    if (live.rt && this.state !== "menu" && this.car.root.visible) w && w.fill(i.x, i.z, 42), h.uRefl.value = null, this.car.root.visible = false, live.step(e.r, this.scene, i.x, 0.85, i.z), this.car.root.visible = true, live.u.uPK.value = 0.85;
    let cab = this.state !== "menu" && this.cab;
    cab && this.state !== "pause" && cab.views(e.r, w);
    w && w.fill(t.position.x, t.position.z, 170 * fill, t.matrixWorld.elements[8] * -1, t.matrixWorld.elements[10] * -1);
    if (h.uTime.value = this.time.value, this.mirror.on && (h.uRefl.value = null, this.mirror.render(e.r, this.scene, t), h.uRefl.value = this.mirror.rt.texture), h.uReflOn.value = this.mirror.on ? 1 : 0, e.render(this.scene, t, this.time.value, cab), this.showCam && this.state === "play" && !this.block) {
      let f = this.car.root.rotation.y, u = Math.sin(f), p = Math.cos(f), g = this.v.hl + 0.12;
      if (this.rear.position.set(i.x - u * g, 1.02, i.z - p * g), this.rear.lookAt(i.x - u * (g + 4), -0.75, i.z - p * (g + 4)), !this.camBox) {
        let M = getComputedStyle(this.ui.h.cam), y = this.zoom;
        this.camBox = [parseFloat(M.width) * y, parseFloat(M.height) * y, parseFloat(M.top) * y, 4 * y];
      }
      let [x, d, m, _] = this.camBox;
      e.inset(this.scene, this.rear, (e.w - x) / 2 + _, e.h - m - d + _, x - _ * 2, d - _ * 2);
    }
  }
  prep() {
    let e = this.gfx.r;
    e.setRenderTarget(this.gfx.rt);
    let t = e.compileAsync(this.scene, this.rig.cam).catch(() => {
    });
    return e.setRenderTarget(null), t;
  }
  async boot() {
    let e = document.querySelector("#load b"), t = async (i) => {
      e.style.width = i + "%", await new Promise((r) => setTimeout(r, 16));
    };
    await t(15), await Promise.all([document.fonts.load("900 40px Saira", "VALET 2099 ŞİĞ"), document.fonts.load("700 40px Saira", "VLT")]).catch(() => {
    }), await t(35), this.setTheme("studio"), await t(55);
    this.setCar(this.spec), this.target.paint(), await t(80), this.buildStudio(), this.state = "menu", this.fade = 1, this.fadeTo = 0, await this.prep(), await t(100), this.ui.show("home"), document.getElementById("load").classList.add("gone"), this.gfx.r.setAnimationLoop((i) => this.frame(i)), setTimeout(() => warm(this.gfx.r), 400);
  }
}, Ov = new hh();
export { Ov, grit, neonK, Il, Do, Xn, Lo, Kc, DROP, LIFT, mr, jm, sh, ht, Qt, fr, Ee, No, at, Hl, e0 }
