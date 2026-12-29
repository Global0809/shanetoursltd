import{S as Ce,P as Oe,c as Te,L as xe,E as ke,J as Ue,V as we,g as Se,x as Me,f as Ee,o as Be,K as be,N as ze,A as Fe,p as Ge,y as q,l as We,W as He,h as Ne,O as Ve,e as Ke,j as je}from"./engine-BO0bTcTI.js";import{g as K}from"./index-CmYOV8j_.js";import{city as Xe}from"./city-ZnEXyJsy.js";function Ie(r){const f=r.lon-11;return new q(f*Math.cos(r.lat*Math.PI/180),.53,50-r.lat-.0041*f*f)}const Ae=" VA JE GG IM GB AE UA TM TR TN SY CH SE ES SK SI RS SA SM RU RO QA PT PL OM NO NL MA EH ME MD MC MR MT ML MK LU LT LI LY LB LV KW XK KZ JO IT IL PS IE IQ IR IS HU GR DE GE FR AX FI EE EG GL FO DK CZ -99 CY HR BG BA BE BY BH AZ AT AM AD DZ AL".split(" ");function Ye(r,f,g){const M=new Ce,T=new Oe(40,1,.25,180);M.background=new Te("#080909"),r.minFilter=xe,r.magFilter=xe,r.generateMipmaps=!1,r.needsUpdate=!0;const F=new Uint8Array(256);f.forEach(z=>{F[Ae.indexOf(z.iso)]=255});const C=new ke(F,256,1,Ue);C.needsUpdate=!0;const G={terrain:{value:r},countries:{value:C},filterId:{value:0},current:{value:new we},pixel:{value:new we(1/r.image.width,1/r.image.height)}},x=new Se(90,50,g?166:320,g?108:206),S=new Me({uniforms:G,vertexShader:`
 uniform sampler2D terrain;
 varying vec2 coordinate;
 varying vec3 surface;
 void main(){
  coordinate=uv;
  float lat=mix(24.,74.,uv.y);
  float dl=mix(-49.,42.,uv.x);
  vec3 sampleData=texture2D(terrain,uv).rgb;
  float land=smoothstep(.0,.01,sampleData.g);
  float h=land*(.16+sampleData.r*sampleData.r*.92);
  surface=vec3(dl*cos(lat*.01745329252),h,50.-lat-.0041*dl*dl);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(surface,1.);
 }`,fragmentShader:`
 uniform sampler2D terrain, countries;
 uniform vec2 pixel,current;
 uniform float filterId;
 varying vec2 coordinate;
 varying vec3 surface;
 float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
 }
 float altitude(vec2 p){float h=texture2D(terrain,p).r;return h*h;}
 float engrave(vec2 p){
  vec2 r=abs(fract(p-.5)-.5)/max(fwidth(p),vec2(.001));
  return 1.-min(min(r.x,r.y),1.);
 }
 void main(){
  vec2 uv=coordinate;
  vec2 nearby=(floor(coordinate/pixel)+.5)*pixel;
  float id=floor(texture2D(terrain,nearby).g*255.+.5);
  float available=texture2D(countries,vec2((id+.5)/256.,.5)).r;
  float selected=filterId>0.&&abs(filterId-id)<.4?1.:0.;
  vec3 t=texture2D(terrain,uv).rgb;
  vec2 inset=vec2(.88)-abs(uv-.5)*1.76;
  float mask=smoothstep(.012,.18,min(inset.x,inset.y));
  float sea=smoothstep(.0,.003,t.g);
  float dx=altitude(uv+vec2(pixel.x,0.))-altitude(uv-vec2(pixel.x,0.));
  float dz=altitude(uv+vec2(0.,pixel.y))-altitude(uv-vec2(0.,pixel.y));
  vec3 norm=normalize(vec3(-dx*4.4,1.,dz*4.4));
  vec3 view=normalize(cameraPosition-surface);
  vec3 light=normalize(vec3(-1.4,.93,-.86));
  float shade=max(.02,dot(norm,light));
  vec3 specular=reflect(-view,norm);
  float gloss=pow(max(.0,dot(specular,light)),6.);
  float falloff=exp(-.00095*dot(surface.xz,surface.xz));
  float spots=exp(-.012*dot(surface.xz-current,surface.xz-current));
  vec3 charcoal=vec3(.067,.082,.096);
  float shadeFactor=.6+.63*available;
  vec3 stone=charcoal*(.13+.87*shade+gloss*.4)*shadeFactor;
  stone+=vec3(.13,.09,.055)*gloss;
  stone+=vec3(.085,.055,.024)*(selected+.17*spots);
  stone*=.55+.45*smoothstep(0.,.26,t.b);
  float edge=1.-smoothstep(.0,.09,t.b);
  vec3 bevel=vec3(.61,.39,.20)*(.21+.64*selected)*edge*(.37+.63*available);
  stone+=bevel;
  vec3 bed=vec3(.004,.005,.007)+vec3(.007,.012,.014)*spots;
  vec3 color=mix(bed,stone,sea);
  color+=vec3(.026,.022,.016)*engrave(surface.xz/4.)*(1.-.77*sea);
  color+=vec3(.0039)*hash(floor(uv*vec2(4600.,3500.)));
  gl_FragColor=vec4(mix(vec3(.00245,.00273,.00273),color,mask*falloff),1.);
  #include <colorspace_fragment>
 }`}),b=new Ee(x,S);b.frustumCulled=!1,M.add(b);const w=new Be,i=new Float32Array(f.length*3),l=new Float32Array(f.length);w.setAttribute("position",new be(i,3).setUsage(ze)),w.setAttribute("size",new be(l,1).setUsage(ze));const p=new Me({transparent:!0,depthWrite:!1,depthTest:!1,blending:Fe,vertexShader:`
  attribute float size;
  varying float accent;
  void main(){
   accent=step(37.,size);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   gl_PointSize=size;
  }`,fragmentShader:`
  varying float accent;
  void main(){
   float d=length(gl_PointCoord-.5);
   float ring=(1.-smoothstep(.007,.016,abs(d-.24)))*accent;
   float intensity=1.-smoothstep(.077,.115,d);
   intensity+=pow(max(0.,1.-2.*d),4.)*.7+.64*ring;
   gl_FragColor=vec4(1.,.81,.54,intensity);
  }`}),m=new Ge(w,p);return m.frustumCulled=!1,m.renderOrder=2,M.add(m),{scene:M,camera:T,table:C,focus(z,h){G.filterId.value=Math.max(0,Ae.indexOf(h));const R=Ie(z);G.current.value.set(R.x,R.z)},update(z,h){w.setDrawRange(0,z.length),z.forEach(({point:R,on:W,big:j},D)=>{R.toArray(i,D*3),l[D]=(W?46:j?21:13)*h}),w.attributes.position.needsUpdate=!0,w.attributes.size.needsUpdate=!0}}}const _e="CDG FCO AMS BCN BER CPH VIE MAD ATH LIS MXP ZRH WAW HEL PRG OSL KEF RIX ARN BRU FRA BUD MUC NCE".split(" "),ae=new Set(["paris","rome","amsterdam","barcelona"]),{clamp:P,lerp:O,smoothstep:Z}=je,ne=r=>{const f=_e.indexOf(r.code);return f<0?100:f};function J(r){if(!r)return;r.free?.();const f=new Set;r.scene.traverse(g=>{g.isInstancedMesh&&g.dispose(),g.geometry?.dispose(),g.material&&f.add(g.material)}),f.forEach(g=>g.dispose())}function Ze(){const r=new Ne(1,1),f=new Ce,g=new Ve(-1,1,1,-1,0,1),M=new Ke({map:r.texture,transparent:!0,depthTest:!1,depthWrite:!1});return f.add(new Ee(new Se(2,2),M)),{target:r,scene:f,free(){r.dispose()},over(T,F){M.opacity=F,T.autoClear=!1,T.render(f,g),T.autoClear=!0}}}async function $e(r,f,g,M,{select:T,fail:F}){const C=matchMedia("(max-width:850px)").matches||(navigator.deviceMemory||8)<6||(navigator.hardwareConcurrency||8)<6,G=await new We().loadAsync("/shanetoursltd/atlas/relief.png"),x=new He({antialias:!C,alpha:!1,powerPreference:"low-power",stencil:!1}),S=x.domElement;S.setAttribute("aria-hidden","true"),r.append(S);const b=Ye(G,f,C),w=Ze(),i={turn:0,tilt:0,zoom:1,p:M};let l=g,p,m,z,h,R=!1,W=!1,j=!1,D=!0,k=null,E=[],U=[],Q=-100,$=0;const X=new Map,oe=f.map(e=>({a:e,point:Ie(e),big:ne(e)<100,on:!1,x:0,y:0})).sort((e,t)=>ne(e.a)-ne(t.a)),re=new Map(oe.map(e=>[e.a.code,e])),se=Array.from({length:11},()=>{const e=document.createElement("b"),t=document.createElement("span");return t.className="sta-pin",t.hidden=!0,t.setAttribute("aria-hidden","true"),t.append(e),r.append(t),t}),H=new q,B=new q,ie=new q;function ce(e){E=[],U=[];const t=h?5:Math.min(11,Math.floor(p/128)),a=re.get(l.active.code),o=h?[12,66,p-12,m-108]:[p*.246,m*.22,p-24,m*.776],s=(h?32:42)/Math.min(2.4,Math.sqrt(i.zoom)),v=h?27:63,u=h?6.8:8.1;if(e>.02)for(const n of[a,...oe]){if(!n||n.a.iso!==l.country&&l.country||E.includes(n))continue;H.copy(n.point).project(b.camera);const c=(H.x*.5+.5)*p,d=(.5-.5*H.y)*m;if(H.z>1||H.z<0||c<o[0]||c>o[2]||d<o[1]||d>o[3])continue;const y=n===a,Y=y?0:n.big?s*.82:s;if(!E.some(A=>(A.x-c)**2+(A.y-d)**2<Y*Y)&&!U.some(A=>c>A.x-7&&c<A.end+7&&d>A.y-24&&d<A.y+7)){if(n.on=y,n.x=c,n.y=d,E.push(n),U.length<t&&(y||n.big||i.zoom>1.65||l.country)){const A=n.a.city.length*u+12,ge=ye=>{const V=c+(ye?-A-14:12),_=V+A;return V<o[0]-10||_>p-8||U.some(L=>V<L.end+10&&_>L.x-10&&Math.abs(d-L.y)<25)||E.some(L=>L!==n&&V<L.x+6&&_>L.x-6&&Math.abs(d-L.y)<23)?!1:(U.push({x:V,end:_,y:d,m:n,left:ye}),!0)};ge(!1)||ge(!0)}if(E.length>=v)break}}b.update(E,z),se.forEach((n,c)=>{const d=U[c];if(n.hidden=!d,!d)return;const{m:y,left:Y}=d;n.className="sta-pin"+(y.on?" on":"")+(Y?" left":""),n.firstChild.textContent!==y.a.city&&(n.firstChild.textContent=y.a.city),n.style.transform="translate("+Math.round(y.x)+"px,"+Math.round(y.y)+"px)",n.style.opacity=e})}function le(e,t){const a=b.camera;a.aspect=p/m,a.updateProjectionMatrix();const o=re.get(l.active.code).point,s=Z(e,.37,1),v=Math.max(31,h?37/a.aspect:45/a.aspect),u=O(5.7,v/i.zoom,s),n=i.turn+.34*(1-s),c=P(1.04+i.tilt+.36*(1-s),.76,1.44),d=l.country||Math.abs(o.x)>13||Math.abs(o.z)>9?1:Z(i.zoom,1,2.02);B.set(O(o.x,-.35,s*(1-d)),0,O(o.z,1.4,s*(1-d)));const y=h?0:-.094*u*a.aspect;B.x+=y*Math.cos(n),B.z-=y*Math.sin(n),ie.set(Math.sin(n)*Math.cos(c),Math.sin(c),Math.cos(n)*Math.cos(c)),a.position.copy(B).addScaledVector(ie,u),a.lookAt(B),a.updateMatrixWorld(),ce(t*Z(e,.55,.84)),x.render(b.scene,a)}function Re(e,t){const a=l.active.id;(!k||k.id!==a)&&(J(k),k=Xe(a,C,I));const o=k.camera,s=P(e/.69,0,1)**1.84,v=a==="rome",u=a==="amsterdam";o.aspect=p/m,o.fov=u?47:v?39:h?42:47,o.updateProjectionMatrix();const n=u?17:v?24:h?29:28,c=u?3.7:v?3.61:6.97,d=h?0:-o.aspect*(v?2.35:u?1.54:3.26);B.set(O(d+(a==="paris"?-.8:0),0,s),O(c,0,s),-4);const y=l.reduced?0:Math.sin($*.136)*.47;o.position.set(O(u?-.71:v?-4.7:2.34,12,s)+y,O(u?2.69:v?4.4:4.76,57,s),O(n,6,s)),o.lookAt(B),k.render(x,l.reduced?0:$,t)}function de(e){if(R||!W||document.hidden)return;const{p:t}=i,a=t<.71&&!l.reduced&&l.mode!=="list";if(!D&&!a){ee(!1);return}if(!D&&e-Q<1/(C?20:30))return;a&&($+=Math.min(.08,e-Q)),Q=e;const o=D;D=!1;const s=Z(t,.39,.705);s<1&&ae.has(l.active.id)?(s>0?(x.setRenderTarget(w.target),le(t,s),x.setRenderTarget(null)):E.length&&ce(0),Re(t,o),s>0&&w.over(x,s)):le(t,1)}function ee(e){e!==j&&(j=e,e?K.ticker.add(de):K.ticker.remove(de))}function I(){R||(D=!0,ee(W&&!document.hidden))}function fe(){if(p=r.clientWidth,m=r.clientHeight,!p||!m)return;h=matchMedia("(max-width:850px)").matches,z=Math.min(C?1.2:1.56,window.devicePixelRatio||1,Math.sqrt(23e5/(p*m))),x.setPixelRatio(z),x.setSize(p,m,!1);const e=Math.min(1,860/p);w.target.setSize(Math.round(p*e),Math.round(m*e)),I()}function N(e,t=.64){l.reduced||!t?(K.killTweensOf(i,Object.keys(e).join(",")),Object.assign(i,e),I()):K.to(i,{...e,duration:t,ease:"power2.inOut",overwrite:"auto",onUpdate:I})}function ue(e,t,a=!1){const o=l;if(l=e,b.focus(e.active,e.country),e.mode==="list"){I();return}const s=o.active.code!==e.active.code,v=ae.has(e.active.id),u=v&&e.mode==="city"?0:v&&e.mode==="intro"&&!e.reduced?t:1;(e.country!==o.country||s||a)&&N({turn:0,tilt:0,zoom:e.country?2.35:e.mode==="map"&&s?2.58:1},a?0:.85),!a&&u===0&&s&&i.p<.5&&N({p:.91},0),N({p:u},a?0:u===0?1.28:.96),I()}function De(e){const t={in:{zoom:P(i.zoom*1.52,.81,8)},out:{zoom:P(i.zoom/1.52,.81,8)},left:{turn:P(i.turn-.32,-.97,.97)},right:{turn:P(i.turn+.32,-.97,.97)},north:{turn:0,tilt:0,zoom:1}};N(t[e],.44)}function pe(e){const{left:t,top:a}=S.getBoundingClientRect(),o=e.clientX-t,s=e.clientY-a,v=U.find(c=>o>=c.x&&o<c.end&&s>c.y-24&&s<c.y+3);if(v)return v.m;let u,n=h?26:18;for(const c of E){const d=Math.hypot(c.x-o,c.y-s);d<n&&(u=c,n=d)}return u}function Le(e){e.button!==0||i.p<.74||(S.setPointerCapture(e.pointerId),X.set(e.pointerId,{x:e.clientX,y:e.clientY,turn:i.turn,tilt:i.tilt,drag:!1}))}function Pe(e){const t=X.get(e.pointerId);if(!t){S.style.cursor=i.p<.74?"default":pe(e)?"pointer":"grab";return}const a=e.clientX-t.x,o=e.clientY-t.y;Math.hypot(a,o)<5&&!t.drag||(t.drag=!0,N({turn:P(t.turn-2*a/p,-.97,.97),tilt:P(t.tilt+o/m,-.24,.33)},0))}function me(e){const t=X.get(e.pointerId);if(X.delete(e.pointerId),e.type==="pointercancel"||!t||t.drag)return;const a=pe(e);a&&T(a.a)}const he=new IntersectionObserver(([e])=>{W=e.isIntersecting,I()}),ve=new ResizeObserver(fe),te=new AbortController;for(const[e,t]of Object.entries({pointerdown:Le,pointermove:Pe,pointerup:me,pointercancel:me,webglcontextlost:F}))S.addEventListener(e,t,{signal:te.signal});return document.addEventListener("visibilitychange",I,{signal:te.signal}),he.observe(r),ve.observe(r),fe(),ue(g,M,!0),{control:De,sync:ue,scroll(e){l.mode!=="intro"||l.reduced||!ae.has(l.active.id)||(i.p=e,I())},dispose(){R=!0,ee(!1),K.killTweensOf(i),he.disconnect(),ve.disconnect(),te.abort();for(const e of se)e.remove();S.remove(),J(b),J(k),J(w),G.dispose(),b.table.dispose(),x.dispose()}}}export{$e as createAtlas};
