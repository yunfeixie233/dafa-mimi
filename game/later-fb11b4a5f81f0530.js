/*fb11b4a5f81f0530*/var later=(()=>{var St=Object.defineProperty;var Ho=Object.getOwnPropertyDescriptor;var $o=Object.getOwnPropertyNames;var Yo=Object.prototype.hasOwnProperty;var Qo=(e,r)=>{for(var a in r)St(e,a,{get:r[a],enumerable:!0})},Xo=(e,r,a,i)=>{if(r&&typeof r=="object"||typeof r=="function")for(let p of $o(r))!Yo.call(e,p)&&p!==a&&St(e,p,{get:()=>r[p],enumerable:!(i=Ho(r,p))||i.enumerable});return e};var Ko=e=>Xo(St({},"__esModule",{value:!0}),e);var vr={};Qo(vr,{createMotion:()=>Fo,createRig:()=>go,dress:()=>fo,loadPrints:()=>Wo,tailor:()=>qo});var Ht=shared[0];var qe=shared[1],Xe=shared[2];var kt=shared[3];var $t=shared[4];var Yt=shared[5];var Gt=2;var Le=shared[6];var Qt=shared[7],Xt=1016;var Kt=1006;var De=shared[8];var Rt=shared[9];var Ue=shared[10];var Zt=1023;var Jt=shared[11];var ot=shared[12];var eo=shared[13];var to=shared[14];var gt=shared[15],Et=shared[16];var Pt=shared[17];var oo=shared[18];var ro=shared[19];var no=shared[20],He=shared[21];var so=([e,r,a])=>[e*2.5,(r+.834)*2.5,a*2.5],ao=e=>{let r=e<0?"L":"R";return[["ear"+r,"head",[.2*e,.63,.565]],["blade"+r,"chest",[.15*e,.12,.27]],["arm"+r,"blade"+r,[.19*e,-.09,.37]],["fore"+r,"arm"+r,[.205*e,-.37,.31]],["hand"+r,"fore"+r,[.185*e,-.66,.35]],["fingers"+r,"hand"+r,[.183*e,-.765,.42]],["thigh"+r,"hips",[.16*e,-.05,-.36]],["shin"+r,"thigh"+r,[.23*e,-.36,-.27]],["foot"+r,"shin"+r,[.19*e,-.62,-.49]],["toes"+r,"foot"+r,[.19*e,-.775,-.42]]]},_t=[[.1,-.56],[.112,-.64],[.15,-.725],[.208,-.78],[.269,-.826],[.329,-.864],[.389,-.885],[.449,-.9],[.51,-.908]],ht=[["hips",null,[0,0,-.4]],["loin","hips",[0,.03,-.13]],["chest","loin",[0,.02,.14]],["neck","chest",[0,.12,.38]],["head","neck",[0,.29,.5]],..._t.map(([e,r],a)=>["tail"+a,a?"tail"+(a-1):"hips",[0,e,r]]),...ao(-1),...ao(1)].map(([e,r,a])=>[e,r,so(a)]),xt=Object.fromEntries(ht.map(([e],r)=>[e,r])),rt=Object.fromEntries(ht.map(([e,,r])=>[e,r])),co=_t.map(([e,r],a)=>{let i=(A,u)=>Math.atan2(u[0]-A[0],A[1]-u[1]),p=A=>i(_t[Math.min(A,7)],_t[Math.min(A,7)+1]);return p(a)-(a?p(a-1):0)}),dt={at:so([.131,.437,.8]),r:[.05*2.5,.056*2.5]};var Re=3.141592653589793,nt=6.283185307179586,ce=shared[22],X=shared[23],Ve=shared[24];var Se=shared[25];var he=shared[26],Fe=shared[27],me=shared[28];var Ot=shared[29],ue=shared[30],q=shared[31];var ut=[2.8,1.86],po=.8,Zo=.056,at=.23,mt=e=>2.69+.062*((Math.abs(e)-.17)/.17)**2+.03*Math.max(0,1-Math.abs(e)/.13),io=e=>Math.sqrt(Math.max(0,1-(e/at)**2)),Jo=(e,r)=>{let a=Math.abs(e);return .05*(1-q(.03,.17,a))*q(-.006,.006,r)*(1-q(.02,.15,r))-.075*q(.06,.22,a)*(1-q(.25,.42,a))*(1-q(.03,.2,Math.abs(r)))};var Ct=`
uniform float gape;
float lips(vec3 p){float a=(abs(p.x)-.17)/.17;return p.y-2.69-.062*a*a-.03*max(0.,1.-abs(p.x)/.13);}
float chin(vec3 p){return sqrt(max(0.,1.-p.x*p.x/${(at*at).toFixed(4)}))*smoothstep(1.84,2.1,p.z)*smoothstep(2.28,2.5,p.y);}`,ho=`
{
float k=chin(p)*(1.-smoothstep(-.012,-.002,lips(p)))*gape*${po},s=sin(k),c=cos(k);
vec2 f=p.yz-vec2(${ut[0].toFixed(2)},${ut[1].toFixed(2)});
p.yz=vec2(${ut[0].toFixed(2)},${ut[1].toFixed(2)})+vec2(f.x*c-f.y*s,f.y*c+f.x*s);
float a=abs(at.x),d=lips(at);
p.y+=gape*smoothstep(1.95,2.1,at.z)*(.05*(1.-smoothstep(.03,.17,a))*smoothstep(-.006,.006,d)*(1.-smoothstep(.02,.15,d))-.075*smoothstep(.06,.22,a)*(1.-smoothstep(.25,.42,a))*(1.-smoothstep(.03,.2,abs(d))));
}`,xo=`if(gape>.02&&at.z>2.&&abs(at.x)<${at}&&lips(at)<.001&&lips(at)>-${Zo}*smoothstep(.02,.3,gape)*pow(max(0.,1.-at.x*at.x/${(at*at).toFixed(4)}),.25))discard;`,er=[.13,.035,.04],tr=[.46,.17,.17],or=[.8,.42,.42],lo=[.97,.94,.86];function rr(){let e=[],r=[],a=[],i=[],p=[],A=(y,R,h)=>(e.push(...y),r.push(R),a.push(Jo(y[0],.012*(1-2*R))),i.push(...h),r.length-1),u=(y,R,h)=>{let F=r.length;for(let g=0;g<=y;g++)for(let P=0;P<=R;P++)A(...h(g/y,P/R));for(let g=0;g<y;g++)for(let P=0;P<R;P++){let f=F+g*(R+1)+P,E=f+R+1;p.push(f,E,f+1,E,E+1,f+1)}},O=y=>2.245-2.1*y*y;u(12,8,(y,R)=>{let h=y*2-1,F=.262*h,g=Math.sin(Math.PI*R)*(1-h**6),P=Math.sin(Math.PI*X(R));return[[F*(1-.1*P),mt(Math.min(Math.abs(F),.23))+me(.06,-.075*(.6+.4*io(F)),R),O(F)-me(.005,.02+.03*Math.min(1,Math.abs(F)*8)+.045*q(.08,.2,Math.abs(F)),R)-.3*g],q(.15,.85,R)*io(F),tr.map((f,E)=>me(f,er[E],q(.1,.75,g)))]}),u(8,8,(y,R)=>{let h=y*2-1,F=Math.sqrt(1-Math.max(0,R-.55)**2/.21);return[[.085*h*F,mt(0)-.065+.03*h*h+.03*Math.sin(Math.PI*R),1.98+.24*R],1,or.map(P=>P*(.72+.28*R)*(1-.16*(1-Math.abs(h))**3))]});let b=(y,R,h,F,g,P)=>{let E=A([y*.97,R-g,h+.012],P,lo),D=Array.from({length:7},(I,V)=>A([y+F*Math.cos(V/7*6.283),R,h+F*Math.sin(V/7*6.283)],P,lo.map(W=>W*.86)));D.forEach((I,V)=>p.push(I,D[(V+1)%7],E))};for(let y of[-1,1]){b(.088*y,mt(.088)+.025,O(.088)+.005,.02,.105,0),b(.072*y,mt(.072)-.06,O(.072)-.02,.016,-.085,.97);for(let R of[.018,.048])b(R*y,mt(R)+.015,O(R),.011,.034,0)}return{at:e,low:r,rise:a,colour:i,index:p}}function mo({gape:e,dusk:r}){let{at:a,low:i,rise:p,colour:A,index:u}=rr(),O=new Xe;O.setAttribute("position",new Le(a,3)),O.setAttribute("low",new Le(i,1)),O.setAttribute("rise",new Le(p,1)),O.setAttribute("tint",new Le(A.map(y=>y**2.2),3)),O.setIndex(u);let b=new Rt(O,new ot({side:Gt,uniforms:{gape:e,dusk:r},vertexShader:`uniform float gape;attribute float low,rise;attribute vec3 tint;varying vec3 c;
void main(){
float k=low*gape*${po},s=sin(k),o=cos(k);
vec2 h=vec2(${ut.map(y=>y.toFixed(2)).join()}),f=position.yz-h;
c=tint;
gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,h+vec2(f.x*o-f.y*s+gape*rise,f.y*o+f.x*s),1.);
}`,fragmentShader:`uniform float dusk;varying vec3 c;
void main(){
gl_FragColor=vec4(c*mix(vec3(.92,.88,.84),vec3(.5,.4,.42),dusk),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return b.name="Mouth",b.position.set(...rt.head.map(y=>-y)),b.frustumCulled=!1,b.visible=!1,b}var nr=`
uniform float dusk;
vec3 lit(vec3 N,vec3 V,out vec3 spec){
vec3 key=vec3(-.751,.569,.334),back=vec3(.45,.482,-.752);
float diffuse=max(0.,(.245+dot(key,N))*.805),rim=max(0.,dot(N,back));
float edge=1.-clamp(dot(N,V),0.,1.);
float gloss=clamp(1.-abs(dot(N,normalize(V+key))-.66)*1.76,0.,1.);
float top=clamp(N.y*.49+.51,0.,1.);
vec3 ambient=mix(vec3(.233,.194,.17),vec3(.417,.445,.502),top);
vec3 sun=vec3(.843,.782,.727),sky=vec3(.415,.433,.473);
ambient=mix(ambient,vec3(.117,.132,.255)*(.41+.62*top),dusk);
sun=mix(sun,vec3(.73,.37,.15),dusk);sky=mix(sky,vec3(.235,.328,.66),dusk);
float occlusion=1.-.216*max(0.,N.x*.66-.23*N.y+.18);
vec3 scatter=sky*(.17+.67*rim)*edge*edge;
spec=sun*(.008+.018*gloss*gloss)*diffuse+.018*scatter;
return (ambient+sun*diffuse+sky*rim)*occlusion+.49*scatter;
}`,ar=`if(wide>.01&&at.z>1.7){
vec2 i=(vec2(abs(at.x),at.y)-vec2(.33,3.19))/vec2(.108,.122);
c=mix(c,vec3(.006,.009,.01),wide*(1.-smoothstep(.74,.92,length(i)))*(1.-smoothstep(.12,.4,c.b)));
}`,sr=e=>`vec${e.length}(${e.map(r=>r.toFixed(4)).join(",")})`,uo=({coat:e,relief:r})=>new ot({uniforms:{coat:{value:e},relief:{value:r},dusk:{value:0},close:{value:0},frown:{value:0},wide:{value:0},gape:{value:0},bristle:{value:0}},vertexShader:`
#include <common>
#include <skinning_pars_vertex>
attribute vec4 joint;
varying vec2 place;
varying vec3 at,N,E,W;
uniform float bristle;
${Ct}
void main(){
at=position;
vec3 p=position;
if(gape>.01&&at.z>1.8)${ho}
if(bristle>.01){
float tail=smoothstep(-1.35,-1.75,at.z)*smoothstep(2.05,2.25,at.y)*(1.-.55*smoothstep(3.05,3.5,at.y));
float back=smoothstep(2.3,2.6,at.y)*smoothstep(-1.4,-1.1,at.z)*(1.-smoothstep(.7,1.1,at.z))*(1.-smoothstep(.1,.3,abs(at.x)));
float tuft=.72+.28*sin(at.y*41.+at.x*23.)*sin(at.z*37.-at.x*31.);
p+=normal*bristle*tuft*(.15*tail+.07*back);
}
vec4 o=floor(joint*255.+.5);
mat4 b=skinWeight.x*getBoneMatrix(o.x)+skinWeight.y*getBoneMatrix(o.y)+skinWeight.z*getBoneMatrix(o.z)+skinWeight.w*getBoneMatrix(o.w);
vec4 w=modelMatrix*(bindMatrixInverse*(b*(bindMatrix*vec4(p,1.))));
N=mat3(modelMatrix)*mat3(bindMatrixInverse)*(mat3(b)*(mat3(bindMatrix)*normal));
place=uv;W=w.xyz;E=cameraPosition-w.xyz;
gl_Position=projectionMatrix*viewMatrix*w;
}`,fragmentShader:`${nr}
uniform sampler2D coat,relief;
uniform float close,wide,frown;
varying vec2 place;
varying vec3 at,N,E,W;
${Ct}
void main(){
${xo}
vec3 n=normalize(N),v=normalize(E),spec,c=texture2D(coat,place).rgb;
vec3 dx=dFdx(W),dy=dFdy(W),q1=cross(dy,n),q0=cross(n,dx);
vec2 a=dFdx(place),b=dFdy(place);
vec3 t=q1*a.x+q0*b.x,s=q1*a.y+q0*b.y,m=texture2D(relief,place).xyz*2.-1.;
float k=inversesqrt(max(max(dot(t,t),dot(s,s)),1e-12));
n=normalize(t*k*m.x+s*k*m.y+n*m.z);
${ar}
vec2 e=vec2(abs(at.x)-${dt.at[0].toFixed(4)},at.y-${dt.at[1].toFixed(4)})/${sr(dt.r)};
if(at.z>${(dt.at[2]-.28).toFixed(4)}&&dot(e,e)<1.&&close+frown>.01){
float bow=sqrt(1.-e.x*e.x),top=min(mix(1.02,-.42,close)*bow,mix(1.02,.3+.62*e.x,frown)),low=mix(-1.02,-.42,close)*bow;
float lid=max(smoothstep(top-.06,top+.06,e.y),smoothstep(low+.06,low-.06,e.y));
float seam=1.-smoothstep(.04,.16,min(abs(e.y-top),abs(e.y-low)));
c=mix(c,mix(vec3(.72,.36,.13),vec3(.09,.035,.02),seam),lid*(1.-smoothstep(.8,1.,dot(e,e))));
}
vec3 inc=lit(n,v,spec);
gl_FragColor=vec4(c*inc+spec,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});function cr(e){let r=new DataView(e).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,r))),i=([p,A])=>new Uint8Array(e,4+r+p,A);return{head:a,packed:i(a.packed),coat:i(a.pictures.coat),relief:i(a.pictures.relief)}}function ir({points:e,corners:r,shape:a},i){let p=(b,y,R)=>new b(i,a[y],R),A=new Xe,u=p(Uint8Array,"joint",e*4);A.setAttribute("position",new qe(Float32Array.from(p(Int16Array,"pos",e*3),b=>b/5e3),3)),A.setAttribute("uv",new qe(p(Uint16Array,"uv",e*2),2,!0));let O=new Int8Array(e*4);return p(Int8Array,"normal",e*3).forEach((b,y)=>O[Math.floor(y/3)*4+y%3]=b),A.setAttribute("normal",new qe(O,4,!0)),A.setAttribute("joint",new qe(u,4,!0)),A.setAttribute("skinIndex",new qe(u,4)),A.setAttribute("skinWeight",new qe(p(Uint8Array,"weight",e*4),4,!0)),A.setIndex(new qe(p(Uint16Array,"index",r),1)),A}function lr(e,r,a={}){let i=new Qt,p=ht.map(([b])=>Object.assign(new Ht,{name:b}));i.name="Cat",ht.forEach(([,b,y],R)=>{let h=b?rt[b]:[0,0,0];p[R].position.set(y[0]-h[0],y[1]-h[1],y[2]-h[2]),(b?p[xt[b]]:i).add(p[R])}),i.updateMatrixWorld(!0);let A=uo(a),u=new to(ir(e,r),A);u.bind(new eo(p),new De),u.frustumCulled=!1,u.boundingSphere=new gt(new He(0,2,0),5),i.add(u);let O=mo(A.uniforms);return p[xt.head].add(O),{root:i,body:u,mouth:O,skeleton:u.skeleton,bones:Object.fromEntries(p.map(b=>[b.name,b])),look:A.uniforms}}async function fo(e){let{head:r,packed:a,coat:i,relief:p}=cr(e),A=async(b,y)=>{let R=new Pt(await createImageBitmap(new Blob([b],{type:"image/webp"}),{colorSpaceConversion:"none",premultiplyAlpha:"none"}));return R.flipY=!1,y&&(R.colorSpace=Jt),R.anisotropy=4,R.needsUpdate=!0,R},[u,...O]=await Promise.all([new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),A(i,!0),A(p)]);return lr(r,u,{coat:O[0],relief:O[1]})}var Mo=shared[32];var Ao=shared[33];var Lt=shared[34];var fe=(e=0,r=0,a=0)=>new He(e,r,a),qr=fe(0,1,0),Bt=fe(0,-1,0),zt=fe(0,0,1),pr=.62,hr=.17,yo=e=>.165+Math.round((e-.165)/.174)*.174,xr=e=>1-(1-e)**2;function dr({mood:e,take:r=0},a){let i=a-Mo[e]+.07,p=Ao(e,r,i);return e==="hiss"?.95*q(.02,.3,p):q(.02,.2,p)*(.3+.6*p)*(1-.35*X(i/Lt.yowl[r].length))}function Fo(e,{top:r,table:a}){let i=Ot(4711),p=fe(),A=fe(),u=fe(),O=new Ue,b=new Ue,y=new Ue,R=fe(),h=fe(),F=fe(),g=fe(),P=fe(),f=fe(),E=fe(),D=fe(),I=["foreL","foreR","hindL","hindR"].map(t=>({key:t,fore:t[0]==="f",s:t.endsWith("L")?-1:1,at:fe(),from:fe(),to:fe(),home:fe(),toes:fe(),palm:fe(),bend:fe(),heel:fe(),curl:0,k:1})),V=0,W=1,Z=[0,0],H=1,J="",re=.1,$=0,oe=0,ge=0,Me=0,ie=0,de={stalk:0,hiss:0,yowl:0,puzzled:0},m={x:0,y:0};function o(t,x,M,s,d){let{s:G,fore:w}=t;t.curl=w?.5:.35,x.style==="rail"?(t.home.set(M+d*(w?G<0?2.4:2.08:-.2+.1*G),r+(w?.035:.1),-d*G*(w?.09:.32)),t.toes.set(d,0,0),t.palm.copy(Bt),w?t.bend.set(-.6*d,1,-d*G*.55):t.bend.set(d,.6,-d*G*.6),t.heel.set(-d,.3,0),t.curl=.12):w&&x.style==="peek"?(t.home.set(M+.8*G,r+.06,-.09),t.toes.set(.06*G,-.1,1),t.palm.set(0,-1,-.1),t.bend.set(.75*G,-.8,-.9),t.curl=.55):w?(t.home.set(M+(G<0?-.86:.98),yo(Math.min(r-.12,s+(G<0?2.85:2.15))),-.11),t.toes.set(.1*G,1,.12),t.palm.copy(zt),t.bend.set(.5*G,-1.2,-.7)):s<1.05?(t.home.set(M+.5*G,a,-.98+.08*G),t.toes.set(.12*G,0,1),t.palm.copy(Bt),t.bend.set(.5*G,.3,1),t.heel.set(0,.8,-.62),t.curl=0):(t.home.set(M+.57*G,yo(Math.max(.165,s-(G<0?.66:1.12))),-.06),t.toes.set(.25*G,1,.1),t.palm.copy(zt),t.bend.set(1.1*G,.7,.2),t.heel.set(.05*G,-1,-.45))}function n(t,x,M,s){return x.copy(p).addScaledVector(R,t.fore?M:-.35).addScaledVector(h,t.fore?.5*s+.1:.75*s+.15).addScaledVector(F,.42*t.s)}function l(t,{x,dir:M,time:s,dt:d,watch:G,eye:w}){let k=t.style==="rail",{flinch:B,phase:j}=t,te=J!==t.id,le=ue(s*2.3),pe=s-(t.moodAt??-9);for(let c in de)de[c]=Se(de[c],+(j==="stay"&&t.mood===c),d,c==="hiss"?13:5);let{stalk:ee,hiss:C,yowl:Y,puzzled:Ee}=de,Te=ee*q(.9,1.3,pe)*ue(s*15)*.07,Ce=t.mood==="hiss"?q(.02,.14,pe)*q(.5,.22,pe):0,Ie=Y*ue(pe*1.5);if(te&&(J=t.id,g.copy(G),I.forEach(c=>c.k=1)),k)u.set(x-M*(1.25+.1*C-.06*Ce),r+.93-.06*B-.2*ee+.13*C+.04*Y,-.03-.1*B+Te),e.attitude(f.set(M,.03,0),Bt,b);else{let c=t.style==="peek"?1.3:1.36;u.set(x+.1*t.leanA+Te+.05*Ie,t.rise+.02*le+.06*t.leanY-.12*B-.13*ee,-c-.2*B-.12*C-.1*Ce),e.attitude(f.set(.16*t.leanA,1,t.style==="peek"?.16:.2),zt,b)}let Pe=X(t.since/pr),Ae=j==="leave"?t.since:0,At=3,lt=.5,ze=0;if(j==="leap")A.set(x-(k?M*2:.5),u.y-4.4,-3.1),p.set(me(A.x,u.x,Pe),me(A.y,u.y,xr(Pe))+(k?.7*ue(Re*Pe):0),me(A.z,u.z,q(0,1,Pe))),e.attitude(f.set(0,1,.5),D.set(0,-.5,1),y),O.copy(y).slerp(b,q(k?.5:.3,1,Pe)),ze=1,lt=1-Pe;else if(Ae){let c=k?M:t.leanA>.05||Math.abs(t.leanA)<=.05&&x<0?1:-1,U=X(Ae/1.15),z=ue(Re*X(Ae/.2)),L=Math.max(0,Ae-.14);p.copy(u),p.z+=(t.style==="hang"?.05:k?0:-.16)*z-3.6*L-1.4*L*L,p.y+=2.3*L-9.2*L*L-.14*z,p.x+=1.1*c*L,e.attitude(f.set(.5*c,-.12-.5*U,-1),D.set(0,-1,.1),y),O.copy(b).slerp(y,q(.08,.5,Ae)),ze=1,At=2.7,lt=1}else p.copy(u),O.copy(b);R.set(0,0,1).applyQuaternion(O),h.set(0,-1,0).applyQuaternion(O),F.set(1,0,0).applyQuaternion(O),e.place(p,O);let pt=t.style==="peek";e.spine(k?{loin:-.14+.16*C-.05*ee,chest:.24+.05*B+.12*C-.06*ee,neck:.04-.2*B-.24*C+.3*Ce+.12*ee,sway:.1*Ie,blades:-.12+.2*ee,breath:le}:{loin:.08+.1*C,chest:(pt?.08:-.05)+.06*C,neck:(pt?.46:.5)-.4*B-.16*C+.22*Ce+.1*ee,sway:-.12*t.leanA+.12*Ie,blades:.35,breath:le});let et=s-(t.swat??-9)<.62,yt=et?(s-t.swat)*2.1:s-t.pat,Ft=Math.round((et?t.swat:t.pat)*7)%2?"foreR":"foreL";for(let c of I){o(c,t,x,t.rise,M);let U=I.find(Q=>Q!==c&&Q.fore===c.fore);te||ze?(c.to.copy(c.home),c.from.copy(c.home),c.k=1):c.k>=1&&c.to.distanceTo(c.home)>(U.k<1?.42:.24)&&(c.from.copy(c.to),c.to.copy(c.home),c.k=0),c.k=Math.min(1,c.k+d/hr),c.at.lerpVectors(c.from,c.to,q(0,1,c.k));let z=ue(Re*c.k);c.palm.y<-.5?c.at.y+=.2*z:c.at.z-=.24*z;let L=1;if(ze)L=j==="leap"?q(c.fore?.72:.84,1,Pe):1-q(c.fore?.02:.15,c.fore?.14:.3,Ae),c.at.lerp(n(c,E,At,lt),1-L),c.toes.lerp(R,1-L),c.palm.lerp(h,1-L),c.fore?c.bend.lerp(E.copy(R).multiplyScalar(-.4).addScaledVector(h,.6).addScaledVector(F,.3*c.s),1-L):(c.bend.lerp(E.copy(R).addScaledVector(h,.4),1-L),c.heel.lerp(E.copy(R).multiplyScalar(-.9).addScaledVector(h,-.4),1-L));else if(c.key===Ft&&yt<1.3&&j==="stay"&&(et||B<.3)){let Q=yt/1.3,K=q(0,.18,Q)*q(1,.82,Q),ae=Math.max(0,ue((Q-.2)*Re*3.4))**2*K;et?c.at.addScaledVector(E.set((k?.5*M:.34*c.s)*(1-2*q(.3,.6,Q)),.62,k?0:-.34),K):k?c.at.addScaledVector(E.set(M*.28,.55-.42*ae,0),K):pt?c.at.addScaledVector(E.set(0,.34-.3*ae,.16),K):c.at.addScaledVector(E.set(-.2*c.s,-.5-.12*ae,-.36*(1-ae)),K),c.curl=me(c.curl,-.15,K)}e.reach(c.key,{paw:c.at,toes:c.toes,palm:c.palm,bend:c.bend,curl:c.curl,heel:c.fore?void 0:c.heel})}oe=Se(oe,(t.target==="hand"?1:X(B*2.2))*(Ae?0:1),d,9),P.copy(G),j==="bored"&&P.set(x+(x<0?5:-5),r+1,-5),k&&j!=="bored"&&P.lerp(f.set(p.x+M*6,r-1.2,3.4),.55);let v=X(ee+.6*C+.5*Y),T=j==="stay"?q(.35,.75,ue(s*.8+1))*(1-v)+.8*Ee:0;P.lerp(w,Math.max(oe,j==="bored"?0:.22+.5*T+.26*Math.max(C,Y))),(Ae||j==="leap"&&Pe<.6)&&P.copy(p).addScaledVector(R,9),g.lerp(P,1-Math.exp(-d*(oe>.3||ze?14:5))),e.look(g,ze&&!k&&j==="leap"?f.set(0,1,-.4):f.set(0,1,.25),k?1.35:ze?.8:1.75,.14*ue(s*.9)*(1-oe)*(1-v)+.2*t.leanA*oe+.3*Y*ue(pe*1.1+.5)+.46*Ee*(x<0?1:-1),ze?-1:-.3);let _=e.bones.head;_.getWorldPosition(E),_.getWorldQuaternion(y).invert(),f.subVectors(P,E).normalize().applyQuaternion(y),m.x=Se(m.x,X(f.x*1.1,-.75,.75),d,14),m.y=Se(m.y,X((f.y+.05)*1.1,-.6,.45),d,14),(s>H||H>s+9)&&(H=s+.8+2.4*i(),Z[i()<.5?0:1]=.5),Z=Z.map(c=>Se(c,0,d,9)),$=Se($,X(1.25*B+.35*t.push+1.5*C+.6*Y-.3*Ee,0,1.45),d,12),e.ears($,...Z),(s>W||W>s+9)&&(W=s+2+3*i(),V=1),V=Math.max(0,V-d*5),re=Se(re,.06+.22*X(B)+(j==="bored"?.35:0)+.16*C+.26*Y-.06*X(ee+Ee)-.3*Math.min(0,m.y),d,12);let S=.8+2.2*t.push+(j==="stay"?.4:0)+1.6*ee-.9*C;return ge=Se(ge,j==="stay"&&t.mood in Lt?dr(t,pe):0,d,24),Me=Se(Me,X(C+.7*Y+.5*B),d,C>.3?9:1.6),ie=Se(ie,Ae?0:X(ee+C+.7*Ee),d,6),k?e.tail(c=>c<.45?-.34:.2,c=>-M*(.22-.1*c),s,S):ze?e.tail(c=>.05+.08*c,()=>0,s,1):t.rise<1.05?e.tail(c=>.46-.4*c,()=>.09,s,S):e.tail(c=>-.1+.27*c,()=>.1,s,S),{frown:X(C+.5*Y+.25*ee),lids:Math.max(re,ue(Re*V)*(1-ee)),gape:ge,bristle:Me,wide:ie,glance:m}}return{update:l}}var Ge=(e=[0,0,0])=>new He(...e),We=e=>Ge(rt[e]),Dt=new De,Go=new De,Ke=Ge(),ft=Ge(),Ye=Ge();function Ro(e,r,a){return Ke.copy(r).normalize(),Ye.copy(a).addScaledVector(Ke,-a.dot(Ke)).normalize(),ft.crossVectors(Ye,Ke),e.makeBasis(Ke,ft,Ye)}function st(e,r,a,i,p){return Ro(Dt,r,a),Ro(Go,i,p),e.setFromRotationMatrix(Go.multiply(Dt.transpose()))}var mr={fore:{upper:"arm",lower:"fore",end:"hand",tip:"fingers"},hind:{upper:"thigh",lower:"shin",end:"foot",tip:"toes"}};function go(e){let{bones:r,root:a}=e,i=new Ue,p=new Ue,A=new Ue,u=Ge(),O=Ge(),b=Ge(),y=Ge(),R=Ge(),h=Ge(),F=Ge(),g=Ge(),P=Ge(),f=Ge(),E=Ge(),D={};for(let[m,o]of Object.entries(mr))for(let n of["L","R"]){let[l,t,x,M]=["upper","lower","end","tip"].map(w=>o[w]+n),s=We(t).sub(We(l)),d=We(x).sub(We(t)),G=We(M).sub(We(x));D[m+n]={u:l,l:t,e:x,t:M,d1:s,d2:d,d3:G,l1:s.length(),l2:d.length(),l3:G.length(),plane:s.clone().cross(d).normalize(),kind:m,s:n==="L"?-1:1}}function I(m,o){let n=r[m];n.parent.getWorldQuaternion(p).invert(),n.quaternion.copy(p.multiply(o)),n.updateMatrixWorld(!0)}function V(m,{paw:o,toes:n,palm:l,bend:t,curl:x=0,heel:M}){let s=D[m],d=a.getWorldScale(E).x;r[s.u].getWorldPosition(u),M?g.copy(M).normalize().multiplyScalar(s.l3*d).add(o).addScaledVector(l,-.1*d):g.copy(n).normalize().multiplyScalar(-s.l3*.85*d).add(o).addScaledVector(l,-.1*d);let G=s.l1*d,w=s.l2*d;y.subVectors(g,u);let k=X(y.length(),Math.abs(G-w)*1.05,(G+w)*.995);y.normalize();let B=(G*G-w*w+k*k)/(2*k),j=Math.sqrt(Math.max(0,G*G-B*B));R.copy(t).addScaledVector(y,-t.dot(y)).normalize(),b.copy(u).addScaledVector(y,B).addScaledVector(R,j),O.copy(u).addScaledVector(y,k),F.subVectors(b,u),h.copy(F).cross(E.subVectors(O,b)).normalize(),I(s.u,st(i,s.d1,s.plane,F,h)),F.subVectors(O,b),I(s.l,st(i,s.d2,s.plane,F,h)),M?(F.subVectors(E.copy(o).addScaledVector(l,-.1*d),O),f.crossVectors(n,l),I(s.e,st(i,s.d3,E.set(1,0,0),F,f.negate())),I(s.t,st(i,E.set(0,0,1),P.set(0,-1,0),n,l)),r[s.t].rotateX(x)):(E.set(0,-s.d3.z,s.d3.y).normalize(),I(s.e,st(i,s.d3,E,n,l)),r[s.t].rotation.set(x,0,0),r[s.t].updateMatrixWorld(!0))}function W({hips:m=0,loin:o=0,chest:n=0,neck:l=0,sway:t=0,twist:x=0,blades:M=0,breath:s=0}){r.loin.rotation.set(o,t*.4,x*.4),r.chest.rotation.set(n,t*.6,x*.6),r.chest.scale.set(1+.02*s,1+.02*s,1),r.neck.rotation.set(l,t*.3,0);for(let d of["L","R"])r["blade"+d].rotation.x=-M;a.updateMatrixWorld(!0)}let Z=We("head").sub(We("neck")),H=Ge([0,.12,.45]),J=Ge(),re=Ge(),$=Ge();function oe(m,o,n=1.1,l=0,t=-1){r.head.position.copy(Z),r.head.updateWorldMatrix(!1,!1),r.neck.getWorldQuaternion(A),r.head.getWorldPosition(u),re.set(0,0,1).applyQuaternion(A),J.subVectors(m,u).normalize(),J.y=Math.max(J.y,t),J.normalize();let x=re.angleTo(J);x>n&&J.lerp(re,1-n/x).normalize();let M=X(-J.dot($.set(0,1,0).applyQuaternion(A)));r.head.position.addScaledVector(H,M),$.copy(o).applyAxisAngle(J,l),I("head",st(i,E.set(0,0,1),P.set(0,1,0),J,$))}function ge(m,o,n=0,l=1){for(let t=0;t<9;t++){let x=t/8,M=l*Math.sin(n*2.1-t*.55)*(.05+.14*x*x);r["tail"+t].rotation.set(m(x)-co[t],o(x)+M,0)}}function Me(m,o=0,n=0){r.earL.rotation.set(-.35*m,.75*m+o,.75*m),r.earR.rotation.set(-.35*m,-.75*m-n,-.75*m)}function ie(m,o,n=new Ue){return Ye.copy(m).normalize(),ft.copy(o).negate().addScaledVector(Ye,o.dot(Ye)).normalize(),Ke.crossVectors(ft,Ye),n.setFromRotationMatrix(Dt.makeBasis(Ke,ft,Ye))}function de(m,o){let n=a.scale.x;a.quaternion.copy(o),a.position.copy(We("hips")).multiplyScalar(-n).applyQuaternion(a.quaternion).add(m),a.updateMatrixWorld(!0)}return{reach:V,spine:W,look:oe,tail:ge,ears:Me,attitude:ie,place:de,limbs:D,bones:r,index:xt}}var Nt=shared[35];var ct=1/60,ur=30,fr=2.6,Mr=.45,Eo=.075,jt=.11;function Po({cols:e,rows:r,rest:a,loose:i,room:p,slack:A=()=>1,seam:u=()=>!1,stiff:O=.25,rounds:b=3},y){let R=e*r,h=Float32Array.from(a),F=Float32Array.from(a),g=new Uint8Array(R),P=new Uint8Array(R);for(let o=0;o<R;o++)g[o]=i[o]>0?1:0;let f=[],E=(o,n,l,t=1)=>{!g[o]&&!g[n]||f.push([o,n,Math.hypot(a[3*o]-a[3*n],a[3*o+1]-a[3*n+1],a[3*o+2]-a[3*n+2])*t,l])};for(let o=0;o<r;o++)for(let n=0;n<e;n++){let l=o*e+n,t=A(o);o+1<r&&E(l,l+e,1),n+1<e&&E(l,l+1,.9,t),n+1<e&&o+1<r&&(E(l,l+e+1,.28,t),E(l+1,l+e,.28,t)),n+2<e&&E(l,l+2,O*.6,t),o+2<r&&E(l,l+2*e,O)}for(let o=0;o<r;o++){let n=o*e;u(o)&&(E(n,n+e-1,1),E(n+1,n+e-2,O))}let D=Uint16Array.from(f,o=>3*o[0]),I=Uint16Array.from(f,o=>3*o[1]),V=Float32Array.from(f,o=>o[2]),W=Float32Array.from(f,o=>o[3]),Z=Float32Array.from(f,o=>g[o[0]]?g[o[1]]?.5:1:0),H=Float32Array.from(f,o=>g[o[1]]?g[o[0]]?.5:1:0),J=new Float32Array(R);for(let o=0,n=0;o<r;o++)for(let l=0;l<e;l++,n++)J[n]=oe(a,l,o)*A(o);let re=0,$=0;function oe(o,n,l){let t=3*(l*e+he(0,n-1)),x=3*(l*e+Fe(e-1,n+1)),M=o[t]-o[x],s=o[t+1]-o[x+1],d=o[t+2]-o[x+2];return Math.sqrt(M*M+s*s+d*d)}function ge(){for(let o=0;o<D.length;o++){let n=D[o],l=I[o],t=h[l]-h[n],x=h[l+1]-h[n+1],M=h[l+2]-h[n+2],s=Math.sqrt(t*t+x*x+M*M)+1e-9,d=(s-V[o])/s*W[o],G=d*Z[o],w=d*H[o];h[n]+=t*G,h[n+1]+=x*G,h[n+2]+=M*G,h[l]-=t*w,h[l+1]-=x*w,h[l+2]-=M*w}}function Me(){for(let o=0,n=0;o<R;o++,n+=3){if(!g[o]){h[n]=a[n],h[n+1]=a[n+1],h[n+2]=a[n+2];continue}let l=h[n]-a[n],t=h[n+1]-a[n+1],x=h[n+2]-a[n+2],M=l*l+t*t+x*x,s=i[o];if(M>s*s){let d=s/Math.sqrt(M);h[n]=a[n]+l*d,h[n+1]=a[n+1]+t*d,h[n+2]=a[n+2]+x*d}}}function ie(){for(let o=0,n=0;o<R;o++,n+=3)g[o]&&y.push(h,n,p[o])>0&&(P[o]=1)}function de(o,n,l,t){re=Fe(re+o,2.5*ct);let x=Math.floor(re/ct+.02);if(x<1)return l&&m(l),!1;re=he(0,re-x*ct),l&&m(l);let M=1-fr*ct,s=ur*ct*ct;for(let d=0;d<x;d++){for(let G=0,w=0;G<R;G++,w+=3){if(!g[G])continue;let k=P[G]?Mr:M,B=(h[w]-F[w])*k,j=(h[w+1]-F[w+1])*k,te=(h[w+2]-F[w+2])*k,le=B*B+j*j+te*te;if(le>jt*jt){let pe=jt/Math.sqrt(le);B*=pe,j*=pe,te*=pe}F[w]=h[w],F[w+1]=h[w+1],F[w+2]=h[w+2],h[w]+=B+n[0]*s,h[w+1]+=j+n[1]*s,h[w+2]+=te+n[2]*s,P[G]=0}for(let G=0;G<b;G++)ge(),G>0&&t?.(h),Me(),ie()}$=0;for(let d=0;d<3*R;d++)$=he($,ce(h[d]-F[d]));return!0}function m(o){for(let n=0,l=0;n<R;n++,l+=3){if(!g[n])continue;let t=h[l],x=h[l+1],M=h[l+2],s=o[0]*t+o[1]*x+o[2]*M+o[3]-t,d=o[4]*t+o[5]*x+o[6]*M+o[7]-x,G=o[8]*t+o[9]*x+o[10]*M+o[11]-M,w=Math.sqrt(s*s+d*d+G*G),k=P[n]?.35:1;w*k>Eo&&(k=Eo/w),s*=k,d*=k,G*=k,h[l]+=s,h[l+1]+=d,h[l+2]+=G,F[l]+=s,F[l+1]+=d,F[l+2]+=G}}return{cols:e,rows:r,at:h,rest:a,free:g,touching:P,threads:D.length,update:de,get speed(){return $},reset(){h.set(a),F.set(a),re=0},gathers(o,n,l){for(let t=0;t<r;t++)for(let x=0;x<e;x++){let M=t*e+x;o[M*n+l]=X((1-oe(h,x,t)/J[M])*3)}},astray:()=>h.reduce((o,n,l)=>he(o,ce(n-a[l])),0)}}var vt=(...e)=>r=>{let a=1;for(;a<e.length-1&&e[a][0]<r;)a++;let[i,p]=e[a-1],[A,u]=e[a];return me(p,u,q(i,A,r))},_o={jacket:{cols:15,rows:9,wide:vt([0,Re],[.1,2.3],[.2,1.72],[.36,1.82],[.56,Re],[1,Re]),back:e=>me(.445,-.74,e),edge:vt([0,.385],[.2,.31],[.36,.16],[.56,0],[1,-.26]),room:()=>.024,loose:(e,r)=>r===0?0:me(.03,.085,r)*(r>.3?1-.75*q(.6,.95,ce(e)):1),slack:e=>1+.03*e,stiff:.3,sewn:.56,pleats:{deep:.016,many:13,puckers:1}},cape:{cols:15,rows:10,wide:vt([0,2.95],[.09,2.2],[.2,1.62],[.5,1.68],[1,1.78]),back:e=>me(.45,-.93,e),edge:vt([0,.395],[.2,.25],[1,-.5]),hang:1.38,flare:.07,room:()=>.026,loose:(e,r)=>r===0?0:.02+.34*q(0,1,r)*(.75+.25*ce(e)),slack:e=>1+.1*q(.15,1,e),stiff:.16,pleats:{deep:.085,many:8,puckers:0}}},Ar=.43;function Qe(e,r,a,i,p=[0,0,0]){let A=e.wide(i),u=ce(a)*A,O=Math.sign(a)||1,b=Fe(1,ce(a)*(A/Re)*1.15),y=me(e.back(i),e.edge(i),q(0,1,Fe(1,ce(a)**1.25)*(.35+.65*he(b,ce(a))))),R=e.hang?Fe(u,e.hang):u,h=r.radius(y,R)+e.room(a,i)+(e.flare??0)*i*i,F=ue(R)*h,g=r.centre(y)+Ve(R)*h;if(u>R&&i>.02){let P=q(.05,.25,i),f=(u-R)*h,E=r.radius(y,u)+e.room(a,i),D=ue(u)*E,I=r.centre(y)+Ve(u)*E;F=me(D,F+.1*f,P),g=me(I,g-f,P)}else if(u>R){let P=r.radius(y,u)+e.room(a,i);F=ue(u)*P,g=r.centre(y)+Ve(u)*P}return p[0]=O*F,p[1]=g,p[2]=y,p}var Oo=(e,r,a,i)=>[.5-r*e.wide(a)*Ar/1.9,(.05+e.back(0)-i)/1.55];function vo(e,r){let{cols:a,rows:i}=e,p=new Float32Array(a*i*3),A=new Float32Array(a*i),u=new Float32Array(a*i),O=[0,0,0];for(let b=0;b<i;b++)for(let y=0;y<a;y++){let R=2*y/(a-1)-1,h=b/(i-1),F=b*a+y;p.set(Qe(e,r,R,h,O),3*F),A[F]=e.loose(R,h),u[F]=e.room(R,h)}return{cols:a,rows:i,rest:p,loose:A,room:u,slack:b=>e.slack(b/(i-1)),seam:b=>b/(i-1)>=(e.sewn??2),stiff:e.stiff}}function bo(e,r,a){let i=0;for(let p=0;p<=40;p++){let A=p/40,u=e.wide(A);if(a>u)continue;let O=a/u,b=Fe(1,O*(u/Re)*1.15),y=me(e.back(A),e.edge(A),q(0,1,Fe(1,O**1.25)*(.35+.65*he(b,O))));ce(y-r)<.025&&(i=he(i,X((u-a)*6)*(A>.96||A<.015?.3:1)))}return i}var Be=shared[36];var Ze=shared[37];var Oe={silk:0,fur:1,gold:2,ribbon:3};function*wo(e,r,a,i){let p=[],A=[],u=[],O=[],b=[],y=[],R=()=>p.length/3;function h(m,o,n,l,t,x,M,s,d,G,w=0,k=0,B=0){return p.push(m,o,n),A.push(l,t,x),u.push(M,s,d),O.push(k,B),b.push(G.r,G.g,G.b,w),R()-1}let F=Be(16777215),g=[0,0,0],P=[0,0,0],f=i?44:60,E=i?30:40;for(let m=0;m<=E;m++){m%10===9&&(yield);for(let o=0;o<=f;o++){let n=2*o/f-1,l=m/E,t=h(n,l,Oe.silk,0,0,0,0,0,1,F,0,...Oo(e,n,l,Qe(e,r,n,l,g)[2]));o&&m&&y.push(t-f-2,t-f-1,t-1,t-1,t-f-1,t)}}function D(m,o,n){let l=[],t=0;for(let x=0;x<=n;x++){let M=x/n,s=me(m[0],o[0],M),d=me(m[1],o[1],M);Qe(e,r,s,d,g),x&&(t+=Math.hypot(g[0]-P[0],g[1]-P[1],g[2]-P[2])),P[0]=g[0],P[1]=g[1],P[2]=g[2],l.push({u:s,w:d,s:t})}return l}let I={collar:[[-1,0],[1,0]],hem:[[1,1],[-1,1]],right:[[1,0],[1,1]],left:[[-1,1],[-1,0]]},V={collar:[0,-1],hem:[0,1],right:[1,0],left:[-1,0]};function W(m){let o=(s,d,G,w)=>{Qe(e,r,s,d,P);for(let k=.004;;k+=.004)if(Qe(e,r,s+G*k,d+w*k,g),k>.3||Math.hypot(g[0]-P[0],g[1]-P[1],g[2]-P[2])>m)return k},n=1-o(1,1,-1,0),l=1-o(n,1,0,-1),t=Math.SQRT1_2,x=[],M=[];for(let s=0;s/E<l-.005;s++)x.push({u:1-o(1,s/E,-1,0),w:s/E,x:1,y:0});x.push({u:n,w:l,x:t,y:t});for(let s=f;s>=0;s--){let d=2*s/f-1;ce(d)<n-.005&&M.push({u:d,w:1-o(d,1,0,-1),x:0,y:1})}return[...x,...M,...x.reverse().map(s=>({...s,u:-s.u,x:-s.x}))]}function Z(m,{r:o,flat:n=1,out:l=0,up:t=0,wave:x=0,pitch:M=.07,sides:s=6,kind:d,color:G,inside:w=0}){let k;if(w)k=W(w);else{let[B,j]=V[m],te=D(...I[m],8),le=Math.ceil(te.at(-1).s/(x?M:.07)*(x?8:1));k=D(...I[m],le).map(pe=>({...pe,x:B,y:j}))}k.forEach(({u:B,w:j,s:te,x:le,y:pe},ee)=>{let C=l+(x&&x*ue(te/M*nt));for(let Y=0;Y<s;Y++){let Ee=Y/s*nt,Te=Ve(Ee),Ce=ue(Ee),Ie=h(B,j,d,le*(C+Te*o),pe*(C+Te*o),t+Ce*o*n,le*Te,pe*Te,Ce,G);if(ee){let Pe=(Y+1)%s,Ae=Ie-Y;y.push(Ae-s+Y,Ae+Y,Ae-s+Pe,Ae-s+Pe,Ae+Y,Ae+Pe)}}})}let H=Ot(a.seed);function J(m,o,n,l){Z(m,{r:o*.72,out:o*.1,up:o*.35,kind:Oe.fur,color:l.clone().multiplyScalar(.8)});let[t,x]=V[m],M=D(...I[m],120),s=M.at(-1).s,d=Math.round(s*n*(i?.6:1));for(let G=0;G<d;G++){let w=M[Math.floor(H()*120.99)],k=me(-1,1,H()),B=H()*nt,j=Ve(B),te=ue(B),le=o*(.55+.15*H()),pe=o*(.5+.75*H()),ee=Ze(j+.5*(H()-.5),te+.5*(H()-.5),k*.9).normalize(),C=Ze(-te*.4,j*.4,1).normalize().multiplyScalar((i?.0058:.0042)*(.7+.8*H())),Y=l.clone().multiplyScalar(.82+.25*H()),Ee=(Ce,Ie,Pe,Ae)=>h(w.u,w.w,Oe.fur,t*(o*.1+Ce)+ce(x)*Pe,x*(o*.1+Ce)+ce(t)*Pe,o*.35+Ie,t*j,x*j,te,Y,Ae),Te=Ee(j*le+C.x,te*le+C.y,C.z,0);Ee(j*le-C.x,te*le-C.y,-C.z,0),Ee(j*le+ee.x*pe,te*le+ee.y*pe,ee.z*pe,1),y.push(Te,Te+1,Te+2)}}let re=(m,o)=>{let l=(d,G,w)=>(Qe(e,r,...d,g),Qe(e,r,...G,P),Math.hypot(g[0]-P[0],g[1]-P[1],g[2]-P[2])/w),t=he(-1,m-.02),x=Fe(1,m+.02),M=he(0,o-.02),s=Fe(1,o+.02);return[l([t,o],[x,o],x-t),l([m,M],[m,s],s-M)]};function $(m,[o,n],l,t,x=!1){let M=m.attributes.position,s=m.attributes.normal,d=R(),[G,w]=x?re(o,n):[1,1];for(let B=0;B<M.count;B++){let j=M.getX(B),te=M.getY(B);x?h(o+j/G,n+te/w,l,0,0,M.getZ(B),s.getX(B),s.getY(B),s.getZ(B),t):h(o,n,l,j,te,M.getZ(B),s.getX(B),s.getY(B),s.getZ(B),t)}let k=m.index;for(let B=0;B<k.count;B++)y.push(d+k.getX(B))}let oe=(m,o,n=40,l=!1)=>new ro(new kt(m.map(t=>Ze(...t)),l),n,o,5,l);function ge(m,o,n,l){for(let t of[-1,1])$(oe([[.01,0,.008],[.045,.004,.006],[.075,.032,.006],[.06,.05,.008],[.042,.026,.012],[.07,0,.012],[.115,.012,.006],[.13,0,.006],[.115,-.012,.006],[.07,0,.007],[.042,-.026,.012],[.06,-.05,.008],[.075,-.032,.006],[.045,-.004,.01],[.01,0,.012]].map(([M,s,d])=>[t*M*n,s*n,d+.004]),.0068*n,64).rotateZ(o),m,Oe.gold,l,!0);$(new Et(.0175*n,10,8).translate(0,0,.02),m,Oe.gold,l)}function Me(m,o,n){let l=(t,x)=>{let M=new kt(t.map(k=>Ze(...k))),s=18,d=[],G=[];for(let k=0;k<=s;k++){let B=k/s,j=M.getPointAt(B),te=M.getTangentAt(B),le=Ze(-te.y,te.x,1e-4).normalize(),pe=x(B);for(let ee of[-1,-.5,0,.5,1])d.push(j.x+le.x*pe*ee,j.y+le.y*pe*ee,j.z+.012*(1-ce(ee))*(pe/.04));if(k)for(let ee=0;ee<4;ee++){let C=k*5+ee;G.push(C-5,C,C-4,C-4,C,C+1)}}let w=new Xe;return w.setAttribute("position",new Le(d,3)),w.setIndex(G),w.computeVertexNormals(),w.scale(o,o,o)};for(let t of[-1,1])$(l([[0,0,.03],[t*.05,-.018,.055],[t*.115,-.03,.085],[t*.155,-.012,.075]],x=>.014+.042*x**.8),m,Oe.ribbon,n),$(l([[t*.155,-.012,.075],[t*.11,.004,.035],[t*.05,.004,.022],[0,0,.026]],x=>.056-.04*x),m,Oe.ribbon,n),$(l([[0,0,.026],[t*.035,.05,.03],[t*.06,.105,.02],[t*.095,.16,.022]],x=>.014+.018*x),m,Oe.ribbon,n);$(new Et(.025*o,10,8).scale(1,1.15,.8).translate(0,0,.045*o),m,Oe.ribbon,n)}function ie(m,o,n,l,t){$(new Et(.034*o,14,10).translate(n,l,.03),m,Oe.gold,t),$(new oo(.034*o,.005*o,5,18).translate(n,l,.03),m,Oe.gold,t)}yield,yield*a.trim({cord:Z,fluff:J,frog:ge,bow:Me,bell:ie,attach:$,KIND:Oe}),yield;let de=new Xe;return de.setAttribute("position",new Le(p,3)),de.setAttribute("off",new Le(A,3)),de.setAttribute("normal",new Le(u,3)),de.setAttribute("uv",new Le(O,2)),de.setAttribute("tint",new Le(b,4)),de.setIndex(y),de.boundingSphere=new gt(Ze(0,.5,0),2),de}var it=Be(14855228),To={jacket:{seed:31,silk:Be(10685718),second:Be(13640746),lining:Be(9317148),*trim({cord:e,fluff:r,frog:a}){let i=Be(16774890);r("collar",.046,1700,i),yield,r("hem",.034,1e3,i),yield;for(let p of["left","right"])e(p,{r:.011,kind:Oe.gold,color:it});for(let[p,A,u]of[[.34,.1,.5],[.33,.24,.35]]){yield;for(let O of[-1,1])a([O*p,A],O*u,1,it)}}},cape:{seed:47,silk:Be(12850207),second:Be(16761540),lining:Be(15250526),*trim({cord:e,bow:r,bell:a}){for(let i of["hem","left","right"])e(i,{r:.0105,flat:.8,out:.004,wave:.0125,pitch:.052,kind:Oe.gold,color:it}),yield;e("around",{r:.007,flat:.8,inside:.03,up:.004,sides:5,kind:Oe.gold,color:it}),e("collar",{r:.02,flat:.8,up:.006,sides:8,kind:Oe.ribbon,color:Be(10882071)}),e("collar",{r:.008,out:.02,up:.012,sides:5,kind:Oe.gold,color:it}),r([0,.05],1.15,Be(13637411));for(let i of[-1,1])a([i,.015],1,i*.01,.02,it)}}};var So=shared[38],ko=shared[39];var Co=shared[40],Lo=shared[41];var we=-1.1,je=1.7,be=69,xe=33,Mt=je/(be-1),Bo=2.2;function zo(e){for(;;){let{done:r,value:a}=e.next();if(r)return a}}function*It(e){let i=new Float32Array(25545),p=new Float32Array(be*xe),A=new Float32Array(be),u=64/2,O=f=>i[3*f],b=f=>i[3*f+1],y=f=>i[3*f+2];for(let f=0,E=0;f<=130;f++){f%33===32&&(yield);let D=Co(f/130,e);for(let I=0;I<=64;I++){let V=(I/64-.5)*nt,{x:W,y:Z,z:H}=Lo(D,ue(V),Ve(V),e);i[E++]=W,i[E++]=Z,i[E++]=H}}yield;let R=(f,E)=>{let D=f*65,I=b(D+u),V=b(D),W=(I+V)/2;E.c=W;let Z=0;for(let H=0;H<xe;H++){let J=H/(xe-1)*Re,re=ie=>Math.atan2(ce(O(D+u+ie)),b(D+u+ie)-W),$=ie=>Math.hypot(O(D+u+ie),b(D+u+ie)-W);for(;Z<u-1&&re(Z+1)<J;)Z++;let oe=re(Z),ge=Z+1===u?Re:re(Z+1),Me=X((J-oe)/he(1e-6,ge-oe));E[H]=$(Z)+($(Z+1)-$(Z))*Me}return E},h=0,F=R(0,{}),g=R(1,{});for(let f=0;f<be;f++){let E=we+f*Mt;for(;h<129&&y((h+1)*65)<E;)h++,F=g,g=R(h+1,{});let D=y(h*65),I=y((h+1)*65),V=X((E-D)/he(1e-6,I-D));A[f]=F.c+(g.c-F.c)*V;for(let W=0;W<xe;W++)p[f*xe+W]=F[W]+(g[W]-F[W])*V}let P={far:p,middle:A};return P.centre=f=>{let E=X((f-we)/Mt,0,be-1.001),D=E|0;return A[D]+(A[D+1]-A[D])*(E-D)},P.radius=(f,E)=>{let D=X((f-we)/Mt,0,be-1.001),I=Fe(Re,ce(E))/Re*(xe-1.001),V=D|0,W=I|0,Z=D-V,H=I-W,J=V*xe+W;return(p[J]*(1-H)+p[J+1]*H)*(1-Z)+(p[J+xe]*(1-H)+p[J+xe+1]*H)*Z},P.push=(f,E,D)=>{let I=f[E+2],V=(I-we)/Mt;if(V<0||V>=be-1)return 0;let W=V|0,Z=V-W,H=f[E],J=f[E+1]-A[W]-(A[W+1]-A[W])*Z,re=Math.sqrt(H*H+J*J);if(re>.62)return 0;let $=Math.atan2(ce(H),J)/Re*(xe-1.001),oe=$|0,ge=$-oe,Me=W*xe+oe,ie=p[Me]+(p[Me+1]-p[Me])*ge,de=p[Me+xe]+(p[Me+xe+1]-p[Me+xe])*ge,m=ie+(de-ie)*Z+D-re;if(m<=0)return 0;let o=X((de-ie)/Mt,-Bo,Bo),n=m/(1+o*o),l=n/he(re,1e-4);return f[E]+=H*l,f[E+1]+=J*l,f[E+2]-=n*o,m},P}var ke=e=>e.toFixed(4),yr=.014,Fr=.015,Gr=.6,Do=({deep:e,many:r,puckers:a})=>`
vec3 foldsAt(vec2 q,float gathered){
float side=smoothstep(.05,.6,abs(q.x)),
open=${ke(e)}*${a?"max(1.-smoothstep(.0,.3,q.y),smoothstep(.62,1.,q.y))*smoothstep(0.,.03,q.y)":"pow(clamp(q.y,0.,1.),1.3)*mix(.42,1.,side)"},
turn=q.x*${ke(r*Math.PI)}+1.1*sin(q.x*5.+1.)+.5*sin(q.y*3.+q.x*7.),
fine=.011*gathered*smoothstep(.04,.3,q.y),
run=q.x*46.+4.*sin(q.y*7.+q.x*3.);
open*=.72+.28*sin(q.x*13.+2.);
float ridge=.5+.5*cos(turn);
return vec3(open*pow(ridge,1.5)+fine*sin(run),
-open*.75*sqrt(ridge)*sin(turn)*(${ke(r*Math.PI)}+5.5*cos(q.x*5.+1.)+3.5*cos(q.y*3.+q.x*7.))+fine*cos(run)*(46.+12.*cos(q.y*7.+q.x*3.)),
(1.-smoothstep(0.,.6,ridge))*min(1.,open*${ke(1.6/e)})+30.*max(0.,-fine*sin(run)));
}`;function No(e,r,a,i,p){return new ot({uniforms:{...e,...r},side:Gt,defines:{CLOTH:1,FLAT:ke(yr),THIN:ke(Fr),SLIM:ke(Gr),COLS:a,ROWS:i,DEEPEST:p.puckers?".7":".4"},vertexShader:ko+Do(p)+`
uniform vec4 cloth[COLS*ROWS];
uniform sampler2D skinMap;
attribute vec3 off;
attribute vec4 tint;
varying vec3 vWorld,vNormal,vAcross,vAlong,vTint;
varying vec4 vPlace; // u, v, kind, how much a hand is on it
varying vec2 vUv;
varying vec2 vFold; // how much it is gathered, and its width
varying float vTip;
vec4 knot(int i,int j){return cloth[clamp(j,0,ROWS-1)*COLS+clamp(i,0,COLS-1)];}
vec4 curve(float t){return .5*vec4(t*(t*(2.-t)-1.),t*t*(3.*t-5.)+2.,t*(t*(4.-3.*t)+1.),t*t*(t-1.));}
vec4 slope(float t){return .5*vec4(t*(4.-3.*t)-1.,t*(9.*t-10.),t*(8.-9.*t)+1.,t*(3.*t-2.));}
vec4 clothAt(vec2 at,out vec3 across,out vec3 along){
vec2 g=vec2((at.x*.5+.5)*float(COLS-1),at.y*float(ROWS-1));
ivec2 c=ivec2(clamp(floor(g),vec2(0.),vec2(float(COLS-2),float(ROWS-2))));
vec2 r=g-vec2(c);
vec4 a=curve(r.x),b=curve(r.y),da=slope(r.x),db=slope(r.y),p=vec4(0.);
across=along=vec3(0.);
for(int j=0;j<4;j++){
vec4 k0=knot(c.x-1,c.y+j-1),k1=knot(c.x,c.y+j-1),k2=knot(c.x+1,c.y+j-1),k3=knot(c.x+2,c.y+j-1);
vec4 row=k0*a.x+k1*a.y+k2*a.z+k3*a.w;
p+=row*b[j];
along+=row.xyz*db[j];
across+=(k0.xyz*da.x+k1.xyz*da.y+k2.xyz*da.z+k3.xyz*da.w)*b[j];
}
return p;
}
vec2 body(float angle,float z){
return textureLod(skinMap,vec2((angle/3.14159265*${ke(xe-1)}+.5)/${ke(xe)},(clamp((z-(${ke(we)}))/${ke(je)},0.,1.)*${ke(be-1)}+.5)/${ke(be)}),0.).rg;
}
void main(){
vec3 across,along;
vec4 at=clothAt(position.xy,across,along);
vec3 X=normalize(across),N=normalize(cross(across,along)),Y=cross(N,X);
float below=clamp(-at.w*1.3,0.,1.);
at.w=max(at.w,0.);
vec3 fold=foldsAt(position.xy,at.w);
float wide=length(across)*.5*float(COLS-1);
vFold=vec2(at.w,wide);
vec3 p=at.xyz+N*fold.x;
float stands=off.z;
if(below>0.){
float z=clamp(p.z,-1.07,.58),c=body(0.,z).g,r=max(length(vec2(p.x,p.y-c)),1e-4);
vec2 d=vec2(p.x,p.y-c)/r;
p.xy-=d*(max(0.,r-body(atan(abs(d.x),d.y),z).r-FLAT)*below);
stands=mix(stands,stands*THIN/(THIN+max(0.,stands)),below);
}
p+=(X*off.x+Y*off.y)*mix(1.,SLIM,below)+N*stands;
if(position.z>.5){
float s=fold.y/wide;
N=normalize(N-X*s);X=cross(Y,N);
}
float z=clamp(p.z,-1.07,.58),c=body(0.,z).g;
vec2 d=vec2(p.x,p.y-c);
float r=max(length(d),1e-4);
d/=r;
float angle=atan(abs(d.x),d.y),R=body(angle,z).r,
rise=clamp((body(angle,z+.03).r-body(angle,z-.03).r)/.06,-2.,2.);
float least=R+.012+max(stands,-.004);
if(r<least&&p.z>-1.09){
float k=min(least-r,.14)/(1.+rise*rise);
p+=vec3(d*k,-rise*k);
r+=k;
}
vec3 base=vec3(d*min(r,R),z),ground=normalize(vec3(d,-rise)),turned;
base.y+=c;
float pressed,shaded;
vec3 now=give(base,ground,0.,turned,pressed,shaded),rest=p-base;
float face=smoothstep(.14,.551,z);
mat3 head=mat3(headPose);
rest=mix(rest,head*rest,face)*(1.-.62*max(pressed,shaded*padOn));
now=settle(now+rest,z,turned);
X=mix(X,head*X,face);Y=mix(Y,head*Y,face);N=mix(N,head*N,face);
N=normalize(N+(turned-mix(ground,head*ground,face))*.8);
vec3 n=normalize(X*normal.x+Y*normal.y+N*normal.z);
vec4 world=modelMatrix*vec4(now,1.);
mat3 m=mat3(modelMatrix);
vWorld=world.xyz;vNormal=m*n;vAcross=m*X;vAlong=m*Y;
vPlace=vec4(position.xyz,max(pressed*.5,shaded*padOn));
vTint=tint.rgb;vTip=tint.a;vUv=uv;
gl_Position=projectionMatrix*viewMatrix*world;
}`,fragmentShader:Do(p)+`
uniform sampler2D print;
uniform vec3 silk,second,lining;
uniform vec2 texel;
uniform float dusk,wet,shown;
varying vec3 vWorld,vNormal,vAcross,vAlong,vTint;
varying vec4 vPlace;
varying vec2 vUv;
varying vec2 vFold;
varying float vTip;
float speck(vec2 p){return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453);}
void main(){
if(shown<.999){
float edge=shown*1.25-vPlace.y-.25*speck(vPlace.xy*vec2(90.,70.));
if(edge<0.)discard;
}
vec3 N=normalize(vNormal),V=normalize(cameraPosition-vWorld);
float kind=vPlace.z;
vec3 fold=vec3(0.);
if(kind<.5){
fold=foldsAt(vPlace.xy,vFold.x);
N=normalize(N-normalize(vAcross)*fold.y/vFold.y);
}
bool inside=!gl_FrontFacing&&(kind<.5||kind>2.5);
if(inside||(kind>.5&&dot(N,V)<-.3&&kind<1.5))N=-N;
vec3 X=normalize(vAcross),Y=normalize(vAlong),pigment=vTint;
float metal=0.,smoothness=0.,satin=0.,thread=0.;
if(kind<.5){
if(inside){pigment=lining;satin=.25;}
else{
vec3 t=texture2D(print,vUv).rgb;
vec2 lift=vec2(texture2D(print,vUv+vec2(texel.x,0.)).b-texture2D(print,vUv-vec2(texel.x,0.)).b,
texture2D(print,vUv+vec2(0.,texel.y)).b-texture2D(print,vUv-vec2(0.,texel.y)).b);
N=normalize(N+X*lift.x*1.1-Y*lift.y*1.1);
vec2 yarn=vUv*vec2(760.,620.);
float fine=1.-smoothstep(.25,.9,length(fwidth(yarn)));
thread=(fract(yarn.x-yarn.y)-.5)*fine;
pigment=mix(silk,second,smoothstep(.06,.85,t.g));
metal=smoothstep(.25,.7,t.r);
pigment=mix(pigment,vec3(.83,.56,.17),metal);
pigment*=1.+.2*thread*(1.-.5*metal);
N=normalize(N+(X-Y)*thread*metal*.5);
satin=1.-metal;
smoothness=.62*metal;
}
}else if(kind<1.5){
pigment*=mix(.72,1.06,vTip);
}else if(kind<2.5){metal=1.;smoothness=1.;}
else satin=1.2;
${So}
float down=smoothstep(.026,.42,vWorld.y),
hollow=1.-(1.-DEEPEST)*fold.z;
float firm=kind<.5?1.:0.;
vec3 light=(ambient*mix(1.02,.74,firm)+sun*diffuse*mix(1.,1.12,firm)+sky*rim*.8)*(.497+.503*down)*hollow*(1.-.3*vPlace.w)*(1.-.2*wet);
vec3 H=normalize(V+key),B=normalize(V+back);
float h=dot(Y,H),b=dot(Y,B),
streak=pow(max(0.,1.-h*h),26.)*max(0.,dot(N,key)*.8+.2)+.5*pow(max(0.,1.-b*b),26.)*max(0.,dot(N,back));
vec3 c=pigment*light;
c+=satin*(pigment*.9+.05)*sun*streak*.34+satin*pigment*sky*edge*edge*edge*.8;
if(metal>0.){
vec3 R=reflect(-V,N);
float shine=pow(max(0.,dot(N,H)),mix(18.,46.,smoothness)),
room=smoothstep(-.35,.85,R.y)*.75+.35*smoothstep(.2,.95,dot(R,key))+.22*smoothstep(.3,.95,dot(R,back));
vec3 warm=mix(ambient*1.35,sun*1.5,clamp(room,0.,1.))*(.45+.75*room);
c=mix(c,pigment*(warm*.82+light*.3)+vec3(1.,.86,.55)*sun*shine*.9,metal)*mix(1.,hollow,metal);
}
if(kind>.5&&kind<1.5)c=pigment*(light*.9+ambient*.28+sky*edge*.2+.06*sun);
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})}var Rr={dafa:"jacket",mimi:"cape"},gr=1.2,Er=2.1,Io=.28,Uo=.35,Ut=1.5,Vt=4,Je=24,Pr=.001,Vo=.008,Wt=20,qt=4;function _r(e,r){let a=0;for(let i=0;i<e.length;i++)a=he(a,ce(e[i]-r[i]));return a}var Wo=e=>Object.fromEntries(Object.entries(e).map(([r,a])=>{let i=new Pt(a);return i.flipY=!1,i.anisotropy=4,i.needsUpdate=!0,[r,i]}));function*Or(e,r){let a=new Uint16Array(be*xe*4),i=Yt.toHalfFloat;for(let A=0;A<be;A++){A%12===11&&(yield);for(let u=0;u<xe;u++){let O=4*(A*xe+u);a[O]=i(r.far[A*xe+u]),a[O+1]=i(r.middle[A]),a[O+2]=i(bo(e,we+je*A/(be-1),Math.PI*u/(xe-1))),a[O+3]=i(1)}}let p=new $t(a,xe,be,Zt,Xt);return p.minFilter=p.magFilter=Kt,p.needsUpdate=!0,p}function*qo(e,r,a,i=null){let p=Rr[e.id],A=_o[p],u=To[p],O=yield*It(e.asset);yield;let b=yield*Or(A,O);yield;let y=yield*wo(A,O,u,a);yield;let R=vo(A,O);yield;let h=Po({...R,rounds:a?2:3},O);yield;let{cols:F,rows:g,at:P}=h,f=new Float32Array(F*g*4),E=r[p],D=e.coat.uniforms,I={cloth:{value:f},print:{value:E},texel:{value:new no(1.3/(E.image?.width??1024),1.3/(E.image?.height??836))},silk:{value:u.silk},second:{value:u.second},lining:{value:u.lining},shown:{value:1}};D.skinMap.value=b;let V=new Rt(y,No(D,I,F,g,A.pleats));V.name="New year "+p,V.castShadow=V.receiveShadow=!1,V.frustumCulled=!1,e.root.add(V);let W=new De,Z=new De,H=new De,J=new Float32Array(12),re=[0,-1,0],$=[0,1,0],oe=Array.from({length:g},()=>({x:0,y:0,z:0})),ge=[-.62,0,.62],Me=[-1.15,-.6,-.05,.5],ie=new Float32Array(12),de=Float32Array.from({length:F*g},(v,T)=>{let[_,S,c]=h.rest.subarray(3*T,3*T+3),U=S-O.centre(c);return q(.05,.14,Math.hypot(_,U)-O.radius(c,Math.atan2(ce(_),U)))}),m=Array.from({length:Vt},()=>new He),o=new Float32Array(56),n=new Float32Array(56),l=!0,t=0,x=0,M=!0,s=!1,d=!1,G=!1,w=!1,k=0,B=0,j=[],te=1,le=new De,pe=new De,ee={x:0,y:0,z:0},C=new Float32Array(3*(Je+1)),Y=[0,0,0],Ee=null,Te=null;function Ce(v){let T=le.elements;for(let _=F;_<F*g;_++){let S=3*_,c=oe[_/F|0],U=v[S]+c.x,z=v[S+1]+c.y,L=v[S+2]+c.z,Q=T[2]*U+T[6]*z+T[10]*L+T[14];if(Q<we||Q>we+je)continue;let K=T[0]*U+T[4]*z+T[8]*L+T[12],ae=T[1]*U+T[5]*z+T[9]*L+T[13];if(K*K+(ae-.4)**2>.45)continue;let se=(Q-we)/je*Je,N=Fe(Je-1,se|0),ne=se-N,ye=3*N;Y[0]=K-C[ye]-(C[ye+3]-C[ye])*ne,Y[1]=ae-C[ye+1]-(C[ye+4]-C[ye+1])*ne,Y[2]=Q-C[ye+2]-(C[ye+5]-C[ye+2])*ne;let[_e,Ne,ve]=Y;if(!(Ee.push(Y,0,B)>0))continue;let tt=1-k*(w?1:1-de[_]),bt=(Y[0]-_e)*tt,wt=(Y[1]-Ne)*tt,Tt=(Y[2]-ve)*tt;v[S]+=T[0]*bt+T[1]*wt+T[2]*Tt,v[S+1]+=T[4]*bt+T[5]*wt+T[6]*Tt,v[S+2]+=T[8]*bt+T[9]*wt+T[10]*Tt}}function Ie(){let v=le.elements,T=i.coat.uniforms.mateOn.value;for(let _=0;_<F*g;_++){let S=3*_,c=oe[_/F|0],U=P[S]+c.x,z=P[S+1]+c.y,L=P[S+2]+c.z;Y[2]=v[2]*U+v[6]*z+v[10]*L+v[14];let Q=X((Y[2]-we)/je)*Je,K=Fe(Je-1,Q|0),ae=Q-K,se=3*K;Y[0]=v[0]*U+v[4]*z+v[8]*L+v[12]-C[se]-(C[se+3]-C[se])*ae,Y[1]=v[1]*U+v[5]*z+v[9]*L+v[13]-C[se+1]-(C[se+4]-C[se+1])*ae,Y[2]-=C[se+2]+(C[se+5]-C[se+2])*ae;let[N,,ne]=Y,ye=ne-X(ne,we,we+je),_e=Y[1]-Ee.centre(ne),Ne=Math.hypot(he(0,Math.hypot(N,_e)-Ee.radius(ne,Math.atan2(ce(N),_e))),ye),ve=T*q(Io,Io-.12,Ne);ve>0&&(f[4*_+3]=ve>.02?-ve:0)}}function Pe(){let v=D.mateOn.value;for(let T of Te){let _=pe.copy(T.matrixWorld).invert().multiply(W).elements,S=T.name==="Ear R"?1:-1;for(let c=0;c<F*g;c++){let U=3*c,z=oe[c/F|0],L=P[U]+z.x,Q=P[U+1]+z.y,K=P[U+2]+z.z,ae=Math.hypot(he(0,Math.hypot(_[0]*L+_[4]*Q+_[8]*K+_[12]-.061*S,_[1]*L+_[5]*Q+_[9]*K+_[13]-.062)-.14),_[2]*L+_[6]*Q+_[10]*K+_[14]+.02),se=v*q(Uo,Uo-.1,ae);se>.02&&(f[4*c+3]=Fe(f[4*c+3],-se))}}}function Ae(v){for(let T=(g-3)*F;T<g*F;T++){let _=3*T,S=oe[T/F|0],c=v[_]+S.x,U=v[_+1]+S.y,z=v[_+2]+S.z,L=-9;for(let Q=1;Q<Vt;Q++){let K=m[Q-1],ae=m[Q];if(z>K.z+.04||z<ae.z-.04)continue;let se=X((K.z-z)/he(.001,K.z-ae.z));L=he(L,K.y+(ae.y-K.y)*se-he(0,ce(c-K.x-(ae.x-K.x)*se)-.1))}L+.08>U&&(v[_+1]+=L+.08-U)}}function At(v){for(let[T,_,S,c]of j)for(let U=2*F;U<F*g;U++){let z=3*U,L=oe[U/F|0],Q=((v[z]+L.x)*T+(v[z+1]+L.y)*_+(v[z+2]+L.z)*S-c)*te;Q<=0||(v[z]-=T*Q,v[z+1]-=_*Q,v[z+2]-=S*Q)}}function lt(){for(let[v,T,_,S]of j)for(let c=2*F;c<F*g;c++){let U=3*c,z=oe[c/F|0],L=q(-.1,0,((P[U]+z.x)*v+(P[U+1]+z.y)*T+(P[U+2]+z.z)*_-S)*te);L>.02&&(f[4*c+3]=Fe(f[4*c+3],-L))}}function ze({ports:v,kitchen:T,half:_},S){j.length=0,D.aside.value.set(0,0,0,1);let c=S[12]>40/2,[U,z]=c?T.data.half:_,L=c?v.kitchen:v.cage,{along:Q,side:K}=L.local(S[12],S[14]),ae=L.open&&Q>-Ut&&ce(K)<L.half,se=[Math.round(Math.sin(L.outward)),0,Math.round(Math.cos(L.outward))],N=S[12]-(c?40:0),ne=S[14],ye=Ut;for(let[_e,Ne,ve]of[[0,1,U-N],[0,-1,U+N],[2,1,z-ne],[2,-1,z+ne]]){if(ve>=Ut||ae&&Ne===se[_e])continue;let tt=[Ne*S[_e],Ne*S[_e+4],Ne*S[_e+8],ve-.05];j.push(tt),!(ve>=ye)&&(ye=ve,D.aside.value.fromArray(tt).multiplyScalar(te))}}function pt(v){if(G&&Ce(v),j.length&&At(v),d&&Ae(v),!s)return;let T=W.elements;for(let _=2*F;_<F*g;_++){let S=3*_,c=oe[_/F|0],U=v[S]+c.x,z=v[S+1]+c.y,L=v[S+2]+c.z,Q=T[1]*U+T[5]*z+T[9]*L+T[13],K=X((U+.62)/.62,0,1.999),ae=X((L+1.15)/.55,0,2.999),se=K|0,N=ae|0,ne=K-se,ye=ae-N,_e=N*3+se,Ne=(ie[_e]*(1-ne)+ie[_e+1]*ne)*(1-ye)+(ie[_e+3]*(1-ne)+ie[_e+4]*ne)*ye,ve=(Ne+.03-Q)*(1-D.restOn.value*(1-de[_]));ve<=0||(v[S]+=$[0]*ve,v[S+1]+=$[1]*ve,v[S+2]+=$[2]*ve)}}function et(v){let T=G?i:e;n.set(v),n.set(G?i.root.matrixWorld.elements:v,16);for(let _=0;_<4;_++){let S=e.coat.bend[_],c=T.coat.bend[_];for(let[U,z]of[[32,S],[44,c]])n[U+3*_]=z.x,n[U+3*_+1]=z.y,n[U+3*_+2]=z.z}}function yt(v,T,_){let{body:S}=T,c=l&&S.level!=="tub"&&T.sim?.bath?.agent!==T&&!(T.wash?.wet>.25);if(I.shown.value=Se(I.shown.value,c?1:0,v,5),c&&I.shown.value>.997&&(I.shown.value=1),!c&&I.shown.value<.01&&(I.shown.value=0),V.visible=I.shown.value>0,T.dressed=I.shown.value,D.worn.value=I.shown.value>.8?1:0,!V.visible)return void(M=!0);let{root:U}=e;W.compose(U.position,U.quaternion,U.scale),H.copy(W).invert();let z=W.elements,L=1/U.scale.y;$[0]=z[1]*L*L,$[1]=z[5]*L*L,$[2]=z[9]*L*L;for(let N=0;N<3;N++)re[N]=-$[N];te=L*L,_.bare||!_.ports?(j.length=0,D.aside.value.set(0,0,0,1)):ze(_,z),G=!_.bare&&!!i?.node.visible&&i.root.position.distanceTo(U.position)<Er,et(z);let Q=M?1:_r(n,o);if(t>=Wt&&Q<Vo&&x<qt)return x++,Ft(1/(qt+1-x));o.set(n),Z.premultiply(H);let K=Z.elements;(M||Math.hypot(K[12],K[13],K[14])>gr)&&(h.reset(),M=!1,Z.identity());for(let N=0;N<3;N++)for(let ne=0;ne<4;ne++)J[N*4+ne]=K[ne*4+N];for(let N=0;N<g;N++)Nt(e.coat.bend,h.rest[3*(N*F+(F>>1))+2],oe[N]);s=S.hop<1.2;let ae=S.grip&&S.aboard?"bed":S.level;if(s)for(let N=0;N<4;N++)for(let ne=0;ne<3;ne++){let ye=z[0]*ge[ne]+z[8]*Me[N]+z[12],_e=z[2]*ge[ne]+z[10]*Me[N]+z[14];ie[N*3+ne]=ae==="bed"?_.hammock.beyond(ye,_e):_.height(ye,_e,ae)}if(G){Ee??=i.clothes?.skin??zo(It(i.asset)),B=i.clothes?.worn?.065:.03,Te??=["Ear L","Ear R"].map(N=>i.root.getObjectByName(N)),k=he(D.mateOn.value,i.coat.uniforms.mateOn.value),w=i.coat.uniforms.mateOn.value>D.mateOn.value,le.copy(i.root.matrixWorld).invert().multiply(W);for(let N=0;N<=Je;N++)Nt(i.coat.bend,we+je*N/Je,ee),C[3*N]=ee.x,C[3*N+1]=ee.y,C[3*N+2]=ee.z}d=!1;for(let N=0;N<Vt&&e.tail;N++)m[N].copy(e.tail.points[N]).applyMatrix4(H),d||=N>0&&m[N].z>-1.3&&m[N].y>.5;let se=t>=Wt;h.update(se?1/60:v,re,J,pt)&&(t=Q<Vo&&h.speed<(se?4:1)*Pr?t+1:0),x=0,Z.copy(W),Ft(t>=Wt?1/(qt+1):1),h.gathers(f,4,3),G&&w?Ie():G&&k&&Pe(),j.length&&lt()}function Ft(v){for(let T=0,_=0,S=0;T<F*g;T++,_+=3,S+=4)f[S]+=(P[_]-f[S])*v,f[S+1]+=(P[_+1]-f[S+1])*v,f[S+2]+=(P[_+2]-f[S+2])*v}return{name:p,mesh:V,cloth:h,skin:O,update:yt,get worn(){return l},wear(v,T=!1){l=v,T&&(I.shown.value=v?1:0)}}}return Ko(vr);})();
return later