import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { WebGLPathTracer } from 'three-gpu-pathtracer';
const mat=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.42,clearcoat:.35,clearcoatRoughness:.3,...o});
const M={blue:mat('#0a5af2'),sky:mat('#2aa4fb'),glass:mat('#3db0ff',{roughness:.15,clearcoat:1,clearcoatRoughness:.05}),white:mat('#f4f4f6'),silver:mat('#c9ccd2',{metalness:.45,roughness:.32}),grey:mat('#d3d5da')};
const mesh=(g,m,p=[0,0,0],r=[0,0,0])=>{const o=new T.Mesh(g,M[m]);o.position.set(...p);o.rotation.set(...r);return o};
const box=(w,h,d,r,m,p,rot)=>mesh(new RoundedBoxGeometry(w,h,d,8,r),m,p,rot);
const roundPoly=(pts,r)=>{const s=new T.Shape();const n=pts.length;pts.forEach((p,i)=>{const a=new T.Vector2(...pts[(i+n-1)%n]),b=new T.Vector2(...p),c=new T.Vector2(...pts[(i+1)%n]);const k=Math.min(r,a.distanceTo(b)/2.1,c.distanceTo(b)/2.1);const u=b.clone().add(a.sub(b).setLength(k)),v=b.clone().add(c.sub(b).setLength(k));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);s.quadraticCurveTo(b.x,b.y,v.x,v.y)});s.closePath();return s};
const ext=(s,d,b,m,p,r)=>{const g=new T.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:8,curveSegments:32});g.translate(0,0,-(d-2*b)/2);return mesh(g,m,p,r)};
const arch=(w,h)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h-w/2);s.absarc(0,h-w/2,w/2,0,Math.PI);s.closePath();return s};
const grp=(...a)=>{const g=new T.Group();g.add(...a.flat());return g};
const disc=(r,d,m,p)=>{const s=new T.Shape();s.absarc(0,0,r,0,Math.PI*2);return ext(s,d,Math.min(.05,d/2.2),m,p)};
const ball=(r,m,p,s=[1,1,1])=>{const o=mesh(new T.SphereGeometry(r,48,32),m,p);o.scale.set(...s);return o};
const win=(p,r=[0,0,0],w=.62,h=.66)=>{const g=grp(box(w,h,.12,.06,'grey'),box(w-.16,h-.16,.15,.04,'glass'),box(.045,h-.14,.17,.02,'white'),box(w-.14,.045,.17,.02,'white'),box(w+.12,.11,.22,.05,'grey',[0,-h/2-.02,.04]));g.position.set(...p);g.rotation.set(...r);return g};
const tree=(x,z,s=1)=>{const g=grp(mesh(new T.CylinderGeometry(.2,.17,.2,40),'white',[0,.1,0]),ball(.25,'blue',[0,.58,0],[1,1.5,1]));g.position.set(x,.2,z);g.scale.setScalar(s);return g};
const house=(base=true)=>grp(
  base?box(3.5,.26,2.9,.12,'silver',[0,.1,.12]):[],
  ext(roundPoly([[-1.1,.2],[1.1,.2],[1.1,1.65],[0,2.62],[-1.1,1.65]],.08),2,.07,'white'),
  ext(roundPoly([[-1.5,1.22],[0,2.54],[1.5,1.22],[1.74,1.5],[0,3.02],[-1.74,1.5]],.13),2.5,.1,'blue'),
  box(.46,.95,.46,.07,'white',[.78,2.6,-.45]),box(.6,.2,.6,.08,'silver',[.78,3.08,-.45]),
  ext(arch(.86,1.3),.16,.05,'grey',[.0,.2,1.02]),ext(arch(.66,1.17),.2,.05,'blue',[0,.22,1.05]),ball(.07,'silver',[.2,.76,1.19]),
  disc(.32,.16,'grey',[0,1.98,1.02]),disc(.23,.2,'glass',[0,1.98,1.04]),
  win([-1.1,.98,0],[0,-Math.PI/2,0],.8,.7),
  base?[box(1.1,.14,.42,.06,'white',[0,.28,1.28]),tree(1.28,1.1),ball(.2,'sky',[-1.2,.4,1.2])]:[]);
const shop=()=>{const g=grp(box(3.7,.26,2.8,.12,'silver',[0,.1,.14]),box(3,2.75,1.9,.12,'white',[0,1.55,0]),box(3.25,.3,2.15,.13,'silver',[0,2.95,0]),box(1.2,.28,.9,.12,'white',[.5,3.16,-.2]),
  box(2.1,.5,.2,.12,'blue',[0,2.52,1]),box(1.1,.15,.12,.07,'sky',[.14,2.52,1.1]),ball(.11,'sky',[-.66,2.52,1.1],[1,1,.6]),
  box(1.55,1.12,.14,.07,'grey',[-.55,1,.97]),box(1.37,.94,.18,.05,'glass',[-.55,1,.98]),box(.05,.94,.2,.02,'white',[-.55,1,.99]),box(1.7,.14,.3,.06,'silver',[-.55,.42,1.04]),
  box(.84,1.5,.14,.07,'grey',[.85,.95,.97]),box(.66,1.36,.18,.05,'blue',[.85,.93,.98]),box(.4,.6,.2,.05,'glass',[.85,1.15,.99]),ball(.06,'silver',[.62,.75,1.1]),
  win([-1.5,1.75,0],[0,-Math.PI/2,0],.8,.75),tree(1.55,1.2,.95),ball(.19,'sky',[-1.55,.38,1.2]));
  const n=5,w=.66;for(let i=0;i<n;i++){const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(-w/2,-.72);s.absarc(0,-.72,w/2,Math.PI,0,false);s.lineTo(w/2,0);s.closePath();g.add(ext(s,.18,.07,i%2?'white':'blue',[(i-2)*w*.99,2.2,1.02],[-.72,0,0]))}
  g.add(box(3.34,.2,.24,.09,'blue',[0,2.2,1.02]));return g};
