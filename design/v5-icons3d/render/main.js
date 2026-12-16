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

M.navy=mat('#0639b4');M.line=mat('#b9bec9');M.tan=mat('#e2b27c');
// 뾰족한 모양용: 윤곽 바깥으로 둥글려 모서리가 꼬이지 않게 한다
const ext2=(s,d,b,m,p,r)=>{const g=new T.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:0,bevelSegments:10,curveSegments:32});g.translate(0,0,-(d-2*b)/2);return mesh(g,m,p,r)};
const V=(p)=>new T.Vector3(...p);
// 둥근 끝을 가진 관 (글자, 체크, 화살표)
const tube=(pts,r,m,p=[0,0,0],curved=false)=>{const g=new T.Group();if(curved){const c=new T.CatmullRomCurve3(pts.map(V));g.add(mesh(new T.TubeGeometry(c,96,r,20),m))}else for(let i=0;i<pts.length-1;i++)g.add(mesh(new T.TubeGeometry(new T.LineCurve3(V(pts[i]),V(pts[i+1])),1,r,24),m));for(const q of curved?[pts[0],pts.at(-1)]:pts)g.add(ball(r,m,q));g.position.set(...p);return g};
const cyl=(r1,r2,h,m,p,r)=>mesh(new T.CylinderGeometry(r1,r2,h,64),m,p,r);
const at=(g,p=[0,0,0],r=[0,0,0],k=1)=>{g.position.set(...p);g.rotation.set(...r);g.scale.setScalar(k);return g};
const coin=(r,d,m,rim)=>grp(disc(r,d,rim),disc(r*.84,d+.1,m));
const badge=(m,...inner)=>grp(disc(.74,.26,'white'),disc(.62,.36,m),...inner);
const check=(k=1)=>tube([[-.27*k,.0,0],[-.07*k,-.2*k,0],[.29*k,.2*k,0]],.075*k,'white',[0,0,.2]);
const bubble=(w,h,d,m,side=-1)=>{const b=.12,x=w/2-b,y=h/2-b,r=Math.min(.45,h/2.6),s=new T.Shape(),k=.5522*r;
  s.moveTo(-x+r,y);s.lineTo(x-r,y);s.bezierCurveTo(x-r+k,y,x,y-r+k,x,y-r);s.lineTo(x,-y+r);s.bezierCurveTo(x,-y+r-k,x-r+k,-y,x-r,-y);s.lineTo(-x+r,-y);s.bezierCurveTo(-x+r-k,-y,-x,-y+r-k,-x,-y+r);s.lineTo(-x,y-r);s.bezierCurveTo(-x,y-r+k,-x+r-k,y,-x+r,y);
  const f=side,t=roundPoly([[f*(x-1.15),-y+.2],[f*(x-.3),-y+.2],[f*(x-.22),-y-.5]].sort(()=>0),.1);return grp(ext2(s,d,b,m),ext2(t,d*.86,b*.8,m))};
