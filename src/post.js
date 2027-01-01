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

export const FINAL = `varying vec2 vUv;uniform sampler2D tex,bloom,ao,flare;uniform float exposure,bloomAmt,ca,sat,aoK,spd,mb,time,vig;uniform vec3 tint,shadow;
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
#ifdef BLOOM
c+=texture2D(bloom,vUv).rgb*bloomAmt;
#endif
#ifdef FLARE
vec2 gd=q*.62;vec3 fl=vec3(0.);
for(int i=0;i<4;i++){vec2 s=.5-q+gd*float(i)*.85;float w=pow(max(1.-length(s-.5)*1.5,0.),4.);
fl+=max(texture2D(flare,s).rgb-.5,vec3(0.))*w*(i==0?vec3(1.,.55,.35):i==1?vec3(.5,.8,1.):i==2?vec3(1.,.8,.45):vec3(.7,.6,1.));}
vec2 hs=.5-q-normalize(q+1e-5)*.42;fl+=max(texture2D(flare,hs).rgb-.7,vec3(0.))*pow(max(1.-length(hs-.5)*1.45,0.),5.)*vec3(.9,.7,.6);
c+=min(fl,vec3(3.))*.09;
#endif
if(spd>.01&&r>.11){float an=atan(q.y,q.x)*28.,id=floor(an),h1=fract(sin(id*91.7)*4375.5),h2=fract(h1*37.3);
float ph=fract(sqrt(r)*1.1-time*(1.6+h1*1.4)+h2);
c+=vec3(.8,.86,.92)*step(.62,h1)*smoothstep(.5,.0,abs(fract(an)-.5))*smoothstep(.0,.5,ph)*smoothstep(1.,.7,ph)*smoothstep(.12,.46,r)*spd*.2;}
c*=exposure*tint;
c*=1.0333;
#ifdef RICH
float lx=dot(c,vec3(.2126,.7152,.0722)),ll=aces(vec3(lx)).g;
vec3 hc=c*ll/max(lx,1e-4);float pk=max(hc.r,max(hc.g,hc.b));
if(pk>1.)hc=mix(vec3(ll),hc,(1.-ll)/max(pk-ll,1e-4));
c=mix(aces(c),hc,.42);
#else
c=aces(c);
#endif
float l=dot(c,vec3(.2126,.7152,.0722));
c=mix(vec3(l),c,sat);
c+=shadow*(1.-l)*(1.-l);
c*=1.-r*.84*vig;
c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
#ifdef RICH
c=mix(c,c*c*(3.-2.*c),.2);
float lg=dot(c,vec3(.299,.587,.114));
c*=mix(vec3(.965,.995,1.04),vec3(1.025,1.,.965),smoothstep(.1,.75,lg));
c=mix(vec3(lg),c,1.05);
#endif
gl_FragColor=vec4(c,1.);}`

export const OUT = `varying vec2 vUv;uniform sampler2D tex;uniform vec2 px;uniform float time,flash,fade,sharp,grain;
float L(vec3 c){return dot(c,vec3(.299,.587,.114));}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+time)*43758.5453);}
vec3 t(vec2 o){return texture2D(tex,vUv+o*px).rgb;}
void main(){
vec3 m=t(vec2(0.)),n=t(vec2(0.,1.)),s=t(vec2(0.,-1.)),e=t(vec2(1.,0.)),w=t(vec2(-1.,0.)),c;
#if MODE==2
vec3 mn=min(min(n,s),min(e,w)),mx=max(max(n,s),max(e,w));
vec3 h0=min(mn,m)/(4.*mx+1e-4),h1=(1.-max(mx,m))/min(4.*mn-4.,vec3(-1e-4)),lb=max(-h0,h1);
float l=max(-.1875,min(max(lb.r,max(lb.g,lb.b)),0.))*sharp;
c=(l*(n+s+e+w)+m)/(4.*l+1.);
#elif MODE==0
c=m+(m*4.-n-s-e-w)*.25*sharp;
#else
float lm=L(m),ln=L(n),ls=L(s),le=L(e),lw=L(w);
float lo=min(lm,min(min(ln,ls),min(le,lw))),hi=max(lm,max(max(ln,ls),max(le,lw)));
if(hi-lo<max(.05,hi*.14)){c=m+(m*4.-n-s-e-w)*.25*sharp;}
else{
float a=L(t(vec2(-1.,1.))),b=L(t(vec2(1.,1.))),f=L(t(vec2(-1.,-1.))),g=L(t(vec2(1.,-1.)));
vec2 d=vec2(-((a+b)-(f+g)),(a+f)-(b+g));
float k=1./(min(abs(d.x),abs(d.y))+max((a+b+f+g)*.03125,.0078125));
d=clamp(d*k,-8.,8.);
vec3 x=.5*(t(d*(1./3.-.5))+t(d*(2./3.-.5)));
vec3 y=x*.5+.25*(t(d*-.5)+t(d*.5));
float ly=L(y);c=ly<min(lo,min(min(a,b),min(f,g)))||ly>max(hi,max(max(a,b),max(f,g)))?x:y;}
#endif
#ifndef RAW
c+=(h(gl_FragCoord.xy)-.5)*(.008+grain*.13*(1.-.65*L(c)));
c=mix(c,vec3(1.),flash)*(1.-fade);
#endif
gl_FragColor=vec4(c,1.);}`

