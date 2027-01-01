/* コスチュームの形（v237）。体は入っていない（ゲームの体＝コモンと同じ体に、服だけを重ねる）。1 着 1 ファイル：cos-番号.js（作り方は costume/README.md）。一覧は equipment-data.js の PW_COS。
 着る時に、その 1 着だけを読み込む（PWModels.need）。読み終わるまでは、何も着ていない体のまま */
(()=>{const data=window.PW_MODELS=window.PW_MODELS||{out:{}},ask=new Map;
window.PWCos=(name,d)=>{data.out[name]=d};
/* その服が使えるか。まだなら読み込みを始める（失敗したら、10 秒あけてもう一度） */
function need(name){if(data.out[name])return!0;if(window.__noCos)return!1;const c=(PW_DATA.costumes||[]).find(x=>x.name===name),t=ask.get(name);if(!c||!c.f||t&&(!t.err||performance.now()-t.err<1e4))return!1;const q={err:0};ask.set(name,q);const e=document.createElement('script');e.src='cos-'+c.f+'.js';e.onerror=()=>{q.err=performance.now();e.remove()};document.head.append(e);return!1}
const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer,F32=(a,n,f)=>{const o=new Float32Array(a.length);for(let i=0;i<a.length;i++)o[i]=f(a[i],i%n);return o};
function geometry(d,i){const G=d.G||(d.G=[]);if(G[i])return G[i];const e=d.g[i],g=new THREE.BufferGeometry,A=(k,a,n)=>g.setAttribute(k,new THREE.BufferAttribute(a,n));A('position',F32(new Uint16Array(decode(e.p)),3,(v,k)=>e.o[k]+v/65535*e.z[k]),3);A('normal',F32(new Int8Array(decode(e.n)),3,v=>v/127),3);if(e.c)A('color',F32(new Uint8Array(decode(e.c)),3,v=>v/255),3);if(e.u)A('uv',F32(new Uint16Array(decode(e.u)),2,v=>v/65535),2);if(e.b){const q=new Uint8Array(decode(e.b)),n=q.length/3,I=new Uint16Array(n*4),H=new Float32Array(n*4);for(let k=0;k<n;k++){const w=q[k*3+2]/255;I[k*4]=q[k*3];I[k*4+1]=q[k*3+1];H[k*4]=1-w;H[k*4+1]=w}A('skinIndex',I,4);A('skinWeight',H,4);g.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,1.2,0),2.6)}g.setIndex(new THREE.BufferAttribute(e.w?new Uint32Array(decode(e.i)):new Uint16Array(decode(e.i)),1));return G[i]=g}
/* 柄。アロハシャツ（print）は、体の色に合わせて染め直す。同じ色の人どうしは、同じ絵を使う */
const PRT='#ff4a5a',hsl=c=>c.getHSL({}),shade=(c,to)=>{const h=hsl(c),o=hsl(new THREE.Color(PRT)),t=hsl(to);return c.setHSL((1+h.h+t.h-o.h)%1,Math.min(1,h.s*t.s),Math.max(.08,Math.min(.94,h.l+t.l-o.l)))};
function image(d,k){const I=d.I||(d.I={}),q=I[k]||(I[k]={im:new Image,w:[],ok:!1});if(!q.on){q.on=1;q.im.onload=()=>{q.ok=!0;q.w.splice(0).forEach(f=>f())};q.im.src=d.img[k]}return q}
function cloth(d,k,hex){const T=d.T||(d.T=new Map),id=k+'|'+(k==='print'&&hex||'');if(T.has(id))return T.get(id);const q=image(d,k),cv=document.createElement('canvas'),t=new THREE.CanvasTexture(cv);cv.width=cv.height=4;t.flipY=!1;t.anisotropy=4;
const go=()=>{const n=q.im.naturalWidth;cv.width=cv.height=n;const x=cv.getContext('2d');x.drawImage(q.im,0,0);if(k==='print'&&hex){const I=x.getImageData(0,0,n,n),p=I.data,c=shade(new THREE.Color('#db6261'),new THREE.Color(hex)).toArray().map(v=>v*255),o=[219,98,97];for(let i=0;i<p.length;i+=4){const a=Math.max(0,Math.min(1,(244-p[i+1])/146));if(a)for(let j=0;j<3;j++)p[i+j]+=a*(c[j]-o[j])}x.putImageData(I,0,0)}t.needsUpdate=!0};q.ok?go():q.w.push(go);T.set(id,t);return t}
/* パールの光る線：見る向きで光る所が動く */
const pearl=m=>{const u={value:0};m.userData.pearl=u;m.onBeforeCompile=s=>{s.uniforms.pwPearl=u;s.fragmentShader='uniform float pwPearl;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nfloat pwFoil=clamp((1.-min(texelColor.r,min(texelColor.g,texelColor.b))-.03)*7.,0.,1.);totalEmissiveRadiance+=(vec3(.10,.09,.12)+vec3(.30,.27,.33)*pow(max(0.,cos(12.*vUv.x+6.*vUv.y+pwPearl)),6.))*pwFoil;')};return m};
const _pl=new THREE.Vector3;
/* 縫い目（たてに 16 回くり返す）と、ゴーグルの映りこみの絵 */
function picture(d,k){const T=d.T2||(d.T2={});if(T[k])return T[k];const c=document.createElement('canvas'),q=k==='quilt',x=c.getContext('2d');c.width=q?4:512;c.height=q?64:128;
if(q)for(let r=0;r<64;r++){const p=(63.5-r)/32*Math.PI,v=Math.round((1-.21*Math.pow(.5+.5*Math.cos(p),9)+.075*Math.sin(p))/1.075*255);x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(0,r,4,1)}else x.fillStyle='#7a3fc0',x.fillRect(0,0,512,128);
const t=T[k]=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;if(q)t.wrapT=THREE.RepeatWrapping,t.repeat.set(1,16);else{t.minFilter=THREE.LinearFilter;t.generateMipmaps=!1;const i=new Image;i.onload=()=>{x.drawImage(i,0,0,512,128);t.needsUpdate=!0};i.src=d.img[k]}return t}
function material(d,m){const col=new THREE.Color().fromArray(m.c),o={color:col,vertexColors:!!m.v,transparent:m.a<1,opacity:m.a,depthWrite:m.a>=1,side:THREE.DoubleSide,skinning:d.v===2};if(m.t)o.map=m.t==='quilt'||m.t==='mirror'?picture(d,m.t):cloth(d,m.t);if(m.f)o.side=THREE.FrontSide;const q=m.u?new THREE.MeshBasicMaterial(o):new THREE.MeshStandardMaterial({...o,metalness:m.me,roughness:m.ro,emissive:new THREE.Color().fromArray(m.e||[0,0,0])});if(m.t==='pearl')pearl(q);q.userData.cs={d,s:m.s|0,h:m.h|0,tn:m.tn||0,t:m.t};return q}
/* 1 着を組み立てる。材料は人ごとに作り、形（頂点）は使い回す */
const BONES=[[[0.0,1.167,0.0],[0.0,0.0,0.0,1.0]],[[0.0,1.6395,0.0],[0.0,0.0,0.0,1.0]],[[0.0,2.532,0.0],[0.0,0.0,0.0,1.0]],[[-0.25527,2.12072,0.0],[0.0,0.0,-0.099833,0.995004]],[[-0.3102,1.84972,0.0],[0.0,0.0,-0.099833,0.995004]],[[-0.34392,1.68337,0.0],[0.0,0.0,-0.099833,0.995004]],[[0.25527,2.12072,0.0],[0.0,0.0,0.099833,0.995004]],[[0.3102,1.84972,0.0],[0.0,0.0,0.099833,0.995004]],[[0.34392,1.68337,0.0],[0.0,0.0,0.099833,0.995004]],[[-0.17325,1.108,0.0],[0.0,0.0,0.0,1.0]],[[-0.17325,0.646,0.0],[0.0,0.0,0.0,1.0]],[[0.17325,1.108,0.0],[0.0,0.0,0.0,1.0]],[[0.17325,0.646,0.0],[0.0,0.0,0.0,1.0]]];/* 休みの形（まっすぐ立った所）の骨：[場所, 向き]。costume/fit.py の BONES */
function wear(d){const v=new THREE.Group,M=d.m.map(m=>material(d,m)),R=BONES.concat((d.fb||[]).map(p=>[p,[0,0,0,1]])).map(([p,q])=>new THREE.Matrix4().compose(new THREE.Vector3(...p),new THREE.Quaternion(...q),new THREE.Vector3(1,1,1))),bones=R.map(m=>{const b=new THREE.Bone;b.matrixAutoUpdate=!1;b.matrixWorld.copy(m);return b}),skel=new THREE.Skeleton(bones,R.map(m=>m.clone().invert())),I=new THREE.Matrix4;d.g.forEach((e,i)=>{const m=new THREE.SkinnedMesh(geometry(d,i),M[e.m]);m.bindMode='detached';m.bind(skel,I);m.renderOrder=d.m[e.m].l||0;const u=M[e.m].userData.pearl;u&&shine(m,u);d.m[e.m].t==='mirror'&&reflect(m);v.add(m)});let halo=null;if(d.halo){const[p,c,s]=d.halo;halo=new THREE.Sprite(new THREE.SpriteMaterial({map:glow(),color:c,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending}));halo.scale.set(s,s,1);halo.position.fromArray(p);halo.renderOrder=4;halo.userData.p=halo.position.clone();v.add(halo)}v.userData.wear={bones,skel,halo,fz:d.fz||null,hide:d.hide||'',slot:M.filter(m=>m.userData.cs.s===1&&!m.userData.cs.tn),gel:d.gel?1:0};return v}
/* ちょうちんのまわりの、やわらかい光 */
let _gl;const glow=()=>{if(_gl)return _gl;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,.65)');g.addColorStop(.35,'rgba(255,255,255,.24)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return _gl=new THREE.CanvasTexture(c)};
/* ゴーグルの映りこみ：見る向きで色が流れる */
const reflect=m=>{m.onBeforeRender=(r,s,c)=>{_pl.setFromMatrixPosition(c.matrixWorld);m.worldToLocal(_pl);m.material.map.offset.set(-Math.atan2(_pl.x,_pl.z)/(2*Math.PI),-.28*Math.sin(Math.atan2(_pl.y-2.5,Math.hypot(_pl.x,_pl.z))-.075))}};
/* 泡の骨（5 つ）：道の上の場所と大きさ。t は秒 */
const fizz=(f,j,t,p)=>{const[v,o,k]=f[j],u=((t*v+o)%1)*(k.length-1),i=Math.floor(u),a=k[i],b=k[Math.min(i+1,k.length-1)],q=u-i;p.set(a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,a[2]+(b[2]-a[2])*q);return a[3]+(b[3]-a[3])*q};
const shine=(m,u)=>{m.onBeforeRender=(r,s,c)=>{_pl.setFromMatrixPosition(c.matrixWorld);m.worldToLocal(_pl);u.value=6*Math.sin(Math.atan2(_pl.x,_pl.z))+4*_pl.y/Math.max(1,Math.hypot(_pl.x,_pl.z))}};
function build(d){if(d&&d.v===2)return wear(d);if(!d||!d.t)throw Error('costume model');const M=d.m.map(m=>material(d,m)),go=n=>{const o=new THREE.Group;o.name=n.n;n.p&&o.position.fromArray(n.p);n.q?o.quaternion.fromArray(n.q):n.r&&o.rotation.fromArray(n.r);n.s&&o.scale.fromArray(n.s);for(const i of n.g||[]){const e=d.g[i],m=new THREE.Mesh(geometry(d,i),M[e.m]);m.renderOrder=d.m[e.m].l||0;const u=M[e.m].userData.pearl;u&&shine(m,u);o.add(m)}for(const c of n.c||[])o.add(go(c));return o};return go(d.t)}
// Model names are in imported local coordinates; the game root reflects X.
// The real grip arm is selected by the game, not by the imported Hand_R/Hand_L name.
function sideOf(p){return p.arm===p.o.armR?'L':'R'}
function elbowRotation(b,phi){return new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),phi).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),-b))}
function setJoints(v,C,armScale=[1,1],legScale=1){if(!v||!C)return;for(const [model,rig,sg,idx] of [['L','R',1,1],['R','L',-1,0]]){const get=n=>v.getObjectByName(n+'_'+model),a=get('Shoulder'),e=get('Elbow'),h=get('Hip'),k=get('Knee'),shin=get('ShinLower');if(a){a.rotation.set(C['a'+rig+'s'],0,sg*(C['a'+rig+'o']+.12),'XYZ');a.scale.y=armScale[idx]||1}if(e)e.quaternion.copy(elbowRotation(C['a'+rig+'e'], -sg*C['a'+rig+'d']));const hand=get('Hand');if(hand)hand.quaternion.identity();if(h){h.rotation.set(C['l'+rig+'s'],0,sg*C['l'+rig+'o'],'XYZ');h.scale.y=legScale||1}if(k)k.rotation.x=C['l'+rig+'k'];const sl=v.getObjectByName('ShinLower_'+model+'_mesh');if(sl)sl.rotation.x=C['l'+rig+'b']||0;}const head=v.getObjectByName('Head');if(head){head.rotation.set(C.hNod||0,0,C.hTilt||0,'YXZ');}}
// Look at the actual outgoing horizontal direction without turning the torso.
// Parent world-to-local handles mirrored roots and either team direction.
function lookDirection(v,direction){
 const h=v?.getObjectByName('Head');if(!h||!h.parent||!direction)return null;
 const dir=new THREE.Vector3(direction.x,direction.y||0,direction.z);if(!Number.isFinite(dir.lengthSq())||dir.lengthSq()<1e-10)return null;
 dir.normalize();h.parent.updateWorldMatrix(true,false);
 const o=h.parent.localToWorld(new THREE.Vector3()),local=h.parent.worldToLocal(o.clone().add(dir)).normalize();
 const yaw=Math.atan2(local.x,local.z),pitch=-Math.atan2(local.y,Math.hypot(local.x,local.z));
 const limit=1.48;h.rotation.set(Math.max(-.95,Math.min(.95,pitch)),Math.max(-limit,Math.min(limit,yaw)),0,'YXZ');
 h.updateWorldMatrix(true,true);return {yaw,pitch,limited:Math.abs(yaw)>limit||Math.abs(pitch)>.95};
}
// Before contact look at the incoming ball; after contact blend from the saved impact point to outgoing direction.
function lookBall(v,point,outgoing,age=0){
 const h=v?.getObjectByName('Head');if(!h)return null;
 const origin=h.getWorldPosition(new THREE.Vector3()),dir=point?new THREE.Vector3(point.x,point.y,point.z).sub(origin):null;
 const out=outgoing?new THREE.Vector3(outgoing.x,0,outgoing.z):null;
 if(out&&out.lengthSq()>1e-10){out.normalize();if(dir&&dir.lengthSq()>1e-10){dir.normalize();const u=Math.max(0,Math.min(1,age/.12)),w=u*u*(3-2*u);dir.lerp(out,w);if(dir.lengthSq()<1e-8)dir.copy(out);}else return lookDirection(v,out);}
 return dir?lookDirection(v,dir):null;
}
function attachRacket(v,name,side){let embedded=null;for(const tag of ['R','L']){const h=v.getObjectByName('Hand_'+tag);if(!h)continue;for(const r of h.children.filter(c=>c.name==='Racket')){if(!embedded)embedded=r;h.remove(r)}}const hand=v.getObjectByName('Hand_'+side);const r=name&&data.out[name]?build(data.out[name]):embedded;if(r&&hand){hand.add(r);return r}return null}
// 2026-12-08: costumes whose arms are modelled on the torso (not on the arm joints).
// The arm part of those meshes is cut out by height (model space, metres) and hung on
// pivots that copy the character's shoulder/elbow rotation every frame. top: shoulder cut,
// minZ: parts behind this stay on the torso, elbow/foreZ: forearm = below elbow or in front of foreZ,
// sy/ey/jz: shoulder and elbow pivot height and depth. Values from the mesh layout (provisional).
const ARM_SPLIT={};/* 今は無い */
function rigArms(v,name){const cfg=ARM_SPLIT[name];if(!cfg)return null;const root=v.getObjectByName('Root'),torso=v.getObjectByName('Torso');if(!root||!torso)return null;v.updateWorldMatrix(true,true);const inv=new THREE.Matrix4().copy(root.matrixWorld).invert(),out=[];
 for(const side of ['L','R']){const sh=v.getObjectByName('Shoulder_'+side),el=v.getObjectByName('Elbow_'+side);if(!sh||!el)continue;const sx=Math.sign(sh.position.x);
  const groups=torso.children.filter(g=>!g.name&&!g.isMesh&&Math.sign(g.position.x)===sx&&Math.abs(g.position.x)>.3&&g.position.y>0);
  const parts={up:[],lo:[]},box=new THREE.Box3(),P=new THREE.Vector3();
  const meshes=[];for(const g of groups)g.traverse(o=>{if(o.isMesh)meshes.push(o)});for(const m of meshes){const geo=m.geometry,pos=geo.attributes.position,idx=geo.index.array,M=new THREE.Matrix4().multiplyMatrices(inv,m.matrixWorld),keep=[],up=[],lo=[],y=i=>P.fromBufferAttribute(pos,i).applyMatrix4(M).y,z=i=>P.fromBufferAttribute(pos,i).applyMatrix4(M).z;
   for(let t=0;t<idx.length;t+=3){const a=idx[t],b=idx[t+1],c=idx[t+2],cy=(y(a)+y(b)+y(c))/3,cz=(z(a)+z(b)+z(c))/3,arm=cy<cfg.top&&cz>=cfg.minZ;(!arm?keep:cy>=cfg.elbow&&cz<cfg.foreZ?up:lo).push(a,b,c);if(arm)for(const k of [a,b,c])box.expandByPoint(P.fromBufferAttribute(pos,k).applyMatrix4(M))}
   const sub=list=>{const gg=new THREE.BufferGeometry;gg.setAttribute('position',pos);gg.setAttribute('normal',geo.attributes.normal);gg.setIndex(new THREE.BufferAttribute(new Uint32Array(list),1));return gg};
   if(!up.length&&!lo.length)continue;m.geometry=sub(keep);
   if(up.length)parts.up.push([sub(up),m.material,M]);if(lo.length)parts.lo.push([sub(lo),m.material,M])}
  if(box.isEmpty())continue;const c=box.getCenter(new THREE.Vector3()),B=new THREE.Vector3(c.x,cfg.sy,cfg.jz),E=new THREE.Vector3(c.x,cfg.ey,cfg.jz);
  const ps=new THREE.Group,pe=new THREE.Group;ps.name='CostumeArm_'+side;ps.position.copy(B);pe.position.copy(E).sub(B);ps.add(pe);root.add(ps);
  const hang=(grp,list,origin)=>{for(const [g,mat,M] of list){const mesh=new THREE.Mesh(g,mat);mesh.matrixAutoUpdate=false;mesh.matrix.copy(new THREE.Matrix4().makeTranslation(-origin.x,-origin.y,-origin.z).multiply(M));grp.add(mesh)}};
  hang(ps,parts.up,B);hang(pe,parts.lo,E);
  const rec={sh,el,ps,pe,s0:sh.quaternion.clone(),e0:el.quaternion.clone()};out.push(rec);
  // Follow at every matrix update (including the renderer's), so later arm fitting is included.
  ps.updateMatrix=function(){followOne(rec);THREE.Object3D.prototype.updateMatrix.call(this)}}
 return out.length?out:null}
