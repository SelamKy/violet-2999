export const AO = `varying vec2 vUv;uniform sampler2D dep;uniform vec4 pr;uniform vec2 px;uniform float rad;
float dz(vec2 u){return pr.w/(textureLod(dep,u,0.).x*2.-1.+pr.z);}
vec3 vp(vec2 u){float z=dz(u);return vec3((u*2.-1.)*z/pr.xy,-z);}
void main(){
vec3 p=vp(vUv);
if(-p.z>70.){gl_FragColor=vec4(1.,-p.z,0.,1.);return;}
vec3 l=p-vp(vUv-vec2(px.x,0.)),r=vp(vUv+vec2(px.x,0.))-p,d=p-vp(vUv-vec2(0.,px.y)),t=vp(vUv+vec2(0.,px.y))-p;
vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(d.z)<abs(t.z)?d:t));
float ph=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
float sr=min(rad*pr.y*.5/-p.z,.16),s=0.;
for(int i=0;i<TAPS;i++){
float k=(float(i)+ph)/float(TAPS),a=(k*TURNS+ph)*6.2831853;
vec2 o=vec2(cos(a)*pr.x/pr.y,sin(a))*k*sr;
vec3 v=vp(vUv+o)-p;float q=dot(v,v);
s+=max(0.,dot(v,n)-.012-.0016*-p.z)/(q+.02)*max(0.,1.-q/(rad*rad));}
float a=pow(clamp(1.-s*1.5/float(TAPS),0.,1.),1.35);
gl_FragColor=vec4(mix(a,1.,smoothstep(40.,70.,-p.z)),-p.z,0.,1.);}`

export const AOBLUR = `varying vec2 vUv;uniform sampler2D tex;uniform vec2 px;
void main(){vec2 c=texture2D(tex,vUv).rg;float s=0.,w=0.;
for(int x=-2;x<=2;x++)for(int y=-2;y<=2;y++){vec2 t=texture2D(tex,vUv+vec2(float(x),float(y))*px).rg;
float k=max(0.,1.-abs(t.g-c.g)/(.06*c.g+.05))+1e-4;s+=t.r*k;w+=k;}
gl_FragColor=vec4(s/w,c.g,0.,1.);}`

export const FINAL = `varying vec2 vUv;uniform sampler2D tex,bloom,ao;uniform float exposure,bloomAmt,ca,sat,aoK,spd,mb,time;uniform vec3 tint,shadow;
vec3 aces(vec3 c){
const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777);
const mat3 B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);
c=A*c;vec3 a=c*(c+.0245786)-.000090537;vec3 b=c*(.983729*c+.432951)+.238081;return clamp(B*(a/b),0.,1.);}
void main(){
vec2 q=vUv-.5;float r=dot(q,q);
vec2 o=q*r*ca;
vec3 c=vec3(texture2D(tex,vUv+o).r,texture2D(tex,vUv).g,texture2D(tex,vUv-o).b);
c=min(c,vec3(80.));
float eg=smoothstep(.1,.42,r);
if(mb>.002&&eg>0.){for(int i=1;i<5;i++)c+=min(texture2D(tex,vUv-q*mb*eg*float(i)).rgb,vec3(12.));c*=.2;}
if(aoK>0.){float a=texture2D(ao,vUv).r;c*=mix(1.,a,aoK*(1.-smoothstep(.7,2.4,max(c.r,max(c.g,c.b)))));}
c+=texture2D(bloom,vUv).rgb*bloomAmt;
if(spd>.01&&r>.11){float an=atan(q.y,q.x)*28.,id=floor(an),h1=fract(sin(id*91.7)*4375.5),h2=fract(h1*37.3);
float ph=fract(sqrt(r)*1.1-time*(1.6+h1*1.4)+h2);
c+=vec3(.8,.86,.92)*step(.62,h1)*smoothstep(.5,.0,abs(fract(an)-.5))*smoothstep(.0,.5,ph)*smoothstep(1.,.7,ph)*smoothstep(.12,.46,r)*spd*.2;}
c*=exposure*tint;
c=aces(c*1.0333);
float l=dot(c,vec3(.2126,.7152,.0722));
c=mix(vec3(l),c,sat);
c+=shadow*(1.-l)*(1.-l);
c*=1.-r*.42;
c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
gl_FragColor=vec4(c,1.);}`

export const OUT = `varying vec2 vUv;uniform sampler2D tex;uniform vec2 px;uniform float time,flash,fade,sharp;
float L(vec3 c){return dot(c,vec3(.299,.587,.114));}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+time)*43758.5453);}
vec3 t(vec2 o){return texture2D(tex,vUv+o*px).rgb;}
void main(){
vec3 m=t(vec2(0.)),n=t(vec2(0.,1.)),s=t(vec2(0.,-1.)),e=t(vec2(1.,0.)),w=t(vec2(-1.,0.));
float lm=L(m),ln=L(n),ls=L(s),le=L(e),lw=L(w);
float lo=min(lm,min(min(ln,ls),min(le,lw))),hi=max(lm,max(max(ln,ls),max(le,lw)));
vec3 c;
if(hi-lo<max(.05,hi*.14)){c=m+(m*4.-n-s-e-w)*.25*sharp;}
else{
float a=L(t(vec2(-1.,1.))),b=L(t(vec2(1.,1.))),f=L(t(vec2(-1.,-1.))),g=L(t(vec2(1.,-1.)));
vec2 d=vec2(-((a+b)-(f+g)),(a+f)-(b+g));
float k=1./(min(abs(d.x),abs(d.y))+max((a+b+f+g)*.03125,.0078125));
d=clamp(d*k,-8.,8.);
vec3 x=.5*(t(d*(1./3.-.5))+t(d*(2./3.-.5)));
vec3 y=x*.5+.25*(t(d*-.5)+t(d*.5));
float ly=L(y);c=ly<min(lo,min(min(a,b),min(f,g)))||ly>max(hi,max(max(a,b),max(f,g)))?x:y;}
c+=(h(gl_FragCoord.xy)-.5)*.008;
c=mix(c,vec3(1.),flash)*(1.-fade);
gl_FragColor=vec4(c,1.);}`