export const COPY = `varying vec2 vUv;uniform sampler2D tex;
void main(){gl_FragColor=texture2D(tex,vUv);}`

export const HIST = `varying vec2 vUv;uniform sampler2D tex,dep;uniform vec2 pr;
void main(){gl_FragColor=vec4(min(texture2D(tex,vUv).rgb,vec3(40.)),pr.y/(textureLod(dep,vUv,0.).x*2.-1.+pr.x));}`

export const EASU = `varying vec2 vUv;uniform sampler2D tex;
vec3 T(ivec2 p){return texelFetch(tex,clamp(p,ivec2(0),textureSize(tex,0)-1),0).rgb;}
float Y(vec3 c){return c.b*.5+c.r*.5+c.g;}
void S(inout vec2 dr,inout float ln,float w,float a,float b,float c,float d,float e){
float dx=d-b,dy=e-a,lx=clamp(abs(dx)/max(max(abs(d-c),abs(c-b)),1e-5),0.,1.),ly=clamp(abs(dy)/max(max(abs(e-c),abs(c-a)),1e-5),0.,1.);
dr+=vec2(dx,dy)*w;ln+=(lx*lx+ly*ly)*w;}
void K(inout vec3 ac,inout float aw,vec2 o,vec2 dr,vec2 l2,float lob,float clp,vec3 c){
vec2 v=vec2(dot(o,dr),dot(o,vec2(-dr.y,dr.x)))*l2;float d2=min(dot(v,v),clp),wb=.4*d2-1.,wa=lob*d2-1.;
wb*=wb;wa*=wa;wb=1.5625*wb-.5625;float w=wb*wa;ac+=c*w;aw+=w;}
void main(){
vec2 p=vUv*vec2(textureSize(tex,0))-.5;ivec2 o=ivec2(floor(p));p-=vec2(o);
vec3 b=T(o+ivec2(0,-1)),c=T(o+ivec2(1,-1)),e=T(o+ivec2(-1,0)),f=T(o),g=T(o+ivec2(1,0)),h=T(o+ivec2(2,0)),i=T(o+ivec2(-1,1)),j=T(o+ivec2(0,1)),k=T(o+ivec2(1,1)),l=T(o+ivec2(2,1)),n=T(o+ivec2(0,2)),q=T(o+ivec2(1,2));
float bL=Y(b),cL=Y(c),eL=Y(e),fL=Y(f),gL=Y(g),hL=Y(h),iL=Y(i),jL=Y(j),kL=Y(k),lL=Y(l),nL=Y(n),qL=Y(q);
vec2 dr=vec2(0.);float ln=0.;
S(dr,ln,(1.-p.x)*(1.-p.y),bL,eL,fL,gL,jL);S(dr,ln,p.x*(1.-p.y),cL,fL,gL,hL,kL);
S(dr,ln,(1.-p.x)*p.y,fL,iL,jL,kL,nL);S(dr,ln,p.x*p.y,gL,jL,kL,lL,qL);
float d2=dot(dr,dr);if(d2<1./32768.)dr=vec2(1.,0.);else dr*=inversesqrt(d2);
ln*=.5;ln*=ln;float st=1./max(abs(dr.x),abs(dr.y));
vec2 l2=vec2(1.+(st-1.)*ln,1.-.5*ln);float lob=.5-.29*ln,clp=1./lob;
vec3 ac=vec3(0.);float aw=0.;
K(ac,aw,vec2(0.,-1.)-p,dr,l2,lob,clp,b);K(ac,aw,vec2(1.,-1.)-p,dr,l2,lob,clp,c);K(ac,aw,vec2(-1.,1.)-p,dr,l2,lob,clp,i);K(ac,aw,vec2(0.,1.)-p,dr,l2,lob,clp,j);
K(ac,aw,-p,dr,l2,lob,clp,f);K(ac,aw,vec2(-1.,0.)-p,dr,l2,lob,clp,e);K(ac,aw,vec2(1.,1.)-p,dr,l2,lob,clp,k);K(ac,aw,vec2(2.,1.)-p,dr,l2,lob,clp,l);
K(ac,aw,vec2(2.,0.)-p,dr,l2,lob,clp,h);K(ac,aw,vec2(1.,0.)-p,dr,l2,lob,clp,g);K(ac,aw,vec2(1.,2.)-p,dr,l2,lob,clp,q);K(ac,aw,vec2(0.,2.)-p,dr,l2,lob,clp,n);
gl_FragColor=vec4(clamp(ac/aw,min(min(f,g),min(j,k)),max(max(f,g),max(j,k))),1.);}`