// Copy the character's arm rotation onto the costume arm pivots (call after the arm pose is final).
function followOne(a){const s0i=a.s0.clone().invert(),e0i=a.e0.clone().invert();a.ps.quaternion.copy(a.sh.quaternion).multiply(s0i);a.pe.quaternion.copy(a.s0).multiply(a.el.quaternion).multiply(e0i).multiply(s0i);a.pe.updateMatrix()}
/* 選んだ色：体の色の所（s 1 芯・2 明るい殻）を置き換える。tn は体の色を明るく（＋）・暗く（−）した所、h はアロハシャツの、柄に合わせて染める所。hex=null で元に戻す */
function tint(v,hex,fin){if(!v||!window.THREE)return;const c=hex==null?null:new THREE.Color(hex),W=new THREE.Color(1,1,1),K=new THREE.Color(0,0,0);v.traverse(n=>{const m=n.isMesh&&n.material,q=m&&m.userData.cs;if(!q||!(q.s||q.h||q.t==='print'))return;const u=m.userData;if(!u.c0)u.c0={c:m.color.clone(),me:m.metalness,ro:m.roughness,em:m.emissive&&m.emissive.clone(),ek:m.emissive&&q.s?Math.max(m.emissive.r,m.emissive.g,m.emissive.b):0};u.c0.ek>.02&&(c?m.emissive.copy(c).multiplyScalar(u.c0.ek):m.emissive.copy(u.c0.em));
if(q.t==='print'){m.map=cloth(q.d,'print',c?'#'+c.getHexString():'');return}if(!c){m.color.copy(u.c0.c);u.c0.me!=null&&(m.metalness=u.c0.me,m.roughness=u.c0.ro);return}if(q.h){m.color.copy(shade(u.c0.c.clone(),c));return}
m.color.copy(c);if(q.tn)m.color.lerp(q.tn>0?W:K,Math.abs(q.tn));if(q.s===2&&fin!=='flat')m.color.lerp(W,.45);if(u.c0.me!=null){if(fin==='metal'){m.metalness=.3;m.roughness=.3}else{m.metalness=u.c0.me;m.roughness=u.c0.ro}}});v.userData.tint=c?hex+(fin||''):null}
function mount(p){const old=p.o.pwVisual;if(old){p.m.remove(old);old.traverse(n=>{if(n.isMesh)n.material.dispose()})}const v=build(data.out[p.eq.c.name]);v.userData.pwArms=rigArms(v,p.eq.c.name);v.scale.setScalar(1.6);p.m.add(v);p.o.pwVisual=v;p.pwV=v;p.pwR=attachRacket(v,p.eq.r?.name,sideOf(p));}
// The wrist joint carries the whole racket. The racket never twists within the hand.
function applyGrip(r,local){if(!r||!local)return;if(r.parent?.name?.startsWith('Hand_')){r.parent.quaternion.copy(local);r.quaternion.identity();}else r.quaternion.copy(local);}
function pose(p){if(!p.pwV)mount(p);for(const c of p.m.children)c.visible=c===p.pwV;const cs=p.o.cs;resetReach(p.pwV);if(!cs)return;setJoints(p.pwV,cs,p.o.armS,p.o.legS);for(const [name,rig] of [["Shoulder_R",p.o.armL],["Shoulder_L",p.o.armR],["Hip_R",p.o.legL],["Hip_L",p.o.legR]]){const j=p.pwV.getObjectByName(name);if(j&&rig)j.rotation.copy(rig.rotation)}if(p.pwR){const side=sideOf(p),e=p.pwV.getObjectByName('Elbow_'+side);const a=p.pwV.getObjectByName("Shoulder_"+side),m=p.o.mmd;const active=m?.id?.startsWith("pw_")&&a&&e;
 const q=active?PWForm.gripQuaternion(THREE,m.id,m.t,a.quaternion,e.quaternion):p.rq.quaternion;
 let local=e?e.quaternion.clone().invert().multiply(q):q;
 if(active){if(m.t>=PWForm.hit[m.id])p.pwGripHold=local.clone();else p.pwGripHold=null;}
 else if(p.pwGripHold)local=p.pwGripHold;
 applyGrip(p.pwR,local);}}
