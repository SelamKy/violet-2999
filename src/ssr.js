import { Pe, pt } from './three.js'

export const SS = { q: { value: new pt(0, 16, 40, 6) }, tex: { value: null }, old: { value: new Pe() }, car: { value: new Pe() } }

export const ssrOf = own => ({ uSH: SS.tex, uSQ: SS.q, uSV: own ? SS.car : SS.old })

export const SSRGL = `uniform sampler2D uSH;uniform mat4 uSV;uniform vec4 uSQ;
float ssd(vec4 c,out vec2 u){u=c.xy/c.w*.5+.5;ivec2 z=textureSize(uSH,0);return c.w-texelFetch(uSH,clamp(ivec2(u*vec2(z)),ivec2(0),z-1),0).a;}
vec4 ssr(vec3 P,vec3 R,float rg){
float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),pv=.04;vec2 u;
for(int i=0;i<40;i++){
if(float(i)>=uSQ.y)break;
float k=(float(i)+.3+j)/uSQ.y,t=.05+uSQ.z*k*k;
vec4 c=uSV*vec4(P+R*t,1.);
if(c.w<.15)break;
float d=ssd(c,u);
if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)break;
if(d>0.&&d<max(.3,(t-pv)*1.5)){
float a=pv,b=t;
for(int m=0;m<5;m++){float h=(a+b)*.5;if(ssd(uSV*vec4(P+R*h,1.),u)>0.)b=h;else a=h;}
ssd(uSV*vec4(P+R*b,1.),u);
vec2 e=smoothstep(vec2(0.),vec2(.1),min(u,1.-u));
return vec4(min(textureLod(uSH,u,rg*uSQ.w).rgb,vec3(14.)),e.x*e.y*(1.-smoothstep(.55,1.,b/uSQ.z)));}
pv=t;}
return vec4(0.);}
`
