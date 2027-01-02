/*e9009539b6821522*/var later=(()=>{var Ot=Object.defineProperty;var No=Object.getOwnPropertyDescriptor;var Io=Object.getOwnPropertyNames;var jo=Object.prototype.hasOwnProperty;var Uo=(e,r)=>{for(var a in r)Ot(e,a,{get:r[a],enumerable:!0})},Vo=(e,r,a,c)=>{if(r&&typeof r=="object"||typeof r=="function")for(let p of Io(r))!jo.call(e,p)&&p!==a&&Ot(e,p,{get:()=>r[p],enumerable:!(c=No(r,p))||c.enumerable});return e};var Wo=e=>Vo(Ot({},"__esModule",{value:!0}),e);var Gr={};Uo(Gr,{createMotion:()=>mo,createRig:()=>Mo,dress:()=>lo,loadPrints:()=>zo,tailor:()=>Do});var It=shared[0];var Ve=shared[1],Ye=shared[2];var vt=shared[3];var jt=shared[4];var Ut=shared[5];var ut=2;var Ce=shared[6];var Vt=shared[7],Wt=1016;var qt=1006;var Be=shared[8];var ft=shared[9];var Ie=shared[10];var Ht=1023;var $t=shared[11];var Je=shared[12];var Yt=shared[13];var Qt=shared[14];var Mt=shared[15],At=shared[16];var yt=shared[17];var Xt=shared[18];var Kt=shared[19];var Zt=shared[20],We=shared[21];var eo=([e,r,a])=>[e*2.5,(r+.834)*2.5,a*2.5],Jt=e=>{let r=e<0?"L":"R";return[["ear"+r,"head",[.2*e,.63,.565]],["blade"+r,"chest",[.15*e,.12,.27]],["arm"+r,"blade"+r,[.19*e,-.09,.37]],["fore"+r,"arm"+r,[.205*e,-.37,.31]],["hand"+r,"fore"+r,[.185*e,-.66,.35]],["fingers"+r,"hand"+r,[.183*e,-.765,.42]],["thigh"+r,"hips",[.16*e,-.05,-.36]],["shin"+r,"thigh"+r,[.23*e,-.36,-.27]],["foot"+r,"shin"+r,[.19*e,-.62,-.49]],["toes"+r,"foot"+r,[.19*e,-.775,-.42]]]},Ft=[[.1,-.56],[.112,-.64],[.15,-.725],[.208,-.78],[.269,-.826],[.329,-.864],[.389,-.885],[.449,-.9],[.51,-.908]],ct=[["hips",null,[0,0,-.4]],["loin","hips",[0,.03,-.13]],["chest","loin",[0,.02,.14]],["neck","chest",[0,.12,.38]],["head","neck",[0,.29,.5]],...Ft.map(([e,r],a)=>["tail"+a,a?"tail"+(a-1):"hips",[0,e,r]]),...Jt(-1),...Jt(1)].map(([e,r,a])=>[e,r,eo(a)]),it=Object.fromEntries(ct.map(([e],r)=>[e,r])),et=Object.fromEntries(ct.map(([e,,r])=>[e,r])),to=Ft.map(([e,r],a)=>{let c=(M,u)=>Math.atan2(u[0]-M[0],M[1]-u[1]),p=M=>c(Ft[Math.min(M,7)],Ft[Math.min(M,7)+1]);return p(a)-(a?p(a-1):0)}),lt={at:eo([.131,.437,.8]),r:[.05*2.5,.056*2.5]};var Ge=3.141592653589793,tt=6.283185307179586,ie=shared[22],$=shared[23],je=shared[24];var we=shared[25];var pe=shared[26],Re=shared[27],ue=shared[28];var Gt=shared[29],fe=shared[30],q=shared[31];var ht=[2.8,1.86],no=.8,qo=.056,ot=.23,pt=e=>2.69+.062*((Math.abs(e)-.17)/.17)**2+.03*Math.max(0,1-Math.abs(e)/.13),oo=e=>Math.sqrt(Math.max(0,1-(e/ot)**2)),Ho=(e,r)=>{let a=Math.abs(e);return .05*(1-q(.03,.17,a))*q(-.006,.006,r)*(1-q(.02,.15,r))-.075*q(.06,.22,a)*(1-q(.25,.42,a))*(1-q(.03,.2,Math.abs(r)))};var bt=`
uniform float gape;
float lips(vec3 p){float a=(abs(p.x)-.17)/.17;return p.y-2.69-.062*a*a-.03*max(0.,1.-abs(p.x)/.13);}
float chin(vec3 p){return sqrt(max(0.,1.-p.x*p.x/${(ot*ot).toFixed(4)}))*smoothstep(1.84,2.1,p.z)*smoothstep(2.28,2.5,p.y);}`,ao=`
{
float k=chin(p)*(1.-smoothstep(-.012,-.002,lips(p)))*gape*${no},s=sin(k),c=cos(k);
vec2 f=p.yz-vec2(${ht[0].toFixed(2)},${ht[1].toFixed(2)});
p.yz=vec2(${ht[0].toFixed(2)},${ht[1].toFixed(2)})+vec2(f.x*c-f.y*s,f.y*c+f.x*s);
float a=abs(at.x),d=lips(at);
p.y+=gape*smoothstep(1.95,2.1,at.z)*(.05*(1.-smoothstep(.03,.17,a))*smoothstep(-.006,.006,d)*(1.-smoothstep(.02,.15,d))-.075*smoothstep(.06,.22,a)*(1.-smoothstep(.25,.42,a))*(1.-smoothstep(.03,.2,abs(d))));
}`,so=`if(gape>.02&&at.z>2.&&abs(at.x)<${ot}&&lips(at)<.001&&lips(at)>-${qo}*smoothstep(.02,.3,gape)*pow(max(0.,1.-at.x*at.x/${(ot*ot).toFixed(4)}),.25))discard;`,$o=[.13,.035,.04],Yo=[.46,.17,.17],Qo=[.8,.42,.42],ro=[.97,.94,.86];function Xo(){let e=[],r=[],a=[],c=[],p=[],M=(y,G,h)=>(e.push(...y),r.push(G),a.push(Ho(y[0],.012*(1-2*G))),c.push(...h),r.length-1),u=(y,G,h)=>{let R=r.length;for(let E=0;E<=y;E++)for(let _=0;_<=G;_++)M(...h(E/y,_/G));for(let E=0;E<y;E++)for(let _=0;_<G;_++){let A=R+E*(G+1)+_,g=A+G+1;p.push(A,g,A+1,g,g+1,A+1)}},P=y=>2.245-2.1*y*y;u(12,8,(y,G)=>{let h=y*2-1,R=.262*h,E=Math.sin(Math.PI*G)*(1-h**6),_=Math.sin(Math.PI*$(G));return[[R*(1-.1*_),pt(Math.min(Math.abs(R),.23))+ue(.06,-.075*(.6+.4*oo(R)),G),P(R)-ue(.005,.02+.03*Math.min(1,Math.abs(R)*8)+.045*q(.08,.2,Math.abs(R)),G)-.3*E],q(.15,.85,G)*oo(R),Yo.map((A,g)=>ue(A,$o[g],q(.1,.75,E)))]}),u(8,8,(y,G)=>{let h=y*2-1,R=Math.sqrt(1-Math.max(0,G-.55)**2/.21);return[[.085*h*R,pt(0)-.065+.03*h*h+.03*Math.sin(Math.PI*G),1.98+.24*G],1,Qo.map(_=>_*(.72+.28*G)*(1-.16*(1-Math.abs(h))**3))]});let O=(y,G,h,R,E,_)=>{let g=M([y*.97,G-E,h+.012],_,ro),L=Array.from({length:7},(B,j)=>M([y+R*Math.cos(j/7*6.283),G,h+R*Math.sin(j/7*6.283)],_,ro.map(U=>U*.86)));L.forEach((B,j)=>p.push(B,L[(j+1)%7],g))};for(let y of[-1,1]){O(.088*y,pt(.088)+.025,P(.088)+.005,.02,.105,0),O(.072*y,pt(.072)-.06,P(.072)-.02,.016,-.085,.97);for(let G of[.018,.048])O(G*y,pt(G)+.015,P(G),.011,.034,0)}return{at:e,low:r,rise:a,colour:c,index:p}}function co({gape:e,dusk:r}){let{at:a,low:c,rise:p,colour:M,index:u}=Xo(),P=new Ye;P.setAttribute("position",new Ce(a,3)),P.setAttribute("low",new Ce(c,1)),P.setAttribute("rise",new Ce(p,1)),P.setAttribute("tint",new Ce(M.map(y=>y**2.2),3)),P.setIndex(u);let O=new ft(P,new Je({side:ut,uniforms:{gape:e,dusk:r},vertexShader:`uniform float gape;attribute float low,rise;attribute vec3 tint;varying vec3 c;
void main(){
float k=low*gape*${no},s=sin(k),o=cos(k);
vec2 h=vec2(${ht.map(y=>y.toFixed(2)).join()}),f=position.yz-h;
c=tint;
gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,h+vec2(f.x*o-f.y*s+gape*rise,f.y*o+f.x*s),1.);
}`,fragmentShader:`uniform float dusk;varying vec3 c;
void main(){
gl_FragColor=vec4(c*mix(vec3(.92,.88,.84),vec3(.5,.4,.42),dusk),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return O.name="Mouth",O.position.set(...et.head.map(y=>-y)),O.frustumCulled=!1,O.visible=!1,O}var Ko=`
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
}`,Jo=e=>`vec${e.length}(${e.map(r=>r.toFixed(4)).join(",")})`,io=({coat:e,relief:r})=>new Je({uniforms:{coat:{value:e},relief:{value:r},dusk:{value:0},close:{value:0},frown:{value:0},wide:{value:0},gape:{value:0},bristle:{value:0}},vertexShader:`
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
}`});function er(e){let r=new DataView(e).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,r))),c=([p,M])=>new Uint8Array(e,4+r+p,M);return{head:a,packed:c(a.packed),coat:c(a.pictures.coat),relief:c(a.pictures.relief)}}function tr({points:e,corners:r,shape:a},c){let p=(O,y,G)=>new O(c,a[y],G),M=new Ye,u=p(Uint8Array,"joint",e*4);M.setAttribute("position",new Ve(Float32Array.from(p(Int16Array,"pos",e*3),O=>O/5e3),3)),M.setAttribute("uv",new Ve(p(Uint16Array,"uv",e*2),2,!0));let P=new Int8Array(e*4);return p(Int8Array,"normal",e*3).forEach((O,y)=>P[Math.floor(y/3)*4+y%3]=O),M.setAttribute("normal",new Ve(P,4,!0)),M.setAttribute("joint",new Ve(u,4,!0)),M.setAttribute("skinIndex",new Ve(u,4)),M.setAttribute("skinWeight",new Ve(p(Uint8Array,"weight",e*4),4,!0)),M.setIndex(new Ve(p(Uint16Array,"index",r),1)),M}function or(e,r,a={}){let c=new Vt,p=ct.map(([O])=>Object.assign(new It,{name:O}));c.name="Cat",ct.forEach(([,O,y],G)=>{let h=O?et[O]:[0,0,0];p[G].position.set(y[0]-h[0],y[1]-h[1],y[2]-h[2]),(O?p[it[O]]:c).add(p[G])}),c.updateMatrixWorld(!0);let M=io(a),u=new Qt(tr(e,r),M);u.bind(new Yt(p),new Be),u.frustumCulled=!1,u.boundingSphere=new Mt(new We(0,2,0),5),c.add(u);let P=co(M.uniforms);return p[it.head].add(P),{root:c,body:u,mouth:P,skeleton:u.skeleton,bones:Object.fromEntries(p.map(O=>[O.name,O])),look:M.uniforms}}async function lo(e){let{head:r,packed:a,coat:c,relief:p}=er(e),M=async(O,y)=>{let G=new yt(await createImageBitmap(new Blob([O],{type:"image/webp"}),{colorSpaceConversion:"none",premultiplyAlpha:"none"}));return G.flipY=!1,y&&(G.colorSpace=$t),G.anisotropy=4,G.needsUpdate=!0,G},[u,...P]=await Promise.all([new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),M(c,!0),M(p)]);return or(r,u,{coat:P[0],relief:P[1]})}var po=shared[32];var ho=shared[33];var Tt=shared[34];var Me=(e=0,r=0,a=0)=>new We(e,r,a),Dr=Me(0,1,0),wt=Me(0,-1,0),St=Me(0,0,1),rr=.62,nr=.17,xo=e=>.165+Math.round((e-.165)/.174)*.174,ar=e=>1-(1-e)**2;function sr({mood:e,take:r=0},a){let c=a-po[e]+.07,p=ho(e,r,c);return e==="hiss"?.95*q(.02,.3,p):q(.02,.2,p)*(.3+.6*p)*(1-.35*$(c/Tt.yowl[r].length))}function mo(e,{top:r,table:a}){let c=Gt(4711),p=Me(),M=Me(),u=Me(),P=new Ie,O=new Ie,y=new Ie,G=Me(),h=Me(),R=Me(),E=Me(),_=Me(),A=Me(),g=Me(),L=Me(),B=["foreL","foreR","hindL","hindR"].map(t=>({key:t,fore:t[0]==="f",s:t.endsWith("L")?-1:1,at:Me(),from:Me(),to:Me(),home:Me(),toes:Me(),palm:Me(),bend:Me(),heel:Me(),curl:0,k:1})),j=0,U=1,Y=[0,0],W=1,X="",oe=.1,H=0,re=0,Ee=0,Ae=0,se=0,xe={stalk:0,hiss:0,yowl:0,puzzled:0},d={x:0,y:0};function o(t,x,f,s,m){let{s:F,fore:v}=t;t.curl=v?.5:.35,x.style==="rail"?(t.home.set(f+m*(v?F<0?2.4:2.08:-.2+.1*F),r+(v?.035:.1),-m*F*(v?.09:.32)),t.toes.set(m,0,0),t.palm.copy(wt),v?t.bend.set(-.6*m,1,-m*F*.55):t.bend.set(m,.6,-m*F*.6),t.heel.set(-m,.3,0),t.curl=.12):v&&x.style==="peek"?(t.home.set(f+.8*F,r+.06,-.09),t.toes.set(.06*F,-.1,1),t.palm.set(0,-1,-.1),t.bend.set(.75*F,-.8,-.9),t.curl=.55):v?(t.home.set(f+(F<0?-.86:.98),xo(Math.min(r-.12,s+(F<0?2.85:2.15))),-.11),t.toes.set(.1*F,1,.12),t.palm.copy(St),t.bend.set(.5*F,-1.2,-.7)):s<1.05?(t.home.set(f+.5*F,a,-.98+.08*F),t.toes.set(.12*F,0,1),t.palm.copy(wt),t.bend.set(.5*F,.3,1),t.heel.set(0,.8,-.62),t.curl=0):(t.home.set(f+.57*F,xo(Math.max(.165,s-(F<0?.66:1.12))),-.06),t.toes.set(.25*F,1,.1),t.palm.copy(St),t.bend.set(1.1*F,.7,.2),t.heel.set(.05*F,-1,-.45))}function n(t,x,f,s){return x.copy(p).addScaledVector(G,t.fore?f:-.35).addScaledVector(h,t.fore?.5*s+.1:.75*s+.15).addScaledVector(R,.42*t.s)}function i(t,{x,dir:f,time:s,dt:m,watch:F,eye:v}){let S=t.style==="rail",{flinch:C,phase:D}=t,ne=X!==t.id,ae=fe(s*2.3),z=s-(t.moodAt??-9);for(let l in xe)xe[l]=we(xe[l],+(D==="stay"&&t.mood===l),m,l==="hiss"?13:5);let{stalk:N,hiss:V,yowl:me,puzzled:be}=xe,Te=N*q(.9,1.3,z)*fe(s*15)*.07,ke=t.mood==="hiss"?q(.02,.14,z)*q(.5,.22,z):0,Ne=me*fe(z*1.5);if(ne&&(X=t.id,E.copy(F),B.forEach(l=>l.k=1)),S)u.set(x-f*(1.25+.1*V-.06*ke),r+.93-.06*C-.2*N+.13*V+.04*me,-.03-.1*C+Te),e.attitude(A.set(f,.03,0),wt,O);else{let l=t.style==="peek"?1.3:1.36;u.set(x+.1*t.leanA+Te+.05*Ne,t.rise+.02*ae+.06*t.leanY-.12*C-.13*N,-l-.2*C-.12*V-.1*ke),e.attitude(A.set(.16*t.leanA,1,t.style==="peek"?.16:.2),St,O)}let ge=$(t.since/rr),ye=D==="leave"?t.since:0,dt=3,Ze=.5,w=0;if(D==="leap")M.set(x-(S?f*2:.5),u.y-4.4,-3.1),p.set(ue(M.x,u.x,ge),ue(M.y,u.y,ar(ge))+(S?.7*fe(Ge*ge):0),ue(M.z,u.z,q(0,1,ge))),e.attitude(A.set(0,1,.5),L.set(0,-.5,1),y),P.copy(y).slerp(O,q(S?.5:.3,1,ge)),w=1,Ze=1-ge;else if(ye){let l=S?f:t.leanA>.05||Math.abs(t.leanA)<=.05&&x<0?1:-1,de=$(ye/1.15),ee=fe(Ge*$(ye/.2)),b=Math.max(0,ye-.14);p.copy(u),p.z+=(t.style==="hang"?.05:S?0:-.16)*ee-3.6*b-1.4*b*b,p.y+=2.3*b-9.2*b*b-.14*ee,p.x+=1.1*l*b,e.attitude(A.set(.5*l,-.12-.5*de,-1),L.set(0,-1,.1),y),P.copy(O).slerp(y,q(.08,.5,ye)),w=1,dt=2.7,Ze=1}else p.copy(u),P.copy(O);G.set(0,0,1).applyQuaternion(P),h.set(0,-1,0).applyQuaternion(P),R.set(1,0,0).applyQuaternion(P),e.place(p,P);let k=t.style==="peek";e.spine(S?{loin:-.14+.16*V-.05*N,chest:.24+.05*C+.12*V-.06*N,neck:.04-.2*C-.24*V+.3*ke+.12*N,sway:.1*Ne,blades:-.12+.2*N,breath:ae}:{loin:.08+.1*V,chest:(k?.08:-.05)+.06*V,neck:(k?.46:.5)-.4*C-.16*V+.22*ke+.1*N,sway:-.12*t.leanA+.12*Ne,blades:.35,breath:ae});let T=s-(t.swat??-9)<.62,I=T?(s-t.swat)*2.1:s-t.pat,J=Math.round((T?t.swat:t.pat)*7)%2?"foreR":"foreL";for(let l of B){o(l,t,x,t.rise,f);let de=B.find(Z=>Z!==l&&Z.fore===l.fore);ne||w?(l.to.copy(l.home),l.from.copy(l.home),l.k=1):l.k>=1&&l.to.distanceTo(l.home)>(de.k<1?.42:.24)&&(l.from.copy(l.to),l.to.copy(l.home),l.k=0),l.k=Math.min(1,l.k+m/nr),l.at.lerpVectors(l.from,l.to,q(0,1,l.k));let ee=fe(Ge*l.k);l.palm.y<-.5?l.at.y+=.2*ee:l.at.z-=.24*ee;let b=1;if(w)b=D==="leap"?q(l.fore?.72:.84,1,ge):1-q(l.fore?.02:.15,l.fore?.14:.3,ye),l.at.lerp(n(l,g,dt,Ze),1-b),l.toes.lerp(G,1-b),l.palm.lerp(h,1-b),l.fore?l.bend.lerp(g.copy(G).multiplyScalar(-.4).addScaledVector(h,.6).addScaledVector(R,.3*l.s),1-b):(l.bend.lerp(g.copy(G).addScaledVector(h,.4),1-b),l.heel.lerp(g.copy(G).multiplyScalar(-.9).addScaledVector(h,-.4),1-b));else if(l.key===J&&I<1.3&&D==="stay"&&(T||C<.3)){let Z=I/1.3,le=q(0,.18,Z)*q(1,.82,Z),Pe=Math.max(0,fe((Z-.2)*Ge*3.4))**2*le;T?l.at.addScaledVector(g.set((S?.5*f:.34*l.s)*(1-2*q(.3,.6,Z)),.62,S?0:-.34),le):S?l.at.addScaledVector(g.set(f*.28,.55-.42*Pe,0),le):k?l.at.addScaledVector(g.set(0,.34-.3*Pe,.16),le):l.at.addScaledVector(g.set(-.2*l.s,-.5-.12*Pe,-.36*(1-Pe)),le),l.curl=ue(l.curl,-.15,le)}e.reach(l.key,{paw:l.at,toes:l.toes,palm:l.palm,bend:l.bend,curl:l.curl,heel:l.fore?void 0:l.heel})}re=we(re,(t.target==="hand"?1:$(C*2.2))*(ye?0:1),m,9),_.copy(F),D==="bored"&&_.set(x+(x<0?5:-5),r+1,-5),S&&D!=="bored"&&_.lerp(A.set(p.x+f*6,r-1.2,3.4),.55);let K=$(N+.6*V+.5*me),Q=D==="stay"?q(.35,.75,fe(s*.8+1))*(1-K)+.8*be:0;_.lerp(v,Math.max(re,D==="bored"?0:.22+.5*Q+.26*Math.max(V,me))),(ye||D==="leap"&&ge<.6)&&_.copy(p).addScaledVector(G,9),E.lerp(_,1-Math.exp(-m*(re>.3||w?14:5))),e.look(E,w&&!S&&D==="leap"?A.set(0,1,-.4):A.set(0,1,.25),S?1.35:w?.8:1.75,.14*fe(s*.9)*(1-re)*(1-K)+.2*t.leanA*re+.3*me*fe(z*1.1+.5)+.46*be*(x<0?1:-1),w?-1:-.3);let te=e.bones.head;te.getWorldPosition(g),te.getWorldQuaternion(y).invert(),A.subVectors(_,g).normalize().applyQuaternion(y),d.x=we(d.x,$(A.x*1.1,-.75,.75),m,14),d.y=we(d.y,$((A.y+.05)*1.1,-.6,.45),m,14),(s>W||W>s+9)&&(W=s+.8+2.4*c(),Y[c()<.5?0:1]=.5),Y=Y.map(l=>we(l,0,m,9)),H=we(H,$(1.25*C+.35*t.push+1.5*V+.6*me-.3*be,0,1.45),m,12),e.ears(H,...Y),(s>U||U>s+9)&&(U=s+2+3*c(),j=1),j=Math.max(0,j-m*5),oe=we(oe,.06+.22*$(C)+(D==="bored"?.35:0)+.16*V+.26*me-.06*$(N+be)-.3*Math.min(0,d.y),m,12);let ce=.8+2.2*t.push+(D==="stay"?.4:0)+1.6*N-.9*V;return Ee=we(Ee,D==="stay"&&t.mood in Tt?sr(t,z):0,m,24),Ae=we(Ae,$(V+.7*me+.5*C),m,V>.3?9:1.6),se=we(se,ye?0:$(N+V+.7*be),m,6),S?e.tail(l=>l<.45?-.34:.2,l=>-f*(.22-.1*l),s,ce):w?e.tail(l=>.05+.08*l,()=>0,s,1):t.rise<1.05?e.tail(l=>.46-.4*l,()=>.09,s,ce):e.tail(l=>-.1+.27*l,()=>.1,s,ce),{frown:$(V+.5*me+.25*N),lids:Math.max(oe,fe(Ge*j)*(1-N)),gape:Ee,bristle:Ae,wide:se,glance:d}}return{update:i}}var Fe=(e=[0,0,0])=>new We(...e),Ue=e=>Fe(et[e]),kt=new Be,uo=new Be,Qe=Fe(),xt=Fe(),He=Fe();function fo(e,r,a){return Qe.copy(r).normalize(),He.copy(a).addScaledVector(Qe,-a.dot(Qe)).normalize(),xt.crossVectors(He,Qe),e.makeBasis(Qe,xt,He)}function rt(e,r,a,c,p){return fo(kt,r,a),fo(uo,c,p),e.setFromRotationMatrix(uo.multiply(kt.transpose()))}var cr={fore:{upper:"arm",lower:"fore",end:"hand",tip:"fingers"},hind:{upper:"thigh",lower:"shin",end:"foot",tip:"toes"}};function Mo(e){let{bones:r,root:a}=e,c=new Ie,p=new Ie,M=new Ie,u=Fe(),P=Fe(),O=Fe(),y=Fe(),G=Fe(),h=Fe(),R=Fe(),E=Fe(),_=Fe(),A=Fe(),g=Fe(),L={};for(let[d,o]of Object.entries(cr))for(let n of["L","R"]){let[i,t,x,f]=["upper","lower","end","tip"].map(v=>o[v]+n),s=Ue(t).sub(Ue(i)),m=Ue(x).sub(Ue(t)),F=Ue(f).sub(Ue(x));L[d+n]={u:i,l:t,e:x,t:f,d1:s,d2:m,d3:F,l1:s.length(),l2:m.length(),l3:F.length(),plane:s.clone().cross(m).normalize(),kind:d,s:n==="L"?-1:1}}function B(d,o){let n=r[d];n.parent.getWorldQuaternion(p).invert(),n.quaternion.copy(p.multiply(o)),n.updateMatrixWorld(!0)}function j(d,{paw:o,toes:n,palm:i,bend:t,curl:x=0,heel:f}){let s=L[d],m=a.getWorldScale(g).x;r[s.u].getWorldPosition(u),f?E.copy(f).normalize().multiplyScalar(s.l3*m).add(o).addScaledVector(i,-.1*m):E.copy(n).normalize().multiplyScalar(-s.l3*.85*m).add(o).addScaledVector(i,-.1*m);let F=s.l1*m,v=s.l2*m;y.subVectors(E,u);let S=$(y.length(),Math.abs(F-v)*1.05,(F+v)*.995);y.normalize();let C=(F*F-v*v+S*S)/(2*S),D=Math.sqrt(Math.max(0,F*F-C*C));G.copy(t).addScaledVector(y,-t.dot(y)).normalize(),O.copy(u).addScaledVector(y,C).addScaledVector(G,D),P.copy(u).addScaledVector(y,S),R.subVectors(O,u),h.copy(R).cross(g.subVectors(P,O)).normalize(),B(s.u,rt(c,s.d1,s.plane,R,h)),R.subVectors(P,O),B(s.l,rt(c,s.d2,s.plane,R,h)),f?(R.subVectors(g.copy(o).addScaledVector(i,-.1*m),P),A.crossVectors(n,i),B(s.e,rt(c,s.d3,g.set(1,0,0),R,A.negate())),B(s.t,rt(c,g.set(0,0,1),_.set(0,-1,0),n,i)),r[s.t].rotateX(x)):(g.set(0,-s.d3.z,s.d3.y).normalize(),B(s.e,rt(c,s.d3,g,n,i)),r[s.t].rotation.set(x,0,0),r[s.t].updateMatrixWorld(!0))}function U({hips:d=0,loin:o=0,chest:n=0,neck:i=0,sway:t=0,twist:x=0,blades:f=0,breath:s=0}){r.loin.rotation.set(o,t*.4,x*.4),r.chest.rotation.set(n,t*.6,x*.6),r.chest.scale.set(1+.02*s,1+.02*s,1),r.neck.rotation.set(i,t*.3,0);for(let m of["L","R"])r["blade"+m].rotation.x=-f;a.updateMatrixWorld(!0)}let Y=Ue("head").sub(Ue("neck")),W=Fe([0,.12,.45]),X=Fe(),oe=Fe(),H=Fe();function re(d,o,n=1.1,i=0,t=-1){r.head.position.copy(Y),r.head.updateWorldMatrix(!1,!1),r.neck.getWorldQuaternion(M),r.head.getWorldPosition(u),oe.set(0,0,1).applyQuaternion(M),X.subVectors(d,u).normalize(),X.y=Math.max(X.y,t),X.normalize();let x=oe.angleTo(X);x>n&&X.lerp(oe,1-n/x).normalize();let f=$(-X.dot(H.set(0,1,0).applyQuaternion(M)));r.head.position.addScaledVector(W,f),H.copy(o).applyAxisAngle(X,i),B("head",rt(c,g.set(0,0,1),_.set(0,1,0),X,H))}function Ee(d,o,n=0,i=1){for(let t=0;t<9;t++){let x=t/8,f=i*Math.sin(n*2.1-t*.55)*(.05+.14*x*x);r["tail"+t].rotation.set(d(x)-to[t],o(x)+f,0)}}function Ae(d,o=0,n=0){r.earL.rotation.set(-.35*d,.75*d+o,.75*d),r.earR.rotation.set(-.35*d,-.75*d-n,-.75*d)}function se(d,o,n=new Ie){return He.copy(d).normalize(),xt.copy(o).negate().addScaledVector(He,o.dot(He)).normalize(),Qe.crossVectors(xt,He),n.setFromRotationMatrix(kt.makeBasis(Qe,xt,He))}function xe(d,o){let n=a.scale.x;a.quaternion.copy(o),a.position.copy(Ue("hips")).multiplyScalar(-n).applyQuaternion(a.quaternion).add(d),a.updateMatrixWorld(!0)}return{reach:j,spine:U,look:re,tail:Ee,ears:Ae,attitude:se,place:xe,limbs:L,bones:r,index:it}}var Ct=shared[35];var nt=1/60,ir=30,lr=2.6,pr=.45,Ao=.075,Lt=.11;function yo({cols:e,rows:r,rest:a,loose:c,room:p,slack:M=()=>1,seam:u=()=>!1,stiff:P=.25,rounds:O=3},y){let G=e*r,h=Float32Array.from(a),R=Float32Array.from(a),E=new Uint8Array(G),_=new Uint8Array(G);for(let o=0;o<G;o++)E[o]=c[o]>0?1:0;let A=[],g=(o,n,i,t=1)=>{!E[o]&&!E[n]||A.push([o,n,Math.hypot(a[3*o]-a[3*n],a[3*o+1]-a[3*n+1],a[3*o+2]-a[3*n+2])*t,i])};for(let o=0;o<r;o++)for(let n=0;n<e;n++){let i=o*e+n,t=M(o);o+1<r&&g(i,i+e,1),n+1<e&&g(i,i+1,.9,t),n+1<e&&o+1<r&&(g(i,i+e+1,.28,t),g(i+1,i+e,.28,t)),n+2<e&&g(i,i+2,P*.6,t),o+2<r&&g(i,i+2*e,P)}for(let o=0;o<r;o++){let n=o*e;u(o)&&(g(n,n+e-1,1),g(n+1,n+e-2,P))}let L=Uint16Array.from(A,o=>3*o[0]),B=Uint16Array.from(A,o=>3*o[1]),j=Float32Array.from(A,o=>o[2]),U=Float32Array.from(A,o=>o[3]),Y=Float32Array.from(A,o=>E[o[0]]?E[o[1]]?.5:1:0),W=Float32Array.from(A,o=>E[o[1]]?E[o[0]]?.5:1:0),X=new Float32Array(G);for(let o=0,n=0;o<r;o++)for(let i=0;i<e;i++,n++)X[n]=re(a,i,o)*M(o);let oe=0,H=0;function re(o,n,i){let t=3*(i*e+pe(0,n-1)),x=3*(i*e+Re(e-1,n+1)),f=o[t]-o[x],s=o[t+1]-o[x+1],m=o[t+2]-o[x+2];return Math.sqrt(f*f+s*s+m*m)}function Ee(){for(let o=0;o<L.length;o++){let n=L[o],i=B[o],t=h[i]-h[n],x=h[i+1]-h[n+1],f=h[i+2]-h[n+2],s=Math.sqrt(t*t+x*x+f*f)+1e-9,m=(s-j[o])/s*U[o],F=m*Y[o],v=m*W[o];h[n]+=t*F,h[n+1]+=x*F,h[n+2]+=f*F,h[i]-=t*v,h[i+1]-=x*v,h[i+2]-=f*v}}function Ae(){for(let o=0,n=0;o<G;o++,n+=3){if(!E[o]){h[n]=a[n],h[n+1]=a[n+1],h[n+2]=a[n+2];continue}let i=h[n]-a[n],t=h[n+1]-a[n+1],x=h[n+2]-a[n+2],f=i*i+t*t+x*x,s=c[o];if(f>s*s){let m=s/Math.sqrt(f);h[n]=a[n]+i*m,h[n+1]=a[n+1]+t*m,h[n+2]=a[n+2]+x*m}}}function se(){for(let o=0,n=0;o<G;o++,n+=3)E[o]&&y.push(h,n,p[o])>0&&(_[o]=1)}function xe(o,n,i,t){oe=Re(oe+o,2.5*nt);let x=Math.floor(oe/nt+.02);if(x<1)return i&&d(i),!1;oe=pe(0,oe-x*nt),i&&d(i);let f=1-lr*nt,s=ir*nt*nt;for(let m=0;m<x;m++){for(let F=0,v=0;F<G;F++,v+=3){if(!E[F])continue;let S=_[F]?pr:f,C=(h[v]-R[v])*S,D=(h[v+1]-R[v+1])*S,ne=(h[v+2]-R[v+2])*S,ae=C*C+D*D+ne*ne;if(ae>Lt*Lt){let z=Lt/Math.sqrt(ae);C*=z,D*=z,ne*=z}R[v]=h[v],R[v+1]=h[v+1],R[v+2]=h[v+2],h[v]+=C+n[0]*s,h[v+1]+=D+n[1]*s,h[v+2]+=ne+n[2]*s,_[F]=0}for(let F=0;F<O;F++)Ee(),F>0&&t?.(h),Ae(),se()}H=0;for(let m=0;m<3*G;m++)H=pe(H,ie(h[m]-R[m]));return!0}function d(o){for(let n=0,i=0;n<G;n++,i+=3){if(!E[n])continue;let t=h[i],x=h[i+1],f=h[i+2],s=o[0]*t+o[1]*x+o[2]*f+o[3]-t,m=o[4]*t+o[5]*x+o[6]*f+o[7]-x,F=o[8]*t+o[9]*x+o[10]*f+o[11]-f,v=Math.sqrt(s*s+m*m+F*F),S=_[n]?.35:1;v*S>Ao&&(S=Ao/v),s*=S,m*=S,F*=S,h[i]+=s,h[i+1]+=m,h[i+2]+=F,R[i]+=s,R[i+1]+=m,R[i+2]+=F}}return{cols:e,rows:r,at:h,rest:a,free:E,touching:_,threads:L.length,update:xe,get speed(){return H},reset(){h.set(a),R.set(a),oe=0},gathers(o,n,i){for(let t=0;t<r;t++)for(let x=0;x<e;x++){let f=t*e+x;o[f*n+i]=$((1-re(h,x,t)/X[f])*3)}},astray:()=>h.reduce((o,n,i)=>pe(o,ie(n-a[i])),0)}}var Rt=(...e)=>r=>{let a=1;for(;a<e.length-1&&e[a][0]<r;)a++;let[c,p]=e[a-1],[M,u]=e[a];return ue(p,u,q(c,M,r))},Fo={jacket:{cols:15,rows:9,wide:Rt([0,Ge],[.1,2.3],[.2,1.72],[.36,1.82],[.56,Ge],[1,Ge]),back:e=>ue(.445,-.74,e),edge:Rt([0,.385],[.2,.31],[.36,.16],[.56,0],[1,-.26]),room:()=>.024,loose:(e,r)=>r===0?0:ue(.03,.085,r)*(r>.3?1-.75*q(.6,.95,ie(e)):1),slack:e=>1+.03*e,stiff:.3,sewn:.56,pleats:{deep:.016,many:13,puckers:1}},cape:{cols:15,rows:10,wide:Rt([0,2.95],[.09,2.2],[.2,1.62],[.5,1.68],[1,1.78]),back:e=>ue(.45,-.93,e),edge:Rt([0,.395],[.2,.25],[1,-.5]),hang:1.38,flare:.07,room:()=>.026,loose:(e,r)=>r===0?0:.02+.34*q(0,1,r)*(.75+.25*ie(e)),slack:e=>1+.1*q(.15,1,e),stiff:.16,pleats:{deep:.085,many:8,puckers:0}}},hr=.43;function $e(e,r,a,c,p=[0,0,0]){let M=e.wide(c),u=ie(a)*M,P=Math.sign(a)||1,O=Re(1,ie(a)*(M/Ge)*1.15),y=ue(e.back(c),e.edge(c),q(0,1,Re(1,ie(a)**1.25)*(.35+.65*pe(O,ie(a))))),G=e.hang?Re(u,e.hang):u,h=r.radius(y,G)+e.room(a,c)+(e.flare??0)*c*c,R=fe(G)*h,E=r.centre(y)+je(G)*h;if(u>G&&c>.02){let _=q(.05,.25,c),A=(u-G)*h,g=r.radius(y,u)+e.room(a,c),L=fe(u)*g,B=r.centre(y)+je(u)*g;R=ue(L,R+.1*A,_),E=ue(B,E-A,_)}else if(u>G){let _=r.radius(y,u)+e.room(a,c);R=fe(u)*_,E=r.centre(y)+je(u)*_}return p[0]=P*R,p[1]=E,p[2]=y,p}var Go=(e,r,a,c)=>[.5-r*e.wide(a)*hr/1.9,(.05+e.back(0)-c)/1.55];function Ro(e,r){let{cols:a,rows:c}=e,p=new Float32Array(a*c*3),M=new Float32Array(a*c),u=new Float32Array(a*c),P=[0,0,0];for(let O=0;O<c;O++)for(let y=0;y<a;y++){let G=2*y/(a-1)-1,h=O/(c-1),R=O*a+y;p.set($e(e,r,G,h,P),3*R),M[R]=e.loose(G,h),u[R]=e.room(G,h)}return{cols:a,rows:c,rest:p,loose:M,room:u,slack:O=>e.slack(O/(c-1)),seam:O=>O/(c-1)>=(e.sewn??2),stiff:e.stiff}}function Eo(e,r,a){let c=0;for(let p=0;p<=40;p++){let M=p/40,u=e.wide(M);if(a>u)continue;let P=a/u,O=Re(1,P*(u/Ge)*1.15),y=ue(e.back(M),e.edge(M),q(0,1,Re(1,P**1.25)*(.35+.65*pe(O,P))));ie(y-r)<.025&&(c=pe(c,$((u-a)*6)*(M>.96||M<.015?.3:1)))}return c}var Le=shared[36];var Xe=shared[37];var _e={silk:0,fur:1,gold:2,ribbon:3};function*go(e,r,a,c){let p=[],M=[],u=[],P=[],O=[],y=[],G=()=>p.length/3;function h(d,o,n,i,t,x,f,s,m,F,v=0,S=0,C=0){return p.push(d,o,n),M.push(i,t,x),u.push(f,s,m),P.push(S,C),O.push(F.r,F.g,F.b,v),G()-1}let R=Le(16777215),E=[0,0,0],_=[0,0,0],A=c?44:60,g=c?30:40;for(let d=0;d<=g;d++){d%10===9&&(yield);for(let o=0;o<=A;o++){let n=2*o/A-1,i=d/g,t=h(n,i,_e.silk,0,0,0,0,0,1,R,0,...Go(e,n,i,$e(e,r,n,i,E)[2]));o&&d&&y.push(t-A-2,t-A-1,t-1,t-1,t-A-1,t)}}function L(d,o,n){let i=[],t=0;for(let x=0;x<=n;x++){let f=x/n,s=ue(d[0],o[0],f),m=ue(d[1],o[1],f);$e(e,r,s,m,E),x&&(t+=Math.hypot(E[0]-_[0],E[1]-_[1],E[2]-_[2])),_[0]=E[0],_[1]=E[1],_[2]=E[2],i.push({u:s,w:m,s:t})}return i}let B={collar:[[-1,0],[1,0]],hem:[[1,1],[-1,1]],right:[[1,0],[1,1]],left:[[-1,1],[-1,0]]},j={collar:[0,-1],hem:[0,1],right:[1,0],left:[-1,0]};function U(d){let o=(s,m,F,v)=>{$e(e,r,s,m,_);for(let S=.004;;S+=.004)if($e(e,r,s+F*S,m+v*S,E),S>.3||Math.hypot(E[0]-_[0],E[1]-_[1],E[2]-_[2])>d)return S},n=1-o(1,1,-1,0),i=1-o(n,1,0,-1),t=Math.SQRT1_2,x=[],f=[];for(let s=0;s/g<i-.005;s++)x.push({u:1-o(1,s/g,-1,0),w:s/g,x:1,y:0});x.push({u:n,w:i,x:t,y:t});for(let s=A;s>=0;s--){let m=2*s/A-1;ie(m)<n-.005&&f.push({u:m,w:1-o(m,1,0,-1),x:0,y:1})}return[...x,...f,...x.reverse().map(s=>({...s,u:-s.u,x:-s.x}))]}function Y(d,{r:o,flat:n=1,out:i=0,up:t=0,wave:x=0,pitch:f=.07,sides:s=6,kind:m,color:F,inside:v=0}){let S;if(v)S=U(v);else{let[C,D]=j[d],ne=L(...B[d],8),ae=Math.ceil(ne.at(-1).s/(x?f:.07)*(x?8:1));S=L(...B[d],ae).map(z=>({...z,x:C,y:D}))}S.forEach(({u:C,w:D,s:ne,x:ae,y:z},N)=>{let V=i+(x&&x*fe(ne/f*tt));for(let me=0;me<s;me++){let be=me/s*tt,Te=je(be),ke=fe(be),Ne=h(C,D,m,ae*(V+Te*o),z*(V+Te*o),t+ke*o*n,ae*Te,z*Te,ke,F);if(N){let ge=(me+1)%s,ye=Ne-me;y.push(ye-s+me,ye+me,ye-s+ge,ye-s+ge,ye+me,ye+ge)}}})}let W=Gt(a.seed);function X(d,o,n,i){Y(d,{r:o*.72,out:o*.1,up:o*.35,kind:_e.fur,color:i.clone().multiplyScalar(.8)});let[t,x]=j[d],f=L(...B[d],120),s=f.at(-1).s,m=Math.round(s*n*(c?.6:1));for(let F=0;F<m;F++){let v=f[Math.floor(W()*120.99)],S=ue(-1,1,W()),C=W()*tt,D=je(C),ne=fe(C),ae=o*(.55+.15*W()),z=o*(.5+.75*W()),N=Xe(D+.5*(W()-.5),ne+.5*(W()-.5),S*.9).normalize(),V=Xe(-ne*.4,D*.4,1).normalize().multiplyScalar((c?.0058:.0042)*(.7+.8*W())),me=i.clone().multiplyScalar(.82+.25*W()),be=(ke,Ne,ge,ye)=>h(v.u,v.w,_e.fur,t*(o*.1+ke)+ie(x)*ge,x*(o*.1+ke)+ie(t)*ge,o*.35+Ne,t*D,x*D,ne,me,ye),Te=be(D*ae+V.x,ne*ae+V.y,V.z,0);be(D*ae-V.x,ne*ae-V.y,-V.z,0),be(D*ae+N.x*z,ne*ae+N.y*z,N.z*z,1),y.push(Te,Te+1,Te+2)}}let oe=(d,o)=>{let i=(m,F,v)=>($e(e,r,...m,E),$e(e,r,...F,_),Math.hypot(E[0]-_[0],E[1]-_[1],E[2]-_[2])/v),t=pe(-1,d-.02),x=Re(1,d+.02),f=pe(0,o-.02),s=Re(1,o+.02);return[i([t,o],[x,o],x-t),i([d,f],[d,s],s-f)]};function H(d,[o,n],i,t,x=!1){let f=d.attributes.position,s=d.attributes.normal,m=G(),[F,v]=x?oe(o,n):[1,1];for(let C=0;C<f.count;C++){let D=f.getX(C),ne=f.getY(C);x?h(o+D/F,n+ne/v,i,0,0,f.getZ(C),s.getX(C),s.getY(C),s.getZ(C),t):h(o,n,i,D,ne,f.getZ(C),s.getX(C),s.getY(C),s.getZ(C),t)}let S=d.index;for(let C=0;C<S.count;C++)y.push(m+S.getX(C))}let re=(d,o,n=40,i=!1)=>new Kt(new vt(d.map(t=>Xe(...t)),i),n,o,5,i);function Ee(d,o,n,i){for(let t of[-1,1])H(re([[.01,0,.008],[.045,.004,.006],[.075,.032,.006],[.06,.05,.008],[.042,.026,.012],[.07,0,.012],[.115,.012,.006],[.13,0,.006],[.115,-.012,.006],[.07,0,.007],[.042,-.026,.012],[.06,-.05,.008],[.075,-.032,.006],[.045,-.004,.01],[.01,0,.012]].map(([f,s,m])=>[t*f*n,s*n,m+.004]),.0068*n,64).rotateZ(o),d,_e.gold,i,!0);H(new At(.0175*n,10,8).translate(0,0,.02),d,_e.gold,i)}function Ae(d,o,n){let i=(t,x)=>{let f=new vt(t.map(S=>Xe(...S))),s=18,m=[],F=[];for(let S=0;S<=s;S++){let C=S/s,D=f.getPointAt(C),ne=f.getTangentAt(C),ae=Xe(-ne.y,ne.x,1e-4).normalize(),z=x(C);for(let N of[-1,-.5,0,.5,1])m.push(D.x+ae.x*z*N,D.y+ae.y*z*N,D.z+.012*(1-ie(N))*(z/.04));if(S)for(let N=0;N<4;N++){let V=S*5+N;F.push(V-5,V,V-4,V-4,V,V+1)}}let v=new Ye;return v.setAttribute("position",new Ce(m,3)),v.setIndex(F),v.computeVertexNormals(),v.scale(o,o,o)};for(let t of[-1,1])H(i([[0,0,.03],[t*.05,-.018,.055],[t*.115,-.03,.085],[t*.155,-.012,.075]],x=>.014+.042*x**.8),d,_e.ribbon,n),H(i([[t*.155,-.012,.075],[t*.11,.004,.035],[t*.05,.004,.022],[0,0,.026]],x=>.056-.04*x),d,_e.ribbon,n),H(i([[0,0,.026],[t*.035,.05,.03],[t*.06,.105,.02],[t*.095,.16,.022]],x=>.014+.018*x),d,_e.ribbon,n);H(new At(.025*o,10,8).scale(1,1.15,.8).translate(0,0,.045*o),d,_e.ribbon,n)}function se(d,o,n,i,t){H(new At(.034*o,14,10).translate(n,i,.03),d,_e.gold,t),H(new Xt(.034*o,.005*o,5,18).translate(n,i,.03),d,_e.gold,t)}yield,yield*a.trim({cord:Y,fluff:X,frog:Ee,bow:Ae,bell:se,attach:H,KIND:_e}),yield;let xe=new Ye;return xe.setAttribute("position",new Ce(p,3)),xe.setAttribute("off",new Ce(M,3)),xe.setAttribute("normal",new Ce(u,3)),xe.setAttribute("uv",new Ce(P,2)),xe.setAttribute("tint",new Ce(O,4)),xe.setIndex(y),xe.boundingSphere=new Mt(Xe(0,.5,0),2),xe}var at=Le(14855228),Po={jacket:{seed:31,silk:Le(10685718),second:Le(13640746),lining:Le(9317148),*trim({cord:e,fluff:r,frog:a}){let c=Le(16774890);r("collar",.046,1700,c),yield,r("hem",.034,1e3,c),yield;for(let p of["left","right"])e(p,{r:.011,kind:_e.gold,color:at});for(let[p,M,u]of[[.34,.1,.5],[.33,.24,.35]]){yield;for(let P of[-1,1])a([P*p,M],P*u,1,at)}}},cape:{seed:47,silk:Le(12850207),second:Le(16761540),lining:Le(15250526),*trim({cord:e,bow:r,bell:a}){for(let c of["hem","left","right"])e(c,{r:.0105,flat:.8,out:.004,wave:.0125,pitch:.052,kind:_e.gold,color:at}),yield;e("around",{r:.007,flat:.8,inside:.03,up:.004,sides:5,kind:_e.gold,color:at}),e("collar",{r:.02,flat:.8,up:.006,sides:8,kind:_e.ribbon,color:Le(10882071)}),e("collar",{r:.008,out:.02,up:.012,sides:5,kind:_e.gold,color:at}),r([0,.05],1.15,Le(13637411));for(let c of[-1,1])a([c,.015],1,c*.01,.02,at)}}};var _o=shared[38],Oo=shared[39];var vo=shared[40],bo=shared[41];var ve=-1.1,De=1.7,Oe=69,he=33,mt=De/(Oe-1),To=2.2;function wo(e){for(;;){let{done:r,value:a}=e.next();if(r)return a}}function*Bt(e){let c=new Float32Array(25545),p=new Float32Array(Oe*he),M=new Float32Array(Oe),u=64/2,P=A=>c[3*A],O=A=>c[3*A+1],y=A=>c[3*A+2];for(let A=0,g=0;A<=130;A++){A%33===32&&(yield);let L=vo(A/130,e);for(let B=0;B<=64;B++){let j=(B/64-.5)*tt,{x:U,y:Y,z:W}=bo(L,fe(j),je(j),e);c[g++]=U,c[g++]=Y,c[g++]=W}}yield;let G=(A,g)=>{let L=A*65,B=O(L+u),j=O(L),U=(B+j)/2;g.c=U;let Y=0;for(let W=0;W<he;W++){let X=W/(he-1)*Ge,oe=se=>Math.atan2(ie(P(L+u+se)),O(L+u+se)-U),H=se=>Math.hypot(P(L+u+se),O(L+u+se)-U);for(;Y<u-1&&oe(Y+1)<X;)Y++;let re=oe(Y),Ee=Y+1===u?Ge:oe(Y+1),Ae=$((X-re)/pe(1e-6,Ee-re));g[W]=H(Y)+(H(Y+1)-H(Y))*Ae}return g},h=0,R=G(0,{}),E=G(1,{});for(let A=0;A<Oe;A++){let g=ve+A*mt;for(;h<129&&y((h+1)*65)<g;)h++,R=E,E=G(h+1,{});let L=y(h*65),B=y((h+1)*65),j=$((g-L)/pe(1e-6,B-L));M[A]=R.c+(E.c-R.c)*j;for(let U=0;U<he;U++)p[A*he+U]=R[U]+(E[U]-R[U])*j}let _={far:p,middle:M};return _.centre=A=>{let g=$((A-ve)/mt,0,Oe-1.001),L=g|0;return M[L]+(M[L+1]-M[L])*(g-L)},_.radius=(A,g)=>{let L=$((A-ve)/mt,0,Oe-1.001),B=Re(Ge,ie(g))/Ge*(he-1.001),j=L|0,U=B|0,Y=L-j,W=B-U,X=j*he+U;return(p[X]*(1-W)+p[X+1]*W)*(1-Y)+(p[X+he]*(1-W)+p[X+he+1]*W)*Y},_.push=(A,g,L)=>{let B=A[g+2],j=(B-ve)/mt;if(j<0||j>=Oe-1)return 0;let U=j|0,Y=j-U,W=A[g],X=A[g+1]-M[U]-(M[U+1]-M[U])*Y,oe=Math.sqrt(W*W+X*X);if(oe>.62)return 0;let H=Math.atan2(ie(W),X)/Ge*(he-1.001),re=H|0,Ee=H-re,Ae=U*he+re,se=p[Ae]+(p[Ae+1]-p[Ae])*Ee,xe=p[Ae+he]+(p[Ae+he+1]-p[Ae+he])*Ee,d=se+(xe-se)*Y+L-oe;if(d<=0)return 0;let o=$((xe-se)/mt,-To,To),n=d/(1+o*o),i=n/pe(oe,1e-4);return A[g]+=W*i,A[g+1]+=X*i,A[g+2]-=n*o,d},_}var Se=e=>e.toFixed(4),xr=.014,mr=.015,dr=.6,So=({deep:e,many:r,puckers:a})=>`
vec3 foldsAt(vec2 q,float gathered){
float side=smoothstep(.05,.6,abs(q.x)),
open=${Se(e)}*${a?"max(1.-smoothstep(.0,.3,q.y),smoothstep(.62,1.,q.y))*smoothstep(0.,.03,q.y)":"pow(clamp(q.y,0.,1.),1.3)*mix(.42,1.,side)"},
turn=q.x*${Se(r*Math.PI)}+1.1*sin(q.x*5.+1.)+.5*sin(q.y*3.+q.x*7.),
fine=.011*gathered*smoothstep(.04,.3,q.y),
run=q.x*46.+4.*sin(q.y*7.+q.x*3.);
open*=.72+.28*sin(q.x*13.+2.);
float ridge=.5+.5*cos(turn);
return vec3(open*pow(ridge,1.5)+fine*sin(run),
-open*.75*sqrt(ridge)*sin(turn)*(${Se(r*Math.PI)}+5.5*cos(q.x*5.+1.)+3.5*cos(q.y*3.+q.x*7.))+fine*cos(run)*(46.+12.*cos(q.y*7.+q.x*3.)),
(1.-smoothstep(0.,.6,ridge))*min(1.,open*${Se(1.6/e)})+30.*max(0.,-fine*sin(run)));
}`;function ko(e,r,a,c,p){return new Je({uniforms:{...e,...r},side:ut,defines:{CLOTH:1,FLAT:Se(xr),THIN:Se(mr),SLIM:Se(dr),COLS:a,ROWS:c,DEEPEST:p.puckers?".7":".4"},vertexShader:Oo+So(p)+`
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
return textureLod(skinMap,vec2((angle/3.14159265*${Se(he-1)}+.5)/${Se(he)},(clamp((z-(${Se(ve)}))/${Se(De)},0.,1.)*${Se(Oe-1)}+.5)/${Se(Oe)}),0.).rg;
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
}`,fragmentShader:So(p)+`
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
}`})}var ur={dafa:"jacket",mimi:"cape"},fr=1.2,Mr=2.1,Co=.28,Lo=.35,zt=4,Ke=24,Ar=.001,Bo=.008,Dt=20,Nt=4;function yr(e,r){let a=0;for(let c=0;c<e.length;c++)a=pe(a,ie(e[c]-r[c]));return a}var zo=e=>Object.fromEntries(Object.entries(e).map(([r,a])=>{let c=new yt(a);return c.flipY=!1,c.anisotropy=4,c.needsUpdate=!0,[r,c]}));function*Fr(e,r){let a=new Uint16Array(Oe*he*4),c=Ut.toHalfFloat;for(let M=0;M<Oe;M++){M%12===11&&(yield);for(let u=0;u<he;u++){let P=4*(M*he+u);a[P]=c(r.far[M*he+u]),a[P+1]=c(r.middle[M]),a[P+2]=c(Eo(e,ve+De*M/(Oe-1),Math.PI*u/(he-1))),a[P+3]=c(1)}}let p=new jt(a,he,Oe,Ht,Wt);return p.minFilter=p.magFilter=qt,p.needsUpdate=!0,p}function*Do(e,r,a,c=null){let p=ur[e.id],M=Fo[p],u=Po[p],P=yield*Bt(e.asset);yield;let O=yield*Fr(M,P);yield;let y=yield*go(M,P,u,a);yield;let G=Ro(M,P);yield;let h=yo({...G,rounds:a?2:3},P);yield;let{cols:R,rows:E,at:_}=h,A=new Float32Array(R*E*4),g=r[p],L=e.coat.uniforms,B={cloth:{value:A},print:{value:g},texel:{value:new Zt(1.3/(g.image?.width??1024),1.3/(g.image?.height??836))},silk:{value:u.silk},second:{value:u.second},lining:{value:u.lining},shown:{value:1}};L.skinMap.value=O;let j=new ft(y,ko(L,B,R,E,M.pleats));j.name="New year "+p,j.castShadow=j.receiveShadow=!1,j.frustumCulled=!1,e.root.add(j);let U=new Be,Y=new Be,W=new Be,X=new Float32Array(12),oe=[0,-1,0],H=[0,1,0],re=Array.from({length:E},()=>({x:0,y:0,z:0})),Ee=[-.62,0,.62],Ae=[-1.15,-.6,-.05,.5],se=new Float32Array(12),xe=Float32Array.from({length:R*E},(w,k)=>{let[T,I,J]=h.rest.subarray(3*k,3*k+3),K=I-P.centre(J);return q(.05,.14,Math.hypot(T,K)-P.radius(J,Math.atan2(ie(T),K)))}),d=Array.from({length:zt},()=>new We),o=new Float32Array(56),n=new Float32Array(56),i=!0,t=0,x=0,f=!0,s=!1,m=!1,F=!1,v=!1,S=0,C=0,D=new Be,ne=new Be,ae={x:0,y:0,z:0},z=new Float32Array(3*(Ke+1)),N=[0,0,0],V=null,me=null;function be(w){let k=D.elements;for(let T=R;T<R*E;T++){let I=3*T,J=re[T/R|0],K=w[I]+J.x,Q=w[I+1]+J.y,te=w[I+2]+J.z,ce=k[2]*K+k[6]*Q+k[10]*te+k[14];if(ce<ve||ce>ve+De)continue;let l=k[0]*K+k[4]*Q+k[8]*te+k[12],de=k[1]*K+k[5]*Q+k[9]*te+k[13];if(l*l+(de-.4)**2>.45)continue;let ee=(ce-ve)/De*Ke,b=Re(Ke-1,ee|0),Z=ee-b,le=3*b;N[0]=l-z[le]-(z[le+3]-z[le])*Z,N[1]=de-z[le+1]-(z[le+4]-z[le+1])*Z,N[2]=ce-z[le+2]-(z[le+5]-z[le+2])*Z;let[Pe,st,ze]=N;if(!(V.push(N,0,C)>0))continue;let Et=1-S*(v?1:1-xe[T]),gt=(N[0]-Pe)*Et,Pt=(N[1]-st)*Et,_t=(N[2]-ze)*Et;w[I]+=k[0]*gt+k[1]*Pt+k[2]*_t,w[I+1]+=k[4]*gt+k[5]*Pt+k[6]*_t,w[I+2]+=k[8]*gt+k[9]*Pt+k[10]*_t}}function Te(){let w=D.elements,k=c.coat.uniforms.mateOn.value;for(let T=0;T<R*E;T++){let I=3*T,J=re[T/R|0],K=_[I]+J.x,Q=_[I+1]+J.y,te=_[I+2]+J.z;N[2]=w[2]*K+w[6]*Q+w[10]*te+w[14];let ce=$((N[2]-ve)/De)*Ke,l=Re(Ke-1,ce|0),de=ce-l,ee=3*l;N[0]=w[0]*K+w[4]*Q+w[8]*te+w[12]-z[ee]-(z[ee+3]-z[ee])*de,N[1]=w[1]*K+w[5]*Q+w[9]*te+w[13]-z[ee+1]-(z[ee+4]-z[ee+1])*de,N[2]-=z[ee+2]+(z[ee+5]-z[ee+2])*de;let[b,,Z]=N,le=Z-$(Z,ve,ve+De),Pe=N[1]-V.centre(Z),st=Math.hypot(pe(0,Math.hypot(b,Pe)-V.radius(Z,Math.atan2(ie(b),Pe))),le),ze=k*q(Co,Co-.12,st);ze>0&&(A[4*T+3]=ze>.02?-ze:0)}}function ke(){let w=L.mateOn.value;for(let k of me){let T=ne.copy(k.matrixWorld).invert().multiply(U).elements,I=k.name==="Ear R"?1:-1;for(let J=0;J<R*E;J++){let K=3*J,Q=re[J/R|0],te=_[K]+Q.x,ce=_[K+1]+Q.y,l=_[K+2]+Q.z,de=Math.hypot(pe(0,Math.hypot(T[0]*te+T[4]*ce+T[8]*l+T[12]-.061*I,T[1]*te+T[5]*ce+T[9]*l+T[13]-.062)-.14),T[2]*te+T[6]*ce+T[10]*l+T[14]+.02),ee=w*q(Lo,Lo-.1,de);ee>.02&&(A[4*J+3]=Re(A[4*J+3],-ee))}}}function Ne(w){for(let k=(E-3)*R;k<E*R;k++){let T=3*k,I=re[k/R|0],J=w[T]+I.x,K=w[T+1]+I.y,Q=w[T+2]+I.z,te=-9;for(let ce=1;ce<zt;ce++){let l=d[ce-1],de=d[ce];if(Q>l.z+.04||Q<de.z-.04)continue;let ee=$((l.z-Q)/pe(.001,l.z-de.z));te=pe(te,l.y+(de.y-l.y)*ee-pe(0,ie(J-l.x-(de.x-l.x)*ee)-.1))}te+.08>K&&(w[T+1]+=te+.08-K)}}function ge(w){if(F&&be(w),m&&Ne(w),!s)return;let k=U.elements;for(let T=2*R;T<R*E;T++){let I=3*T,J=re[T/R|0],K=w[I]+J.x,Q=w[I+1]+J.y,te=w[I+2]+J.z,ce=k[1]*K+k[5]*Q+k[9]*te+k[13],l=$((K+.62)/.62,0,1.999),de=$((te+1.15)/.55,0,2.999),ee=l|0,b=de|0,Z=l-ee,le=de-b,Pe=b*3+ee,st=(se[Pe]*(1-Z)+se[Pe+1]*Z)*(1-le)+(se[Pe+3]*(1-Z)+se[Pe+4]*Z)*le,ze=(st+.03-ce)*(1-L.restOn.value*(1-xe[T]));ze<=0||(w[I]+=H[0]*ze,w[I+1]+=H[1]*ze,w[I+2]+=H[2]*ze)}}function ye(w){let k=F?c:e;n.set(w),n.set(F?c.root.matrixWorld.elements:w,16);for(let T=0;T<4;T++){let I=e.coat.bend[T],J=k.coat.bend[T];for(let[K,Q]of[[32,I],[44,J]])n[K+3*T]=Q.x,n[K+3*T+1]=Q.y,n[K+3*T+2]=Q.z}}function dt(w,k,T){let{body:I}=k,J=i&&I.level!=="tub"&&k.sim?.bath?.agent!==k&&!(k.wash?.wet>.25);if(B.shown.value=we(B.shown.value,J?1:0,w,5),J&&B.shown.value>.997&&(B.shown.value=1),!J&&B.shown.value<.01&&(B.shown.value=0),j.visible=B.shown.value>0,k.dressed=B.shown.value,L.worn.value=B.shown.value>.8?1:0,!j.visible)return void(f=!0);let{root:K}=e;U.compose(K.position,K.quaternion,K.scale),W.copy(U).invert();let Q=U.elements,te=1/K.scale.y;H[0]=Q[1]*te*te,H[1]=Q[5]*te*te,H[2]=Q[9]*te*te;for(let b=0;b<3;b++)oe[b]=-H[b];F=!T.bare&&!!c?.node.visible&&c.root.position.distanceTo(K.position)<Mr,ye(Q);let ce=f?1:yr(n,o);if(t>=Dt&&ce<Bo&&x<Nt)return x++,Ze(1/(Nt+1-x));o.set(n),Y.premultiply(W);let l=Y.elements;(f||Math.hypot(l[12],l[13],l[14])>fr)&&(h.reset(),f=!1,Y.identity());for(let b=0;b<3;b++)for(let Z=0;Z<4;Z++)X[b*4+Z]=l[Z*4+b];for(let b=0;b<E;b++)Ct(e.coat.bend,h.rest[3*(b*R+(R>>1))+2],re[b]);s=I.hop<1.2;let de=I.grip&&I.aboard?"bed":I.level;if(s)for(let b=0;b<4;b++)for(let Z=0;Z<3;Z++){let le=Q[0]*Ee[Z]+Q[8]*Ae[b]+Q[12],Pe=Q[2]*Ee[Z]+Q[10]*Ae[b]+Q[14];se[b*3+Z]=de==="bed"?T.hammock.beyond(le,Pe):T.height(le,Pe,de)}if(F){V??=c.clothes?.skin??wo(Bt(c.asset)),C=c.clothes?.worn?.065:.03,me??=["Ear L","Ear R"].map(b=>c.root.getObjectByName(b)),S=pe(L.mateOn.value,c.coat.uniforms.mateOn.value),v=c.coat.uniforms.mateOn.value>L.mateOn.value,D.copy(c.root.matrixWorld).invert().multiply(U);for(let b=0;b<=Ke;b++)Ct(c.coat.bend,ve+De*b/Ke,ae),z[3*b]=ae.x,z[3*b+1]=ae.y,z[3*b+2]=ae.z}m=!1;for(let b=0;b<zt&&e.tail;b++)d[b].copy(e.tail.points[b]).applyMatrix4(W),m||=b>0&&d[b].z>-1.3&&d[b].y>.5;let ee=t>=Dt;h.update(ee?1/60:w,oe,X,ge)&&(t=ce<Bo&&h.speed<(ee?4:1)*Ar?t+1:0),x=0,Y.copy(U),Ze(t>=Dt?1/(Nt+1):1),h.gathers(A,4,3),F&&v?Te():F&&S&&ke()}function Ze(w){for(let k=0,T=0,I=0;k<R*E;k++,T+=3,I+=4)A[I]+=(_[T]-A[I])*w,A[I+1]+=(_[T+1]-A[I+1])*w,A[I+2]+=(_[T+2]-A[I+2])*w}return{name:p,mesh:j,cloth:h,skin:P,update:dt,get worn(){return i},wear(w,k=!1){i=w,k&&(B.shown.value=w?1:0)}}}return Wo(Gr);})();
return later