// Fit the grip-side arm toward the actual ball at a dive contact. No bone scaling,
// no root teleportation; report residual when the existing game reach exceeds the visual rig.
// A dive rotates around the body rather than around the planted feet. Recenter the
// visual root continuously around the hip midpoint; simulation position and reach stay unchanged.
function centerDive(v,root,lean){const l=v?.getObjectByName('Hip_L'),r=v?.getObjectByName('Hip_R');if(!l||!r||!root)return;const k=.82*Math.max(0,Math.min(1,(lean-.32)/.78));if(k===0)return;root.updateWorldMatrix(true,true);const h=l.getWorldPosition(new THREE.Vector3()).add(r.getWorldPosition(new THREE.Vector3())).multiplyScalar(.5),o=root.getWorldPosition(new THREE.Vector3());const goal=o.clone().add(new THREE.Vector3((o.x-h.x)*k,0,(o.z-h.z)*k));if(root.parent)root.parent.worldToLocal(goal);root.position.copy(goal);root.updateWorldMatrix(true,true);}
// Lateral manual dive: shared by match and demo. Root tilts about the pelvis, never the wrist.
function lateralDive(v,root,id,t,baseYaw=0,direction=null){
 const c=PWForm.sample(id,t);if(!c||!id.includes("Dive"))return null;
 const sign=(id.includes("back")?1:-1)*(id.endsWith("L")?-1:1);
 let yaw=baseYaw;if(direction&&Math.hypot(direction.x,direction.z)>1e-6){const aim=Math.atan2(-direction.z*sign,direction.x*sign),delta=Math.atan2(Math.sin(aim-baseYaw),Math.cos(aim-baseYaw));const blend=Math.min(1,t/.12,Math.max(0,(1.05-t)/.25));yaw=baseYaw+delta*blend;}
 const origin=root.position.clone(),hipL=v.getObjectByName("Hip_L"),hipR=v.getObjectByName("Hip_R");
 root.quaternion.setFromEuler(new THREE.Euler(0,yaw,0,"YXZ"));root.updateWorldMatrix(true,true);
 const hip=()=>hipL.getWorldPosition(new THREE.Vector3()).add(hipR.getWorldPosition(new THREE.Vector3())).multiplyScalar(.5);
 const before=hip();root.quaternion.setFromEuler(new THREE.Euler(c.lean,yaw+c.yaw,-c.roll,"YXZ"));root.updateWorldMatrix(true,true);
 root.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),PWForm.landingTwist(id,t)));root.updateWorldMatrix(true,true);
 const after=hip(),k=Math.min(1,Math.abs(c.roll)/1.2)*.78;
 const offset=before.clone().sub(after).multiplyScalar(k);offset.y=0;
 if(root.parent){const a=root.parent.worldToLocal(before.clone()),b=root.parent.worldToLocal(before.clone().add(offset));offset.copy(b.sub(a));}
 root.position.copy(origin).add(offset);root.updateWorldMatrix(true,true);
 // Ground the visible body, excluding the racket, while keeping the physics position unchanged.
 const box=new THREE.Box3();v.traverse(o=>{if(!o.isMesh)return;for(let p=o;p&&p!==v;p=p.parent)if(p.name==="Racket")return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();box.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld));});
 if(Number.isFinite(box.min.y)){const lift=-box.min.y;root.position.y+=lift;root.updateWorldMatrix(true,true);}
 return {sign,yaw,roll:c.roll};
}
function fitContact(v,r,side,worldPoint,weight=1,fixedGrip=false,turnLimit=null){
 if(!v||!r||!worldPoint||weight<=0)return null;
 const a=v.getObjectByName('Shoulder_'+side),e=v.getObjectByName('Elbow_'+side),head=r.getObjectByName('RacketHead');if(!a||!e||!head)return null;
 const V=()=>new THREE.Vector3(),baseA=a.quaternion.clone(),baseE=e.quaternion.clone(),hand=r.parent,baseR=hand.quaternion.clone(),parent=a.parent;
 v.updateWorldMatrix(true,true);const target=parent.worldToLocal(worldPoint.clone()),origin=a.position.clone(),want=target.clone().sub(origin);
 if(want.lengthSq()<1e-9)return null;
 const before=head.getWorldPosition(V()).distanceTo(worldPoint),q=new THREE.Quaternion();
 let best={err:before,cost:before,aq:baseA.clone(),eq:baseE.clone(),rq:baseR.clone()};
 // Search elbow flexion and bend-plane direction; the grip moves only in its wrist hinge.
 for(const flex of (turnLimit==null?[0,.08,.18,.32,.48,.68,.90,1.12,1.34,1.56]:[0,.08,.18,.32,.48,.68,.90,1.12,1.34,1.56,1.8,2.05,2.25]))for(const wrist of (fixedGrip?[0]:[0,-.25,.25]))for(const az of (turnLimit==null?[0,-.9,.9]:[0,-.9,.9,-1.8,1.8])){
  a.quaternion.copy(baseA);
  // Remove the old local X flexion using the transformed forearm direction, retaining its yaw.
  const dir=V().set(0,-1,0).applyQuaternion(baseE),phi=Math.atan2(dir.x,dir.z);
  const eb=elbowRotation(flex,(Number.isFinite(phi)?phi:0)+az);
  e.quaternion.copy(eb);applyGrip(r,PWForm.wristHinge(THREE,baseR,wrist));
  const current=parent.worldToLocal(head.getWorldPosition(V())).sub(origin);
  if(current.lengthSq()<1e-9)continue;
  q.setFromUnitVectors(current.normalize(),want.clone().normalize());
  const angle=q.angleTo(new THREE.Quaternion());const limit=turnLimit??(fixedGrip?.55:1.15);if(angle>limit)q.slerp(new THREE.Quaternion(),1-limit/angle);
  a.quaternion.copy(q.clone().multiply(baseA));
  const err=head.getWorldPosition(V()).distanceTo(worldPoint),cost=err+.025*angle+.015*baseE.angleTo(eb)+.02*Math.abs(wrist);
  if(cost<best.cost)best={err,cost,aq:a.quaternion.clone(),eq:e.quaternion.clone(),rq:hand.quaternion.clone()};
 }
 a.quaternion.copy(baseA).slerp(best.aq,weight);e.quaternion.copy(baseE).slerp(best.eq,weight);applyGrip(r,baseR.clone().slerp(best.rq,weight));v.updateWorldMatrix(true,true);
 const after=head.getWorldPosition(V()).distanceTo(worldPoint);
 if(after>before+1e-6){a.quaternion.copy(baseA);e.quaternion.copy(baseE);applyGrip(r,baseR);v.updateWorldMatrix(true,true);return {before,after:before,fit:false};}
 return {before,after,fit:after<=.30};
}

