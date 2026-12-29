import{S as G,c as x,B as g,i as P,u as R,f as p,C as h,e as u,m as y,v as B,w as _,g as V,x as q,V as D,M as I,y as T,z as j}from"./engine-BO0bTcTI.js";const b=Math.PI,F=(t,e,a)=>new T(t,e,a);function k(t){const e=new Set;t.traverse(a=>{if(a.geometry&&!a.userData.shared&&a.geometry.dispose(),a.material)for(let n of[].concat(a.material))e.has(n)||(e.add(n),n.dispose())})}function W(t,e,a,n){const s=new G;s.background=new x(e?2504526:1382429);const l=new g,o=(r,f,d,v,S,M,C,z)=>{const w=new p(l,new u({color:new x(C).multiplyScalar(z)}));return w.position.set(r,f,d),w.scale.set(v,S,M),s.add(w),w},i=16762765;if(o(0,-1.8,0,50,.1,50,7041916,.56),o(-2,4,3,11,.08,e?.76:1.34,15003135,e?2.4:4).rotation.z=.04,o(0,3,-3.9,13,.04,.22,16773083,e?3:5),o(-6,2,-1,.2,1,5,15002111,1.52).rotation.y=.3,o(2,5,5,14,.15,.25,15594751,8),o(0,1.8,6,18,.29,.24,i,1.8),o(-2,.35,6,15,.14,.15,15265279,1.65),o(7,2,.2,.06,4,.42,i,5),e){for(let r=-8;r<9;r++)o(r*1.16,1.8,-6,.33,2.5,.25,i,1.14),o(r*1.16,3.6,-5.6,.47,.08,2.1,16765331,2.82),o(r*1.16,1.05,7,.12,1.6,.15,i,2.5),o(-7.5,1.43,r,.1,.8,.14,i,3.8);o(-1,7,0,8,.1,12,10406655,.93)}if(n){n.colorSpace=P,n.wrapS=R,n.repeat.x=3,n.offset.x=.34;const r=new p(new h(6.8,7.8,8.45,96,1,!0),new u({map:n,color:new x(1.8,1.8,1.8),side:y}));r.position.y=2.48,s.add(r);for(let f=0;f<12;f++){const d=f*.67-3.8;o(d,3.18,-3.32,.035,.063,4.2,i,1.34);for(let v=0;v<8;v++)o(d,3.09,-5.3+v*.47,.065,.042,.052,i,7.8)}}const c=new B(t),m=c.fromScene(s,.018,.1,55,{size:a?128:256});return k(s),c.dispose(),m}function O(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),a=e.createRadialGradient(64,64,0,64,64,64);for(const[n,s]of[[0,1],[.08,.93],[.18,.38],[.42,.09],[1,0]])a.addColorStop(n,"rgba(255,255,255,"+s+")");return e.fillStyle=a,e.fillRect(0,0,128,128),new _(t)}function A(t,e){const a=new u({color:1447963}),n=new u({color:16312790}),s=new u({color:9990211}),l=(c,m,r,f)=>{const d=new p(new j(c,f,6,128),r);d.rotation.x=Math.PI/2,d.position.y=m,t.add(d)},o=new p(new h(15*e,15*e,10*e,80,1,!0),new I({color:1974305,side:y,roughness:.48}));o.position.y=4.9*e,t.add(o);for(let c=0;c<52;c++){const m=c*2*b/52,r=new p(new g(.018,10,.018),c%4===0?s:a);r.position.set(Math.sin(m)*14.92,4.8,Math.cos(m)*14.92).multiplyScalar(e),r.scale.y=e,t.add(r)}for(let c=0;c<4;c++)l(3.1*e+c*.16,3.67*e,n,.025);l(3.47*e,.008,s,.009),l(3.54*e,.008,a,.014);const i=new p(new g(20,.012,.012),s);i.position.set(0,.01,-3.6*e),t.add(i)}function H(t,e,a){const n={time:{value:0},door:{value:0},head:{value:1},map:{value:a.texture},outside:{value:t?1:0},size:{value:e},strength:{value:1},aspect:{value:new D}},s=new V(80,80),l=new q({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`
 varying vec3 world;
 void main(){vec4 wp=modelMatrix*vec4(position,1.);world=wp.xyz;gl_Position=projectionMatrix*viewMatrix*wp;}`,fragmentShader:`
 varying vec3 world;
 uniform float time,outside,size,strength,door,head;
 uniform vec2 aspect;
 uniform sampler2D map;
 float hash(vec2 p){return fract(sin(dot(p,vec2(61.7,38.21)))*45739.6);}
 void main(){
  vec2 p=world.xz/size;
  vec2 cell=floor(p*vec2(7.,12.));
  float grain=hash(floor(p*vec2(325.,140.)));
  float wave=(grain-.5)*.009+(hash(cell)-.5)*.013+.0014*sin(18.*p.x+13.*p.y+time*1.4);
  vec2 uv=gl_FragCoord.xy/aspect;
  vec4 reflection=texture2D(map,uv+vec2(wave*.22,wave)*mix(.4,1.,outside));
  float ao=1.-smoothstep(.72,1.29,pow(pow(abs(p.x/2.76),4.)+pow(abs(p.y/1.18),4.),.25));
  float soft=1.-smoothstep(.32,1.44,length(p/vec2(2.82,1.5)));
  float shadow=max(ao*.96,soft*.97);
  float puddle=mix(.37,.71,hash(cell));
  float fade=exp(-length(p)*.12)*strength;
  float a=mix(.295,puddle+.18,outside)*reflection.a*fade;
  vec3 c=vec3(.006,.0063,.007)*(1.+grain*.34)+vec3(.008,.009,.01)*exp(-length(p)*.25);
  c=mix(c,reflection.rgb,a);c*=1.-shadow*.97;
  float alpha=outside>0.?max(shadow,a):1.;
  vec2 v=(p-vec2(.51,1.47))*vec2(1.36,2.37);
  vec2 q=(vec2(p.x,abs(p.y))-vec2(-3.57,.81))*vec2(.82,3.2);
  float amber=exp(-dot(v,v))*door;
  float beam=exp(-dot(q,q))*head;
  c+=(.8+.3*grain)*(vec3(.46,.257,.112)*amber+.083*vec3(.67,.82,1.)*beam);
  gl_FragColor=vec4(c,max(alpha,.66*amber+.32*beam));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`}),o=new p(s,l);return o.rotation.x=-b*.5,o.renderOrder=-1,{mesh:o,uniforms:n}}export{F as V,H as a,A as b,k as d,O as g,W as r};