const shield=(k)=>{const s=new T.Shape();s.moveTo(0,1.6*k);s.bezierCurveTo(.5*k,1.22*k,.95*k,1.1*k,1.38*k,1.08*k);s.bezierCurveTo(1.46*k,-.3*k,1.05*k,-1.15*k,0,-1.66*k);s.bezierCurveTo(-1.05*k,-1.15*k,-1.46*k,-.3*k,-1.38*k,1.08*k);s.bezierCurveTo(-.95*k,1.1*k,-.5*k,1.22*k,0,1.6*k);return s};
const pen=()=>grp(cyl(.19,.19,1.35,'blue',[0,.3,0]),cyl(.2,.2,.14,'silver',[0,-.36,0]),cyl(.19,.05,.42,'white',[0,-.63,0]),cyl(.05,.015,.12,'navy',[0,-.9,0]),cyl(.2,.2,.2,'sky',[0,.98,0]),ball(.2,'sky',[0,1.08,0],[1,.6,1]));
const O={
 contract:()=>grp(box(2.35,3,.24,.11,'white',[0,1.5,0]),box(2.35,.62,.3,.11,'blue',[0,2.7,0]),box(.9,.13,.1,.05,'white',[-.5,2.7,.15]),box(1.6,.14,.1,.05,'line',[-.1,2.02,.11]),box(1.15,.14,.1,.05,'line',[-.32,1.64,.11]),
   tube([[-.8,.72,0],[-.58,1,0],[-.4,.66,0],[-.18,.95,0],[.02,.7,0],[.2,.78,0]],.06,'blue',[0,0,.15],true),at(pen(),[.92,1.32,.5],[.15,0,-.62],1.12)),
 review:()=>grp(box(2.5,3.1,.26,.12,'blue',[0,1.5,0]),box(2.06,2.55,.2,.08,'white',[0,1.4,.1]),box(1.1,.42,.36,.12,'silver',[0,2.92,.12]),box(.56,.34,.3,.12,'silver',[0,3.14,.08]),
   ...[2.16,1.72,1.28].flatMap((y,i)=>[disc(.1,.1,'sky',[-.7,y,.21]),box([1,.8,.55][i],.14,.1,.05,'line',[[.05,-.05,-.17][i],y,.2])]),at(badge('sky',check(1.15)),[1.0,.52,.42])),
 card:()=>at(grp(box(3.5,2.25,.2,.09,'blue',[0,0,0]),box(3.5,.42,.215,.04,'navy',[0,.58,0]),box(.62,.46,.1,.07,'silver',[-1.15,-.12,.09]),box(.62,.03,.11,.01,'line',[-1.15,-.12,.095]),box(.03,.46,.11,.01,'line',[-1.15,-.12,.095]),
   ...[0,1,2].map(i=>box(.42,.13,.08,.05,'white',[-1.25+i*.56,-.74,.09])),disc(.3,.1,'white',[.92,-.6,.1]),disc(.3,.12,'sky',[1.26,-.6,.1])),[0,1.5,0],[-.12,.12,.16]),
 send:()=>grp(ext2(roundPoly([[1.75,3.2],[-1.85,1.95],[-.72,1.3]],.1),.3,.1,'sky',[0,0,.1],[0,0,0]),ext2(roundPoly([[1.75,3.2],[-.05,.85],[.95,-.1]],.1),.3,.1,'blue',[0,0,.1]),ext2(roundPoly([[1.6,3],[-.72,1.3],[-.62,.02],[-.05,.85]],.08),.24,.08,'navy',[0,0,-.16])),
 faq:()=>grp(at(bubble(3,2.5,.62,'blue'),[0,1.75,0]),tube([[-.46,.42,0],[-.36,.72,0],[0,.88,0],[.38,.7,0],[.42,.36,0],[.14,.08,0],[0,-.2,0]],.145,'white',[0,1.72,.36],true),ball(.17,'white',[0,1.08,.36])),
 chat:()=>grp(at(bubble(2.2,1.6,.5,'sky',1),[.95,1.15,-.5]),at(bubble(2.7,2,.56,'blue'),[-.35,2.05,.25]),...[-.65,0,.65].map(x=>ball(.2,'white',[x-.35,2.05,.54],[1,1,.6]))),
 partner:()=>{const h=.95,r=.4,L=new T.Shape(),R=new T.Shape();const c=.05;
   L.moveTo(-1.6,-h);L.lineTo(0,-h);L.lineTo(0,-r*.7);L.absarc(.32,0,r,-Math.PI*.75,Math.PI*.75,false);L.lineTo(0,h);L.lineTo(-.45,h);L.lineTo(-.5,h);L.absarc(-.8,h+.3,r,-Math.PI*.25,Math.PI*1.25,false);L.lineTo(-1.6,h);L.closePath();
   const q=r+c*.5;R.moveTo(1.75,-h);R.lineTo(1.75,h);R.lineTo(c,h);R.lineTo(c,q*.7);R.absarc(.32+c*.4,0,q,Math.PI*.78,-Math.PI*.78,true);R.lineTo(c,-h);R.lineTo(.65,-h);R.absarc(.98,-h-.28,r,Math.PI*.75,Math.PI*2.25,false);R.closePath();
   return at(grp(ext(L,.62,.09,'blue'),ext(R,.62,.09,'sky',[.03,0,0])),[0,1.5,0],[0,0,.14])},
 secure:()=>grp(ext(shield(1),.5,.14,'silver',[0,1.6,0]),ext(shield(.84),.64,.1,'blue',[0,1.6,.04]),mesh(new T.TorusGeometry(.33,.1,24,64,Math.PI),'silver',[0,1.86,.42]),cyl(.1,.1,.28,'silver',[-.33,1.74,.42]),cyl(.1,.1,.28,'silver',[.33,1.74,.42]),box(1.08,.84,.36,.14,'white',[0,1.32,.42]),ball(.13,'blue',[0,1.4,.6],[1,1,.4]),box(.1,.3,.1,.04,'blue',[0,1.24,.59])),
 bank:()=>grp(box(3.7,.26,2.2,.1,'silver',[0,.13,0]),box(3.3,.24,1.9,.1,'white',[0,.36,0]),box(2.7,1.5,1.1,.06,'white',[0,1.15,-.25]),box(.62,1.1,.2,.06,'blue',[0,1,.3]),...[-1.2,-.5,.5,1.2].flatMap(x=>[cyl(.19,.21,1.35,'white',[x,1.18,.6]),box(.54,.14,.54,.05,'silver',[x,.54,.6]),box(.54,.14,.54,.05,'silver',[x,1.86,.6])]),box(3.3,.28,1.9,.1,'silver',[0,2.04,0]),ext2(roundPoly([[-1.66,2.28],[1.66,2.28],[0,3.16]],.12),1.95,.1,'blue'),disc(.27,.16,'white',[0,2.52,.98]),disc(.19,.2,'sky',[0,2.52,1])),
 'no-interest':()=>grp(at(grp(disc(1.5,.46,'silver'),disc(1.27,.56,'blue')),[0,1.6,0]),tube([[-.5,-.6,0],[.5,.6,0]],.12,'white',[0,1.6,.32]),...[[-.5,.42],[.5,-.42]].map(([x,y])=>mesh(new T.TorusGeometry(.21,.105,24,64),'white',[x,1.6+y,.32])),at(badge('sky',tube([[0,.3,0],[0,-.28,0]],.08,'white',[0,0,.2]),tube([[-.25,-.04,0],[0,-.29,0],[.25,-.04,0]],.08,'white',[0,0,.2])),[1.15,.52,.5])),
 receipt:()=>{const p=[[-1.1,3.1],[1.1,3.1],[1.1,.1]];for(let i=1;i<10;i++)p.push([1.1-i*.22,i%2?.36:.1]);p.push([-1.1,.36]);p[2]=[1.1,.1];p[p.length-1]=[-1.1,.1];p.reverse();return grp(ext(roundPoly(p,.06),.26,.08,'white'),box(2.5,.62,.44,.14,'blue',[0,2.94,0]),disc(.17,.12,'sky',[0,2.94,.22]),box(1.5,.14,.1,.05,'line',[0,2.2,.12]),box(1.5,.14,.1,.05,'line',[0,1.84,.12]),box(.7,.14,.1,.05,'line',[-.4,1.48,.12]),box(.62,.24,.14,.08,'sky',[-.44,.92,.12]),box(.74,.24,.14,.08,'blue',[.38,.92,.12]))},
 fast:()=>grp(ext2(roundPoly([[.5,3.2],[-1.2,1.3],[-.1,1.3],[-.5,-.1],[1.2,1.95],[.1,1.95]],.2),.62,.17,'blue'),ext2(roundPoly([[.26,2.6],[-.72,1.5],[.12,1.5],[-.16,.66],[.72,1.75],[-.1,1.75]],.1),.78,.05,'sky')),
 user:()=>{const s=[];for(let i=0;i<=24;i++){const a=i/24*Math.PI/2;s.push(new T.Vector2(1.35*Math.cos(a),1.25*Math.sin(a)))}s.unshift(new T.Vector2(0,-.2),new T.Vector2(1.18,-.2),new T.Vector2(1.31,-.14));return grp(mesh(new T.LatheGeometry(s,96),'blue',[0,.2,0],[0,0,0]),ball(.82,'sky',[0,2.2,0]))},
 menu:()=>grp(...[[2.5,'blue',3],[1.5,'sky',3],[.5,'blue',3]].map(([y,m,w])=>box(w,.56,.56,.27,m,[0,y,0]))),
 play:()=>grp(disc(1.55,.6,'silver',[0,1.5,0]),disc(1.34,.72,'blue',[0,1.5,0]),ext(roundPoly([[-.42,-.68],[.74,0],[-.42,.68]],.2),.3,.1,'white',[0,1.5,.42])),
 close:()=>grp(disc(1.55,.6,'silver',[0,1.5,0]),disc(1.34,.7,'white',[0,1.5,0]),tube([[-.52,-.52,0],[.52,.52,0]],.17,'blue',[0,1.5,.38]),tube([[-.52,.52,0],[.52,-.52,0]],.17,'blue',[0,1.5,.38])),
 arrow:()=>tube([[-.55,2.75,0],[.7,1.5,0],[-.55,.25,0]],.34,'blue'),
 star:()=>{const p=[];for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=i%2?.8:1.7;p.push([r*Math.cos(a),1.5+r*Math.sin(a)])}return ext2(roundPoly(p,.42),.74,.24,'sky')},
};
const FLAT=new Set(['menu','arrow','close','play','star']);
const env=()=>{const w=512,h=256,d=new Float32Array(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=y/h,u=x/w,i=(y*w+x)*4;let L=.55+.55*v;const blob=(cu,cv,su,sv,p)=>{const a=Math.min(Math.abs(u-cu),1-Math.abs(u-cu))/su,b=(v-cv)/sv;return p*Math.exp(-(a**4+b**4))};L+=blob(LU,.78,.09,.12,7)+blob((LU+.32)%1,.62,.06,.16,1.6);d.set([L,L,L*1.02,1],i)}const t=new T.DataTexture(d,w,h,T.RGBAFormat,T.FloatType);t.mapping=T.EquirectangularReflectionMapping;t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t};
const LU=.62;
window.run=async(kind,size,samples)=>{if(!window.warm){window.warm=1;await run(kind,size,2)}
  const r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(size,size);r.setClearColor(0,0);r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=.82;document.body.replaceChildren(r.domElement);
  const sc=new T.Scene();sc.environment=env();const o=O[kind]();sc.add(o);
  const cam=new T.PerspectiveCamera(20,1,.1,100);const dir=new T.Vector3(.../*dir*/(FLAT.has(kind)?[-.3,.22,1]:kind==='bank'?[-.5,.36,1]:[-.42,.28,1])).normalize();
  // 화면에 맞추기: 모든 꼭짓점을 투영해 가운데와 크기를 맞춘다 (원본 팩처럼 가장자리에 약 12% 여백)
  sc.updateMatrixWorld(true);const pts=[];o.traverse(m=>{if(m.isMesh){const a=m.geometry.attributes.position;for(let i=0;i<a.count;i+=3)pts.push(new T.Vector3().fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld))}});
  const tgt=new T.Vector3(0,1.5,0);let dist=14;for(let k=0;k<14;k++){cam.position.copy(tgt).addScaledVector(dir,dist);cam.lookAt(tgt);cam.updateMatrixWorld();let a=[9,9],b=[-9,-9];for(const p of pts){const q=p.clone().project(cam);a=[Math.min(a[0],q.x),Math.min(a[1],q.y)];b=[Math.max(b[0],q.x),Math.max(b[1],q.y)]}const hh=Math.tan(T.MathUtils.degToRad(10))*dist;tgt.addScaledVector(new T.Vector3().setFromMatrixColumn(cam.matrixWorld,0),(a[0]+b[0])/2*hh).addScaledVector(new T.Vector3().setFromMatrixColumn(cam.matrixWorld,1),(a[1]+b[1])/2*hh);dist*=Math.max(b[0]-a[0],b[1]-a[1])/2/.76}
  const gl=r.getContext(),e=gl.getExtension('WEBGL_debug_renderer_info');window.gpu=e&&gl.getParameter(e.UNMASKED_RENDERER_WEBGL);
  const pt=new WebGLPathTracer(r);pt.bounces=5;pt.renderScale=1;pt.tiles.set(2,2);pt.minSamples=1;pt.fadeDuration=0;pt.rasterizeScene=false;pt.setScene(sc,cam);for(let i=0;i<60;i++){pt.renderSample();await new Promise(f=>setTimeout(f,20))}pt.reset();
  const t0=performance.now();while(pt.samples<samples&&performance.now()-t0<100000){pt.renderSample();await new Promise(f=>setTimeout(f))}
  window.info=`${pt.samples|0} samples ${(performance.now()-t0)/1000|0}s ${window.gpu}`;return r.domElement.toDataURL('image/png')};