const cal=()=>{const g=grp(box(3,2.9,.55,.24,'white',[0,1.5,0]),ext((()=>{const s=new T.Shape(),w=1.54;s.moveTo(-w,0);s.lineTo(w,0);s.lineTo(w,.6);s.quadraticCurveTo(w,.88,w-.28,.88);s.lineTo(-w+.28,.88);s.quadraticCurveTo(-w,.88,-w,.6);s.closePath();return s})(),.66,.07,'blue',[0,2.14,0]));
  for(const x of[-.8,.8])g.add(mesh(new T.TorusGeometry(.27,.085,24,64),'silver',[x,2.98,.2],[0,Math.PI/2,0]),disc(.14,.06,'sky',[x,2.72,.33]));
  for(let r=0;r<3;r++)for(let c=0;c<4;c++)g.add(box(.42,.36,.12,.05,r===0&&c===1?'sky':'grey',[-1+c*.66,1.78-r*.56,.29]));
  const h=house(false);h.scale.setScalar(.66);h.position.set(.95,-.2,1.15);g.add(h);return g};
const env=()=>{const w=512,h=256,d=new Float32Array(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=y/h,u=x/w,i=(y*w+x)*4;let L=.55+.55*v;const blob=(cu,cv,su,sv,p)=>{const a=Math.min(Math.abs(u-cu),1-Math.abs(u-cu))/su,b=(v-cv)/sv;return p*Math.exp(-(a**4+b**4))};L+=blob(LU,.78,.09,.12,7)+blob((LU+.32)%1,.62,.06,.16,1.6);d.set([L,L,L*1.02,1],i)}const t=new T.DataTexture(d,w,h,T.RGBAFormat,T.FloatType);t.mapping=T.EquirectangularReflectionMapping;t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t};
const LU=.62;
window.run=async(kind,size,samples)=>{
  const r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(size,size);r.setClearColor(0,0);r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=.82;document.body.replaceChildren(r.domElement);
  const sc=new T.Scene();sc.environment=env();const o={house,shop,cal}[kind]();sc.add(o);
  const cam=new T.PerspectiveCamera(20,1,.1,100);const dir=new T.Vector3(...(kind==='cal'?[-.42,.3,1]:kind==='house'?[-.5,.34,1]:[-.55,.4,1])).normalize();
  // 화면에 맞추기: 모든 꼭짓점을 투영해 가운데와 크기를 맞춘다 (원본 팩처럼 가장자리에 약 12% 여백)
  sc.updateMatrixWorld(true);const pts=[];o.traverse(m=>{if(m.isMesh){const a=m.geometry.attributes.position;for(let i=0;i<a.count;i+=3)pts.push(new T.Vector3().fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld))}});
  const tgt=new T.Vector3(0,1.5,0);let dist=14;for(let k=0;k<14;k++){cam.position.copy(tgt).addScaledVector(dir,dist);cam.lookAt(tgt);cam.updateMatrixWorld();let a=[9,9],b=[-9,-9];for(const p of pts){const q=p.clone().project(cam);a=[Math.min(a[0],q.x),Math.min(a[1],q.y)];b=[Math.max(b[0],q.x),Math.max(b[1],q.y)]}const hh=Math.tan(T.MathUtils.degToRad(10))*dist;tgt.addScaledVector(new T.Vector3().setFromMatrixColumn(cam.matrixWorld,0),(a[0]+b[0])/2*hh).addScaledVector(new T.Vector3().setFromMatrixColumn(cam.matrixWorld,1),(a[1]+b[1])/2*hh);dist*=Math.max(b[0]-a[0],b[1]-a[1])/2/.76}
  const gl=r.getContext(),e=gl.getExtension('WEBGL_debug_renderer_info');window.gpu=e&&gl.getParameter(e.UNMASKED_RENDERER_WEBGL);
  const pt=new WebGLPathTracer(r);pt.bounces=5;pt.renderScale=1;pt.tiles.set(2,2);pt.minSamples=1;pt.fadeDuration=0;pt.rasterizeScene=false;pt.setScene(sc,cam);for(let i=0;i<60;i++){pt.renderSample();await new Promise(f=>setTimeout(f,20))}pt.reset();
  const t0=performance.now();while(pt.samples<samples&&performance.now()-t0<100000){pt.renderSample();await new Promise(f=>setTimeout(f))}
  window.info=`${pt.samples|0} samples ${(performance.now()-t0)/1000|0}s ${window.gpu}`;return r.domElement.toDataURL('image/png')};
