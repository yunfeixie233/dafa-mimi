/*7f34796c26402ed5*/var later=(()=>{var Bt=Object.defineProperty;var Xo=Object.getOwnPropertyDescriptor;var Ko=Object.getOwnPropertyNames;var Zo=Object.prototype.hasOwnProperty;var Jo=(e,r)=>{for(var s in r)Bt(e,s,{get:r[s],enumerable:!0})},er=(e,r,s,c)=>{if(r&&typeof r=="object"||typeof r=="function")for(let p of Ko(r))!Zo.call(e,p)&&p!==s&&Bt(e,p,{get:()=>r[p],enumerable:!(c=Xo(r,p))||c.enumerable});return e};var tr=e=>er(Bt({},"__esModule",{value:!0}),e);var Sr={};Jo(Sr,{createMotion:()=>Eo,createRig:()=>Oo,dress:()=>Fo,loadPrints:()=>Yo,tailor:()=>Qo});var Xt=shared[0];var qe=shared[1],Xe=shared[2];var zt=shared[3];var Kt=shared[4];var Zt=shared[5];var Rt=2;var Ce=shared[6];var Jt=shared[7],eo=1016;var to=1006;var Ne=shared[8];var gt=shared[9];var Ie=shared[10];var oo=1023;var ro=shared[11];var ot=shared[12];var no=shared[13];var ao=shared[14];var Et=shared[15],Pt=shared[16];var _t=shared[17];var so=shared[18];var co=shared[19];var io=shared[20],He=shared[21];var po=([e,r,s])=>[e*2.5,(r+.834)*2.5,s*2.5],lo=e=>{let r=e<0?"L":"R";return[["ear"+r,"head",[.2*e,.63,.565]],["blade"+r,"chest",[.15*e,.12,.27]],["arm"+r,"blade"+r,[.19*e,-.09,.37]],["fore"+r,"arm"+r,[.205*e,-.37,.31]],["hand"+r,"fore"+r,[.185*e,-.66,.35]],["fingers"+r,"hand"+r,[.183*e,-.765,.42]],["thigh"+r,"hips",[.16*e,-.05,-.36]],["shin"+r,"thigh"+r,[.23*e,-.36,-.27]],["foot"+r,"shin"+r,[.19*e,-.62,-.49]],["toes"+r,"foot"+r,[.19*e,-.775,-.42]]]},Ot=[[.1,-.56],[.112,-.64],[.15,-.725],[.208,-.78],[.269,-.826],[.329,-.864],[.389,-.885],[.449,-.9],[.51,-.908]],xt=[["hips",null,[0,0,-.4]],["loin","hips",[0,.03,-.13]],["chest","loin",[0,.02,.14]],["neck","chest",[0,.12,.38]],["head","neck",[0,.29,.5]],...Ot.map(([e,r],s)=>["tail"+s,s?"tail"+(s-1):"hips",[0,e,r]]),...lo(-1),...lo(1)].map(([e,r,s])=>[e,r,po(s)]),dt=Object.fromEntries(xt.map(([e],r)=>[e,r])),rt=Object.fromEntries(xt.map(([e,,r])=>[e,r])),ho=Ot.map(([e,r],s)=>{let c=(A,u)=>Math.atan2(u[0]-A[0],A[1]-u[1]),p=A=>c(Ot[Math.min(A,7)],Ot[Math.min(A,7)+1]);return p(s)-(s?p(s-1):0)}),mt={at:po([.131,.437,.8]),r:[.05*2.5,.056*2.5]};var ge=3.141592653589793,nt=6.283185307179586,ne=shared[22],$=shared[23],Ue=shared[24];var Se=shared[25];var le=shared[26],Fe=shared[27],pe=shared[28];var vt=shared[29],me=shared[30],q=shared[31];var ft=[2.8,1.86],uo=.8,or=.056,at=.23,ut=e=>2.69+.062*((Math.abs(e)-.17)/.17)**2+.03*Math.max(0,1-Math.abs(e)/.13),xo=e=>Math.sqrt(Math.max(0,1-(e/at)**2)),rr=(e,r)=>{let s=Math.abs(e);return .05*(1-q(.03,.17,s))*q(-.006,.006,r)*(1-q(.02,.15,r))-.075*q(.06,.22,s)*(1-q(.25,.42,s))*(1-q(.03,.2,Math.abs(r)))};var Dt=`
uniform float gape;
float lips(vec3 p){float a=(abs(p.x)-.17)/.17;return p.y-2.69-.062*a*a-.03*max(0.,1.-abs(p.x)/.13);}
float chin(vec3 p){return sqrt(max(0.,1.-p.x*p.x/${(at*at).toFixed(4)}))*smoothstep(1.84,2.1,p.z)*smoothstep(2.28,2.5,p.y);}`,fo=`
{
float k=chin(p)*(1.-smoothstep(-.012,-.002,lips(p)))*gape*${uo},s=sin(k),c=cos(k);
vec2 f=p.yz-vec2(${ft[0].toFixed(2)},${ft[1].toFixed(2)});
p.yz=vec2(${ft[0].toFixed(2)},${ft[1].toFixed(2)})+vec2(f.x*c-f.y*s,f.y*c+f.x*s);
float a=abs(at.x),d=lips(at);
p.y+=gape*smoothstep(1.95,2.1,at.z)*(.05*(1.-smoothstep(.03,.17,a))*smoothstep(-.006,.006,d)*(1.-smoothstep(.02,.15,d))-.075*smoothstep(.06,.22,a)*(1.-smoothstep(.25,.42,a))*(1.-smoothstep(.03,.2,abs(d))));
}`,Mo=`if(gape>.02&&at.z>2.&&abs(at.x)<${at}&&lips(at)<.001&&lips(at)>-${or}*smoothstep(.02,.3,gape)*pow(max(0.,1.-at.x*at.x/${(at*at).toFixed(4)}),.25))discard;`,nr=[.13,.035,.04],ar=[.46,.17,.17],sr=[.8,.42,.42],mo=[.97,.94,.86];function cr(){let e=[],r=[],s=[],c=[],p=[],A=(y,R,h)=>(e.push(...y),r.push(R),s.push(rr(y[0],.012*(1-2*R))),c.push(...h),r.length-1),u=(y,R,h)=>{let F=r.length;for(let E=0;E<=y;E++)for(let O=0;O<=R;O++)A(...h(E/y,O/R));for(let E=0;E<y;E++)for(let O=0;O<R;O++){let f=F+E*(R+1)+O,P=f+R+1;p.push(f,P,f+1,P,P+1,f+1)}},v=y=>2.245-2.1*y*y;u(12,8,(y,R)=>{let h=y*2-1,F=.262*h,E=Math.sin(Math.PI*R)*(1-h**6),O=Math.sin(Math.PI*$(R));return[[F*(1-.1*O),ut(Math.min(Math.abs(F),.23))+pe(.06,-.075*(.6+.4*xo(F)),R),v(F)-pe(.005,.02+.03*Math.min(1,Math.abs(F)*8)+.045*q(.08,.2,Math.abs(F)),R)-.3*E],q(.15,.85,R)*xo(F),ar.map((f,P)=>pe(f,nr[P],q(.1,.75,E)))]}),u(8,8,(y,R)=>{let h=y*2-1,F=Math.sqrt(1-Math.max(0,R-.55)**2/.21);return[[.085*h*F,ut(0)-.065+.03*h*h+.03*Math.sin(Math.PI*R),1.98+.24*R],1,sr.map(O=>O*(.72+.28*R)*(1-.16*(1-Math.abs(h))**3))]});let w=(y,R,h,F,E,O)=>{let P=A([y*.97,R-E,h+.012],O,mo),D=Array.from({length:7},(U,V)=>A([y+F*Math.cos(V/7*6.283),R,h+F*Math.sin(V/7*6.283)],O,mo.map(W=>W*.86)));D.forEach((U,V)=>p.push(U,D[(V+1)%7],P))};for(let y of[-1,1]){w(.088*y,ut(.088)+.025,v(.088)+.005,.02,.105,0),w(.072*y,ut(.072)-.06,v(.072)-.02,.016,-.085,.97);for(let R of[.018,.048])w(R*y,ut(R)+.015,v(R),.011,.034,0)}return{at:e,low:r,rise:s,colour:c,index:p}}function Ao({gape:e,dusk:r}){let{at:s,low:c,rise:p,colour:A,index:u}=cr(),v=new Xe;v.setAttribute("position",new Ce(s,3)),v.setAttribute("low",new Ce(c,1)),v.setAttribute("rise",new Ce(p,1)),v.setAttribute("tint",new Ce(A.map(y=>y**2.2),3)),v.setIndex(u);let w=new gt(v,new ot({side:Rt,uniforms:{gape:e,dusk:r},vertexShader:`uniform float gape;attribute float low,rise;attribute vec3 tint;varying vec3 c;
void main(){
float k=low*gape*${uo},s=sin(k),o=cos(k);
vec2 h=vec2(${ft.map(y=>y.toFixed(2)).join()}),f=position.yz-h;
c=tint;
gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,h+vec2(f.x*o-f.y*s+gape*rise,f.y*o+f.x*s),1.);
}`,fragmentShader:`uniform float dusk;varying vec3 c;
void main(){
gl_FragColor=vec4(c*mix(vec3(.92,.88,.84),vec3(.5,.4,.42),dusk),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return w.name="Mouth",w.position.set(...rt.head.map(y=>-y)),w.frustumCulled=!1,w.visible=!1,w}var ir=`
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
}`,lr=`if(wide>.01&&at.z>1.7){
vec2 i=(vec2(abs(at.x),at.y)-vec2(.33,3.19))/vec2(.108,.122);
c=mix(c,vec3(.006,.009,.01),wide*(1.-smoothstep(.74,.92,length(i)))*(1.-smoothstep(.12,.4,c.b)));
}`,pr=e=>`vec${e.length}(${e.map(r=>r.toFixed(4)).join(",")})`,yo=({coat:e,relief:r})=>new ot({uniforms:{coat:{value:e},relief:{value:r},dusk:{value:0},close:{value:0},frown:{value:0},wide:{value:0},gape:{value:0},bristle:{value:0}},vertexShader:`
#include <common>
#include <skinning_pars_vertex>
attribute vec4 joint;
varying vec2 place;
varying vec3 at,N,E,W;
uniform float bristle;
${Dt}
void main(){
at=position;
vec3 p=position;
if(gape>.01&&at.z>1.8)${fo}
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
}`,fragmentShader:`${ir}
uniform sampler2D coat,relief;
uniform float close,wide,frown;
varying vec2 place;
varying vec3 at,N,E,W;
${Dt}
void main(){
${Mo}
vec3 n=normalize(N),v=normalize(E),spec,c=texture2D(coat,place).rgb;
vec3 dx=dFdx(W),dy=dFdy(W),q1=cross(dy,n),q0=cross(n,dx);
vec2 a=dFdx(place),b=dFdy(place);
vec3 t=q1*a.x+q0*b.x,s=q1*a.y+q0*b.y,m=texture2D(relief,place).xyz*2.-1.;
float k=inversesqrt(max(max(dot(t,t),dot(s,s)),1e-12));
n=normalize(t*k*m.x+s*k*m.y+n*m.z);
${lr}
vec2 e=vec2(abs(at.x)-${mt.at[0].toFixed(4)},at.y-${mt.at[1].toFixed(4)})/${pr(mt.r)};
if(at.z>${(mt.at[2]-.28).toFixed(4)}&&dot(e,e)<1.&&close+frown>.01){
float bow=sqrt(1.-e.x*e.x),top=min(mix(1.02,-.42,close)*bow,mix(1.02,.3+.62*e.x,frown)),low=mix(-1.02,-.42,close)*bow;
float lid=max(smoothstep(top-.06,top+.06,e.y),smoothstep(low+.06,low-.06,e.y));
float seam=1.-smoothstep(.04,.16,min(abs(e.y-top),abs(e.y-low)));
c=mix(c,mix(vec3(.72,.36,.13),vec3(.09,.035,.02),seam),lid*(1.-smoothstep(.8,1.,dot(e,e))));
}
vec3 inc=lit(n,v,spec);
gl_FragColor=vec4(c*inc+spec,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});function hr(e){let r=new DataView(e).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,r))),c=([p,A])=>new Uint8Array(e,4+r+p,A);return{head:s,packed:c(s.packed),coat:c(s.pictures.coat),relief:c(s.pictures.relief)}}function xr({points:e,corners:r,shape:s},c){let p=(w,y,R)=>new w(c,s[y],R),A=new Xe,u=p(Uint8Array,"joint",e*4);A.setAttribute("position",new qe(Float32Array.from(p(Int16Array,"pos",e*3),w=>w/5e3),3)),A.setAttribute("uv",new qe(p(Uint16Array,"uv",e*2),2,!0));let v=new Int8Array(e*4);return p(Int8Array,"normal",e*3).forEach((w,y)=>v[Math.floor(y/3)*4+y%3]=w),A.setAttribute("normal",new qe(v,4,!0)),A.setAttribute("joint",new qe(u,4,!0)),A.setAttribute("skinIndex",new qe(u,4)),A.setAttribute("skinWeight",new qe(p(Uint8Array,"weight",e*4),4,!0)),A.setIndex(new qe(p(Uint16Array,"index",r),1)),A}function dr(e,r,s={}){let c=new Jt,p=xt.map(([w])=>Object.assign(new Xt,{name:w}));c.name="Cat",xt.forEach(([,w,y],R)=>{let h=w?rt[w]:[0,0,0];p[R].position.set(y[0]-h[0],y[1]-h[1],y[2]-h[2]),(w?p[dt[w]]:c).add(p[R])}),c.updateMatrixWorld(!0);let A=yo(s),u=new ao(xr(e,r),A);u.bind(new no(p),new Ne),u.frustumCulled=!1,u.boundingSphere=new Et(new He(0,2,0),5),c.add(u);let v=Ao(A.uniforms);return p[dt.head].add(v),{root:c,body:u,mouth:v,skeleton:u.skeleton,bones:Object.fromEntries(p.map(w=>[w.name,w])),look:A.uniforms}}async function Fo(e){let{head:r,packed:s,coat:c,relief:p}=hr(e),A=async(w,y)=>{let R=new _t(await createImageBitmap(new Blob([w],{type:"image/webp"}),{colorSpaceConversion:"none",premultiplyAlpha:"none"}));return R.flipY=!1,y&&(R.colorSpace=ro),R.anisotropy=4,R.needsUpdate=!0,R},[u,...v]=await Promise.all([new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),A(c,!0),A(p)]);return dr(r,u,{coat:v[0],relief:v[1]})}var Go=shared[32];var Ro=shared[33];var Nt=shared[34];var ue=(e=0,r=0,s=0)=>new He(e,r,s),Qr=ue(0,1,0),jt=ue(0,-1,0),It=ue(0,0,1),mr=.62,ur=.17,go=e=>.165+Math.round((e-.165)/.174)*.174,fr=e=>1-(1-e)**2;function Mr({mood:e,take:r=0},s){let c=s-Go[e]+.07,p=Ro(e,r,c);return e==="hiss"?.95*q(.02,.3,p):q(.02,.2,p)*(.3+.6*p)*(1-.35*$(c/Nt.yowl[r].length))}function Eo(e,{top:r,table:s}){let c=vt(4711),p=ue(),A=ue(),u=ue(),v=new Ie,w=new Ie,y=new Ie,R=ue(),h=ue(),F=ue(),E=ue(),O=ue(),f=ue(),P=ue(),D=ue(),U=["foreL","foreR","hindL","hindR"].map(t=>({key:t,fore:t[0]==="f",s:t.endsWith("L")?-1:1,at:ue(),from:ue(),to:ue(),home:ue(),toes:ue(),palm:ue(),bend:ue(),heel:ue(),curl:0,k:1})),V=0,W=1,X=[0,0],H=1,K="",re=.1,Y=0,te=0,Ee=0,fe=0,ie=0,de={stalk:0,hiss:0,yowl:0,puzzled:0},m={x:0,y:0};function o(t,x,M,i,d){let{s:G,fore:T}=t;t.curl=T?.5:.35,x.style==="rail"?(t.home.set(M+d*(T?G<0?2.4:2.08:-.2+.1*G),r+(T?.035:.1),-d*G*(T?.09:.32)),t.toes.set(d,0,0),t.palm.copy(jt),T?t.bend.set(-.6*d,1,-d*G*.55):t.bend.set(d,.6,-d*G*.6),t.heel.set(-d,.3,0),t.curl=.12):T&&x.style==="peek"?(t.home.set(M+.8*G,r+.06,-.09),t.toes.set(.06*G,-.1,1),t.palm.set(0,-1,-.1),t.bend.set(.75*G,-.8,-.9),t.curl=.55):T?(t.home.set(M+(G<0?-.86:.98),go(Math.min(r-.12,i+(G<0?2.85:2.15))),-.11),t.toes.set(.1*G,1,.12),t.palm.copy(It),t.bend.set(.5*G,-1.2,-.7)):i<1.05?(t.home.set(M+.5*G,s,-.98+.08*G),t.toes.set(.12*G,0,1),t.palm.copy(jt),t.bend.set(.5*G,.3,1),t.heel.set(0,.8,-.62),t.curl=0):(t.home.set(M+.57*G,go(Math.max(.165,i-(G<0?.66:1.12))),-.06),t.toes.set(.25*G,1,.1),t.palm.copy(It),t.bend.set(1.1*G,.7,.2),t.heel.set(.05*G,-1,-.45))}function a(t,x,M,i){return x.copy(p).addScaledVector(R,t.fore?M:-.35).addScaledVector(h,t.fore?.5*i+.1:.75*i+.15).addScaledVector(F,.42*t.s)}function l(t,{x,dir:M,time:i,dt:d,watch:G,eye:T}){let S=t.style==="rail",{flinch:z,phase:I}=t,ee=K!==t.id,ae=me(i*2.3),se=i-(t.moodAt??-9);for(let n in de)de[n]=Se(de[n],+(I==="stay"&&t.mood===n),d,n==="hiss"?13:5);let{stalk:Z,hiss:L,yowl:Q,puzzled:Ge}=de,Pe=Z*q(.9,1.3,se)*me(i*15)*.07,Te=t.mood==="hiss"?q(.02,.14,se)*q(.5,.22,se):0,je=Q*me(se*1.5);if(ee&&(K=t.id,E.copy(G),U.forEach(n=>n.k=1)),S)u.set(x-M*(1.25+.1*L-.06*Te),r+.93-.06*z-.2*Z+.13*L+.04*Q,-.03-.1*z+Pe),e.attitude(f.set(M,.03,0),jt,w);else{let n=t.style==="peek"?1.3:1.36;u.set(x+.1*t.leanA+Pe+.05*je,t.rise+.02*ae+.06*t.leanY-.12*z-.13*Z,-n-.2*z-.12*L-.1*Te),e.attitude(f.set(.16*t.leanA,1,t.style==="peek"?.16:.2),It,w)}let _e=$(t.since/mr),Me=I==="leave"?t.since:0,yt=3,lt=.5,ze=0;if(I==="leap")A.set(x-(S?M*2:.5),u.y-4.4,-3.1),p.set(pe(A.x,u.x,_e),pe(A.y,u.y,fr(_e))+(S?.7*me(ge*_e):0),pe(A.z,u.z,q(0,1,_e))),e.attitude(f.set(0,1,.5),D.set(0,-.5,1),y),v.copy(y).slerp(w,q(S?.5:.3,1,_e)),ze=1,lt=1-_e;else if(Me){let n=S?M:t.leanA>.05||Math.abs(t.leanA)<=.05&&x<0?1:-1,g=$(Me/1.15),b=me(ge*$(Me/.2)),k=Math.max(0,Me-.14);p.copy(u),p.z+=(t.style==="hang"?.05:S?0:-.16)*b-3.6*k-1.4*k*k,p.y+=2.3*k-9.2*k*k-.14*b,p.x+=1.1*n*k,e.attitude(f.set(.5*n,-.12-.5*g,-1),D.set(0,-1,.1),y),v.copy(w).slerp(y,q(.08,.5,Me)),ze=1,yt=2.7,lt=1}else p.copy(u),v.copy(w);R.set(0,0,1).applyQuaternion(v),h.set(0,-1,0).applyQuaternion(v),F.set(1,0,0).applyQuaternion(v),e.place(p,v);let pt=t.style==="peek";e.spine(S?{loin:-.14+.16*L-.05*Z,chest:.24+.05*z+.12*L-.06*Z,neck:.04-.2*z-.24*L+.3*Te+.12*Z,sway:.1*je,blades:-.12+.2*Z,breath:ae}:{loin:.08+.1*L,chest:(pt?.08:-.05)+.06*L,neck:(pt?.46:.5)-.4*z-.16*L+.22*Te+.1*Z,sway:-.12*t.leanA+.12*je,blades:.35,breath:ae});let et=i-(t.swat??-9)<.62,Ft=et?(i-t.swat)*2.1:i-t.pat,Tt=Math.round((et?t.swat:t.pat)*7)%2?"foreR":"foreL";for(let n of U){o(n,t,x,t.rise,M);let g=U.find(N=>N!==n&&N.fore===n.fore);ee||ze?(n.to.copy(n.home),n.from.copy(n.home),n.k=1):n.k>=1&&n.to.distanceTo(n.home)>(g.k<1?.42:.24)&&(n.from.copy(n.to),n.to.copy(n.home),n.k=0),n.k=Math.min(1,n.k+d/ur),n.at.lerpVectors(n.from,n.to,q(0,1,n.k));let b=me(ge*n.k);n.palm.y<-.5?n.at.y+=.2*b:n.at.z-=.24*b;let k=1;if(ze)k=I==="leap"?q(n.fore?.72:.84,1,_e):1-q(n.fore?.02:.15,n.fore?.14:.3,Me),n.at.lerp(a(n,P,yt,lt),1-k),n.toes.lerp(R,1-k),n.palm.lerp(h,1-k),n.fore?n.bend.lerp(P.copy(R).multiplyScalar(-.4).addScaledVector(h,.6).addScaledVector(F,.3*n.s),1-k):(n.bend.lerp(P.copy(R).addScaledVector(h,.4),1-k),n.heel.lerp(P.copy(R).multiplyScalar(-.9).addScaledVector(h,-.4),1-k));else if(n.key===Tt&&Ft<1.3&&I==="stay"&&(et||z<.3)){let N=Ft/1.3,B=q(0,.18,N)*q(1,.82,N),j=Math.max(0,me((N-.2)*ge*3.4))**2*B;et?n.at.addScaledVector(P.set((S?.5*M:.34*n.s)*(1-2*q(.3,.6,N)),.62,S?0:-.34),B):S?n.at.addScaledVector(P.set(M*.28,.55-.42*j,0),B):pt?n.at.addScaledVector(P.set(0,.34-.3*j,.16),B):n.at.addScaledVector(P.set(-.2*n.s,-.5-.12*j,-.36*(1-j)),B),n.curl=pe(n.curl,-.15,B)}e.reach(n.key,{paw:n.at,toes:n.toes,palm:n.palm,bend:n.bend,curl:n.curl,heel:n.fore?void 0:n.heel})}te=Se(te,(t.target==="hand"?1:$(z*2.2))*(Me?0:1),d,9),O.copy(G),I==="bored"&&O.set(x+(x<0?5:-5),r+1,-5),S&&I!=="bored"&&O.lerp(f.set(p.x+M*6,r-1.2,3.4),.55);let Gt=$(Z+.6*L+.5*Q),St=I==="stay"?q(.35,.75,me(i*.8+1))*(1-Gt)+.8*Ge:0;O.lerp(T,Math.max(te,I==="bored"?0:.22+.5*St+.26*Math.max(L,Q))),(Me||I==="leap"&&_e<.6)&&O.copy(p).addScaledVector(R,9),E.lerp(O,1-Math.exp(-d*(te>.3||ze?14:5))),e.look(E,ze&&!S&&I==="leap"?f.set(0,1,-.4):f.set(0,1,.25),S?1.35:ze?.8:1.75,.14*me(i*.9)*(1-te)*(1-Gt)+.2*t.leanA*te+.3*Q*me(se*1.1+.5)+.46*Ge*(x<0?1:-1),ze?-1:-.3);let ht=e.bones.head;ht.getWorldPosition(P),ht.getWorldQuaternion(y).invert(),f.subVectors(O,P).normalize().applyQuaternion(y),m.x=Se(m.x,$(f.x*1.1,-.75,.75),d,14),m.y=Se(m.y,$((f.y+.05)*1.1,-.6,.45),d,14),(i>H||H>i+9)&&(H=i+.8+2.4*c(),X[c()<.5?0:1]=.5),X=X.map(n=>Se(n,0,d,9)),Y=Se(Y,$(1.25*z+.35*t.push+1.5*L+.6*Q-.3*Ge,0,1.45),d,12),e.ears(Y,...X),(i>W||W>i+9)&&(W=i+2+3*c(),V=1),V=Math.max(0,V-d*5),re=Se(re,.06+.22*$(z)+(I==="bored"?.35:0)+.16*L+.26*Q-.06*$(Z+Ge)-.3*Math.min(0,m.y),d,12);let _=.8+2.2*t.push+(I==="stay"?.4:0)+1.6*Z-.9*L;return Ee=Se(Ee,I==="stay"&&t.mood in Nt?Mr(t,se):0,d,24),fe=Se(fe,$(L+.7*Q+.5*z),d,L>.3?9:1.6),ie=Se(ie,Me?0:$(Z+L+.7*Ge),d,6),S?e.tail(n=>n<.45?-.34:.2,n=>-M*(.22-.1*n),i,_):ze?e.tail(n=>.05+.08*n,()=>0,i,1):t.rise<1.05?e.tail(n=>.46-.4*n,()=>.09,i,_):e.tail(n=>-.1+.27*n,()=>.1,i,_),{frown:$(L+.5*Q+.25*Z),lids:Math.max(re,me(ge*V)*(1-Z)),gape:Ee,bristle:fe,wide:ie,glance:m}}return{update:l}}var Re=(e=[0,0,0])=>new He(...e),Ve=e=>Re(rt[e]),Ut=new Ne,Po=new Ne,Ke=Re(),Mt=Re(),Ye=Re();function _o(e,r,s){return Ke.copy(r).normalize(),Ye.copy(s).addScaledVector(Ke,-s.dot(Ke)).normalize(),Mt.crossVectors(Ye,Ke),e.makeBasis(Ke,Mt,Ye)}function st(e,r,s,c,p){return _o(Ut,r,s),_o(Po,c,p),e.setFromRotationMatrix(Po.multiply(Ut.transpose()))}var Ar={fore:{upper:"arm",lower:"fore",end:"hand",tip:"fingers"},hind:{upper:"thigh",lower:"shin",end:"foot",tip:"toes"}};function Oo(e){let{bones:r,root:s}=e,c=new Ie,p=new Ie,A=new Ie,u=Re(),v=Re(),w=Re(),y=Re(),R=Re(),h=Re(),F=Re(),E=Re(),O=Re(),f=Re(),P=Re(),D={};for(let[m,o]of Object.entries(Ar))for(let a of["L","R"]){let[l,t,x,M]=["upper","lower","end","tip"].map(T=>o[T]+a),i=Ve(t).sub(Ve(l)),d=Ve(x).sub(Ve(t)),G=Ve(M).sub(Ve(x));D[m+a]={u:l,l:t,e:x,t:M,d1:i,d2:d,d3:G,l1:i.length(),l2:d.length(),l3:G.length(),plane:i.clone().cross(d).normalize(),kind:m,s:a==="L"?-1:1}}function U(m,o){let a=r[m];a.parent.getWorldQuaternion(p).invert(),a.quaternion.copy(p.multiply(o)),a.updateMatrixWorld(!0)}function V(m,{paw:o,toes:a,palm:l,bend:t,curl:x=0,heel:M}){let i=D[m],d=s.getWorldScale(P).x;r[i.u].getWorldPosition(u),M?E.copy(M).normalize().multiplyScalar(i.l3*d).add(o).addScaledVector(l,-.1*d):E.copy(a).normalize().multiplyScalar(-i.l3*.85*d).add(o).addScaledVector(l,-.1*d);let G=i.l1*d,T=i.l2*d;y.subVectors(E,u);let S=$(y.length(),Math.abs(G-T)*1.05,(G+T)*.995);y.normalize();let z=(G*G-T*T+S*S)/(2*S),I=Math.sqrt(Math.max(0,G*G-z*z));R.copy(t).addScaledVector(y,-t.dot(y)).normalize(),w.copy(u).addScaledVector(y,z).addScaledVector(R,I),v.copy(u).addScaledVector(y,S),F.subVectors(w,u),h.copy(F).cross(P.subVectors(v,w)).normalize(),U(i.u,st(c,i.d1,i.plane,F,h)),F.subVectors(v,w),U(i.l,st(c,i.d2,i.plane,F,h)),M?(F.subVectors(P.copy(o).addScaledVector(l,-.1*d),v),f.crossVectors(a,l),U(i.e,st(c,i.d3,P.set(1,0,0),F,f.negate())),U(i.t,st(c,P.set(0,0,1),O.set(0,-1,0),a,l)),r[i.t].rotateX(x)):(P.set(0,-i.d3.z,i.d3.y).normalize(),U(i.e,st(c,i.d3,P,a,l)),r[i.t].rotation.set(x,0,0),r[i.t].updateMatrixWorld(!0))}function W({hips:m=0,loin:o=0,chest:a=0,neck:l=0,sway:t=0,twist:x=0,blades:M=0,breath:i=0}){r.loin.rotation.set(o,t*.4,x*.4),r.chest.rotation.set(a,t*.6,x*.6),r.chest.scale.set(1+.02*i,1+.02*i,1),r.neck.rotation.set(l,t*.3,0);for(let d of["L","R"])r["blade"+d].rotation.x=-M;s.updateMatrixWorld(!0)}let X=Ve("head").sub(Ve("neck")),H=Re([0,.12,.45]),K=Re(),re=Re(),Y=Re();function te(m,o,a=1.1,l=0,t=-1){r.head.position.copy(X),r.head.updateWorldMatrix(!1,!1),r.neck.getWorldQuaternion(A),r.head.getWorldPosition(u),re.set(0,0,1).applyQuaternion(A),K.subVectors(m,u).normalize(),K.y=Math.max(K.y,t),K.normalize();let x=re.angleTo(K);x>a&&K.lerp(re,1-a/x).normalize();let M=$(-K.dot(Y.set(0,1,0).applyQuaternion(A)));r.head.position.addScaledVector(H,M),Y.copy(o).applyAxisAngle(K,l),U("head",st(c,P.set(0,0,1),O.set(0,1,0),K,Y))}function Ee(m,o,a=0,l=1){for(let t=0;t<9;t++){let x=t/8,M=l*Math.sin(a*2.1-t*.55)*(.05+.14*x*x);r["tail"+t].rotation.set(m(x)-ho[t],o(x)+M,0)}}function fe(m,o=0,a=0){r.earL.rotation.set(-.35*m,.75*m+o,.75*m),r.earR.rotation.set(-.35*m,-.75*m-a,-.75*m)}function ie(m,o,a=new Ie){return Ye.copy(m).normalize(),Mt.copy(o).negate().addScaledVector(Ye,o.dot(Ye)).normalize(),Ke.crossVectors(Mt,Ye),a.setFromRotationMatrix(Ut.makeBasis(Ke,Mt,Ye))}function de(m,o){let a=s.scale.x;s.quaternion.copy(o),s.position.copy(Ve("hips")).multiplyScalar(-a).applyQuaternion(s.quaternion).add(m),s.updateMatrixWorld(!0)}return{reach:V,spine:W,look:te,tail:Ee,ears:fe,attitude:ie,place:de,limbs:D,bones:r,index:dt}}var Vt=shared[35];var ct=1/60,yr=30,Fr=2.6,Gr=.45,vo=.075,Wt=.11;function bo({cols:e,rows:r,rest:s,loose:c,room:p,slack:A=()=>1,seam:u=()=>!1,stiff:v=.25,rounds:w=3},y){let R=e*r,h=Float32Array.from(s),F=Float32Array.from(s),E=new Uint8Array(R),O=new Uint8Array(R);for(let o=0;o<R;o++)E[o]=c[o]>0?1:0;let f=[],P=(o,a,l,t=1)=>{!E[o]&&!E[a]||f.push([o,a,Math.hypot(s[3*o]-s[3*a],s[3*o+1]-s[3*a+1],s[3*o+2]-s[3*a+2])*t,l])};for(let o=0;o<r;o++)for(let a=0;a<e;a++){let l=o*e+a,t=A(o);o+1<r&&P(l,l+e,1),a+1<e&&P(l,l+1,.9,t),a+1<e&&o+1<r&&(P(l,l+e+1,.28,t),P(l+1,l+e,.28,t)),a+2<e&&P(l,l+2,v*.6,t),o+2<r&&P(l,l+2*e,v)}for(let o=0;o<r;o++){let a=o*e;u(o)&&(P(a,a+e-1,1),P(a+1,a+e-2,v))}let D=Uint16Array.from(f,o=>3*o[0]),U=Uint16Array.from(f,o=>3*o[1]),V=Float32Array.from(f,o=>o[2]),W=Float32Array.from(f,o=>o[3]),X=Float32Array.from(f,o=>E[o[0]]?E[o[1]]?.5:1:0),H=Float32Array.from(f,o=>E[o[1]]?E[o[0]]?.5:1:0),K=new Float32Array(R);for(let o=0,a=0;o<r;o++)for(let l=0;l<e;l++,a++)K[a]=te(s,l,o)*A(o);let re=0,Y=0;function te(o,a,l){let t=3*(l*e+le(0,a-1)),x=3*(l*e+Fe(e-1,a+1)),M=o[t]-o[x],i=o[t+1]-o[x+1],d=o[t+2]-o[x+2];return Math.sqrt(M*M+i*i+d*d)}function Ee(){for(let o=0;o<D.length;o++){let a=D[o],l=U[o],t=h[l]-h[a],x=h[l+1]-h[a+1],M=h[l+2]-h[a+2],i=Math.sqrt(t*t+x*x+M*M)+1e-9,d=(i-V[o])/i*W[o],G=d*X[o],T=d*H[o];h[a]+=t*G,h[a+1]+=x*G,h[a+2]+=M*G,h[l]-=t*T,h[l+1]-=x*T,h[l+2]-=M*T}}function fe(){for(let o=0,a=0;o<R;o++,a+=3){if(!E[o]){h[a]=s[a],h[a+1]=s[a+1],h[a+2]=s[a+2];continue}let l=h[a]-s[a],t=h[a+1]-s[a+1],x=h[a+2]-s[a+2],M=l*l+t*t+x*x,i=c[o];if(M>i*i){let d=i/Math.sqrt(M);h[a]=s[a]+l*d,h[a+1]=s[a+1]+t*d,h[a+2]=s[a+2]+x*d}}}function ie(){for(let o=0,a=0;o<R;o++,a+=3)E[o]&&y.push(h,a,p[o])>0&&(O[o]=1)}function de(o,a,l,t){re=Fe(re+o,2.5*ct);let x=Math.floor(re/ct+.02);if(x<1)return l&&m(l),!1;re=le(0,re-x*ct),l&&m(l);let M=1-Fr*ct,i=yr*ct*ct;for(let d=0;d<x;d++){for(let G=0,T=0;G<R;G++,T+=3){if(!E[G])continue;let S=O[G]?Gr:M,z=(h[T]-F[T])*S,I=(h[T+1]-F[T+1])*S,ee=(h[T+2]-F[T+2])*S,ae=z*z+I*I+ee*ee;if(ae>Wt*Wt){let se=Wt/Math.sqrt(ae);z*=se,I*=se,ee*=se}F[T]=h[T],F[T+1]=h[T+1],F[T+2]=h[T+2],h[T]+=z+a[0]*i,h[T+1]+=I+a[1]*i,h[T+2]+=ee+a[2]*i,O[G]=0}for(let G=0;G<w;G++)Ee(),G>0&&t?.(h),fe(),ie()}Y=0;for(let d=0;d<3*R;d++)Y=le(Y,ne(h[d]-F[d]));return!0}function m(o){for(let a=0,l=0;a<R;a++,l+=3){if(!E[a])continue;let t=h[l],x=h[l+1],M=h[l+2],i=o[0]*t+o[1]*x+o[2]*M+o[3]-t,d=o[4]*t+o[5]*x+o[6]*M+o[7]-x,G=o[8]*t+o[9]*x+o[10]*M+o[11]-M,T=Math.sqrt(i*i+d*d+G*G),S=O[a]?.35:1;T*S>vo&&(S=vo/T),i*=S,d*=S,G*=S,h[l]+=i,h[l+1]+=d,h[l+2]+=G,F[l]+=i,F[l+1]+=d,F[l+2]+=G}}return{cols:e,rows:r,at:h,rest:s,free:E,touching:O,threads:D.length,update:de,get speed(){return Y},reset(){h.set(s),F.set(s),re=0},gathers(o,a,l){for(let t=0;t<r;t++)for(let x=0;x<e;x++){let M=t*e+x;o[M*a+l]=$((1-te(h,x,t)/K[M])*3)}},astray:()=>h.reduce((o,a,l)=>le(o,ne(a-s[l])),0)}}var bt=(...e)=>r=>{let s=1;for(;s<e.length-1&&e[s][0]<r;)s++;let[c,p]=e[s-1],[A,u]=e[s];return pe(p,u,q(c,A,r))},wo={jacket:{cols:15,rows:9,wide:bt([0,ge],[.1,2.3],[.2,1.72],[.36,1.82],[.56,ge],[1,ge]),back:e=>pe(.445,-.74,e),edge:bt([0,.385],[.2,.31],[.36,.16],[.56,0],[1,-.26]),room:()=>.024,loose:(e,r)=>r===0?0:pe(.03,.085,r)*(r>.3?1-.75*q(.6,.95,ne(e)):1),slack:e=>1+.03*e,stiff:.3,sewn:.56,pleats:{deep:.016,many:13,puckers:1}},cape:{cols:15,rows:10,wide:bt([0,2.95],[.09,2.2],[.2,1.62],[.5,1.68],[1,1.78]),back:e=>pe(.45,-.93,e),edge:bt([0,.395],[.2,.25],[1,-.5]),hang:1.38,flare:.07,room:()=>.026,loose:(e,r)=>r===0?0:.02+.34*q(0,1,r)*(.75+.25*ne(e)),slack:e=>1+.1*q(.15,1,e),stiff:.16,pleats:{deep:.085,many:8,puckers:0}}},Rr=.43;function Qe(e,r,s,c,p=[0,0,0]){let A=e.wide(c),u=ne(s)*A,v=Math.sign(s)||1,w=Fe(1,ne(s)*(A/ge)*1.15),y=pe(e.back(c),e.edge(c),q(0,1,Fe(1,ne(s)**1.25)*(.35+.65*le(w,ne(s))))),R=e.hang?Fe(u,e.hang):u,h=r.radius(y,R)+e.room(s,c)+(e.flare??0)*c*c,F=me(R)*h,E=r.centre(y)+Ue(R)*h;if(u>R&&c>.02){let O=q(.05,.25,c),f=(u-R)*h,P=r.radius(y,u)+e.room(s,c),D=me(u)*P,U=r.centre(y)+Ue(u)*P;F=pe(D,F+.1*f,O),E=pe(U,E-f,O)}else if(u>R){let O=r.radius(y,u)+e.room(s,c);F=me(u)*O,E=r.centre(y)+Ue(u)*O}return p[0]=v*F,p[1]=E,p[2]=y,p}var To=(e,r,s,c)=>[.5-r*e.wide(s)*Rr/1.9,(.05+e.back(0)-c)/1.55];function So(e,r){let{cols:s,rows:c}=e,p=new Float32Array(s*c*3),A=new Float32Array(s*c),u=new Float32Array(s*c),v=[0,0,0];for(let w=0;w<c;w++)for(let y=0;y<s;y++){let R=2*y/(s-1)-1,h=w/(c-1),F=w*s+y;p.set(Qe(e,r,R,h,v),3*F),A[F]=e.loose(R,h),u[F]=e.room(R,h)}return{cols:s,rows:c,rest:p,loose:A,room:u,slack:w=>e.slack(w/(c-1)),seam:w=>w/(c-1)>=(e.sewn??2),stiff:e.stiff}}function ko(e,r,s){let c=0;for(let p=0;p<=40;p++){let A=p/40,u=e.wide(A);if(s>u)continue;let v=s/u,w=Fe(1,v*(u/ge)*1.15),y=pe(e.back(A),e.edge(A),q(0,1,Fe(1,v**1.25)*(.35+.65*le(w,v))));ne(y-r)<.025&&(c=le(c,$((u-s)*6)*(A>.96||A<.015?.3:1)))}return c}var Le=shared[36];var Ze=shared[37];var Oe={silk:0,fur:1,gold:2,ribbon:3};function*Co(e,r,s,c){let p=[],A=[],u=[],v=[],w=[],y=[],R=()=>p.length/3;function h(m,o,a,l,t,x,M,i,d,G,T=0,S=0,z=0){return p.push(m,o,a),A.push(l,t,x),u.push(M,i,d),v.push(S,z),w.push(G.r,G.g,G.b,T),R()-1}let F=Le(16777215),E=[0,0,0],O=[0,0,0],f=c?44:60,P=c?30:40;for(let m=0;m<=P;m++){m%10===9&&(yield);for(let o=0;o<=f;o++){let a=2*o/f-1,l=m/P,t=h(a,l,Oe.silk,0,0,0,0,0,1,F,0,...To(e,a,l,Qe(e,r,a,l,E)[2]));o&&m&&y.push(t-f-2,t-f-1,t-1,t-1,t-f-1,t)}}function D(m,o,a){let l=[],t=0;for(let x=0;x<=a;x++){let M=x/a,i=pe(m[0],o[0],M),d=pe(m[1],o[1],M);Qe(e,r,i,d,E),x&&(t+=Math.hypot(E[0]-O[0],E[1]-O[1],E[2]-O[2])),O[0]=E[0],O[1]=E[1],O[2]=E[2],l.push({u:i,w:d,s:t})}return l}let U={collar:[[-1,0],[1,0]],hem:[[1,1],[-1,1]],right:[[1,0],[1,1]],left:[[-1,1],[-1,0]]},V={collar:[0,-1],hem:[0,1],right:[1,0],left:[-1,0]};function W(m){let o=(i,d,G,T)=>{Qe(e,r,i,d,O);for(let S=.004;;S+=.004)if(Qe(e,r,i+G*S,d+T*S,E),S>.3||Math.hypot(E[0]-O[0],E[1]-O[1],E[2]-O[2])>m)return S},a=1-o(1,1,-1,0),l=1-o(a,1,0,-1),t=Math.SQRT1_2,x=[],M=[];for(let i=0;i/P<l-.005;i++)x.push({u:1-o(1,i/P,-1,0),w:i/P,x:1,y:0});x.push({u:a,w:l,x:t,y:t});for(let i=f;i>=0;i--){let d=2*i/f-1;ne(d)<a-.005&&M.push({u:d,w:1-o(d,1,0,-1),x:0,y:1})}return[...x,...M,...x.reverse().map(i=>({...i,u:-i.u,x:-i.x}))]}function X(m,{r:o,flat:a=1,out:l=0,up:t=0,wave:x=0,pitch:M=.07,sides:i=6,kind:d,color:G,inside:T=0}){let S;if(T)S=W(T);else{let[z,I]=V[m],ee=D(...U[m],8),ae=Math.ceil(ee.at(-1).s/(x?M:.07)*(x?8:1));S=D(...U[m],ae).map(se=>({...se,x:z,y:I}))}S.forEach(({u:z,w:I,s:ee,x:ae,y:se},Z)=>{let L=l+(x&&x*me(ee/M*nt));for(let Q=0;Q<i;Q++){let Ge=Q/i*nt,Pe=Ue(Ge),Te=me(Ge),je=h(z,I,d,ae*(L+Pe*o),se*(L+Pe*o),t+Te*o*a,ae*Pe,se*Pe,Te,G);if(Z){let _e=(Q+1)%i,Me=je-Q;y.push(Me-i+Q,Me+Q,Me-i+_e,Me-i+_e,Me+Q,Me+_e)}}})}let H=vt(s.seed);function K(m,o,a,l){X(m,{r:o*.72,out:o*.1,up:o*.35,kind:Oe.fur,color:l.clone().multiplyScalar(.8)});let[t,x]=V[m],M=D(...U[m],120),i=M.at(-1).s,d=Math.round(i*a*(c?.6:1));for(let G=0;G<d;G++){let T=M[Math.floor(H()*120.99)],S=pe(-1,1,H()),z=H()*nt,I=Ue(z),ee=me(z),ae=o*(.55+.15*H()),se=o*(.5+.75*H()),Z=Ze(I+.5*(H()-.5),ee+.5*(H()-.5),S*.9).normalize(),L=Ze(-ee*.4,I*.4,1).normalize().multiplyScalar((c?.0058:.0042)*(.7+.8*H())),Q=l.clone().multiplyScalar(.82+.25*H()),Ge=(Te,je,_e,Me)=>h(T.u,T.w,Oe.fur,t*(o*.1+Te)+ne(x)*_e,x*(o*.1+Te)+ne(t)*_e,o*.35+je,t*I,x*I,ee,Q,Me),Pe=Ge(I*ae+L.x,ee*ae+L.y,L.z,0);Ge(I*ae-L.x,ee*ae-L.y,-L.z,0),Ge(I*ae+Z.x*se,ee*ae+Z.y*se,Z.z*se,1),y.push(Pe,Pe+1,Pe+2)}}let re=(m,o)=>{let l=(d,G,T)=>(Qe(e,r,...d,E),Qe(e,r,...G,O),Math.hypot(E[0]-O[0],E[1]-O[1],E[2]-O[2])/T),t=le(-1,m-.02),x=Fe(1,m+.02),M=le(0,o-.02),i=Fe(1,o+.02);return[l([t,o],[x,o],x-t),l([m,M],[m,i],i-M)]};function Y(m,[o,a],l,t,x=!1){let M=m.attributes.position,i=m.attributes.normal,d=R(),[G,T]=x?re(o,a):[1,1];for(let z=0;z<M.count;z++){let I=M.getX(z),ee=M.getY(z);x?h(o+I/G,a+ee/T,l,0,0,M.getZ(z),i.getX(z),i.getY(z),i.getZ(z),t):h(o,a,l,I,ee,M.getZ(z),i.getX(z),i.getY(z),i.getZ(z),t)}let S=m.index;for(let z=0;z<S.count;z++)y.push(d+S.getX(z))}let te=(m,o,a=40,l=!1)=>new co(new zt(m.map(t=>Ze(...t)),l),a,o,5,l);function Ee(m,o,a,l){for(let t of[-1,1])Y(te([[.01,0,.008],[.045,.004,.006],[.075,.032,.006],[.06,.05,.008],[.042,.026,.012],[.07,0,.012],[.115,.012,.006],[.13,0,.006],[.115,-.012,.006],[.07,0,.007],[.042,-.026,.012],[.06,-.05,.008],[.075,-.032,.006],[.045,-.004,.01],[.01,0,.012]].map(([M,i,d])=>[t*M*a,i*a,d+.004]),.0068*a,64).rotateZ(o),m,Oe.gold,l,!0);Y(new Pt(.0175*a,10,8).translate(0,0,.02),m,Oe.gold,l)}function fe(m,o,a){let l=(t,x)=>{let M=new zt(t.map(S=>Ze(...S))),i=18,d=[],G=[];for(let S=0;S<=i;S++){let z=S/i,I=M.getPointAt(z),ee=M.getTangentAt(z),ae=Ze(-ee.y,ee.x,1e-4).normalize(),se=x(z);for(let Z of[-1,-.5,0,.5,1])d.push(I.x+ae.x*se*Z,I.y+ae.y*se*Z,I.z+.012*(1-ne(Z))*(se/.04));if(S)for(let Z=0;Z<4;Z++){let L=S*5+Z;G.push(L-5,L,L-4,L-4,L,L+1)}}let T=new Xe;return T.setAttribute("position",new Ce(d,3)),T.setIndex(G),T.computeVertexNormals(),T.scale(o,o,o)};for(let t of[-1,1])Y(l([[0,0,.03],[t*.05,-.018,.055],[t*.115,-.03,.085],[t*.155,-.012,.075]],x=>.014+.042*x**.8),m,Oe.ribbon,a),Y(l([[t*.155,-.012,.075],[t*.11,.004,.035],[t*.05,.004,.022],[0,0,.026]],x=>.056-.04*x),m,Oe.ribbon,a),Y(l([[0,0,.026],[t*.035,.05,.03],[t*.06,.105,.02],[t*.095,.16,.022]],x=>.014+.018*x),m,Oe.ribbon,a);Y(new Pt(.025*o,10,8).scale(1,1.15,.8).translate(0,0,.045*o),m,Oe.ribbon,a)}function ie(m,o,a,l,t){Y(new Pt(.034*o,14,10).translate(a,l,.03),m,Oe.gold,t),Y(new so(.034*o,.005*o,5,18).translate(a,l,.03),m,Oe.gold,t)}yield,yield*s.trim({cord:X,fluff:K,frog:Ee,bow:fe,bell:ie,attach:Y,KIND:Oe}),yield;let de=new Xe;return de.setAttribute("position",new Ce(p,3)),de.setAttribute("off",new Ce(A,3)),de.setAttribute("normal",new Ce(u,3)),de.setAttribute("uv",new Ce(v,2)),de.setAttribute("tint",new Ce(w,4)),de.setIndex(y),de.boundingSphere=new Et(Ze(0,.5,0),2),de}var it=Le(14855228),Lo={jacket:{seed:31,silk:Le(10685718),second:Le(13640746),lining:Le(9317148),*trim({cord:e,fluff:r,frog:s}){let c=Le(16774890);r("collar",.046,1700,c),yield,r("hem",.034,1e3,c),yield;for(let p of["left","right"])e(p,{r:.011,kind:Oe.gold,color:it});for(let[p,A,u]of[[.34,.1,.5],[.33,.24,.35]]){yield;for(let v of[-1,1])s([v*p,A],v*u,1,it)}}},cape:{seed:47,silk:Le(12850207),second:Le(16761540),lining:Le(15250526),*trim({cord:e,bow:r,bell:s}){for(let c of["hem","left","right"])e(c,{r:.0105,flat:.8,out:.004,wave:.0125,pitch:.052,kind:Oe.gold,color:it}),yield;e("around",{r:.007,flat:.8,inside:.03,up:.004,sides:5,kind:Oe.gold,color:it}),e("collar",{r:.02,flat:.8,up:.006,sides:8,kind:Oe.ribbon,color:Le(10882071)}),e("collar",{r:.008,out:.02,up:.012,sides:5,kind:Oe.gold,color:it}),r([0,.05],1.15,Le(13637411));for(let c of[-1,1])s([c,.015],1,c*.01,.02,it)}}};var Bo=shared[38],zo=shared[39];var Do=shared[40],No=shared[41];var ve=-1.1,Be=1.7,be=69,xe=33,At=Be/(be-1),jo=2.2;function Io(e){for(;;){let{done:r,value:s}=e.next();if(r)return s}}function*qt(e){let c=new Float32Array(25545),p=new Float32Array(be*xe),A=new Float32Array(be),u=64/2,v=f=>c[3*f],w=f=>c[3*f+1],y=f=>c[3*f+2];for(let f=0,P=0;f<=130;f++){f%33===32&&(yield);let D=Do(f/130,e);for(let U=0;U<=64;U++){let V=(U/64-.5)*nt,{x:W,y:X,z:H}=No(D,me(V),Ue(V),e);c[P++]=W,c[P++]=X,c[P++]=H}}yield;let R=(f,P)=>{let D=f*65,U=w(D+u),V=w(D),W=(U+V)/2;P.c=W;let X=0;for(let H=0;H<xe;H++){let K=H/(xe-1)*ge,re=ie=>Math.atan2(ne(v(D+u+ie)),w(D+u+ie)-W),Y=ie=>Math.hypot(v(D+u+ie),w(D+u+ie)-W);for(;X<u-1&&re(X+1)<K;)X++;let te=re(X),Ee=X+1===u?ge:re(X+1),fe=$((K-te)/le(1e-6,Ee-te));P[H]=Y(X)+(Y(X+1)-Y(X))*fe}return P},h=0,F=R(0,{}),E=R(1,{});for(let f=0;f<be;f++){let P=ve+f*At;for(;h<129&&y((h+1)*65)<P;)h++,F=E,E=R(h+1,{});let D=y(h*65),U=y((h+1)*65),V=$((P-D)/le(1e-6,U-D));A[f]=F.c+(E.c-F.c)*V;for(let W=0;W<xe;W++)p[f*xe+W]=F[W]+(E[W]-F[W])*V}let O={far:p,middle:A};return O.centre=f=>{let P=$((f-ve)/At,0,be-1.001),D=P|0;return A[D]+(A[D+1]-A[D])*(P-D)},O.radius=(f,P)=>{let D=$((f-ve)/At,0,be-1.001),U=Fe(ge,ne(P))/ge*(xe-1.001),V=D|0,W=U|0,X=D-V,H=U-W,K=V*xe+W;return(p[K]*(1-H)+p[K+1]*H)*(1-X)+(p[K+xe]*(1-H)+p[K+xe+1]*H)*X},O.push=(f,P,D)=>{let U=f[P+2],V=(U-ve)/At;if(V<0||V>=be-1)return 0;let W=V|0,X=V-W,H=f[P],K=f[P+1]-A[W]-(A[W+1]-A[W])*X,re=Math.sqrt(H*H+K*K);if(re>.62)return 0;let Y=Math.atan2(ne(H),K)/ge*(xe-1.001),te=Y|0,Ee=Y-te,fe=W*xe+te,ie=p[fe]+(p[fe+1]-p[fe])*Ee,de=p[fe+xe]+(p[fe+xe+1]-p[fe+xe])*Ee,m=ie+(de-ie)*X+D-re;if(m<=0)return 0;let o=$((de-ie)/At,-jo,jo),a=m/(1+o*o),l=a/le(re,1e-4);return f[P]+=H*l,f[P+1]+=K*l,f[P+2]-=a*o,m},O}var ke=e=>e.toFixed(4),gr=.014,Er=.015,Pr=.6,Uo=({deep:e,many:r,puckers:s})=>`
vec3 foldsAt(vec2 q,float gathered){
float side=smoothstep(.05,.6,abs(q.x)),
open=${ke(e)}*${s?"max(1.-smoothstep(.0,.3,q.y),smoothstep(.62,1.,q.y))*smoothstep(0.,.03,q.y)":"pow(clamp(q.y,0.,1.),1.3)*mix(.42,1.,side)"},
turn=q.x*${ke(r*Math.PI)}+1.1*sin(q.x*5.+1.)+.5*sin(q.y*3.+q.x*7.),
fine=.011*gathered*smoothstep(.04,.3,q.y),
run=q.x*46.+4.*sin(q.y*7.+q.x*3.);
open*=.72+.28*sin(q.x*13.+2.);
float ridge=.5+.5*cos(turn);
return vec3(open*pow(ridge,1.5)+fine*sin(run),
-open*.75*sqrt(ridge)*sin(turn)*(${ke(r*Math.PI)}+5.5*cos(q.x*5.+1.)+3.5*cos(q.y*3.+q.x*7.))+fine*cos(run)*(46.+12.*cos(q.y*7.+q.x*3.)),
(1.-smoothstep(0.,.6,ridge))*min(1.,open*${ke(1.6/e)})+30.*max(0.,-fine*sin(run)));
}`;function Vo(e,r,s,c,p){return new ot({uniforms:{...e,...r},side:Rt,defines:{CLOTH:1,FLAT:ke(gr),THIN:ke(Er),SLIM:ke(Pr),COLS:s,ROWS:c,DEEPEST:p.puckers?".7":".4"},vertexShader:zo+Uo(p)+`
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
return textureLod(skinMap,vec2((angle/3.14159265*${ke(xe-1)}+.5)/${ke(xe)},(clamp((z-(${ke(ve)}))/${ke(Be)},0.,1.)*${ke(be-1)}+.5)/${ke(be)}),0.).rg;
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
}`,fragmentShader:Uo(p)+`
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
${Bo}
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
}`})}var _r={dafa:"jacket",mimi:"cape"},Or=1.2,vr=2.1,wt=.28,qo=.35,Ho=.35,Ht=1.5,$t=4,Je=24,br=.001,$o=.008,Yt=20,Qt=4;function wr(e,r){let s=0;for(let c=0;c<e.length;c++)s=le(s,ne(e[c]-r[c]));return s}var Yo=e=>Object.fromEntries(Object.entries(e).map(([r,s])=>{let c=new _t(s);return c.flipY=!1,c.anisotropy=4,c.needsUpdate=!0,[r,c]}));function*Tr(e,r){let s=new Uint16Array(be*xe*4),c=Zt.toHalfFloat;for(let A=0;A<be;A++){A%12===11&&(yield);for(let u=0;u<xe;u++){let v=4*(A*xe+u);s[v]=c(r.far[A*xe+u]),s[v+1]=c(r.middle[A]),s[v+2]=c(ko(e,ve+Be*A/(be-1),Math.PI*u/(xe-1))),s[v+3]=c(1)}}let p=new Kt(s,xe,be,oo,eo);return p.minFilter=p.magFilter=to,p.needsUpdate=!0,p}function*Qo(e,r,s,c=null){let p=_r[e.id],A=wo[p],u=Lo[p],v=yield*qt(e.asset);yield;let w=yield*Tr(A,v);yield;let y=yield*Co(A,v,u,s);yield;let R=So(A,v);yield;let h=bo({...R,rounds:s?2:3},v);yield;let{cols:F,rows:E,at:O}=h,f=new Float32Array(F*E*4),P=r[p],D=e.coat.uniforms,U={cloth:{value:f},print:{value:P},texel:{value:new io(1.3/(P.image?.width??1024),1.3/(P.image?.height??836))},silk:{value:u.silk},second:{value:u.second},lining:{value:u.lining},shown:{value:1}};D.skinMap.value=w;let V=new gt(y,Vo(D,U,F,E,A.pleats));V.name="New year "+p,V.castShadow=V.receiveShadow=!1,V.frustumCulled=!1,e.root.add(V);let W=new Ne,X=new Ne,H=new Ne,K=new Float32Array(12),re=[0,-1,0],Y=[0,1,0],te=Array.from({length:E},()=>({x:0,y:0,z:0})),Ee=[-.62,0,.62],fe=[-1.15,-.6,-.05,.5],ie=new Float32Array(12),de=Float32Array.from({length:F*E},(_,n)=>{let[g,b,k]=h.rest.subarray(3*n,3*n+3),N=b-v.centre(k);return q(.05,.14,Math.hypot(g,N)-v.radius(k,Math.atan2(ne(g),N)))}),m=Array.from({length:$t},()=>new He),o=new Float32Array(56),a=new Float32Array(56),l=!0,t=0,x=0,M=!0,i=!1,d=!1,G=!1,T=!1,S=0,z=0,I=[],ee=1,ae=new Ne,se=new Ne,Z={x:0,y:0,z:0},L=new Float32Array(3*(Je+1)),Q=[0,0,0],Ge=null,Pe=null,Te=null;function je(_){let n=ae.elements;for(let g=F;g<F*E;g++){let b=3*g,k=te[g/F|0],N=_[b]+k.x,B=_[b+1]+k.y,j=_[b+2]+k.z,J=n[2]*N+n[6]*B+n[10]*j+n[14];if(J<ve||J>ve+Be)continue;let oe=n[0]*N+n[4]*B+n[8]*j+n[12],Ae=n[1]*N+n[5]*B+n[9]*j+n[13];if(oe*oe+(Ae-.4)**2>.45)continue;let ye=(J-ve)/Be*Je,C=Fe(Je-1,ye|0),ce=ye-C,he=3*C;Q[0]=oe-L[he]-(L[he+3]-L[he])*ce,Q[1]=Ae-L[he+1]-(L[he+4]-L[he+1])*ce,Q[2]=J-L[he+2]-(L[he+5]-L[he+2])*ce;let[we,We,De]=Q;if(!(Ge.push(Q,0,z)>0))continue;let tt=1-S*(T?1:1-de[g]),kt=(Q[0]-we)*tt,Ct=(Q[1]-We)*tt,Lt=(Q[2]-De)*tt;_[b]+=n[0]*kt+n[1]*Ct+n[2]*Lt,_[b+1]+=n[4]*kt+n[5]*Ct+n[6]*Lt,_[b+2]+=n[8]*kt+n[9]*Ct+n[10]*Lt}}function _e(_,n,g){return n-=Ge.centre(g),Math.hypot(le(0,Math.hypot(_,n)-Ge.radius(g,Math.atan2(ne(_),n))),g-$(g,ve,ve+Be))}function Me(_,n,g){if(g<qo-wt)return wt;let b=$((g-ve-Be)/(Pe.z-ve-Be));return n-=pe(Ge.centre(g),Pe.y,b),Math.hypot(le(0,Math.hypot(_,n)-pe(Ge.radius(g,Math.atan2(ne(_),n)),.04,b)),g-$(g,qo,Pe.z))}function yt(){let _=ae.elements,n=se.copy(c.coat.headPose).invert().multiply(ae).elements,g=c.coat.uniforms.mateOn.value;for(let b=0;b<F*E;b++){let k=3*b,N=te[b/F|0],B=O[k]+N.x,j=O[k+1]+N.y,J=O[k+2]+N.z;Q[2]=_[2]*B+_[6]*j+_[10]*J+_[14];let oe=$((Q[2]-ve)/Be)*Je,Ae=Fe(Je-1,oe|0),ye=oe-Ae,C=3*Ae;Q[0]=_[0]*B+_[4]*j+_[8]*J+_[12]-L[C]-(L[C+3]-L[C])*ye,Q[1]=_[1]*B+_[5]*j+_[9]*J+_[13]-L[C+1]-(L[C+4]-L[C+1])*ye,Q[2]-=L[C+2]+(L[C+5]-L[C+2])*ye;let ce=Fe(_e(Q[0],Q[1],Q[2]),Me(n[0]*B+n[4]*j+n[8]*J+n[12],n[1]*B+n[5]*j+n[9]*J+n[13],n[2]*B+n[6]*j+n[10]*J+n[14])),he=g*q(wt,wt-.12,ce);he>0&&(f[4*b+3]=he>.02?-he:0)}}function lt(){let _=D.mateOn.value;for(let n of Te){let g=se.copy(n.matrixWorld).invert().multiply(W).elements,b=n.name==="Ear R"?1:-1;for(let k=0;k<F*E;k++){let N=3*k,B=te[k/F|0],j=O[N]+B.x,J=O[N+1]+B.y,oe=O[N+2]+B.z,Ae=Math.hypot(le(0,Math.hypot(g[0]*j+g[4]*J+g[8]*oe+g[12]-.061*b,g[1]*j+g[5]*J+g[9]*oe+g[13]-.062)-.14),g[2]*j+g[6]*J+g[10]*oe+g[14]+.02),ye=_*q(Ho,Ho-.1,Ae);ye>.02&&(f[4*k+3]=Fe(f[4*k+3],-ye))}}}function ze(_){for(let n=(E-3)*F;n<E*F;n++){let g=3*n,b=te[n/F|0],k=_[g]+b.x,N=_[g+1]+b.y,B=_[g+2]+b.z,j=-9;for(let J=1;J<$t;J++){let oe=m[J-1],Ae=m[J];if(B>oe.z+.04||B<Ae.z-.04)continue;let ye=$((oe.z-B)/le(.001,oe.z-Ae.z));j=le(j,oe.y+(Ae.y-oe.y)*ye-le(0,ne(k-oe.x-(Ae.x-oe.x)*ye)-.1))}j+.08>N&&(_[g+1]+=j+.08-N)}}function pt(_){for(let[n,g,b,k]of I)for(let N=2*F;N<F*E;N++){let B=3*N,j=te[N/F|0],J=((_[B]+j.x)*n+(_[B+1]+j.y)*g+(_[B+2]+j.z)*b-k)*ee;J<=0||(_[B]-=n*J,_[B+1]-=g*J,_[B+2]-=b*J)}}function et(){for(let[_,n,g,b]of I)for(let k=2*F;k<F*E;k++){let N=3*k,B=te[k/F|0],j=q(-.1,0,((O[N]+B.x)*_+(O[N+1]+B.y)*n+(O[N+2]+B.z)*g-b)*ee);j>.02&&(f[4*k+3]=Fe(f[4*k+3],-j))}}function Ft({ports:_,kitchen:n,half:g},b){I.length=0,D.aside.value.set(0,0,0,1);let k=b[12]>40/2,[N,B]=k?n.data.half:g,j=k?_.kitchen:_.cage,{along:J,side:oe}=j.local(b[12],b[14]),Ae=j.open&&J>-Ht&&ne(oe)<j.half,ye=[Math.round(Math.sin(j.outward)),0,Math.round(Math.cos(j.outward))],C=b[12]-(k?40:0),ce=b[14],he=Ht;for(let[we,We,De]of[[0,1,N-C],[0,-1,N+C],[2,1,B-ce],[2,-1,B+ce]]){if(De>=Ht||Ae&&We===ye[we])continue;let tt=[We*b[we],We*b[we+4],We*b[we+8],De-.05];I.push(tt),!(De>=he)&&(he=De,D.aside.value.fromArray(tt).multiplyScalar(ee))}}function Tt(_){if(G&&je(_),I.length&&pt(_),d&&ze(_),!i)return;let n=W.elements;for(let g=2*F;g<F*E;g++){let b=3*g,k=te[g/F|0],N=_[b]+k.x,B=_[b+1]+k.y,j=_[b+2]+k.z,J=n[1]*N+n[5]*B+n[9]*j+n[13],oe=$((N+.62)/.62,0,1.999),Ae=$((j+1.15)/.55,0,2.999),ye=oe|0,C=Ae|0,ce=oe-ye,he=Ae-C,we=C*3+ye,We=(ie[we]*(1-ce)+ie[we+1]*ce)*(1-he)+(ie[we+3]*(1-ce)+ie[we+4]*ce)*he,De=(We+.03-J)*(1-D.restOn.value*(1-de[g]));De<=0||(_[b]+=Y[0]*De,_[b+1]+=Y[1]*De,_[b+2]+=Y[2]*De)}}function Gt(_){let n=G?c:e;a.set(_),a.set(G?c.root.matrixWorld.elements:_,16);for(let g=0;g<4;g++){let b=e.coat.bend[g],k=n.coat.bend[g];for(let[N,B]of[[32,b],[44,k]])a[N+3*g]=B.x,a[N+3*g+1]=B.y,a[N+3*g+2]=B.z}}function St(_,n,g){let{body:b}=n,k=l&&b.level!=="tub"&&n.sim?.bath?.agent!==n&&!(n.wash?.wet>.25);if(U.shown.value=Se(U.shown.value,k?1:0,_,5),k&&U.shown.value>.997&&(U.shown.value=1),!k&&U.shown.value<.01&&(U.shown.value=0),V.visible=U.shown.value>0,n.dressed=U.shown.value,D.worn.value=U.shown.value>.8?1:0,!V.visible)return void(M=!0);let{root:N}=e;W.compose(N.position,N.quaternion,N.scale),H.copy(W).invert();let B=W.elements,j=1/N.scale.y;Y[0]=B[1]*j*j,Y[1]=B[5]*j*j,Y[2]=B[9]*j*j;for(let C=0;C<3;C++)re[C]=-Y[C];ee=j*j,g.bare||!g.ports?(I.length=0,D.aside.value.set(0,0,0,1)):Ft(g,B),G=!g.bare&&!!c?.node.visible&&c.root.position.distanceTo(N.position)<vr,Gt(B);let J=M?1:wr(a,o);if(t>=Yt&&J<$o&&x<Qt)return x++,ht(1/(Qt+1-x));o.set(a),X.premultiply(H);let oe=X.elements;(M||Math.hypot(oe[12],oe[13],oe[14])>Or)&&(h.reset(),M=!1,X.identity());for(let C=0;C<3;C++)for(let ce=0;ce<4;ce++)K[C*4+ce]=oe[ce*4+C];for(let C=0;C<E;C++)Vt(e.coat.bend,h.rest[3*(C*F+(F>>1))+2],te[C]);i=b.hop<1.2;let Ae=b.grip&&b.aboard?"bed":b.level;if(i)for(let C=0;C<4;C++)for(let ce=0;ce<3;ce++){let he=B[0]*Ee[ce]+B[8]*fe[C]+B[12],we=B[2]*Ee[ce]+B[10]*fe[C]+B[14];ie[C*3+ce]=Ae==="bed"?g.hammock.beyond(he,we):g.height(he,we,Ae)}if(G){if(Ge??=c.clothes?.skin??Io(qt(c.asset)),!Pe){let[C,,ce,he]=c.asset.geometry.sections.at(-1);Pe={z:C,y:(ce+he)/2}}z=c.clothes?.worn?.065:.03,Te??=["Ear L","Ear R"].map(C=>c.root.getObjectByName(C)),S=le(D.mateOn.value,c.coat.uniforms.mateOn.value),T=c.coat.uniforms.mateOn.value>D.mateOn.value,ae.copy(c.root.matrixWorld).invert().multiply(W);for(let C=0;C<=Je;C++)Vt(c.coat.bend,ve+Be*C/Je,Z),L[3*C]=Z.x,L[3*C+1]=Z.y,L[3*C+2]=Z.z}d=!1;for(let C=0;C<$t&&e.tail;C++)m[C].copy(e.tail.points[C]).applyMatrix4(H),d||=C>0&&m[C].z>-1.3&&m[C].y>.5;let ye=t>=Yt;h.update(ye?1/60:_,re,K,Tt)&&(t=J<$o&&h.speed<(ye?4:1)*br?t+1:0),x=0,X.copy(W),ht(t>=Yt?1/(Qt+1):1),h.gathers(f,4,3),G&&T?yt():G&&S&&lt(),I.length&&et()}function ht(_){for(let n=0,g=0,b=0;n<F*E;n++,g+=3,b+=4)f[b]+=(O[g]-f[b])*_,f[b+1]+=(O[g+1]-f[b+1])*_,f[b+2]+=(O[g+2]-f[b+2])*_}return{name:p,mesh:V,cloth:h,skin:v,update:St,get worn(){return l},wear(_,n=!1){l=_,n&&(U.shown.value=_?1:0)}}}return tr(Sr);})();
return later