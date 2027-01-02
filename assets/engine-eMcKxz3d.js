const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/solid-C0BRstQX.js","assets/engine-BJcvx7aI.js","assets/point-codec-CngAo9OG.js"])))=>i.map(i=>d[i]);
import{_ as Te}from"./index-VowNqh-B.js";import{M as xe}from"./point-codec-CngAo9OG.js";const ze=`#version 300 es
precision highp float;
precision highp int;
layout(location=0) in uvec4 sampleData;
uniform vec3 eye, rightAxis, upAxis;
uniform vec2 scaleXY, center;
uniform vec3 touchLight;
uniform float distanceToCar, radius, time, lamp, cloud, spread, ground;
uniform int pass;
out vec4 color;
uint hash(uint x) {
 x ^= x >> 16u; x *= 0x7feb352du; x ^= x >> 15u;
 x *= 0x846ca68bu; return x ^ (x >> 16u);
}
void main(){
 uvec4 b=sampleData;
 vec3 p=(vec3(b.xyz & uvec3(32767,16383,32767))-vec3(16384,8192,16384))/vec3(30000,15000,30000);
 uint id=(b.x>>15u)|((b.y>>14u)<<1u)|((b.z>>15u)<<3u);
 uint h=hash(uint(gl_VertexID)+1279u);
 vec3 seed=vec3(h&1023u,(h>>10u)&1023u,(h>>20u)&1023u)/1023.;
 float height=p.y+ground;
 float back=smoothstep(-.23,.45,p.x+height*.27);
 bool fleck=seed.y<(.017+back*.101)*spread;
 float weight=1.;
 if(pass==2){
  p.y-=2.*height+.003;
  weight=.19*exp(-height*14.);
  p.x+=height*(seed.x-.5)*.28;
  p.z+=height*(seed.z-.5)*.18;
 }else if(fleck){
  float flight=fract(seed.z+time*(.054+.078*seed.x));
  float d=flight*(.26+.74*flight)*(.075+back*.55);
  float bend=sin(seed.x*17.+d*7.+time*.29);
  p+=vec3(.82*d, (.216+.34*bend)*d,-.25*d);
  p+=vec3(seed.z-.5,seed.x-.48,seed.y-.07)*flight*(.034+back*.116);
  weight=(1.-smoothstep(.27,1.,flight))*(1.+seed.x*1.6);
 }
 float depth=dot(p,eye);
 float z=distanceToCar/(distanceToCar-depth);
 gl_Position=vec4(vec2(dot(p,rightAxis),dot(p,upAxis))*scaleXY*z+center,-depth,1.);
 float glow=0.;
 if(touchLight.z>.001&&pass!=2){
  vec2 delta=(gl_Position.xy-touchLight.xy)/scaleXY;
  glow=(1.-smoothstep(.0,.21,length(delta)))*touchLight.z;
  gl_Position.xy+=scaleXY*glow*glow*seed.y*(delta*.78+(seed.xz-.5)*.058);
 }
 if(pass==0){
  if(fleck) gl_Position.x=3.;
  gl_Position.z+=.025;
  gl_PointSize=clamp(radius*1.91*z,2.6,9.);
  return;
 }
 vec2 enc=vec2(b.w&255u,b.w>>8u)/127.5-1.;
 vec3 n=vec3(enc,1.-abs(enc.x)-abs(enc.y));
 n.xy+=mix(vec2(1.),vec2(-1.),greaterThanEqual(n.xy,vec2(0.)))*max(-n.z,0.);
 n=normalize(n);
 vec3 view=normalize(eye*distanceToCar-p);
 vec3 ref=reflect(-view,n);
 float fres=1.-abs(dot(n,view));
 float rim=fres*fres*fres;
 float key=max(dot(n,vec3(-.55,.78,.29)),0.);
 float soft=exp(-12.*abs(ref.y-.48+.15*ref.x));
 float strip=exp(-35.*abs(ref.y-.07-.24*ref.x));
 float sill=exp(-28.*abs(ref.y+.73));
 vec3 pearl=vec3(.83,.9,1.);
 vec3 amber=vec3(1.,.74,.44);
 vec3 tint=mix(pearl,vec3(.68,.57,1.),smoothstep(-.4,.68,p.x+.16*n.x+.28*seed.x));
 vec3 light=tint*(.18+.46*key+.43*max(n.y,0.)+1.45*soft+1.06*strip+.42*sill+.8*rim);
 if(id==2u)light=pearl*(.026+.26*soft+.56*strip+.12*rim+.075*key);
 else if(id==3u)light=tint*(1.05+key+2.7*strip+3.*soft+rim);
 else if(id==4u)light=pearl*(.08+.22*key+.24*rim+.17*strip);
 else if(id==5u||id==0u)light*=.24;
 else if(id==6u)light=pearl*(.4+.38*key+strip+lamp*.65);
 else if(id==7u)light=pearl*(.65+lamp*5.);
 else if(id==8u||id==9u)light=mix(amber,vec3(1.,.18,.075),.86)*(.47+lamp*(id==8u?3.:.53));
 else if(id==10u)light=amber*1.8;
 else if(id==11u)light*=.42;
 float twinkle=seed.x*seed.x;
 light*=1.-.52*rim;
 // Angle-dependent compensation for tightly overlapping bonnet and roof samples.
 if(id==1u){
  float top=smoothstep(.79,.995,n.y)*(1.-smoothstep(.34,.84,abs(dot(n,view))));
  light*=1.-.825*top;
 }
 // One raking light follows the length of the body after the poster fades.
 // Use the already decoded model positions and normals in the colour pass.
 if(pass==1&&time>.16&&time<1.72&&!fleck){
  float axis=p.x+.18*p.y+.05*p.z;
  float distanceToStrip=abs(axis-mix(-.66,.66,(time-.16)/1.56));
  float band=1.-smoothstep(.018,.109,distanceToStrip);
  float edge=1.-smoothstep(0.,.024,distanceToStrip);
  float luster=(.26+.4*key+.35*strip+.53*rim+.35*soft)*(1.-.57*smoothstep(.78,.99,n.y));
  light+=vec3(.28,.65,1.)*(band+.62*edge)*luster*(.4+.8*twinkle);
 }
 light+=amber*(glow*.72);
 if(fleck)light=mix(light,tint*1.45,.66);
 float sz=radius*mix(.68,1.19,seed.x)*z;
 if(fleck)sz*=1.02+.36*twinkle;
 gl_PointSize=clamp(sz,1.22,5.6);
 color=vec4(light*weight*(.29+.73*twinkle)*cloud,1.);
}`,Se=`#version 300 es
precision mediump float;
in vec4 color;
out vec4 pixel;
void main(){
 vec2 d=gl_PointCoord*2.-1.;
 float a=1.-smoothstep(.06,1.,dot(d,d));
 pixel=vec4(color.rgb*a,0.);
}`,z=new Map;let D=null,we;function be(o){if(!o.gl.isContextLost()){if(D){o.gl.getExtension("WEBGL_lose_context")?.loseContext();return}D=o,we=setTimeout(()=>{D?.gl.getExtension("WEBGL_lose_context")?.loseContext(),D=null},2e4)}}const O=(o,t,h)=>Math.max(t,Math.min(h,o));async function ye(o){if(!z.has(o)){const t=fetch("/shanetoursltd/points/"+o+".bin").then(async h=>{if(!h.ok)throw new Error("Missing vehicle samples");const s=await h.arrayBuffer(),n=new DataView(s).getUint32(0,!0);if(n!==88e3&&n!==168e3)throw Error("Unknown sample format");const y=new Uint8Array(n*8);return await xe.ready,xe.decodeGltfBuffer(y,n,8,new Uint8Array(s,4),"ATTRIBUTES"),y}).catch(h=>{throw z.delete(o),h});z.size>=8&&z.delete(z.keys().next().value),z.set(o,t)}return z.get(o)}async function Pe(){const o=document.createElement("canvas"),t=o.getContext("webgl2",{alpha:!0,antialias:!1,depth:!0,stencil:!1,powerPreference:"low-power"});if(!t)throw Error("WebGL2 unavailable");const h=t.getExtension("KHR_parallel_shader_compile"),s=t.createProgram();for(const[u,v]of[[t.VERTEX_SHADER,ze],[t.FRAGMENT_SHADER,Se]]){const A=t.createShader(u);t.shaderSource(A,v),t.compileShader(A),t.attachShader(s,A),t.deleteShader(A)}if(t.linkProgram(s),h)for(;!t.isContextLost()&&!t.getProgramParameter(s,h.COMPLETION_STATUS_KHR);)await new Promise(u=>requestAnimationFrame(u));if(!t.getProgramParameter(s,t.LINK_STATUS))throw Error("WebGL program "+t.getProgramInfoLog(s));t.useProgram(s);const n=Object.fromEntries("eye rightAxis upAxis scaleXY center touchLight distanceToCar radius time lamp cloud spread ground pass".split(" ").map(u=>[u,t.getUniformLocation(s,u)])),y=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,y),t.vertexAttribIPointer(0,4,t.UNSIGNED_SHORT,8,0),t.enableVertexAttribArray(0),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.blendFunc(t.ONE,t.ONE),t.clearColor(0,0,0,0),o.setAttribute("aria-hidden","true"),{canvas:o,gl:t,u:n}}const ae={front:[-.73,.16,1],side:[0,.08,1],rear:[2.23,.15,1],overhead:[0,1.48,.97],nose:[-Math.PI/2,.09,1.39]};async function Le(o,t,h,s,n){const y=t==="arrival",u=t==="closing",v=y||u,A=h.file.split("/").pop().replace(".glb",""),q=await ye(A);if(n())return;let S=D;if(D=null,clearTimeout(we),(!S||S.gl.isContextLost())&&(S=await Pe()),n()){be(S);return}const{gl:i,u:l,canvas:m}=S,se=matchMedia("(pointer:coarse)").matches,w=se||innerWidth<800||navigator.connection?.saveData||navigator.deviceMemory<=4;i.bufferData(i.ARRAY_BUFFER,w?q:256e3*8,i.STATIC_DRAW),w||i.bufferSubData(i.ARRAY_BUFFER,0,q);let F=0,P=0,ne=0,le=0,ce,V=88e3,k=0,R=0,H=!0,K=!0,N=0,L=0,j=0,I=0,g=null,Q=!1,fe=0,X=!1,c=ae.front.slice(),C=c.slice(),M=0,G=0;const x=new Map,de=new AbortController,Me=de.signal,_=(e,r,a,f={})=>e.addEventListener(r,a,{signal:Me,...f}),W=()=>{o.dataset.points=V,o.dataset.render=g?"solid":"particles"};function he(){const e=o.clientWidth,r=o.clientHeight;if(!e||!r)return;const a=Math.min(devicePixelRatio,w?2:1.6,Math.sqrt((w?65e4:2e6)/(e*r)));k=e,R=r,(m.width!==Math.round(e*a)||m.height!==Math.round(r*a))&&(m.width=Math.round(e*a),m.height=Math.round(r*a),i.viewport(0,0,m.width,m.height)),b()}function ue(){if(!k||!R)return;const e=innerWidth<=760,r=k/R,a=h.height/h.length;let[f,p,d]=C;const E=v?e?Math.min(.925,(R*.294-(y?63:10))/(k*(a+.14)*.5)):Math.min(u?.48:.522,.52/r/a):Math.min(.78,.68/r/a),T=v?e?.022:u?.39:.439:.026,U=y?e?-.412:-.093:u?e?-.18:0:.015;if(v&&(f=u?-2.36:-.76,p=u?.17:.18),f!==ce&&(s.current.controls?.onHeading?.(f),ce=f),g){g.render({theta:f,phi:p,zoom:d});return}const $=Math.sin(f),ee=Math.cos(f),te=Math.sin(p),ie=Math.cos(p);i.uniform3f(l.eye,$*ie,te,ee*ie),i.uniform3f(l.rightAxis,ee,0,-$),i.uniform3f(l.upAxis,-$*te,ie,-ee*te),i.uniform2f(l.scaleXY,2*E*d,2*E*d*r),i.uniform2f(l.center,T,U),i.uniform1f(l.distanceToCar,2.35/d),i.uniform1f(l.ground,a*.5),i.uniform3f(l.touchLight,ne,le,F),i.uniform1f(l.time,s.current.simple?0:j),i.uniform1f(l.spread,v?1.25:.85+Math.min(.6,Math.abs(c[0]-C[0]))),i.uniform1f(l.lamp,s.current.controls?.lights===!1?0:1);const Y=X?88e3:V,oe=m.width*E*d,re=O(oe/Math.sqrt(Y)*1.36,1.48,4.15);i.uniform1f(l.radius,re),i.uniform1f(l.cloud,O(1.36*oe*oe/(Y*re*re),.16,1.32)),i.depthMask(!0),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT),i.disable(i.BLEND),i.colorMask(!1,!1,!1,!1),i.uniform1i(l.pass,0),i.drawArrays(i.POINTS,0,Y),i.colorMask(!0,!0,!0,!0),i.depthMask(!1),i.enable(i.BLEND),i.uniform1i(l.pass,1),i.drawArrays(i.POINTS,0,Y),!X&&p<.58&&(i.uniform1i(l.pass,2),i.drawArrays(i.POINTS,0,Math.floor(Y*.28)))}const J=()=>n()||document.hidden||!K||(v||t==="studio")&&s.current.panel;function B(){!N&&!J()&&(N=requestAnimationFrame(Ae))}function b(){H=!0,B()}function Ae(e){if(N=0,J()){P=0,L=0;return}const r=s.current.simple,a=L?e-L:17,f=Math.abs(F-P)>.001;let p=c.some((E,T)=>Math.abs(E-C[T])>5e-4)||Math.abs(M)>15e-5;if(p||H?a<(w?14:10):a<(j<1.72?30:39)){B();return}const d=Math.min(46,a);if(L=e,!r&&!g&&(j+=d*.001),F=r?0:f?F+(P-F)*(1-Math.exp(-d/102)):P,p||H){!x.size&&!r&&(c[0]+=M*d,M*=Math.exp(-d/159));const E=r?1:1-Math.exp(-d/(x.size?21:74));C=C.map((T,U)=>Math.abs(c[U]-T)<5e-4?c[U]:T+(c[U]-T)*E)}p&&a>38&&a<180&&++fe>3&&(X=!0),!p&&!x.size&&(X=!1,fe=0),I+=d,ue(),H=!1,!r&&(p||f||!g&&I<(v?5300:w?1940:2600))&&B()}function _e(e){M=0,c=(ae[e]||ae.front).slice(),c[0]+=Math.round((C[0]-c[0])/(2*Math.PI))*2*Math.PI,I=0,b()}function Z(e){c[2]=O(c[2]*e,.68,2),b()}function Ee(e){M=0,c[0]+=e,I=0,b()}const pe=()=>{const[e,r]=[...x.values()];return Math.hypot(e.x-r.x,e.y-r.y)};v||(_(o,"pointerdown",e=>{e.button===0&&(o.setPointerCapture(e.pointerId),x.set(e.pointerId,{x:e.clientX,y:e.clientY}),M=0,G=e.timeStamp,I=0)}),_(o,"pointermove",e=>{if(!x.has(e.pointerId))return;const r=x.get(e.pointerId),a=x.size===2?pe():0,f=e.clientX-r.x,p=e.clientY-r.y;if(r.x=e.clientX,r.y=e.clientY,a>0)Z(pe()/a);else if(x.size===1){const d=-f*5.15/k;M=s.current.simple?0:O(d/Math.max(12,e.timeStamp-G),-.005,.005),c[0]+=d,c[1]=O(c[1]+p*2.35/R,.018,1.52),G=e.timeStamp,b()}}),_(o,"lostpointercapture",e=>{x.delete(e.pointerId),e.timeStamp-G>80&&(M=0),b()}),t==="inspect"&&_(o,"wheel",e=>{e.ctrlKey||(e.preventDefault(),Z(Math.exp(-e.deltaY*.0014)))},{passive:!1}));async function me(){if(n())return;const e=s.current;if(e.controls?.solid&&!v){if(Q||g)return;Q=!0;try{const{solid:r}=await Te(async()=>{const{solid:f}=await import("./solid-C0BRstQX.js");return{solid:f}},__vite__mapDeps([0,1,2]));if(n())return;const a=await r(o,h,n);if(n()||!s.current.controls?.solid){a?.destroy();return}g=a,m.style.visibility="hidden",W()}catch(r){console.warn("Surface unavailable",r),e.controls.onError?.()}finally{Q=!1,n()||s.current.controls?.onSurface?.()}}else g&&(g.destroy(),g=null,m.style.visibility="",W());b()}if(_(document,"visibilitychange",()=>{L=0,b()}),y&&!se){const e=o.closest("section")?.querySelector(".carHover");e&&(_(e,"pointermove",r=>{s.current.simple||J()||(ne=r.clientX*2/k-1,le=1-(r.clientY+scrollY)*2/R,P=1,I=0,B())},{passive:!0}),_(e,"pointerleave",()=>{P=0,B()}))}const ge=new ResizeObserver(he),ve=new IntersectionObserver(([e])=>{K=e.isIntersecting,L=0,K&&b()});return o.append(m),W(),he(),ge.observe(o),ve.observe(o),ue(),w||ye("hd/"+A).then(e=>{n()||(i.bufferSubData(i.ARRAY_BUFFER,q.byteLength,e),V=256e3,W(),b())}).catch(()=>{}),me(),{profile:w?"compact":"full",pose:_e,zoom:Z,orbit:Ee,update:me,destroy(){de.abort(),ge.disconnect(),ve.disconnect(),cancelAnimationFrame(N),g?.destroy(),m.style.visibility="",m.remove(),delete o.dataset.render,delete o.dataset.points,be(S)}}}export{Le as scene};