// v43: temporary visual arm extension. Meshes and joint offsets extend along
// their own bone, not a nonuniform ancestor scale: the hand/racket stays rigid.
const reachRigCache=new WeakMap();
function reachRig(v,side){
 const a=v?.getObjectByName('Shoulder_'+side),e=v?.getObjectByName('Elbow_'+side),h=v?.getObjectByName('Hand_'+side);
 if(!a||!e||!h)return null;
 let r=reachRigCache.get(a);if(!r){
  const upper=v.getObjectByName('UpperArm_'+side+'_mesh'),lower=v.getObjectByName('Forearm_'+side+'_mesh');
  if(!upper||!lower)return null;
  r={a,e,h,upper,lower,ep:e.position.clone(),hp:h.position.clone(),us:upper.scale.clone(),ls:lower.scale.clone()};
  reachRigCache.set(a,r);
 }return r;
}
function setReachLength(r,f=1){
 if(!r)return; r.e.position.copy(r.ep).multiplyScalar(f);r.h.position.copy(r.hp).multiplyScalar(f);
 r.upper.scale.copy(r.us);r.upper.scale.y*=f;r.lower.scale.copy(r.ls);r.lower.scale.y*=f;
}
function resetReach(v){for(const side of ['L','R'])setReachLength(reachRig(v,side));}
function reachLimit(mult){return 1.25+.5*Math.max(0,Math.min(1,(mult-.7)/.675));}
function reachWeight(age){const u=Math.max(0,Math.min(1,age/.18));return 1-u*u*(3-2*u);}
// Correct the real contact only. First credit the existing step's remaining
// displacement; then use normal shoulder/elbow articulation; stretch only
// if that still leaves a gap. The root, physics, racket and grip are unchanged.
function fitReachContact(v,r,side,point,mult=1,pendingStep=null,weight=1,tol=.30,ground=false,turnLimit=null){
 const rig=reachRig(v,side),head=r?.getObjectByName('RacketHead');
 if(!rig||!head||!point||weight<=0)return null;
 const {a,e,h}=rig,V=()=>new THREE.Vector3(),parent=a.parent;
 setReachLength(rig,1);v.updateWorldMatrix(true,true);
 const aq=a.quaternion.clone(),eq=e.quaternion.clone(),gq=h.quaternion.clone();
 const goal=point.clone();if(pendingStep)goal.sub(pendingStep);
 const dist=t=>head.getWorldPosition(V()).distanceTo(t);
 const before=dist(point),afterStep=dist(goal),limit=reachLimit(mult);
 const restore=()=>{setReachLength(rig,1);a.quaternion.copy(aq);e.quaternion.copy(eq);h.quaternion.copy(gq);v.updateWorldMatrix(true,true);};
 const valid=()=>!ground||new THREE.Box3().setFromObject(r).min.y>=-1e-5;
 const floorBefore=valid();
 let best={err:afterStep,f:1,aq:aq.clone(),eq:eq.clone()};
 if(afterStep>tol){
  fitContact(v,r,side,goal,1,true,turnLimit);h.quaternion.copy(gq);
  if((!floorBefore||valid())&&dist(goal)<best.err)best={err:dist(goal),f:1,aq:a.quaternion.clone(),eq:e.quaternion.clone()};
 }
 const articulated=best.err,base=best;
 // For each length, aim the arm as a unit in its shoulder parent coordinates.
 // Select the first feasible length (5% grid, then refine) or the least error.
 function aim(target,cap){
  const origin=a.position.clone(),from=parent.worldToLocal(head.getWorldPosition(V())).sub(origin),to=parent.worldToLocal(target.clone()).sub(origin);
  if(from.lengthSq()<1e-10||to.lengthSq()<1e-10)return;
  const q=new THREE.Quaternion().setFromUnitVectors(from.normalize(),to.normalize()),ang=q.angleTo(new THREE.Quaternion());
  if(ang>cap)q.slerp(new THREE.Quaternion(),1-cap/ang);
  a.quaternion.premultiply(q);v.updateWorldMatrix(true,true);
 }
 function candidate(f){
  setReachLength(rig,f);a.quaternion.copy(base.aq);e.quaternion.copy(base.eq);h.quaternion.copy(gq);
  aim(goal,.30);
  return {err:dist(goal),f,aq:a.quaternion.clone(),eq:e.quaternion.clone(),valid:!floorBefore||valid()};
 }
 if(articulated>tol){
  let last=1;
  for(let f=1.05;;f+=.05){
   f=Math.min(limit,f);const c=candidate(f);
   if(c.valid&&c.err<best.err)best=c;
   if(c.valid&&c.err<=tol){
    let lo=last,hi=f,win=c;
    for(let i=0;i<7;i++){const mid=(lo+hi)/2,q=candidate(mid);if(q.valid&&q.err<=tol){hi=mid;win=q;}else lo=mid;}
    best=win;break;
   }
   if(f>=limit-1e-9)break;last=f;
  }
 }
 // The step itself remains the existing simulation movement. During its
 // first frames aim at the actual ball, but do not increase the length to
 // compensate for the not-yet-completed step.
 setReachLength(rig,best.f);a.quaternion.copy(best.aq);e.quaternion.copy(best.eq);h.quaternion.copy(gq);
 if(pendingStep&&pendingStep.lengthSq()>1e-8){
  const orig=a.quaternion.clone(),err=dist(point);aim(point,.35);
  if(dist(point)>err||(floorBefore&&!valid()))a.quaternion.copy(orig);
 }
 const finalA=a.quaternion.clone(),finalE=e.quaternion.clone();
 restore();setReachLength(rig,1+(best.f-1)*weight);a.quaternion.slerp(finalA,weight);e.quaternion.slerp(finalE,weight);v.updateWorldMatrix(true,true);
 if((floorBefore&&!valid())||dist(point)>before+1e-7){restore();return {before,after:before,afterStep,articulated,factor:1,requestedFactor:best.f,limit,fit:before<=tol};}
 return {before,after:dist(point),afterStep,articulated,factor:1+(best.f-1)*weight,requestedFactor:best.f,limit,fit:dist(point)<=tol};
}

