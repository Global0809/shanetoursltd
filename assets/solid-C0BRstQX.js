import{l as A,W as E,m as G,S as L,j as R,P as T,d as B,n as H,o as I,p as O,q as V,k as F,c as _,g as q,r as U}from"./engine-BJcvx7aI.js";import{M as $}from"./point-codec-CngAo9OG.js";const b=new Map,J=new A().setMeshoptDecoder($);function K(o){if(b.has(o))return b.get(o);const n=J.loadAsync("/shanetoursltd/"+o).then(e=>e.scene).catch(e=>{throw b.delete(o),e});b.set(o,n);for(const e of b.keys()){if(b.size<=3)break;e!==o&&!e.endsWith("/s-class.glb")&&b.delete(e)}return n}const Q=/^(?:Leather|CabinLight|Display|Fabric|BurledInset|Cotton|BackPanel|Dial|Piping|Screen|Wood|Carpet|Alcantara)/,X=/^(?:Glass|Windshield|Smoke)$/,Y=`
  #include <common>
  varying vec3 worldPos;
  varying vec3 worldNormal;
  void main() {
    worldPos = (modelMatrix * vec4(position, 1.)).xyz;
    // Use the inverse transpose because meshopt can store a scaled local frame.
    worldNormal = inverseTransformDirection(normalMatrix * normal, viewMatrix);
    gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.);
  }
`,Z=`
  varying vec3 worldPos;
  varying vec3 worldNormal;
  uniform vec3 tint;
  uniform vec3 emission;
  uniform float rough;
  uniform float metal;
  uniform float coat;
  uniform float glazing;
  uniform float opacity;
  uniform vec3 size;

  float strip(float p, float width, float blur) {
    return 1. - smoothstep(max(0.,width-blur),width+blur,abs(p));
  }
  vec3 studio(vec3 d, vec3 p, float r) {
    float h = d.y + p.y*.095;
    float soft = .023 + r*r*.92;
    vec3 ice = vec3(.84,.905,1.);
    vec3 linen = vec3(1.,.89,.74);
    float horizon = smoothstep(-.15-soft,.26+soft,h);
    vec3 room = mix(vec3(.092,.089,.089),vec3(.049,.061,.077),horizon);
    room += ice * (.12*max(d.y,0.) + .072*strip(h-.24,.15,.18+soft));

    // Long edge lights on the flanks, with a break in the near reflector.
    float side = abs(d.z);
    float along = d.x + p.x*.24;
    float bank = smoothstep(.12,.53,side);
    float lean = h + .051*along*sign(d.z);
    room += ice * bank * strip(lean-.315,.113,soft+.104)
      * (.63 + .4*smoothstep(-.83,.33,along));
    room += mix(linen,ice,smoothstep(-.08,.12,d.z)) * bank
      * strip(lean-.412,.021,soft) * strip(along,.91,.142+soft)*3.7;
    room += linen * bank * strip(lean+.237,.054,soft+.068)
      * strip(along-.14,.74,.18+soft)*.52;

    // Overhead sweep, front diffuser and narrow warm strip at the rear.
    float arc = d.z + p.z*.158 - .086*d.x;
    float ceiling = smoothstep(.28,.71,h);
    room += ceiling * ice * strip(arc-.145,.315,.238+soft)*.69;
    room += ceiling * vec3(.98,.98,1.) * strip(arc-.362,.091,.119+soft)*1.68;
    room += ceiling * linen * strip(arc+.43,.025,soft+.012)*4.18;
    float wall = smoothstep(.37,.83,abs(d.x));
    room += ice * wall * strip(h-.39,.195,.18+soft)*1.21;
    room += linen * wall * strip(d.z+.17*p.z+.45,.072,.062+soft)
      * strip(h-.31,.416,.084+soft)*2.13;
    room += ice * wall * strip(d.z+.17*p.z-.51,.115,.049+soft)
      * strip(h-.37,.33,.25+soft)*1.68;
    return mix(room,vec3(.19),smoothstep(.26,.87,r));
  }
  void main() {
    vec3 V = normalize(cameraPosition - worldPos);
    vec3 N = normalize(worldNormal);
    N *= dot(N,V) < 0. ? -1. : 1.;
    vec3 R = reflect(-V,N);
    float nv = clamp(dot(N,V),0.,1.);
    float fresnel = pow(1.-nv,5.);
    vec3 p = worldPos/size - vec3(0.,.5,0.);
    float foot = smoothstep(.0,.24,worldPos.y/size.y);
    float key = max(0.,dot(N,normalize(vec3(-.63,.74,.41))));
    float rim = max(0.,dot(N,normalize(vec3(.66,.47,-.72))));
    vec3 diffuse = tint * (vec3(.39,.415,.48) * (.65+.35*N.y)
      + vec3(.89,.95,1.)*key + vec3(.83,.68,.5)*rim);
    vec3 spec = mix(vec3(.038),tint,metal);
    spec = mix(spec,vec3(1.-rough*.78),fresnel);
    vec3 reflected = studio(R,p,rough);
    vec3 color = diffuse*(1.-metal*.82) + spec*reflected;
    color += reflected*coat*(.028+.11*fresnel);
    color += vec3(.89,.93,1.)*coat*(.008 + .034*pow(max(0.,R.y),7.));
    // Solid neutral-density glazing obscures interior components from every angle.
    if (glazing>.5) {
      float sweep = clamp(.44*R.y + .19*R.z + .37*p.y + .29,0.,1.);
      vec3 sky = vec3(.72,.82,1.) * (.016+.128*sweep*sweep);
      color = tint*.41 + sky*(.16+.5*max(0.,N.y)) + reflected*(.009+.067*fresnel);
      color += vec3(.003,.005,.007)*smoothstep(.3,.92,worldPos.y/size.y);
    }
    color = color*(.52+.48*foot) + emission;
    gl_FragColor = vec4(color,opacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function j(o,n){const e=o.name,y=X.test(e),s=e==="Cover",i=e==="Obsidian",c=o.color.clone();let r=o.roughness??.4,a=o.metalness??.1,v=o.clearcoat??0;i?(c.setHex(2171431),r=.158,a=.64,v=1):y?(c.setHex(1053723),r=.14):e==="MirrorChrome"?(r=.128,c.setHex(13882064)):e==="Tire"&&(c.setHex(3158067),r=.69);const h=o.emissive?.clone()||new _(0);return h.multiplyScalar(o.emissiveIntensity??1),e==="TailLED"&&h.setRGB(1.25,.008,.002),e==="LED"&&h.setRGB(2.48,2.86,3.38),new q({name:e,vertexShader:Y,fragmentShader:Z,transparent:s,side:U,forceSinglePass:!0,depthWrite:!s,uniforms:{size:{value:n},tint:{value:c},emission:{value:h},metal:{value:a},rough:{value:r},coat:{value:v},glazing:{value:+y},opacity:{value:s?.23:1}}})}function ee(o,n){const e=n.x*1.53,y=n.z*2.17,s=document.createElement("canvas");s.width=512,s.height=256;const i=s.getContext("2d");i.translate(256,128),i.scale(512/e,256/y);function c(f,p,x,l,g){i.save(),i.translate(f,p),i.scale(x,l);const M=i.createRadialGradient(0,0,0,0,0,1);M.addColorStop(0,"rgba(0,0,0,"+g+")"),M.addColorStop(.46,"rgba(0,0,0,"+g*.64+")"),M.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=M,i.fillRect(-1,-1,2,2),i.restore()}c(0,0,n.x*.72,n.z*1.03,.72);for(const f of[-.32,-.16,0,.16,.32])c(f*n.x,0,n.x*.25,n.z*.735,.93);const r=[],a=new R;o.updateMatrixWorld(!0),o.traverse(f=>{if(!f.isMesh||f.material.name!=="Tire")return;const p=f.geometry.attributes.position;for(let x=0;x<p.count;x+=3){if(a.fromBufferAttribute(p,x).applyMatrix4(f.matrixWorld),a.y>.055)continue;let l=r.find(g=>Math.abs(g.x-a.x)<.56&&Math.sign(a.z)===Math.sign(g.z));l||(l={x:a.x,z:a.z,n:0},r.push(l)),l.n++,l.x+=(a.x-l.x)/l.n,l.z+=(a.z-l.z)/l.n}});for(const{x:f,z:p}of r)c(f,p,.62,.4,.84),c(f,p,.29,.19,.97);const v=new H(s),h=new I({map:v,transparent:!0,depthWrite:!1,toneMapped:!1}),u=new O(new V(e,y),h);return u.rotation.x=-Math.PI/2,u.position.y=-.005,u.renderOrder=-1,u}async function re(o,n,e=()=>!1){if(e())return;const y=await K(n.file);if(e())return;const s=new E({alpha:!0,antialias:!0,powerPreference:"high-performance"});s.setClearColor(0,0),s.toneMapping=G,s.toneMappingExposure=1.03;const i=s.domElement;i.setAttribute("aria-hidden","true"),Object.assign(i.style,{display:"block",width:"100%",height:"100%",pointerEvents:"none"});const c=new L,r=new R(n.length,n.height,n.width),a=new T(29,1,.01*r.x,10*r.x),v=y.clone(!0),h=new Map,u=new Map,f=t=>(h.has(t)||h.set(t,j(t,r)),h.get(t));v.traverse(t=>{if(!t.isMesh)return;if(Q.test(t.material.name)){t.visible=!1;return}const m=t.geometry;if(!u.has(m)){const z=new B;for(const[d,w]of Object.entries(m.attributes))z.setAttribute(d,w);z.setIndex(m.index);for(const d of m.groups)z.addGroup(d.start,d.count,d.materialIndex);m.boundingSphere&&(z.boundingSphere=m.boundingSphere.clone()),u.set(m,z)}t.geometry=u.get(m),t.material=Array.isArray(t.material)?t.material.map(f):f(t.material)});const p=ee(v,r);c.add(v,p);let x=0,l=0,g=!1;function M({theta:t=-.73,phi:m=.16,zoom:z=1}={}){if(g||e())return;const d=o.clientWidth,w=o.clientHeight;if(!d||!w)return;if(d!==x||w!==l){x=d,l=w;const P=d<760||navigator.hardwareConcurrency<=4,W=P?79e4:2048e3,N=Math.min(Math.max(P?1:1.25,window.devicePixelRatio||1),P?1.8:2,Math.sqrt(W/(d*w)));s.setSize(Math.round(d*N),Math.round(w*N),!1);const S=d/w,D=Math.min(.78,.68*r.x/(S*r.y));a.aspect=S,a.fov=F.radToDeg(2*Math.atan(.25/(S*D))),a.updateProjectionMatrix()}const C=2*r.x/Math.max(.01,z);a.position.set(C*Math.cos(m)*Math.sin(t),.5*r.y+C*Math.sin(m),C*Math.cos(m)*Math.cos(t)),a.lookAt(0,.5*r.y,0),s.render(c,a)}function k(){g||(g=!0,i.remove(),p.material.map.dispose(),p.material.dispose(),p.geometry.dispose(),h.forEach(t=>t.dispose()),u.forEach(t=>t.dispose()),c.clear(),s.dispose(),s.forceContextLoss())}o.appendChild(i);try{return M(),{render:M,destroy:k}}catch(t){throw k(),t}}export{re as solid};
