/*fbcd6b8c582e4d6f*/var later=(()=>{var Ot=Object.defineProperty;var No=Object.getOwnPropertyDescriptor;var Io=Object.getOwnPropertyNames;var jo=Object.prototype.hasOwnProperty;var Uo=(e,o)=>{for(var a in o)Ot(e,a,{get:o[a],enumerable:!0})},Vo=(e,o,a,s)=>{if(o&&typeof o=="object"||typeof o=="function")for(let l of Io(o))!jo.call(e,l)&&l!==a&&Ot(e,l,{get:()=>o[l],enumerable:!(s=No(o,l))||s.enumerable});return e};var Wo=e=>Vo(Ot({},"__esModule",{value:!0}),e);var Gr={};Uo(Gr,{createMotion:()=>mo,createRig:()=>Mo,dress:()=>lo,loadPrints:()=>zo,tailor:()=>Do});var It=shared[0];var Ve=shared[1],$e=shared[2];var vt=shared[3];var jt=shared[4];var Ut=shared[5];var ut=2;var ke=shared[6];var Vt=shared[7],Wt=1016;var qt=1006;var Be=shared[8];var ft=shared[9];var Ie=shared[10];var Ht=1023;var $t=shared[11];var Ze=shared[12];var Yt=shared[13];var Qt=shared[14];var Mt=shared[15],At=shared[16];var yt=shared[17];var Xt=shared[18];var Kt=shared[19];var Zt=shared[20],We=shared[21];var eo=([e,o,a])=>[e*2.5,(o+.834)*2.5,a*2.5],Jt=e=>{let o=e<0?"L":"R";return[["ear"+o,"head",[.2*e,.63,.565]],["blade"+o,"chest",[.15*e,.12,.27]],["arm"+o,"blade"+o,[.19*e,-.09,.37]],["fore"+o,"arm"+o,[.205*e,-.37,.31]],["hand"+o,"fore"+o,[.185*e,-.66,.35]],["fingers"+o,"hand"+o,[.183*e,-.765,.42]],["thigh"+o,"hips",[.16*e,-.05,-.36]],["shin"+o,"thigh"+o,[.23*e,-.36,-.27]],["foot"+o,"shin"+o,[.19*e,-.62,-.49]],["toes"+o,"foot"+o,[.19*e,-.775,-.42]]]},Ft=[[.1,-.56],[.112,-.64],[.15,-.725],[.208,-.78],[.269,-.826],[.329,-.864],[.389,-.885],[.449,-.9],[.51,-.908]],ct=[["hips",null,[0,0,-.4]],["loin","hips",[0,.03,-.13]],["chest","loin",[0,.02,.14]],["neck","chest",[0,.12,.38]],["head","neck",[0,.29,.5]],...Ft.map(([e,o],a)=>["tail"+a,a?"tail"+(a-1):"hips",[0,e,o]]),...Jt(-1),...Jt(1)].map(([e,o,a])=>[e,o,eo(a)]),it=Object.fromEntries(ct.map(([e],o)=>[e,o])),Je=Object.fromEntries(ct.map(([e,,o])=>[e,o])),to=Ft.map(([e,o],a)=>{let s=(f,u)=>Math.atan2(u[0]-f[0],f[1]-u[1]),l=f=>s(Ft[Math.min(f,7)],Ft[Math.min(f,7)+1]);return l(a)-(a?l(a-1):0)}),lt={at:eo([.131,.437,.8]),r:[.05*2.5,.056*2.5]};var Ge=3.141592653589793,et=6.283185307179586,ie=shared[22],H=shared[23],je=shared[24];var Te=shared[25];var le=shared[26],Re=shared[27],me=shared[28];var Gt=shared[29],de=shared[30],q=shared[31];var ht=[2.8,1.86],no=.8,qo=.056,tt=.23,pt=e=>2.69+.062*((Math.abs(e)-.17)/.17)**2+.03*Math.max(0,1-Math.abs(e)/.13),oo=e=>Math.sqrt(Math.max(0,1-(e/tt)**2)),Ho=(e,o)=>{let a=Math.abs(e);return .05*(1-q(.03,.17,a))*q(-.006,.006,o)*(1-q(.02,.15,o))-.075*q(.06,.22,a)*(1-q(.25,.42,a))*(1-q(.03,.2,Math.abs(o)))};var bt=`
uniform float gape;
float lips(vec3 p){float a=(abs(p.x)-.17)/.17;return p.y-2.69-.062*a*a-.03*max(0.,1.-abs(p.x)/.13);}
float chin(vec3 p){return sqrt(max(0.,1.-p.x*p.x/${(tt*tt).toFixed(4)}))*smoothstep(1.84,2.1,p.z)*smoothstep(2.28,2.5,p.y);}`,ao=`
{
float k=chin(p)*(1.-smoothstep(-.012,-.002,lips(p)))*gape*${no},s=sin(k),c=cos(k);
vec2 f=p.yz-vec2(${ht[0].toFixed(2)},${ht[1].toFixed(2)});
p.yz=vec2(${ht[0].toFixed(2)},${ht[1].toFixed(2)})+vec2(f.x*c-f.y*s,f.y*c+f.x*s);
float a=abs(at.x),d=lips(at);
p.y+=gape*smoothstep(1.95,2.1,at.z)*(.05*(1.-smoothstep(.03,.17,a))*smoothstep(-.006,.006,d)*(1.-smoothstep(.02,.15,d))-.075*smoothstep(.06,.22,a)*(1.-smoothstep(.25,.42,a))*(1.-smoothstep(.03,.2,abs(d))));
}`,so=`if(gape>.02&&at.z>2.&&abs(at.x)<${tt}&&lips(at)<.001&&lips(at)>-${qo}*smoothstep(.02,.3,gape)*pow(max(0.,1.-at.x*at.x/${(tt*tt).toFixed(4)}),.25))discard;`,$o=[.13,.035,.04],Yo=[.46,.17,.17],Qo=[.8,.42,.42],ro=[.97,.94,.86];function Xo(){let e=[],o=[],a=[],s=[],l=[],f=(M,G,p)=>(e.push(...M),o.push(G),a.push(Ho(M[0],.012*(1-2*G))),s.push(...p),o.length-1),u=(M,G,p)=>{let R=o.length;for(let E=0;E<=M;E++)for(let O=0;O<=G;O++)f(...p(E/M,O/G));for(let E=0;E<M;E++)for(let O=0;O<G;O++){let A=R+E*(G+1)+O,g=A+G+1;l.push(A,g,A+1,g,g+1,A+1)}},P=M=>2.245-2.1*M*M;u(12,8,(M,G)=>{let p=M*2-1,R=.262*p,E=Math.sin(Math.PI*G)*(1-p**6),O=Math.sin(Math.PI*H(G));return[[R*(1-.1*O),pt(Math.min(Math.abs(R),.23))+me(.06,-.075*(.6+.4*oo(R)),G),P(R)-me(.005,.02+.03*Math.min(1,Math.abs(R)*8)+.045*q(.08,.2,Math.abs(R)),G)-.3*E],q(.15,.85,G)*oo(R),Yo.map((A,g)=>me(A,$o[g],q(.1,.75,E)))]}),u(8,8,(M,G)=>{let p=M*2-1,R=Math.sqrt(1-Math.max(0,G-.55)**2/.21);return[[.085*p*R,pt(0)-.065+.03*p*p+.03*Math.sin(Math.PI*G),1.98+.24*G],1,Qo.map(O=>O*(.72+.28*G)*(1-.16*(1-Math.abs(p))**3))]});let _=(M,G,p,R,E,O)=>{let g=f([M*.97,G-E,p+.012],O,ro),L=Array.from({length:7},(B,j)=>f([M+R*Math.cos(j/7*6.283),G,p+R*Math.sin(j/7*6.283)],O,ro.map(I=>I*.86)));L.forEach((B,j)=>l.push(B,L[(j+1)%7],g))};for(let M of[-1,1]){_(.088*M,pt(.088)+.025,P(.088)+.005,.02,.105,0),_(.072*M,pt(.072)-.06,P(.072)-.02,.016,-.085,.97);for(let G of[.018,.048])_(G*M,pt(G)+.015,P(G),.011,.034,0)}return{at:e,low:o,rise:a,colour:s,index:l}}function co({gape:e,dusk:o}){let{at:a,low:s,rise:l,colour:f,index:u}=Xo(),P=new $e;P.setAttribute("position",new ke(a,3)),P.setAttribute("low",new ke(s,1)),P.setAttribute("rise",new ke(l,1)),P.setAttribute("tint",new ke(f.map(M=>M**2.2),3)),P.setIndex(u);let _=new ft(P,new Ze({side:ut,uniforms:{gape:e,dusk:o},vertexShader:`uniform float gape;attribute float low,rise;attribute vec3 tint;varying vec3 c;
void main(){
float k=low*gape*${no},s=sin(k),o=cos(k);
vec2 h=vec2(${ht.map(M=>M.toFixed(2)).join()}),f=position.yz-h;
c=tint;
gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,h+vec2(f.x*o-f.y*s+gape*rise,f.y*o+f.x*s),1.);
}`,fragmentShader:`uniform float dusk;varying vec3 c;
void main(){
gl_FragColor=vec4(c*mix(vec3(.92,.88,.84),vec3(.5,.4,.42),dusk),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return _.name="Mouth",_.position.set(...Je.head.map(M=>-M)),_.frustumCulled=!1,_.visible=!1,_}var Ko=`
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
}`,Zo=`if(wide>.01&&at.z>1.7){
vec2 i=(vec2(abs(at.x),at.y)-vec2(.33,3.19))/vec2(.108,.122);
c=mix(c,vec3(.006,.009,.01),wide*(1.-smoothstep(.74,.92,length(i)))*(1.-smoothstep(.12,.4,c.b)));
}`,Jo=e=>`vec${e.length}(${e.map(o=>o.toFixed(4)).join(",")})`,io=({coat:e,relief:o})=>new Ze({uniforms:{coat:{value:e},relief:{value:o},dusk:{value:0},close:{value:0},frown:{value:0},wide:{value:0},gape:{value:0},bristle:{value:0}},vertexShader:`
#include <common>
#include <skinning_pars_vertex>
attribute vec4 joint;
varying vec2 place;
varying vec3 at,N,E,W;
uniform float bristle;
${bt}
void main(){
at=position;
vec3 p=position;
if(gape>.01&&at.z>1.8)${ao}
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
}`,fragmentShader:`${Ko}
uniform sampler2D coat,relief;
uniform float close,wide,frown;
varying vec2 place;
varying vec3 at,N,E,W;
${bt}
void main(){
${so}
vec3 n=normalize(N),v=normalize(E),spec,c=texture2D(coat,place).rgb;
vec3 dx=dFdx(W),dy=dFdy(W),q1=cross(dy,n),q0=cross(n,dx);
vec2 a=dFdx(place),b=dFdy(place);
vec3 t=q1*a.x+q0*b.x,s=q1*a.y+q0*b.y,m=texture2D(relief,place).xyz*2.-1.;
float k=inversesqrt(max(max(dot(t,t),dot(s,s)),1e-12));
n=normalize(t*k*m.x+s*k*m.y+n*m.z);
${Zo}
vec2 e=vec2(abs(at.x)-${lt.at[0].toFixed(4)},at.y-${lt.at[1].toFixed(4)})/${Jo(lt.r)};
if(at.z>${(lt.at[2]-.28).toFixed(4)}&&dot(e,e)<1.&&close+frown>.01){
float bow=sqrt(1.-e.x*e.x),top=min(mix(1.02,-.42,close)*bow,mix(1.02,.3+.62*e.x,frown)),low=mix(-1.02,-.42,close)*bow;
float lid=max(smoothstep(top-.06,top+.06,e.y),smoothstep(low+.06,low-.06,e.y));
float seam=1.-smoothstep(.04,.16,min(abs(e.y-top),abs(e.y-low)));
c=mix(c,mix(vec3(.72,.36,.13),vec3(.09,.035,.02),seam),lid*(1.-smoothstep(.8,1.,dot(e,e))));
}
vec3 inc=lit(n,v,spec);
gl_FragColor=vec4(c*inc+spec,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});function er(e){let o=new DataView(e).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,o))),s=([l,f])=>new Uint8Array(e,4+o+l,f);return{head:a,packed:s(a.packed),coat:s(a.pictures.coat),relief:s(a.pictures.relief)}}function tr({points:e,corners:o,shape:a},s){let l=(_,M,G)=>new _(s,a[M],G),f=new $e,u=l(Uint8Array,"joint",e*4);f.setAttribute("position",new Ve(Float32Array.from(l(Int16Array,"pos",e*3),_=>_/5e3),3)),f.setAttribute("uv",new Ve(l(Uint16Array,"uv",e*2),2,!0));let P=new Int8Array(e*4);return l(Int8Array,"normal",e*3).forEach((_,M)=>P[Math.floor(M/3)*4+M%3]=_),f.setAttribute("normal",new Ve(P,4,!0)),f.setAttribute("joint",new Ve(u,4,!0)),f.setAttribute("skinIndex",new Ve(u,4)),f.setAttribute("skinWeight",new Ve(l(Uint8Array,"weight",e*4),4,!0)),f.setIndex(new Ve(l(Uint16Array,"index",o),1)),f}function or(e,o,a={}){let s=new Vt,l=ct.map(([_])=>Object.assign(new It,{name:_}));s.name="Cat",ct.forEach(([,_,M],G)=>{let p=_?Je[_]:[0,0,0];l[G].position.set(M[0]-p[0],M[1]-p[1],M[2]-p[2]),(_?l[it[_]]:s).add(l[G])}),s.updateMatrixWorld(!0);let f=io(a),u=new Qt(tr(e,o),f);u.bind(new Yt(l),new Be),u.frustumCulled=!1,u.boundingSphere=new Mt(new We(0,2,0),5),s.add(u);let P=co(f.uniforms);return l[it.head].add(P),{root:s,body:u,mouth:P,skeleton:u.skeleton,bones:Object.fromEntries(l.map(_=>[_.name,_])),look:f.uniforms}}async function lo(e){let{head:o,packed:a,coat:s,relief:l}=er(e),f=async(_,M)=>{let G=new yt(await createImageBitmap(new Blob([_],{type:"image/webp"}),{colorSpaceConversion:"none",premultiplyAlpha:"none"}));return G.flipY=!1,M&&(G.colorSpace=$t),G.anisotropy=4,G.needsUpdate=!0,G},[u,...P]=await Promise.all([new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),f(s,!0),f(l)]);return or(o,u,{coat:P[0],relief:P[1]})}var po=shared[32];var ho=shared[33];var Tt=shared[34];var ue=(e=0,o=0,a=0)=>new We(e,o,a),Dr=ue(0,1,0),wt=ue(0,-1,0),St=ue(0,0,1),rr=.62,nr=.17,xo=e=>.165+Math.round((e-.165)/.174)*.174,ar=e=>1-(1-e)**2;function sr({mood:e,take:o=0},a){let s=a-po[e]+.07,l=ho(e,o,s);return e==="hiss"?.95*q(.02,.3,l):q(.02,.2,l)*(.3+.6*l)*(1-.35*H(s/Tt.yowl[o].length))}function mo(e,{top:o,table:a}){let s=Gt(4711),l=ue(),f=ue(),u=ue(),P=new Ie,_=new Ie,M=new Ie,G=ue(),p=ue(),R=ue(),E=ue(),O=ue(),A=ue(),g=ue(),L=ue(),B=["foreL","foreR","hindL","hindR"].map(t=>({key:t,fore:t[0]==="f",s:t.endsWith("L")?-1:1,at:ue(),from:ue(),to:ue(),home:ue(),toes:ue(),palm:ue(),bend:ue(),heel:ue(),curl:0,k:1})),j=0,I=1,U=[0,0],ee=1,Q="",$=.1,oe=0,ae=0,Ee=0,fe=0,K=0,C={stalk:0,hiss:0,yowl:0,puzzled:0},x={x:0,y:0};function r(t,m,d,h,y){let{s:F,fore:v}=t;t.curl=v?.5:.35,m.style==="rail"?(t.home.set(d+y*(v?F<0?2.4:2.08:-.2+.1*F),o+(v?.035:.1),-y*F*(v?.09:.32)),t.toes.set(y,0,0),t.palm.copy(wt),v?t.bend.set(-.6*y,1,-y*F*.55):t.bend.set(y,.6,-y*F*.6),t.heel.set(-y,.3,0),t.curl=.12):v&&m.style==="peek"?(t.home.set(d+.8*F,o+.06,-.09),t.toes.set(.06*F,-.1,1),t.palm.set(0,-1,-.1),t.bend.set(.75*F,-.8,-.9),t.curl=.55):v?(t.home.set(d+(F<0?-.86:.98),xo(Math.min(o-.12,h+(F<0?2.85:2.15))),-.11),t.toes.set(.1*F,1,.12),t.palm.copy(St),t.bend.set(.5*F,-1.2,-.7)):h<1.05?(t.home.set(d+.5*F,a,-.98+.08*F),t.toes.set(.12*F,0,1),t.palm.copy(wt),t.bend.set(.5*F,.3,1),t.heel.set(0,.8,-.62),t.curl=0):(t.home.set(d+.57*F,xo(Math.max(.165,h-(F<0?.66:1.12))),-.06),t.toes.set(.25*F,1,.1),t.palm.copy(St),t.bend.set(1.1*F,.7,.2),t.heel.set(.05*F,-1,-.45))}function n(t,m,d,h){return m.copy(l).addScaledVector(G,t.fore?d:-.35).addScaledVector(p,t.fore?.5*h+.1:.75*h+.15).addScaledVector(R,.42*t.s)}function c(t,{x:m,dir:d,time:h,dt:y,watch:F,eye:v}){let T=t.style==="rail",{flinch:V,phase:W}=t,Me=Q!==t.id,Ae=de(h*2.3),z=h-(t.moodAt??-9);for(let i in C)C[i]=Te(C[i],+(W==="stay"&&t.mood===i),y,i==="hiss"?13:5);let{stalk:D,hiss:ne,yowl:se,puzzled:be}=C,Se=D*q(.9,1.3,z)*de(h*15)*.07,Le=t.mood==="hiss"?q(.02,.14,z)*q(.5,.22,z):0,ze=se*de(z*1.5);if(Me&&(Q=t.id,E.copy(F),B.forEach(i=>i.k=1)),T)u.set(m-d*(1.25+.1*ne-.06*Le),o+.93-.06*V-.2*D+.13*ne+.04*se,-.03-.1*V+Se),e.attitude(A.set(d,.03,0),wt,_);else{let i=t.style==="peek"?1.3:1.36;u.set(m+.1*t.leanA+Se+.05*ze,t.rise+.02*Ae+.06*t.leanY-.12*V-.13*D,-i-.2*V-.12*ne-.1*Le),e.attitude(A.set(.16*t.leanA,1,t.style==="peek"?.16:.2),St,_)}let Pe=H(t.since/rr),Fe=W==="leave"?t.since:0,dt=3,Ke=.5,w=0;if(W==="leap")f.set(m-(T?d*2:.5),u.y-4.4,-3.1),l.set(me(f.x,u.x,Pe),me(f.y,u.y,ar(Pe))+(T?.7*de(Ge*Pe):0),me(f.z,u.z,q(0,1,Pe))),e.attitude(A.set(0,1,.5),L.set(0,-.5,1),M),P.copy(M).slerp(_,q(T?.5:.3,1,Pe)),w=1,Ke=1-Pe;else if(Fe){let i=T?d:t.leanA>.05||Math.abs(t.leanA)<=.05&&m<0?1:-1,xe=H(Fe/1.15),te=de(Ge*H(Fe/.2)),b=Math.max(0,Fe-.14);l.copy(u),l.z+=(t.style==="hang"?.05:T?0:-.16)*te-3.6*b-1.4*b*b,l.y+=2.3*b-9.2*b*b-.14*te,l.x+=1.1*i*b,e.attitude(A.set(.5*i,-.12-.5*xe,-1),L.set(0,-1,.1),M),P.copy(_).slerp(M,q(.08,.5,Fe)),w=1,dt=2.7,Ke=1}else l.copy(u),P.copy(_);G.set(0,0,1).applyQuaternion(P),p.set(0,-1,0).applyQuaternion(P),R.set(1,0,0).applyQuaternion(P),e.place(l,P);let k=t.style==="peek";e.spine(T?{loin:-.14+.16*ne-.05*D,chest:.24+.05*V+.12*ne-.06*D,neck:.04-.2*V-.24*ne+.3*Le+.12*D,sway:.1*ze,blades:-.12+.2*D,breath:Ae}:{loin:.08+.1*ne,chest:(k?.08:-.05)+.06*ne,neck:(k?.46:.5)-.4*V-.16*ne+.22*Le+.1*D,sway:-.12*t.leanA+.12*ze,blades:.35,breath:Ae});let S=h-(t.swat??-9)<.62,N=S?(h-t.swat)*2.1:h-t.pat,J=Math.round((S?t.swat:t.pat)*7)%2?"foreR":"foreL";for(let i of B){r(i,t,m,t.rise,d);let xe=B.find(Z=>Z!==i&&Z.fore===i.fore);Me||w?(i.to.copy(i.home),i.from.copy(i.home),i.k=1):i.k>=1&&i.to.distanceTo(i.home)>(xe.k<1?.42:.24)&&(i.from.copy(i.to),i.to.copy(i.home),i.k=0),i.k=Math.min(1,i.k+y/nr),i.at.lerpVectors(i.from,i.to,q(0,1,i.k));let te=de(Ge*i.k);i.palm.y<-.5?i.at.y+=.2*te:i.at.z-=.24*te;let b=1;if(w)b=W==="leap"?q(i.fore?.72:.84,1,Pe):1-q(i.fore?.02:.15,i.fore?.14:.3,Fe),i.at.lerp(n(i,g,dt,Ke),1-b),i.toes.lerp(G,1-b),i.palm.lerp(p,1-b),i.fore?i.bend.lerp(g.copy(G).multiplyScalar(-.4).addScaledVector(p,.6).addScaledVector(R,.3*i.s),1-b):(i.bend.lerp(g.copy(G).addScaledVector(p,.4),1-b),i.heel.lerp(g.copy(G).multiplyScalar(-.9).addScaledVector(p,-.4),1-b));else if(i.key===J&&N<1.3&&W==="stay"&&(S||V<.3)){let Z=N/1.3,he=q(0,.18,Z)*q(1,.82,Z),_e=Math.max(0,de((Z-.2)*Ge*3.4))**2*he;S?i.at.addScaledVector(g.set((T?.5*d:.34*i.s)*(1-2*q(.3,.6,Z)),.62,T?0:-.34),he):T?i.at.addScaledVector(g.set(d*.28,.55-.42*_e,0),he):k?i.at.addScaledVector(g.set(0,.34-.3*_e,.16),he):i.at.addScaledVector(g.set(-.2*i.s,-.5-.12*_e,-.36*(1-_e)),he),i.curl=me(i.curl,-.15,he)}e.reach(i.key,{paw:i.at,toes:i.toes,palm:i.palm,bend:i.bend,curl:i.curl,heel:i.fore?void 0:i.heel})}ae=Te(ae,(t.target==="hand"?1:H(V*2.2))*(Fe?0:1),y,9),O.copy(F),W==="bored"&&O.set(m+(m<0?5:-5),o+1,-5),T&&W!=="bored"&&O.lerp(A.set(l.x+d*6,o-1.2,3.4),.55);let X=H(D+.6*ne+.5*se),Y=W==="stay"?q(.35,.75,de(h*.8+1))*(1-X)+.8*be:0;O.lerp(v,Math.max(ae,W==="bored"?0:.22+.5*Y+.26*Math.max(ne,se))),(Fe||W==="leap"&&Pe<.6)&&O.copy(l).addScaledVector(G,9),E.lerp(O,1-Math.exp(-y*(ae>.3||w?14:5))),e.look(E,w&&!T&&W==="leap"?A.set(0,1,-.4):A.set(0,1,.25),T?1.35:w?.8:1.75,.14*de(h*.9)*(1-ae)*(1-X)+.2*t.leanA*ae+.3*se*de(z*1.1+.5)+.46*be*(m<0?1:-1),w?-1:-.3);let re=e.bones.head;re.getWorldPosition(g),re.getWorldQuaternion(M).invert(),A.subVectors(O,g).normalize().applyQuaternion(M),x.x=Te(x.x,H(A.x*1.1,-.75,.75),y,14),x.y=Te(x.y,H((A.y+.05)*1.1,-.6,.45),y,14),(h>ee||ee>h+9)&&(ee=h+.8+2.4*s(),U[s()<.5?0:1]=.5),U=U.map(i=>Te(i,0,y,9)),oe=Te(oe,H(1.25*V+.35*t.push+1.5*ne+.6*se-.3*be,0,1.45),y,12),e.ears(oe,...U),(h>I||I>h+9)&&(I=h+2+3*s(),j=1),j=Math.max(0,j-y*5),$=Te($,.06+.22*H(V)+(W==="bored"?.35:0)+.16*ne+.26*se-.06*H(D+be)-.3*Math.min(0,x.y),y,12);let ce=.8+2.2*t.push+(W==="stay"?.4:0)+1.6*D-.9*ne;return Ee=Te(Ee,W==="stay"&&t.mood in Tt?sr(t,z):0,y,24),fe=Te(fe,H(ne+.7*se+.5*V),y,ne>.3?9:1.6),K=Te(K,Fe?0:H(D+ne+.7*be),y,6),T?e.tail(i=>i<.45?-.34:.2,i=>-d*(.22-.1*i),h,ce):w?e.tail(i=>.05+.08*i,()=>0,h,1):t.rise<1.05?e.tail(i=>.46-.4*i,()=>.09,h,ce):e.tail(i=>-.1+.27*i,()=>.1,h,ce),{frown:H(ne+.5*se+.25*D),lids:Math.max($,de(Ge*j)*(1-D)),gape:Ee,bristle:fe,wide:K,glance:x}}return{update:c}}var ye=(e=[0,0,0])=>new We(...e),Ue=e=>ye(Je[e]),kt=new Be,uo=new Be,Ye=ye(),xt=ye(),He=ye();function fo(e,o,a){return Ye.copy(o).normalize(),He.copy(a).addScaledVector(Ye,-a.dot(Ye)).normalize(),xt.crossVectors(He,Ye),e.makeBasis(Ye,xt,He)}function ot(e,o,a,s,l){return fo(kt,o,a),fo(uo,s,l),e.setFromRotationMatrix(uo.multiply(kt.transpose()))}var cr={fore:{upper:"arm",lower:"fore",end:"hand",tip:"fingers"},hind:{upper:"thigh",lower:"shin",end:"foot",tip:"toes"}};function Mo(e){let{bones:o,root:a}=e,s=new Ie,l=new Ie,f=new Ie,u=ye(),P=ye(),_=ye(),M=ye(),G=ye(),p=ye(),R=ye(),E=ye(),O=ye(),A=ye(),g=ye(),L={};for(let[x,r]of Object.entries(cr))for(let n of["L","R"]){let[c,t,m,d]=["upper","lower","end","tip"].map(v=>r[v]+n),h=Ue(t).sub(Ue(c)),y=Ue(m).sub(Ue(t)),F=Ue(d).sub(Ue(m));L[x+n]={u:c,l:t,e:m,t:d,d1:h,d2:y,d3:F,l1:h.length(),l2:y.length(),l3:F.length(),plane:h.clone().cross(y).normalize(),kind:x,s:n==="L"?-1:1}}function B(x,r){let n=o[x];n.parent.getWorldQuaternion(l).invert(),n.quaternion.copy(l.multiply(r)),n.updateMatrixWorld(!0)}function j(x,{paw:r,toes:n,palm:c,bend:t,curl:m=0,heel:d}){let h=L[x],y=a.getWorldScale(g).x;o[h.u].getWorldPosition(u),d?E.copy(d).normalize().multiplyScalar(h.l3*y).add(r).addScaledVector(c,-.1*y):E.copy(n).normalize().multiplyScalar(-h.l3*.85*y).add(r).addScaledVector(c,-.1*y);let F=h.l1*y,v=h.l2*y;M.subVectors(E,u);let T=H(M.length(),Math.abs(F-v)*1.05,(F+v)*.995);M.normalize();let V=(F*F-v*v+T*T)/(2*T),W=Math.sqrt(Math.max(0,F*F-V*V));G.copy(t).addScaledVector(M,-t.dot(M)).normalize(),_.copy(u).addScaledVector(M,V).addScaledVector(G,W),P.copy(u).addScaledVector(M,T),R.subVectors(_,u),p.copy(R).cross(g.subVectors(P,_)).normalize(),B(h.u,ot(s,h.d1,h.plane,R,p)),R.subVectors(P,_),B(h.l,ot(s,h.d2,h.plane,R,p)),d?(R.subVectors(g.copy(r).addScaledVector(c,-.1*y),P),A.crossVectors(n,c),B(h.e,ot(s,h.d3,g.set(1,0,0),R,A.negate())),B(h.t,ot(s,g.set(0,0,1),O.set(0,-1,0),n,c)),o[h.t].rotateX(m)):(g.set(0,-h.d3.z,h.d3.y).normalize(),B(h.e,ot(s,h.d3,g,n,c)),o[h.t].rotation.set(m,0,0),o[h.t].updateMatrixWorld(!0))}function I({hips:x=0,loin:r=0,chest:n=0,neck:c=0,sway:t=0,twist:m=0,blades:d=0,breath:h=0}){o.loin.rotation.set(r,t*.4,m*.4),o.chest.rotation.set(n,t*.6,m*.6),o.chest.scale.set(1+.02*h,1+.02*h,1),o.neck.rotation.set(c,t*.3,0);for(let y of["L","R"])o["blade"+y].rotation.x=-d;a.updateMatrixWorld(!0)}let U=Ue("head").sub(Ue("neck")),ee=ye([0,.12,.45]),Q=ye(),$=ye(),oe=ye();function ae(x,r,n=1.1,c=0,t=-1){o.head.position.copy(U),o.head.updateWorldMatrix(!1,!1),o.neck.getWorldQuaternion(f),o.head.getWorldPosition(u),$.set(0,0,1).applyQuaternion(f),Q.subVectors(x,u).normalize(),Q.y=Math.max(Q.y,t),Q.normalize();let m=$.angleTo(Q);m>n&&Q.lerp($,1-n/m).normalize();let d=H(-Q.dot(oe.set(0,1,0).applyQuaternion(f)));o.head.position.addScaledVector(ee,d),oe.copy(r).applyAxisAngle(Q,c),B("head",ot(s,g.set(0,0,1),O.set(0,1,0),Q,oe))}function Ee(x,r,n=0,c=1){for(let t=0;t<9;t++){let m=t/8,d=c*Math.sin(n*2.1-t*.55)*(.05+.14*m*m);o["tail"+t].rotation.set(x(m)-to[t],r(m)+d,0)}}function fe(x,r=0,n=0){o.earL.rotation.set(-.35*x,.75*x+r,.75*x),o.earR.rotation.set(-.35*x,-.75*x-n,-.75*x)}function K(x,r,n=new Ie){return He.copy(x).normalize(),xt.copy(r).negate().addScaledVector(He,r.dot(He)).normalize(),Ye.crossVectors(xt,He),n.setFromRotationMatrix(kt.makeBasis(Ye,xt,He))}function C(x,r){let n=a.scale.x;a.quaternion.copy(r),a.position.copy(Ue("hips")).multiplyScalar(-n).applyQuaternion(a.quaternion).add(x),a.updateMatrixWorld(!0)}return{reach:j,spine:I,look:ae,tail:Ee,ears:fe,attitude:K,place:C,limbs:L,bones:o,index:it}}var Ct=shared[35];var rt=1/60,ir=30,lr=2.6,pr=.45,Ao=.075,Lt=.11;function yo({cols:e,rows:o,rest:a,loose:s,room:l,slack:f=()=>1,seam:u=()=>!1,stiff:P=.25,rounds:_=3},M){let G=e*o,p=Float32Array.from(a),R=Float32Array.from(a),E=new Uint8Array(G),O=new Uint8Array(G);for(let r=0;r<G;r++)E[r]=s[r]>0?1:0;let A=[],g=(r,n,c,t=1)=>{!E[r]&&!E[n]||A.push([r,n,Math.hypot(a[3*r]-a[3*n],a[3*r+1]-a[3*n+1],a[3*r+2]-a[3*n+2])*t,c])};for(let r=0;r<o;r++)for(let n=0;n<e;n++){let c=r*e+n,t=f(r);r+1<o&&g(c,c+e,1),n+1<e&&g(c,c+1,.9,t),n+1<e&&r+1<o&&(g(c,c+e+1,.28,t),g(c+1,c+e,.28,t)),n+2<e&&g(c,c+2,P*.6,t),r+2<o&&g(c,c+2*e,P)}for(let r=0;r<o;r++){let n=r*e;u(r)&&(g(n,n+e-1,1),g(n+1,n+e-2,P))}let L=Uint16Array.from(A,r=>3*r[0]),B=Uint16Array.from(A,r=>3*r[1]),j=Float32Array.from(A,r=>r[2]),I=Float32Array.from(A,r=>r[3]),U=Float32Array.from(A,r=>E[r[0]]?E[r[1]]?.5:1:0),ee=Float32Array.from(A,r=>E[r[1]]?E[r[0]]?.5:1:0),Q=new Float32Array(G);for(let r=0,n=0;r<o;r++)for(let c=0;c<e;c++,n++)Q[n]=ae(a,c,r)*f(r);let $=0,oe=0;function ae(r,n,c){let t=3*(c*e+le(0,n-1)),m=3*(c*e+Re(e-1,n+1)),d=r[t]-r[m],h=r[t+1]-r[m+1],y=r[t+2]-r[m+2];return Math.sqrt(d*d+h*h+y*y)}function Ee(){for(let r=0;r<L.length;r++){let n=L[r],c=B[r],t=p[c]-p[n],m=p[c+1]-p[n+1],d=p[c+2]-p[n+2],h=Math.sqrt(t*t+m*m+d*d)+1e-9,y=(h-j[r])/h*I[r],F=y*U[r],v=y*ee[r];p[n]+=t*F,p[n+1]+=m*F,p[n+2]+=d*F,p[c]-=t*v,p[c+1]-=m*v,p[c+2]-=d*v}}function fe(){for(let r=0,n=0;r<G;r++,n+=3){if(!E[r]){p[n]=a[n],p[n+1]=a[n+1],p[n+2]=a[n+2];continue}let c=p[n]-a[n],t=p[n+1]-a[n+1],m=p[n+2]-a[n+2],d=c*c+t*t+m*m,h=s[r];if(d>h*h){let y=h/Math.sqrt(d);p[n]=a[n]+c*y,p[n+1]=a[n+1]+t*y,p[n+2]=a[n+2]+m*y}}}function K(){for(let r=0,n=0;r<G;r++,n+=3)E[r]&&M.push(p,n,l[r])>0&&(O[r]=1)}function C(r,n,c,t){$=Re($+r,2.5*rt);let m=Math.floor($/rt+.02);if(m<1)return c&&x(c),!1;$=le(0,$-m*rt),c&&x(c);let d=1-lr*rt,h=ir*rt*rt;for(let y=0;y<m;y++){for(let F=0,v=0;F<G;F++,v+=3){if(!E[F])continue;let T=O[F]?pr:d,V=(p[v]-R[v])*T,W=(p[v+1]-R[v+1])*T,Me=(p[v+2]-R[v+2])*T,Ae=V*V+W*W+Me*Me;if(Ae>Lt*Lt){let z=Lt/Math.sqrt(Ae);V*=z,W*=z,Me*=z}R[v]=p[v],R[v+1]=p[v+1],R[v+2]=p[v+2],p[v]+=V+n[0]*h,p[v+1]+=W+n[1]*h,p[v+2]+=Me+n[2]*h,O[F]=0}for(let F=0;F<_;F++)Ee(),F>0&&t?.(p),fe(),K()}oe=0;for(let y=0;y<3*G;y++)oe=le(oe,ie(p[y]-R[y]));return!0}function x(r){for(let n=0,c=0;n<G;n++,c+=3){if(!E[n])continue;let t=p[c],m=p[c+1],d=p[c+2],h=r[0]*t+r[1]*m+r[2]*d+r[3]-t,y=r[4]*t+r[5]*m+r[6]*d+r[7]-m,F=r[8]*t+r[9]*m+r[10]*d+r[11]-d,v=Math.sqrt(h*h+y*y+F*F),T=O[n]?.35:1;v*T>Ao&&(T=Ao/v),h*=T,y*=T,F*=T,p[c]+=h,p[c+1]+=y,p[c+2]+=F,R[c]+=h,R[c+1]+=y,R[c+2]+=F}}return{cols:e,rows:o,at:p,rest:a,free:E,touching:O,threads:L.length,update:C,get speed(){return oe},reset(){p.set(a),R.set(a),$=0},gathers(r,n,c){for(let t=0;t<o;t++)for(let m=0;m<e;m++){let d=t*e+m;r[d*n+c]=H((1-ae(p,m,t)/Q[d])*3)}},astray:()=>p.reduce((r,n,c)=>le(r,ie(n-a[c])),0)}}var Rt=(...e)=>o=>{let a=1;for(;a<e.length-1&&e[a][0]<o;)a++;let[s,l]=e[a-1],[f,u]=e[a];return me(l,u,q(s,f,o))},Fo={jacket:{cols:15,rows:9,wide:Rt([0,Ge],[.1,2.3],[.2,1.72],[.36,1.82],[.56,Ge],[1,Ge]),back:e=>me(.445,-.74,e),edge:Rt([0,.385],[.2,.31],[.36,.16],[.56,0],[1,-.26]),room:()=>.024,loose:(e,o)=>o===0?0:me(.03,.085,o)*(o>.3?1-.75*q(.6,.95,ie(e)):1),slack:e=>1+.03*e,stiff:.3,sewn:.56,pleats:{deep:.016,many:13,puckers:1}},cape:{cols:15,rows:10,wide:Rt([0,2.95],[.09,2.2],[.2,1.62],[.5,1.68],[1,1.78]),back:e=>me(.45,-.93,e),edge:Rt([0,.395],[.2,.25],[1,-.5]),hang:1.38,flare:.07,room:()=>.026,loose:(e,o)=>o===0?0:.02+.34*q(0,1,o)*(.75+.25*ie(e)),slack:e=>1+.1*q(.15,1,e),stiff:.16,pleats:{deep:.085,many:8,puckers:0}}},hr=.43;function nt(e,o,a,s,l=[0,0,0]){let f=e.wide(s),u=ie(a)*f,P=Math.sign(a)||1,_=Re(1,ie(a)*(f/Ge)*1.15),M=me(e.back(s),e.edge(s),q(0,1,Re(1,ie(a)**1.25)*(.35+.65*le(_,ie(a))))),G=e.hang?Re(u,e.hang):u,p=o.radius(M,G)+e.room(a,s)+(e.flare??0)*s*s,R=de(G)*p,E=o.centre(M)+je(G)*p;if(u>G&&s>.02){let O=q(.05,.25,s),A=(u-G)*p,g=o.radius(M,u)+e.room(a,s),L=de(u)*g,B=o.centre(M)+je(u)*g;R=me(L,R+.1*A,O),E=me(B,E-A,O)}else if(u>G){let O=o.radius(M,u)+e.room(a,s);R=de(u)*O,E=o.centre(M)+je(u)*O}return l[0]=P*R,l[1]=E,l[2]=M,l}var Go=(e,o,a,s)=>[.5-o*e.wide(a)*hr/1.9,(.05+e.back(0)-s)/1.55];function Ro(e,o){let{cols:a,rows:s}=e,l=new Float32Array(a*s*3),f=new Float32Array(a*s),u=new Float32Array(a*s),P=[0,0,0];for(let _=0;_<s;_++)for(let M=0;M<a;M++){let G=2*M/(a-1)-1,p=_/(s-1),R=_*a+M;l.set(nt(e,o,G,p,P),3*R),f[R]=e.loose(G,p),u[R]=e.room(G,p)}return{cols:a,rows:s,rest:l,loose:f,room:u,slack:_=>e.slack(_/(s-1)),seam:_=>_/(s-1)>=(e.sewn??2),stiff:e.stiff}}function Eo(e,o,a){let s=0;for(let l=0;l<=40;l++){let f=l/40,u=e.wide(f);if(a>u)continue;let P=a/u,_=Re(1,P*(u/Ge)*1.15),M=me(e.back(f),e.edge(f),q(0,1,Re(1,P**1.25)*(.35+.65*le(_,P))));ie(M-o)<.025&&(s=le(s,H((u-a)*6)*(f>.96||f<.015?.3:1)))}return s}var Ce=shared[36];var Qe=shared[37];var ge={silk:0,fur:1,gold:2,ribbon:3};function*go(e,o,a,s){let l=[],f=[],u=[],P=[],_=[],M=[],G=()=>l.length/3;function p(C,x,r,n,c,t,m,d,h,y,F=0,v=0,T=0){return l.push(C,x,r),f.push(n,c,t),u.push(m,d,h),P.push(v,T),_.push(y.r,y.g,y.b,F),G()-1}let R=Ce(16777215),E=[0,0,0],O=[0,0,0],A=s?44:60,g=s?30:40;for(let C=0;C<=g;C++){C%10===9&&(yield);for(let x=0;x<=A;x++){let r=2*x/A-1,n=C/g,c=p(r,n,ge.silk,0,0,0,0,0,1,R,0,...Go(e,r,n,nt(e,o,r,n,E)[2]));x&&C&&M.push(c-A-2,c-A-1,c-1,c-1,c-A-1,c)}}function L(C,x,r){let n=[],c=0;for(let t=0;t<=r;t++){let m=t/r,d=me(C[0],x[0],m),h=me(C[1],x[1],m);nt(e,o,d,h,E),t&&(c+=Math.hypot(E[0]-O[0],E[1]-O[1],E[2]-O[2])),O[0]=E[0],O[1]=E[1],O[2]=E[2],n.push({u:d,w:h,s:c})}return n}let B={collar:[[-1,0],[1,0]],hem:[[1,1],[-1,1]],right:[[1,0],[1,1]],left:[[-1,1],[-1,0]]},j={collar:[0,-1],hem:[0,1],right:[1,0],left:[-1,0]};function I(C,{r:x,flat:r=1,out:n=0,up:c=0,wave:t=0,pitch:m=.07,sides:d=6,kind:h,color:y}){let[F,v]=j[C],T=L(...B[C],8),V=Math.ceil(T.at(-1).s/(t?m:.07)*(t?8:1));L(...B[C],V).forEach(({u:Me,w:Ae,s:z},D)=>{let ne=n+t*de(z/m*et);for(let se=0;se<d;se++){let be=se/d*et,Se=je(be),Le=de(be),ze=p(Me,Ae,h,F*(ne+Se*x),v*(ne+Se*x),c+Le*x*r,F*Se,v*Se,Le,y);if(D){let Pe=(se+1)%d,Fe=ze-se;M.push(Fe-d+se,Fe+se,Fe-d+Pe,Fe-d+Pe,Fe+se,Fe+Pe)}}})}let U=Gt(a.seed);function ee(C,x,r,n){I(C,{r:x*.72,out:x*.1,up:x*.35,kind:ge.fur,color:n.clone().multiplyScalar(.8)});let[c,t]=j[C],m=L(...B[C],120),d=m.at(-1).s,h=Math.round(d*r*(s?.6:1));for(let y=0;y<h;y++){let F=m[Math.floor(U()*120.99)],v=me(-1,1,U()),T=U()*et,V=je(T),W=de(T),Me=x*(.55+.15*U()),Ae=x*(.5+.75*U()),z=Qe(V+.5*(U()-.5),W+.5*(U()-.5),v*.9).normalize(),D=Qe(-W*.4,V*.4,1).normalize().multiplyScalar((s?.0058:.0042)*(.7+.8*U())),ne=n.clone().multiplyScalar(.82+.25*U()),se=(Se,Le,ze,Pe)=>p(F.u,F.w,ge.fur,c*(x*.1+Se)+ie(t)*ze,t*(x*.1+Se)+ie(c)*ze,x*.35+Le,c*V,t*V,W,ne,Pe),be=se(V*Me+D.x,W*Me+D.y,D.z,0);se(V*Me-D.x,W*Me-D.y,-D.z,0),se(V*Me+z.x*Ae,W*Me+z.y*Ae,z.z*Ae,1),M.push(be,be+1,be+2)}}let Q=(C,x)=>{let n=(h,y,F)=>(nt(e,o,...h,E),nt(e,o,...y,O),Math.hypot(E[0]-O[0],E[1]-O[1],E[2]-O[2])/F),c=le(-1,C-.02),t=Re(1,C+.02),m=le(0,x-.02),d=Re(1,x+.02);return[n([c,x],[t,x],t-c),n([C,m],[C,d],d-m)]};function $(C,[x,r],n,c,t=!1){let m=C.attributes.position,d=C.attributes.normal,h=G(),[y,F]=t?Q(x,r):[1,1];for(let T=0;T<m.count;T++){let V=m.getX(T),W=m.getY(T);t?p(x+V/y,r+W/F,n,0,0,m.getZ(T),d.getX(T),d.getY(T),d.getZ(T),c):p(x,r,n,V,W,m.getZ(T),d.getX(T),d.getY(T),d.getZ(T),c)}let v=C.index;for(let T=0;T<v.count;T++)M.push(h+v.getX(T))}let oe=(C,x,r=40,n=!1)=>new Kt(new vt(C.map(c=>Qe(...c)),n),r,x,5,n);function ae(C,x,r,n){for(let c of[-1,1])$(oe([[.01,0,.008],[.045,.004,.006],[.075,.032,.006],[.06,.05,.008],[.042,.026,.012],[.07,0,.012],[.115,.012,.006],[.13,0,.006],[.115,-.012,.006],[.07,0,.007],[.042,-.026,.012],[.06,-.05,.008],[.075,-.032,.006],[.045,-.004,.01],[.01,0,.012]].map(([m,d,h])=>[c*m*r,d*r,h+.004]),.0068*r,64).rotateZ(x),C,ge.gold,n,!0);$(new At(.0175*r,10,8).translate(0,0,.02),C,ge.gold,n)}function Ee(C,x,r){let n=(c,t)=>{let m=new vt(c.map(v=>Qe(...v))),d=18,h=[],y=[];for(let v=0;v<=d;v++){let T=v/d,V=m.getPointAt(T),W=m.getTangentAt(T),Me=Qe(-W.y,W.x,1e-4).normalize(),Ae=t(T);for(let z of[-1,-.5,0,.5,1])h.push(V.x+Me.x*Ae*z,V.y+Me.y*Ae*z,V.z+.012*(1-ie(z))*(Ae/.04));if(v)for(let z=0;z<4;z++){let D=v*5+z;y.push(D-5,D,D-4,D-4,D,D+1)}}let F=new $e;return F.setAttribute("position",new ke(h,3)),F.setIndex(y),F.computeVertexNormals(),F.scale(x,x,x)};for(let c of[-1,1])$(n([[0,0,.03],[c*.05,-.018,.055],[c*.115,-.03,.085],[c*.155,-.012,.075]],t=>.014+.042*t**.8),C,ge.ribbon,r),$(n([[c*.155,-.012,.075],[c*.11,.004,.035],[c*.05,.004,.022],[0,0,.026]],t=>.056-.04*t),C,ge.ribbon,r),$(n([[0,0,.026],[c*.035,.05,.03],[c*.06,.105,.02],[c*.095,.16,.022]],t=>.014+.018*t),C,ge.ribbon,r);$(new At(.025*x,10,8).scale(1,1.15,.8).translate(0,0,.045*x),C,ge.ribbon,r)}function fe(C,x,r,n,c){$(new At(.034*x,14,10).translate(r,n,.03),C,ge.gold,c),$(new Xt(.034*x,.005*x,5,18).translate(r,n,.03),C,ge.gold,c)}yield,yield*a.trim({cord:I,fluff:ee,frog:ae,bow:Ee,bell:fe,attach:$,KIND:ge}),yield;let K=new $e;return K.setAttribute("position",new ke(l,3)),K.setAttribute("off",new ke(f,3)),K.setAttribute("normal",new ke(u,3)),K.setAttribute("uv",new ke(P,2)),K.setAttribute("tint",new ke(_,4)),K.setIndex(M),K.boundingSphere=new Mt(Qe(0,.5,0),2),K}var at=Ce(14855228),Po={jacket:{seed:31,silk:Ce(10685718),second:Ce(13640746),lining:Ce(9317148),*trim({cord:e,fluff:o,frog:a}){let s=Ce(16774890);o("collar",.046,1700,s),yield,o("hem",.034,1e3,s),yield;for(let l of["left","right"])e(l,{r:.011,kind:ge.gold,color:at});for(let[l,f,u]of[[.34,.1,.5],[.33,.24,.35]]){yield;for(let P of[-1,1])a([P*l,f],P*u,1,at)}}},cape:{seed:47,silk:Ce(12850207),second:Ce(16761540),lining:Ce(15250526),*trim({cord:e,bow:o,bell:a}){for(let s of["hem","left","right"])e(s,{r:.0105,flat:.8,out:.004,wave:.0125,pitch:.052,kind:ge.gold,color:at}),e(s,{r:.007,flat:.8,out:-.03,up:.002,sides:5,kind:ge.gold,color:at}),yield;e("collar",{r:.02,flat:.8,up:.006,sides:8,kind:ge.ribbon,color:Ce(10882071)}),e("collar",{r:.008,out:.02,up:.012,sides:5,kind:ge.gold,color:at}),o([0,.05],1.15,Ce(13637411));for(let s of[-1,1])a([s,.015],1,s*.01,.02,at)}}};var _o=shared[38],Oo=shared[39];var vo=shared[40],bo=shared[41];var ve=-1.1,Ne=1.7,Oe=69,pe=33,mt=Ne/(Oe-1),To=2.2;function wo(e){for(;;){let{done:o,value:a}=e.next();if(o)return a}}function*Bt(e){let s=new Float32Array(25545),l=new Float32Array(Oe*pe),f=new Float32Array(Oe),u=64/2,P=A=>s[3*A],_=A=>s[3*A+1],M=A=>s[3*A+2];for(let A=0,g=0;A<=130;A++){A%33===32&&(yield);let L=vo(A/130,e);for(let B=0;B<=64;B++){let j=(B/64-.5)*et,{x:I,y:U,z:ee}=bo(L,de(j),je(j),e);s[g++]=I,s[g++]=U,s[g++]=ee}}yield;let G=(A,g)=>{let L=A*65,B=_(L+u),j=_(L),I=(B+j)/2;g.c=I;let U=0;for(let ee=0;ee<pe;ee++){let Q=ee/(pe-1)*Ge,$=K=>Math.atan2(ie(P(L+u+K)),_(L+u+K)-I),oe=K=>Math.hypot(P(L+u+K),_(L+u+K)-I);for(;U<u-1&&$(U+1)<Q;)U++;let ae=$(U),Ee=U+1===u?Ge:$(U+1),fe=H((Q-ae)/le(1e-6,Ee-ae));g[ee]=oe(U)+(oe(U+1)-oe(U))*fe}return g},p=0,R=G(0,{}),E=G(1,{});for(let A=0;A<Oe;A++){let g=ve+A*mt;for(;p<129&&M((p+1)*65)<g;)p++,R=E,E=G(p+1,{});let L=M(p*65),B=M((p+1)*65),j=H((g-L)/le(1e-6,B-L));f[A]=R.c+(E.c-R.c)*j;for(let I=0;I<pe;I++)l[A*pe+I]=R[I]+(E[I]-R[I])*j}let O={far:l,middle:f};return O.centre=A=>{let g=H((A-ve)/mt,0,Oe-1.001),L=g|0;return f[L]+(f[L+1]-f[L])*(g-L)},O.radius=(A,g)=>{let L=H((A-ve)/mt,0,Oe-1.001),B=Re(Ge,ie(g))/Ge*(pe-1.001),j=L|0,I=B|0,U=L-j,ee=B-I,Q=j*pe+I;return(l[Q]*(1-ee)+l[Q+1]*ee)*(1-U)+(l[Q+pe]*(1-ee)+l[Q+pe+1]*ee)*U},O.push=(A,g,L)=>{let B=A[g+2],j=(B-ve)/mt;if(j<0||j>=Oe-1)return 0;let I=j|0,U=j-I,ee=A[g],Q=A[g+1]-f[I]-(f[I+1]-f[I])*U,$=Math.sqrt(ee*ee+Q*Q);if($>.62)return 0;let oe=Math.atan2(ie(ee),Q)/Ge*(pe-1.001),ae=oe|0,Ee=oe-ae,fe=I*pe+ae,K=l[fe]+(l[fe+1]-l[fe])*Ee,C=l[fe+pe]+(l[fe+pe+1]-l[fe+pe])*Ee,x=K+(C-K)*U+L-$;if(x<=0)return 0;let r=H((C-K)/mt,-To,To),n=x/(1+r*r),c=n/le($,1e-4);return A[g]+=ee*c,A[g+1]+=Q*c,A[g+2]-=n*r,x},O}var we=e=>e.toFixed(4),xr=.014,mr=.015,dr=.6,So=({deep:e,many:o,puckers:a})=>`
vec3 foldsAt(vec2 q,float gathered){
float side=smoothstep(.05,.6,abs(q.x)),
open=${we(e)}*${a?"max(1.-smoothstep(.0,.3,q.y),smoothstep(.62,1.,q.y))*smoothstep(0.,.03,q.y)":"pow(clamp(q.y,0.,1.),1.3)*mix(.42,1.,side)"},
turn=q.x*${we(o*Math.PI)}+1.1*sin(q.x*5.+1.)+.5*sin(q.y*3.+q.x*7.),
fine=.011*gathered*smoothstep(.04,.3,q.y),
run=q.x*46.+4.*sin(q.y*7.+q.x*3.);
open*=.72+.28*sin(q.x*13.+2.);
float ridge=.5+.5*cos(turn);
return vec3(open*pow(ridge,1.5)+fine*sin(run),
-open*.75*sqrt(ridge)*sin(turn)*(${we(o*Math.PI)}+5.5*cos(q.x*5.+1.)+3.5*cos(q.y*3.+q.x*7.))+fine*cos(run)*(46.+12.*cos(q.y*7.+q.x*3.)),
(1.-smoothstep(0.,.6,ridge))*min(1.,open*${we(1.6/e)})+30.*max(0.,-fine*sin(run)));
}`;function ko(e,o,a,s,l){return new Ze({uniforms:{...e,...o},side:ut,defines:{CLOTH:1,FLAT:we(xr),THIN:we(mr),SLIM:we(dr),COLS:a,ROWS:s,DEEPEST:l.puckers?".7":".4"},vertexShader:Oo+So(l)+`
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
return textureLod(skinMap,vec2((angle/3.14159265*${we(pe-1)}+.5)/${we(pe)},(clamp((z-(${we(ve)}))/${we(Ne)},0.,1.)*${we(Oe-1)}+.5)/${we(Oe)}),0.).rg;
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
float least=R+(position.z<.5?.012:.008);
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
}`,fragmentShader:So(l)+`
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
${_o}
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
}`})}var ur={dafa:"jacket",mimi:"cape"},fr=1.2,Mr=2.1,Co=.28,Lo=.35,zt=4,Xe=24,Ar=.001,Bo=.008,Dt=20,Nt=4;function yr(e,o){let a=0;for(let s=0;s<e.length;s++)a=le(a,ie(e[s]-o[s]));return a}var zo=e=>Object.fromEntries(Object.entries(e).map(([o,a])=>{let s=new yt(a);return s.flipY=!1,s.anisotropy=4,s.needsUpdate=!0,[o,s]}));function*Fr(e,o){let a=new Uint16Array(Oe*pe*4),s=Ut.toHalfFloat;for(let f=0;f<Oe;f++){f%12===11&&(yield);for(let u=0;u<pe;u++){let P=4*(f*pe+u);a[P]=s(o.far[f*pe+u]),a[P+1]=s(o.middle[f]),a[P+2]=s(Eo(e,ve+Ne*f/(Oe-1),Math.PI*u/(pe-1))),a[P+3]=s(1)}}let l=new jt(a,pe,Oe,Ht,Wt);return l.minFilter=l.magFilter=qt,l.needsUpdate=!0,l}function*Do(e,o,a,s=null){let l=ur[e.id],f=Fo[l],u=Po[l],P=yield*Bt(e.asset);yield;let _=yield*Fr(f,P);yield;let M=yield*go(f,P,u,a);yield;let G=Ro(f,P);yield;let p=yo({...G,rounds:a?2:3},P);yield;let{cols:R,rows:E,at:O}=p,A=new Float32Array(R*E*4),g=o[l],L=e.coat.uniforms,B={cloth:{value:A},print:{value:g},texel:{value:new Zt(1.3/(g.image?.width??1024),1.3/(g.image?.height??836))},silk:{value:u.silk},second:{value:u.second},lining:{value:u.lining},shown:{value:1}};L.skinMap.value=_;let j=new ft(M,ko(L,B,R,E,f.pleats));j.name="New year "+l,j.castShadow=j.receiveShadow=!1,j.frustumCulled=!1,e.root.add(j);let I=new Be,U=new Be,ee=new Be,Q=new Float32Array(12),$=[0,-1,0],oe=[0,1,0],ae=Array.from({length:E},()=>({x:0,y:0,z:0})),Ee=[-.62,0,.62],fe=[-1.15,-.6,-.05,.5],K=new Float32Array(12),C=Float32Array.from({length:R*E},(w,k)=>{let[S,N,J]=p.rest.subarray(3*k,3*k+3),X=N-P.centre(J);return q(.05,.14,Math.hypot(S,X)-P.radius(J,Math.atan2(ie(S),X)))}),x=Array.from({length:zt},()=>new We),r=new Float32Array(56),n=new Float32Array(56),c=!0,t=0,m=0,d=!0,h=!1,y=!1,F=!1,v=!1,T=0,V=0,W=new Be,Me=new Be,Ae={x:0,y:0,z:0},z=new Float32Array(3*(Xe+1)),D=[0,0,0],ne=null,se=null;function be(w){let k=W.elements;for(let S=R;S<R*E;S++){let N=3*S,J=ae[S/R|0],X=w[N]+J.x,Y=w[N+1]+J.y,re=w[N+2]+J.z,ce=k[2]*X+k[6]*Y+k[10]*re+k[14];if(ce<ve||ce>ve+Ne)continue;let i=k[0]*X+k[4]*Y+k[8]*re+k[12],xe=k[1]*X+k[5]*Y+k[9]*re+k[13];if(i*i+(xe-.4)**2>.45)continue;let te=(ce-ve)/Ne*Xe,b=Re(Xe-1,te|0),Z=te-b,he=3*b;D[0]=i-z[he]-(z[he+3]-z[he])*Z,D[1]=xe-z[he+1]-(z[he+4]-z[he+1])*Z,D[2]=ce-z[he+2]-(z[he+5]-z[he+2])*Z;let[_e,st,De]=D;if(!(ne.push(D,0,V)>0))continue;let Et=1-T*(v?1:1-C[S]),gt=(D[0]-_e)*Et,Pt=(D[1]-st)*Et,_t=(D[2]-De)*Et;w[N]+=k[0]*gt+k[1]*Pt+k[2]*_t,w[N+1]+=k[4]*gt+k[5]*Pt+k[6]*_t,w[N+2]+=k[8]*gt+k[9]*Pt+k[10]*_t}}function Se(){let w=W.elements,k=s.coat.uniforms.mateOn.value;for(let S=0;S<R*E;S++){let N=3*S,J=ae[S/R|0],X=O[N]+J.x,Y=O[N+1]+J.y,re=O[N+2]+J.z;D[2]=w[2]*X+w[6]*Y+w[10]*re+w[14];let ce=H((D[2]-ve)/Ne)*Xe,i=Re(Xe-1,ce|0),xe=ce-i,te=3*i;D[0]=w[0]*X+w[4]*Y+w[8]*re+w[12]-z[te]-(z[te+3]-z[te])*xe,D[1]=w[1]*X+w[5]*Y+w[9]*re+w[13]-z[te+1]-(z[te+4]-z[te+1])*xe,D[2]-=z[te+2]+(z[te+5]-z[te+2])*xe;let[b,,Z]=D,he=Z-H(Z,ve,ve+Ne),_e=D[1]-ne.centre(Z),st=Math.hypot(le(0,Math.hypot(b,_e)-ne.radius(Z,Math.atan2(ie(b),_e))),he),De=k*q(Co,Co-.12,st);De>0&&(A[4*S+3]=De>.02?-De:0)}}function Le(){let w=L.mateOn.value;for(let k of se){let S=Me.copy(k.matrixWorld).invert().multiply(I).elements,N=k.name==="Ear R"?1:-1;for(let J=0;J<R*E;J++){let X=3*J,Y=ae[J/R|0],re=O[X]+Y.x,ce=O[X+1]+Y.y,i=O[X+2]+Y.z,xe=Math.hypot(le(0,Math.hypot(S[0]*re+S[4]*ce+S[8]*i+S[12]-.061*N,S[1]*re+S[5]*ce+S[9]*i+S[13]-.062)-.14),S[2]*re+S[6]*ce+S[10]*i+S[14]+.02),te=w*q(Lo,Lo-.1,xe);te>.02&&(A[4*J+3]=Re(A[4*J+3],-te))}}}function ze(w){for(let k=(E-3)*R;k<E*R;k++){let S=3*k,N=ae[k/R|0],J=w[S]+N.x,X=w[S+1]+N.y,Y=w[S+2]+N.z,re=-9;for(let ce=1;ce<zt;ce++){let i=x[ce-1],xe=x[ce];if(Y>i.z+.04||Y<xe.z-.04)continue;let te=H((i.z-Y)/le(.001,i.z-xe.z));re=le(re,i.y+(xe.y-i.y)*te-le(0,ie(J-i.x-(xe.x-i.x)*te)-.1))}re+.08>X&&(w[S+1]+=re+.08-X)}}function Pe(w){if(F&&be(w),y&&ze(w),!h)return;let k=I.elements;for(let S=2*R;S<R*E;S++){let N=3*S,J=ae[S/R|0],X=w[N]+J.x,Y=w[N+1]+J.y,re=w[N+2]+J.z,ce=k[1]*X+k[5]*Y+k[9]*re+k[13],i=H((X+.62)/.62,0,1.999),xe=H((re+1.15)/.55,0,2.999),te=i|0,b=xe|0,Z=i-te,he=xe-b,_e=b*3+te,st=(K[_e]*(1-Z)+K[_e+1]*Z)*(1-he)+(K[_e+3]*(1-Z)+K[_e+4]*Z)*he,De=(st+.03-ce)*(1-L.restOn.value*(1-C[S]));De<=0||(w[N]+=oe[0]*De,w[N+1]+=oe[1]*De,w[N+2]+=oe[2]*De)}}function Fe(w){let k=F?s:e;n.set(w),n.set(F?s.root.matrixWorld.elements:w,16);for(let S=0;S<4;S++){let N=e.coat.bend[S],J=k.coat.bend[S];for(let[X,Y]of[[32,N],[44,J]])n[X+3*S]=Y.x,n[X+3*S+1]=Y.y,n[X+3*S+2]=Y.z}}function dt(w,k,S){let{body:N}=k,J=c&&N.level!=="tub"&&k.sim?.bath?.agent!==k&&!(k.wash?.wet>.25);if(B.shown.value=Te(B.shown.value,J?1:0,w,5),J&&B.shown.value>.997&&(B.shown.value=1),!J&&B.shown.value<.01&&(B.shown.value=0),j.visible=B.shown.value>0,k.dressed=B.shown.value,L.worn.value=B.shown.value>.8?1:0,!j.visible)return void(d=!0);let{root:X}=e;I.compose(X.position,X.quaternion,X.scale),ee.copy(I).invert();let Y=I.elements,re=1/X.scale.y;oe[0]=Y[1]*re*re,oe[1]=Y[5]*re*re,oe[2]=Y[9]*re*re;for(let b=0;b<3;b++)$[b]=-oe[b];F=!S.bare&&!!s?.node.visible&&s.root.position.distanceTo(X.position)<Mr,Fe(Y);let ce=d?1:yr(n,r);if(t>=Dt&&ce<Bo&&m<Nt)return m++,Ke(1/(Nt+1-m));r.set(n),U.premultiply(ee);let i=U.elements;(d||Math.hypot(i[12],i[13],i[14])>fr)&&(p.reset(),d=!1,U.identity());for(let b=0;b<3;b++)for(let Z=0;Z<4;Z++)Q[b*4+Z]=i[Z*4+b];for(let b=0;b<E;b++)Ct(e.coat.bend,p.rest[3*(b*R+(R>>1))+2],ae[b]);h=N.hop<1.2;let xe=N.grip&&N.aboard?"bed":N.level;if(h)for(let b=0;b<4;b++)for(let Z=0;Z<3;Z++){let he=Y[0]*Ee[Z]+Y[8]*fe[b]+Y[12],_e=Y[2]*Ee[Z]+Y[10]*fe[b]+Y[14];K[b*3+Z]=S.height(he,_e,xe)}if(F){ne??=s.clothes?.skin??wo(Bt(s.asset)),V=s.clothes?.worn?.065:.03,se??=["Ear L","Ear R"].map(b=>s.root.getObjectByName(b)),T=le(L.mateOn.value,s.coat.uniforms.mateOn.value),v=s.coat.uniforms.mateOn.value>L.mateOn.value,W.copy(s.root.matrixWorld).invert().multiply(I);for(let b=0;b<=Xe;b++)Ct(s.coat.bend,ve+Ne*b/Xe,Ae),z[3*b]=Ae.x,z[3*b+1]=Ae.y,z[3*b+2]=Ae.z}y=!1;for(let b=0;b<zt&&e.tail;b++)x[b].copy(e.tail.points[b]).applyMatrix4(ee),y||=b>0&&x[b].z>-1.3&&x[b].y>.5;let te=t>=Dt;p.update(te?1/60:w,$,Q,Pe)&&(t=ce<Bo&&p.speed<(te?4:1)*Ar?t+1:0),m=0,U.copy(I),Ke(t>=Dt?1/(Nt+1):1),p.gathers(A,4,3),F&&v?Se():F&&T&&Le()}function Ke(w){for(let k=0,S=0,N=0;k<R*E;k++,S+=3,N+=4)A[N]+=(O[S]-A[N])*w,A[N+1]+=(O[S+1]-A[N+1])*w,A[N+2]+=(O[S+2]-A[N+2])*w}return{name:l,mesh:j,cloth:p,skin:P,update:dt,get worn(){return c},wear(w,k=!1){c=w,k&&(B.shown.value=w?1:0)}}}return Wo(Gr);})();
return later