// v47: all translations below are visual root offsets only, never simulation positions.
// Take the body's existing dive pose / travel first, then the normal joint solver,
// then lengthen only if the residual cannot be handled at ordinary arm length.
function reachShiftRoot(root,delta){
 const before=root.getWorldPosition(new THREE.Vector3()),after=before.clone().add(delta);
 if(root.parent){root.parent.worldToLocal(before);root.parent.worldToLocal(after);}
 root.position.add(after.sub(before));root.updateWorldMatrix(true,true);
}
function fitDiveReach(v,r,root,side,goal,mult,lead,weight=1,tol=.30){
 const head=r?.getObjectByName("RacketHead");if(!head||!goal||weight<=0)return null;
 resetReach(v);root.updateWorldMatrix(true,true);
 const from=head.getWorldPosition(new THREE.Vector3()),gap=goal.clone().sub(from),before=gap.length();
 const delta=new THREE.Vector3();
 if(before>tol&&lead&&lead.lengthSq()>1e-10){
  const dir=lead.clone().normalize(),need=Math.max(0,gap.dot(dir)-tol);
  delta.copy(dir).multiplyScalar(Math.min(lead.length(),need)*weight);
  reachShiftRoot(root,delta);
 }
 const bodyGap=head.getWorldPosition(new THREE.Vector3()).distanceTo(goal);
 const fit=fitReachContact(v,r,side,goal,mult,null,weight,tol,true,1.0);
 return fit&&{...fit,before,bodyGap,bodyLead:delta.length()};
}
// A whiff has no real ball, contact, impact FX or simulation step. Its virtual
// target is the outer lateral endpoint; if the arm cap leaves a gap, credit
// only the equivalent ordinary visual step, without moving the player state.
function fitWhiffReach(v,r,root,side,origin,sign,radius,stepMax,mult,weight=1){
 const head=r?.getObjectByName("RacketHead");if(!head||weight<=0)return null;
 resetReach(v);root.updateWorldMatrix(true,true);
 const base=head.getWorldPosition(new THREE.Vector3()),goal=origin.clone();
 goal.x+=sign*radius;goal.y=base.y;
 const fit=fitReachContact(v,r,side,goal,mult,null,weight,.025,false);
 if(!fit)return null;
 const now=head.getWorldPosition(new THREE.Vector3()),delta=goal.clone().sub(now);delta.y=0;
 // A small inward weight shift also prevents the unscaled rig overshooting a low-Lv boundary.
 if(delta.length()>stepMax*weight)delta.setLength(stepMax*weight);
 reachShiftRoot(root,delta);
 const end=head.getWorldPosition(new THREE.Vector3());goal.y=end.y;const err=end.distanceTo(goal);
 return {...fit,after:err,bodyLead:delta.length(),target:goal.toArray(),radius,fit:err<=.30};
}