export const AIR = `varying vec2 vUv;uniform sampler2D dep;uniform mat4 inv;uniform vec3 eye,lampC,headC,hp,hd,sunC,fogC;uniform vec3 sun;uniform float mist,asp,time;
#if LAMPS>0
uniform vec4 lamp[LAMPS];
#endif
float air(vec3 q,vec3 d,float D){float b=dot(q,d),s=1./sqrt(max(dot(q,q)-b*b,.04));return s*(atan((D+b)*s)-atan(b*s));}
void main(){
float z=textureLod(dep,vUv,0.).x;vec4 w=inv*vec4(vec3(vUv,z)*2.-1.,1.);vec3 v=w.xyz/w.w-eye;float D=length(v);vec3 d=v/D;D=min(D,260.);
float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
vec3 c=vec3(0.);float a=0.;
if(mist>0.){float e=d.y*.3;e=abs(e)<1e-3?1e-3:e;
float m=mist*exp(-max(eye.y,0.)*.3)*(1.-exp(clamp(-D*e,-20.,6.)))/e;
vec3 p=eye+d*min(D,38.);m*=.55+.9*(.5+.25*(sin(p.x*.11+time*.3)+sin(p.z*.13-time*.22+p.x*.05)));
a=min(1.-exp(-m),.55);c+=fogC*a;}
#if LAMPS>0
for(int i=0;i<LAMPS;i++)if(lamp[i].w>0.){vec3 q=eye-lamp[i].xyz;vec3 p=q+d*clamp(-dot(q,d),0.,D);
float k=smoothstep(.62,.97,-p.y/max(length(p),.05));if(k>0.)c+=lampC*lamp[i].w*k*k*air(q,d,D);}
if(headC.r>0.){float L=min(D,34.)/14.;
for(int i=0;i<14;i++){vec3 q=eye+d*(float(i)+j)*L-hp;float l=dot(q,hd);if(l>0.){vec3 o=q-hd*l;o.y*=1.5;
c+=headC*L*smoothstep(1.,.1,length(o)/(l*.36+.75))*exp(-l*.11)*smoothstep(0.,1.2,l);}}}
#endif
#if RAYS>0
if(sun.z>0.){vec2 s=(sun.xy-vUv)/float(RAYS)*.92,u=vUv+s*j;float l=0.,g=1.;
for(int i=0;i<RAYS;i++){l+=step(.99999,textureLod(dep,clamp(u,0.,1.),0.).x)*g;g*=.965;u+=s;}
vec2 r=(vUv-sun.xy)*vec2(asp,1.);c+=sunC*sun.z*l/float(RAYS)*(.16+.84*exp(-dot(r,r)*5.));}
#endif
gl_FragColor=vec4(c,a);}`

export const MOVE = `varying vec2 vUv;uniform sampler2D tex,dep;uniform mat4 inv,old;uniform vec4 car;uniform vec4 box;uniform float amt;
vec3 W(vec2 u){vec4 w=inv*vec4(vec3(u,textureLod(dep,u,0.).x)*2.-1.,1.);return w.xyz/w.w;}
bool own(vec3 w){vec2 r=w.xz-car.xy;return w.y>box.w+.03&&w.y<box.w+box.z&&abs(r.x*car.w-r.y*car.z)<box.x&&abs(r.x*car.z+r.y*car.w)<box.y;}
void main(){
vec3 c=texture2D(tex,vUv).rgb,w=W(vUv);
if(!own(w)){vec4 p=old*vec4(w,1.);
if(p.w>.1){vec2 v=(vUv-(p.xy/p.w*.5+.5))*amt;float l=length(v);v*=min(1.,.045/max(l,1e-5));
if(l>.0006){float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),n=1.;
for(int i=0;i<9;i++){vec2 u=clamp(vUv+v*((float(i)+j)/9.-.5),0.,1.);if(!own(W(u))){c+=min(textureLod(tex,u,0.).rgb,vec3(30.));n+=1.;}}
c/=n;}}}
gl_FragColor=vec4(c,1.);}`

export const LENS = `varying vec2 vUv;uniform sampler2D tex,dep;uniform vec2 pr;uniform vec4 foc;
float Z(vec2 u){return pr.y/(textureLod(dep,u,0.).x*2.-1.+pr.x);}
float C(float z){return clamp((abs(z-foc.x)-foc.y)/max(z,1.)*1.9,0.,1.);}
void main(){
vec3 c=texture2D(tex,vUv).rgb;float z=Z(vUv),k=C(z);
if(k>.02){float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,n=1.;
for(int i=0;i<30;i++){float r=sqrt((float(i)+.5)/30.),a=float(i)*2.39996+j;
vec2 u=vUv+vec2(cos(a)*foc.w,sin(a))*r*k*foc.z;float y=Z(u),g=y<z-.4?C(y):1.;
c+=min(textureLod(tex,u,0.).rgb,vec3(24.))*g;n+=g;}
c/=n;}
gl_FragColor=vec4(c,1.);}`
