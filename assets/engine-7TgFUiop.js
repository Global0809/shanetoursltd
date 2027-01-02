const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/solid-BhwzLEJa.js","assets/engine-SOtu3N0z.js","assets/point-codec-CngAo9OG.js"])))=>i.map(i=>d[i]);
import{_ as Ae}from"./index-fQQM_lQ1.js";import{M as ve}from"./point-codec-CngAo9OG.js";const _e=`#version 300 es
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
 light+=amber*(glow*.72);
 if(fleck)light=mix(light,tint*1.45,.66);
 float sz=radius*mix(.68,1.19,seed.x)*z;
 if(fleck)sz*=1.02+.36*twinkle;
 gl_PointSize=clamp(sz,1.22,5.6);
 color=vec4(light*weight*(.29+.73*twinkle)*cloud,1.);
}`,Ee=`#version 300 es
precision mediump float;
in vec4 color;
out vec4 pixel;
void main(){
 vec2 d=gl_PointCoord*2.-1.;
 float a=1.-smoothstep(.06,1.,dot(d,d));
 pixel=vec4(color.rgb*a,0.);
}`,P=new Map,Y=[],O=(o,i,h)=>Math.max(i,Math.min(h,o));async function xe(o){if(!P.has(o)){const i=fetch("/shanetoursltd/points/"+o+".bin").then(async h=>{if(!h.ok)throw new Error("Missing vehicle samples");const n=await h.arrayBuffer(),s=new DataView(n).getUint32(0,!0);if(s!==88e3&&s!==168e3)throw Error("Unknown sample format");const y=new Uint8Array(s*8);return await ve.ready,ve.decodeGltfBuffer(y,s,8,new Uint8Array(n,4),"ATTRIBUTES"),y}).catch(h=>{throw P.delete(o),h});P.size>=8&&P.delete(P.keys().next().value),P.set(o,i)}return P.get(o)}async function ze(){const o=document.createElement("canvas"),i=o.getContext("webgl2",{alpha:!0,antialias:!1,depth:!0,stencil:!1,powerPreference:"low-power"});if(!i)throw Error("WebGL2 unavailable");const h=i.getExtension("KHR_parallel_shader_compile"),n=i.createProgram();for(const[d,v]of[[i.VERTEX_SHADER,_e],[i.FRAGMENT_SHADER,Ee]]){const M=i.createShader(d);i.shaderSource(M,v),i.compileShader(M),i.attachShader(n,M),i.deleteShader(M)}if(i.linkProgram(n),h)for(;!i.isContextLost()&&!i.getProgramParameter(n,h.COMPLETION_STATUS_KHR);)await new Promise(d=>requestAnimationFrame(d));if(!i.getProgramParameter(n,i.LINK_STATUS))throw Error("WebGL program "+i.getProgramInfoLog(n));i.useProgram(n);const s=Object.fromEntries("eye rightAxis upAxis scaleXY center touchLight distanceToCar radius time lamp cloud spread ground pass".split(" ").map(d=>[d,i.getUniformLocation(n,d)])),y=i.createBuffer();return i.bindBuffer(i.ARRAY_BUFFER,y),i.vertexAttribIPointer(0,4,i.UNSIGNED_SHORT,8,0),i.enableVertexAttribArray(0),i.enable(i.DEPTH_TEST),i.depthFunc(i.LEQUAL),i.blendFunc(i.ONE,i.ONE),i.clearColor(0,0,0,0),o.setAttribute("aria-hidden","true"),{canvas:o,gl:i,u:s}}const oe={front:[-.73,.16,1],side:[0,.08,1],rear:[2.23,.15,1],overhead:[0,1.48,.97],nose:[-Math.PI/2,.09,1.39]};async function Te(o,i,h,n,s){const y=i==="arrival",d=i==="closing",v=y||d,M=h.file.split("/").pop().replace(".glb",""),W=await xe(M);if(s())return;let S=Y.pop();if((!S||S.gl.isContextLost())&&(S=await ze()),s()){Y.length<2&&Y.push(S);return}const{gl:t,u:l,canvas:m}=S,ae=matchMedia("(pointer:coarse)").matches,A=ae||innerWidth<800||navigator.connection?.saveData||navigator.deviceMemory<=4;t.bufferData(t.ARRAY_BUFFER,A?W:256e3*8,t.STATIC_DRAW),A||t.bufferSubData(t.ARRAY_BUFFER,0,W);let D=0,T=0,ne=0,se=0,V=88e3,R=0,I=0,N=!0,K=!0,X=0,L=0,le=0,k=0,g=null,j=!1,ce=0,H=!1,c=oe.front.slice(),C=c.slice(),w=0,q=0;const x=new Map,fe=new AbortController,be=fe.signal,_=(e,r,a,u={})=>e.addEventListener(r,a,{signal:be,...u}),G=()=>{o.dataset.points=V,o.dataset.render=g?"solid":"particles"};function he(){const e=o.clientWidth,r=o.clientHeight;if(!e||!r)return;const a=Math.min(devicePixelRatio,A?2:1.6,Math.sqrt((A?65e4:2e6)/(e*r)));R=e,I=r,(m.width!==Math.round(e*a)||m.height!==Math.round(r*a))&&(m.width=Math.round(e*a),m.height=Math.round(r*a),t.viewport(0,0,m.width,m.height)),b()}function de(){if(!R||!I)return;const e=innerWidth<=760,r=R/I,a=h.height/h.length;let[u,p,f]=C;const E=v?e?Math.min(.925,(I*.294-(y?63:10))/(R*(a+.14)*.5)):Math.min(d?.48:.522,.52/r/a):Math.min(.78,.68/r/a),z=v?e?.022:d?.39:.439:.026,B=y?e?-.412:-.093:d?e?-.18:0:.015;if(v&&(u=d?-2.36:-.76,p=d?.17:.18),g){g.render({theta:u,phi:p,zoom:f});return}const Z=Math.sin(u),$=Math.cos(u),ee=Math.sin(p),te=Math.cos(p);t.uniform3f(l.eye,Z*te,ee,$*te),t.uniform3f(l.rightAxis,$,0,-Z),t.uniform3f(l.upAxis,-Z*ee,te,-$*ee),t.uniform2f(l.scaleXY,2*E*f,2*E*f*r),t.uniform2f(l.center,z,B),t.uniform1f(l.distanceToCar,2.35/f),t.uniform1f(l.ground,a*.5),t.uniform3f(l.touchLight,ne,se,D),t.uniform1f(l.time,le),t.uniform1f(l.spread,v?1.25:.85+Math.min(.6,Math.abs(c[0]-C[0]))),t.uniform1f(l.lamp,n.current.controls?.lights===!1?0:1);const U=H?88e3:V,ie=m.width*E*f,re=O(ie/Math.sqrt(U)*1.36,1.48,4.15);t.uniform1f(l.radius,re),t.uniform1f(l.cloud,O(1.36*ie*ie/(U*re*re),.16,1.32)),t.depthMask(!0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.disable(t.BLEND),t.colorMask(!1,!1,!1,!1),t.uniform1i(l.pass,0),t.drawArrays(t.POINTS,0,U),t.colorMask(!0,!0,!0,!0),t.depthMask(!1),t.enable(t.BLEND),t.uniform1i(l.pass,1),t.drawArrays(t.POINTS,0,U),!H&&p<.58&&(t.uniform1i(l.pass,2),t.drawArrays(t.POINTS,0,Math.floor(U*.28)))}const Q=()=>s()||document.hidden||!K||(v||i==="studio")&&n.current.panel;function F(){!X&&!Q()&&(X=requestAnimationFrame(ye))}function b(){N=!0,F()}function ye(e){if(X=0,Q()){T=0,L=0;return}const r=n.current.simple,a=L?e-L:17,u=Math.abs(D-T)>.001;let p=c.some((E,z)=>Math.abs(E-C[z])>5e-4)||Math.abs(w)>15e-5;if(p||N?a<(A?14:10):a<39){F();return}const f=Math.min(46,a);if(L=e,!r&&!g&&(le+=f*.001),D=r?0:u?D+(T-D)*(1-Math.exp(-f/102)):T,p||N){!x.size&&!r&&(c[0]+=w*f,w*=Math.exp(-f/159));const E=r?1:1-Math.exp(-f/(x.size?21:74));C=C.map((z,B)=>Math.abs(c[B]-z)<5e-4?c[B]:z+(c[B]-z)*E)}p&&a>38&&a<180&&++ce>3&&(H=!0),!p&&!x.size&&(H=!1,ce=0),k+=f,de(),N=!1,!r&&(p||u||!g&&k<(v?5300:3600))&&F()}function we(e){w=0,c=(oe[e]||oe.front).slice(),c[0]+=Math.round((C[0]-c[0])/(2*Math.PI))*2*Math.PI,k=0,b()}function J(e){c[2]=O(c[2]*e,.68,2),b()}function Me(e){w=0,c[0]+=e,k=0,b()}const ue=()=>{const[e,r]=[...x.values()];return Math.hypot(e.x-r.x,e.y-r.y)};v||(_(o,"pointerdown",e=>{e.button===0&&(o.setPointerCapture(e.pointerId),x.set(e.pointerId,{x:e.clientX,y:e.clientY}),w=0,q=e.timeStamp,k=0)}),_(o,"pointermove",e=>{if(!x.has(e.pointerId))return;const r=x.get(e.pointerId),a=x.size===2?ue():0,u=e.clientX-r.x,p=e.clientY-r.y;if(r.x=e.clientX,r.y=e.clientY,a>0)J(ue()/a);else if(x.size===1){const f=-u*5.15/R;w=n.current.simple?0:O(f/Math.max(12,e.timeStamp-q),-.005,.005),c[0]+=f,c[1]=O(c[1]+p*2.35/I,.018,1.52),q=e.timeStamp,b()}}),_(o,"lostpointercapture",e=>{x.delete(e.pointerId),e.timeStamp-q>80&&(w=0),b()}),i==="inspect"&&_(o,"wheel",e=>{e.ctrlKey||(e.preventDefault(),J(Math.exp(-e.deltaY*.0014)))},{passive:!1}));async function pe(){if(s())return;const e=n.current;if(e.controls?.solid&&!v){if(j||g)return;j=!0;try{const{solid:r}=await Ae(async()=>{const{solid:u}=await import("./solid-BhwzLEJa.js");return{solid:u}},__vite__mapDeps([0,1,2]));if(s())return;const a=await r(o,h,s);if(s()||!n.current.controls?.solid){a?.destroy();return}g=a,m.style.visibility="hidden",G()}catch(r){console.warn("Surface unavailable",r),e.controls.onError?.()}finally{j=!1,s()||n.current.controls?.onSurface?.()}}else g&&(g.destroy(),g=null,m.style.visibility="",G());b()}if(_(document,"visibilitychange",()=>{L=0,b()}),y&&!ae){const e=o.closest("section")?.querySelector(".carHover");e&&(_(e,"pointermove",r=>{n.current.simple||Q()||(ne=r.clientX*2/R-1,se=1-(r.clientY+scrollY)*2/I,T=1,k=0,F())},{passive:!0}),_(e,"pointerleave",()=>{T=0,F()}))}const me=new ResizeObserver(he),ge=new IntersectionObserver(([e])=>{K=e.isIntersecting,L=0,K&&b()});return o.append(m),G(),he(),me.observe(o),ge.observe(o),de(),A||xe("hd/"+M).then(e=>{s()||(t.bufferSubData(t.ARRAY_BUFFER,W.byteLength,e),V=256e3,G(),b())}).catch(()=>{}),pe(),{profile:A?"compact":"full",pose:we,zoom:J,orbit:Me,update:pe,destroy(){fe.abort(),me.disconnect(),ge.disconnect(),cancelAnimationFrame(X),g?.destroy(),m.style.visibility="",m.remove(),delete o.dataset.render,delete o.dataset.points,Y.length<2&&!t.isContextLost()?Y.push(S):t.getExtension("WEBGL_lose_context")?.loseContext()}}}export{Te as scene};
