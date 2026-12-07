import * as T from 'three';
const v=(x,y)=>new T.Vector2(x,y);
export function makeLens(el,cut=false){
 let renderer;
 try{renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});}catch{return null;}
 renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.55));
 renderer.setClearColor(0,0);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.28;
 el.append(renderer.domElement);
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.1,100);
 const holder=new T.Group();scene.add(holder);
 const craft=new T.Group();holder.add(craft);craft.rotation.z=-Math.PI/2;
 const matte=new T.MeshStandardMaterial({color:'#282623',metalness:.62,roughness:.46});
 const bright=new T.MeshStandardMaterial({color:'#8a8175',metalness:.72,roughness:.29});
 const dark=new T.MeshStandardMaterial({color:'#10100f',metalness:.45,roughness:.56});
 const orange=new T.MeshStandardMaterial({color:'#f66438',emissive:'#671908',emissiveIntensity:.35,roughness:.4});
 const glass=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:`
 varying vec3 nv; varying vec3 eye; varying vec3 p;
 void main(){vec4 q=modelViewMatrix*vec4(position,1.0);p=position; nv=normalize(normalMatrix*normal);eye=normalize(-q.xyz);gl_Position=projectionMatrix*q;}`,
 fragmentShader:`
 varying vec3 nv; varying vec3 eye; varying vec3 p;
 void main(){vec3 n=normalize(nv);float f=1.-abs(dot(n,normalize(eye)));float r=length(p.xz);float sx=(p.x+.27)*2.;float sz=(p.z-.22)*6.8;float st=(p.z+p.x*.57-.1)*14.;float shine=exp(-sx*sx-sz*sz);float streak=exp(-st*st)*.43;vec3 c=mix(vec3(.064,.033,.066),vec3(.7,.32,.13),pow(f,1.7));c+=vec3(1.,.57,.29)*(shine*.41+streak)*(1.-smoothstep(.11,.68,r));c+=vec3(.54,.14,.055)*exp(-abs(r-.57)*32.)*.4;gl_FragColor=vec4(c,1.);}`});
 function ring(parent,outer,inner,depth,y,mat){
   const g=new T.LatheGeometry([v(inner,-depth/2),v(outer-.025,-depth/2),v(outer,-depth/2+.025),v(outer,depth/2-.025),v(outer-.025,depth/2),v(inner,depth/2),v(inner,-depth/2)],96);
   const m=new T.Mesh(g,mat);m.position.y=y;parent.add(m);return m;
 }
 function optic(parent,r,y,bulge=.15){
  const points=[];for(let i=0;i<=24;i++){const t=i/24;points.push(v(r*t,bulge*(1-t*t)));}
  const m=new T.Mesh(new T.LatheGeometry(points,100),glass);m.position.y=y;parent.add(m);
 }
 const base=[-1.04,-.38,.29,.92], groups=base.map(y=>{const g=new T.Group();g.position.y=y;craft.add(g);return g});
 ring(groups[0],.96,.63,.45,0,dark);ring(groups[0],1.01,.69,.105,.18,bright);ring(groups[0],.83,.55,.15,-.29,matte);if(cut)optic(groups[0],.55,-.14,.072);
 ring(groups[1],1.035,.78,.78,0,matte);ring(groups[1],1.046,.87,.05,-.42,bright);ring(groups[1],1.05,.87,.04,.43,bright);
 const knurl=new T.InstancedMesh(new T.BoxGeometry(.047,.61,.044),bright,124),o=new T.Object3D();
 for(let i=0;i<124;i++){const a=i*2*Math.PI/124;o.position.set(Math.cos(a)*1.028,0,Math.sin(a)*1.028);o.rotation.y=-a;o.updateMatrix();knurl.setMatrixAt(i,o.matrix);}
 groups[1].add(knurl);
 ring(groups[2],1.007,.67,.33,0,matte);ring(groups[2],1.025,.72,.048,-.18,dark);ring(groups[2],1.03,.72,.06,.17,bright);
 if(cut){for(let i=0;i<9;i++){const a=i*Math.PI*2/9;const mesh=new T.Mesh(new T.BoxGeometry(.49,.025,.17),bright);mesh.rotation.y=-a+.47;mesh.position.set(Math.cos(a)*.49,.04,Math.sin(a)*.49);groups[2].add(mesh);}}
 const idx=new T.Mesh(new T.BoxGeometry(.21,.044,.032),orange);idx.position.set(.95,.12,.345);idx.rotation.y=-.34;groups[2].add(idx);
 ring(groups[3],1.1,.76,.55,-.02,matte);ring(groups[3],1.13,.93,.14,.21,bright);ring(groups[3],1.08,.89,.07,.296,dark);
 for(let i=0;i<6;i++)ring(groups[3],.946-i*.018,.835-i*.017,.034,.276-i*.045,i%2?bright:dark);
 optic(groups[3],.755,.095,.18);
 const ambient=new T.HemisphereLight('#fce6ce','#594b53',2.25);scene.add(ambient);
 for(const [c,k,x,y,z] of [['#ffe4cf',5.1,3,6,4],['#a6b1e6',2.7,-4,2,3],['#f37c51',3.1,1,-4,2],['#fff9f1',4,-2,2,-5]]){const l=new T.DirectionalLight(c,k);l.position.set(x,y,z);scene.add(l);}
 let progress=0,aimX=0,aimY=0,alive=true;
 function paint(){if(!alive)return;const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;const a=w/h;
  const rSize=renderer.getSize(new T.Vector2());if(rSize.x!==w||rSize.y!==h){camera.aspect=a;camera.updateProjectionMatrix();renderer.setSize(w,h,false);}
  const scale=cut?1.03:1.13;holder.scale.setScalar(scale);
  const phone=a<1.1;
  camera.position.set(cut?2.5:3.8,cut?2.1:2.4,cut?(phone?8.35:7.1):(phone?8:6.95));camera.lookAt(0,0,0);
  holder.rotation.set(cut?-.04:-.09+aimY*.13,cut?-.16-.27*progress:-.48+.94*progress+aimX*.24,cut?.25:.26-.20*progress);
  holder.position.y=cut?0:(phone?-.09:-.17);
  groups.forEach((g,i)=>{g.position.y=base[i]+(cut?(i-1.5)*(.14+.82*progress):0)});
  renderer.render(scene,camera);
 }
 const ro=new ResizeObserver(paint);ro.observe(el);paint();
 return {set(p,x=0,y=0){progress=p;aimX=x;aimY=y;paint();},dispose(){alive=false;ro.disconnect();const gg=new Set(),mm=new Set();scene.traverse(o=>{if(o.geometry)gg.add(o.geometry);if(o.material)mm.add(o.material)});gg.forEach(g=>g.dispose());mm.forEach(m=>m.dispose());renderer.dispose();renderer.domElement.remove();}};
}