function preview(img,e,lh=false,col=null,fin='',flat=false,pz=null){if(!img||!window.THREE)return;if(!need(e.c.name))throw Error('costume loading');const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,1,.01,100),v=build(data.out[e.c.name]);attachRacket(v,e.r?.name,lh?'R':'L');if(pz)try{posePreview(v,pz,lh)}catch(er){console.warn('pose',er)}if(col!=null)tint(v,col,fin);if(flat)v.traverse(n=>{if(!n.isMesh||!n.material)return;const one=m=>{if(!m||m.isMeshBasicMaterial||m.isShaderMaterial||m.transparent&&!m.map&&m.opacity<.98)return m;const base=m.color?m.color.clone():new THREE.Color(1,1,1);if(m.emissive&&m.emissive.getHex())base.add(m.emissive.clone().multiplyScalar(Math.min(1,m.emissiveIntensity??1)*.5));const f=new THREE.MeshBasicMaterial({color:base,map:m.map||null,transparent:m.transparent,opacity:m.opacity,side:m.side,depthWrite:m.depthWrite,alphaTest:m.alphaTest||0});m.dispose();return f};n.material=Array.isArray(n.material)?n.material.map(one):one(n.material)})/*試合と同じ影なしの見た目（昼の明るさ）*/;v.scale.x=-1;scene.add(v,new THREE.HemisphereLight(0xffffff,0x667788,1.5));const light=new THREE.DirectionalLight(0xffffff,1.8);light.position.set(3,5,4);scene.add(light);const box=new THREE.Box3().setFromObject(v),center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3()).length();cam.position.copy(center).add(new THREE.Vector3(.5,.18,1).multiplyScalar(size*1.5));cam.lookAt(center);const r=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});r.setSize(360,360);r.render(scene,cam);img.src=r.domElement.toDataURL();r.dispose();r.forceContextLoss();v.traverse(n=>{if(n.isMesh)n.material.dispose()})}/* 入場ポーズ（2026-12-11）：関節に角度を足して止め絵にする。o は PWMeta.POSES の値（撮影台本 tools/title-scenes の ST.p2 と同じ書き方）。左利きは左右を入れかえる */
function posePreview(v,o,lh){if(lh){const m={};for(const [k,x] of Object.entries(o)){const k2=/^[sehpka][LR]$/.test(k)?k[0]+(k[1]==='L'?'R':'L'):k;m[k2]=x}m.ryAdd=-(o.ryAdd||0);if(o.head)m.head=[o.head[0],-(o.head[1]||0),-(o.head[2]||0)];o=m}
 const J={};v.traverse(n=>{if(n.name)J[n.name]=n});const E=(a,ord)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(a[0]||0,a[1]||0,a[2]||0,ord||'XYZ'));const loc=(n,q)=>{if(J[n])J[n].quaternion.multiply(q)};
 const sh=(sd,a)=>{a=a||[0,0,.4];loc('Shoulder_'+sd,E([a[0],a[1]||0,(sd==='L'?1:-1)*(a[2]??.4)]))};sh('L',o.sL);sh('R',o.sR);
 loc('Elbow_L',elbowRotation(...(o.eL||[.15,0])));loc('Elbow_R',elbowRotation(...(o.eR||[.15,0])));if(o.hL)loc('Hand_L',E(o.hL));if(o.hR)loc('Hand_R',E(o.hR));
 const hp=(sd,a)=>{a=a||[0,0,.1];loc('Hip_'+sd,E([a[0],a[1]||0,(sd==='L'?1:-1)*(a[2]??.1)]))};hp('L',o.pL);hp('R',o.pR);
 if(o.kL)loc('Knee_L',E([o.kL,0,0]));if(o.kR)loc('Knee_R',E([o.kR,0,0]));if(o.aL)loc('Ankle_L',E([o.aL,0,0]));if(o.aR)loc('Ankle_R',E([o.aR,0,0]));if(o.head)loc('Head',E(o.head,'YXZ'));
 v.rotation.y+=o.ryAdd||0;v.updateMatrixWorld(true)}
window.PWModels={fizz,need,tint,build,rigArms,mount,pose,preview,resetReach,fitReachContact,fitDiveReach,fitWhiffReach,reachLimit,reachWeight,setJoints,attachRacket,elbowRotation,applyGrip,fitContact,centerDive,lateralDive,lookDirection,lookBall};})();
