(function(){
'use strict';
const $=id=>document.getElementById(id), V=(x,y,z)=>new THREE.Vector3(x,y,z);
const EMAIL='contact@shuvam-gautam.com.np';

/* ---------- words ---------- */
const T={
en:{brand:'Shuvam Gautam',skip:'Skip welcome',other:'नेपाली',
 c1:['Welcome to my home','Come closer, I have been expecting you.'],
 c2:['Namaste!','I am Shuvam. Welcome to my website.'],
 c3:['A tika for you','A blessing for our guest.'],
 c4:['And a marigold mala','In my home, a guest is honoured.'],
 c5:['Please come in','Let me show you around.'],enter:'Enter the house',
 tabs:['About me','Skills','Works','Connect','Outside'],next:'Next room',
 head:'Crafting bold web ideas into living digital spaces.',tags:['Web App','Time Concept','Interactive Game'],foot:'© 2026 Shuvam Gautam. Crafted with care.',about:['About me','I’m <b>Shuvam Gautam</b>, a web designer and web idea maker. I design clean, expressive interfaces and turn sparks of curiosity into fast, playable and practical web experiences.'],
 skills:['My skills'],s:[['Concept prototyping','Turning a fresh idea into something you can click and try.'],['3D and interactive web','Websites you can walk through and play with, like this house.']],
 works:['My works'],w:[['Drop','A streamlined web drop for effortless sharing.','Open Drop'],['Samay','A time-focused web concept built around rhythm and clarity.','Open Samay'],['Flappy Bird','A browser arcade game with responsive controls and instant restarts.','Play now']],
 connect:['Connect with me','Have a web idea worth building? Write to me.'],copy:'Copy email',copied:'Email copied',play:'▶ Auto tour',pause:'⏸ Explore',on:'♪ Sound on',off:'♪ Sound off',
 tour:{home:['Welcome inside','Sit back. I will walk you through.'],me:['I am Shuvam Gautam','Web designer and web idea maker.'],me2:['Ideas, brought to life','Crafting bold web ideas into living digital spaces.'],
  sk:['My skills','Two things I love doing.'],sk1:['Concept prototyping','A fresh idea you can click and try.'],sk2:['3D and interactive web','Websites you can walk through, like this house.'],
  wk:['My works','Three live builds. Tap one to open it.'],w1:['Drop','Effortless, distraction-free sharing.'],w2:['Samay','Time, with rhythm and clarity.'],w3:['Flappy Bird','An arcade game with instant restarts.'],
  cn:['Connect with me','Have a web idea worth building?'],end:['Dhanyabad!','Thank you for visiting. Write to me any time.']},look:'Drag to look around',nophoto:'My photo'},
ne:{brand:'शुभम गौतम',skip:'स्वागत छोड्नुहोस्',other:'English',
 c1:['मेरो घरमा स्वागत छ','नजिक आउनुहोस्, तपाईंकै पर्खाइमा थिएँ।'],
 c2:['नमस्ते!','म शुभम। मेरो वेबसाइटमा तपाईंलाई स्वागत छ।'],
 c3:['तपाईंलाई टीका','पाहुनालाई शुभकामना।'],
 c4:['र सयपत्रीको माला','हाम्रो घरमा पाहुनाको सम्मान हुन्छ।'],
 c5:['भित्र आउनुहोस्','म तपाईंलाई घर देखाउँछु।'],enter:'घरभित्र जानुहोस्',
 tabs:['मेरो परिचय','सीप','कामहरू','सम्पर्क','बाहिर'],next:'अर्को कोठा',
 head:'साहसी वेब विचारलाई जीवन्त डिजिटल संसारमा बदल्दै।',tags:['वेब एप','समय अवधारणा','अन्तरक्रियात्मक खेल'],foot:'© २०२६ शुभम गौतम। माया र मेहनतले बनाइएको।',about:['मेरो परिचय','म <b>शुभम गौतम</b>, वेब डिजाइनर र वेब आइडिया मेकर। म सफा र जीवन्त इन्टरफेस बनाउँछु, अनि जिज्ञासाका झिल्कालाई छिटो, रमाइलो र उपयोगी वेब अनुभवमा बदल्छु।'],
 skills:['मेरा सीप'],s:[['कन्सेप्ट प्रोटोटाइपिङ','नयाँ विचारलाई क्लिक गरेर चलाउन मिल्ने नमुना बनाउने।'],['थ्रीडी र अन्तरक्रियात्मक वेब','यो घरजस्तै भित्र घुम्न र खेल्न मिल्ने वेबसाइट।']],
 works:['मेरा कामहरू'],w:[['ड्रप (Drop)','सजिलै साझा गर्ने सरल वेब ड्रप।','ड्रप खोल्नुहोस्'],['समय (Samay)','लय र स्पष्टतामा आधारित समयसम्बन्धी वेब अवधारणा।','समय खोल्नुहोस्'],['फ्ल्यापी बर्ड','छिटो चल्ने र तुरुन्तै फेरि खेल्न मिल्ने ब्राउजर गेम।','खेल्नुहोस्']],
 connect:['मसँग जोडिनुहोस्','बनाउन लायक वेब आइडिया छ? मलाई लेख्नुहोस्।'],copy:'इमेल कपी गर्नुहोस्',copied:'इमेल कपी भयो',play:'▶ स्वचालित भ्रमण',pause:'⏸ आफैँ घुम्ने',on:'♪ आवाज खुला',off:'♪ आवाज बन्द',
 tour:{home:['भित्र स्वागत छ','आरामले बस्नुहोस्, म घर घुमाउँछु।'],me:['म शुभम गौतम','वेब डिजाइनर र वेब आइडिया मेकर।'],me2:['विचारलाई जीवन','साहसी वेब विचारलाई जीवन्त डिजिटल संसारमा बदल्दै।'],
  sk:['मेरा सीप','मलाई मन पर्ने दुई काम।'],sk1:['कन्सेप्ट प्रोटोटाइपिङ','क्लिक गरेर चलाउन मिल्ने नमुना।'],sk2:['थ्रीडी र अन्तरक्रियात्मक वेब','यो घरजस्तै घुम्न मिल्ने वेबसाइट।'],
  wk:['मेरा कामहरू','तीनवटा चलिरहेका काम। खोल्न थिच्नुहोस्।'],w1:['ड्रप (Drop)','सजिलै र सरल साझेदारी।'],w2:['समय (Samay)','लय र स्पष्टतासहितको समय।'],w3:['फ्ल्यापी बर्ड','तुरुन्तै फेरि खेल्न मिल्ने गेम।'],
  cn:['मसँग जोडिनुहोस्','बनाउन लायक वेब आइडिया छ?'],end:['धन्यवाद!','घर आउनुभएकोमा धन्यवाद। मलाई लेख्नुहोस्।']},look:'वरिपरि हेर्न तान्नुहोस्',nophoto:'मेरो फोटो'}};
const LINKS=['https://drop.shuvam-gautam.com.np/','https://samay.shuvam-gautam.com.np/','https://shuvamo.github.io/flappy-bird/'];
const SOCIAL=[['GitHub','https://github.com/shuvamo'],['Instagram','https://www.instagram.com/shuvamgautamm'],['Facebook','https://www.facebook.com/shuvamgautam2066'],['TikTok','https://www.tiktok.com/@shuvamgautamm']];
let lang=/^ne/i.test(navigator.language||'')?'ne':'en';

/* ---------- renderer ---------- */
const stage=$('stage');
let R;
try{R=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});}
catch(e){$('load').textContent='This browser cannot show 3D. यो ब्राउजरमा थ्रीडी देखिँदैन।';return;}
R.outputEncoding=THREE.sRGBEncoding;R.setPixelRatio(Math.min(devicePixelRatio,1.75));
R.domElement.className='gl';stage.prepend(R.domElement);
const cam=new THREE.PerspectiveCamera(42,1,.05,2500);
const outside=new THREE.Scene(), inside=new THREE.Scene();

function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t;}
outside.background=canvasTex(8,512,(g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#5d93c9');s.addColorStop(.55,'#f3cf9e');s.addColorStop(1,'#f7e3c0');g.fillStyle=s;g.fillRect(0,0,w,h);});
outside.fog=new THREE.Fog(0xe9d3b4,90,700);
outside.add(new THREE.HemisphereLight(0xfff4e0,0x6a5240,.85));
const sun=new THREE.DirectionalLight(0xffdfae,.85);sun.position.set(8,14,12);outside.add(sun);

/* ---------- house ---------- */
function bytes(s){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer;}
function buildHouse(){
 const M=window.HOUSE_META,buf=bytes(window.HOUSE_BIN);
 const mats=M.mats.map(m=>new THREE.MeshLambertMaterial({color:new THREE.Color(...m.c),side:THREE.DoubleSide}));
 M.mats.forEach((m,i)=>{if(!/pot|clay|flower|maize/.test(m.name)){mats[i].flatShading=true;}});
 for(const d of M.items){
  const q=new Uint16Array(buf,d.p,d.n*3),p=new Float32Array(d.n*3);
  for(let i=0;i<p.length;i++)p[i]=d.lo[i%3]+q[i]*d.sc[i%3];
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));
  g.setIndex(new THREE.BufferAttribute(new Uint16Array(buf,d.i,d.f),1));g.computeVertexNormals();
  let o;
  if(d.k){o=new THREE.InstancedMesh(g,mats[d.m],d.k);const x=new Float32Array(buf,d.x,d.k*12),m=new THREE.Matrix4();
   for(let i=0;i<d.k;i++){const a=x.subarray(i*12,i*12+12);m.set(a[0],a[1],a[2],a[3],a[4],a[5],a[6],a[7],a[8],a[9],a[10],a[11],0,0,0,1);o.setMatrixAt(i,m);}
   o.frustumCulled=false;}
  else o=new THREE.Mesh(g,mats[d.m]);
  outside.add(o);
 }
}

/* ---------- the man: a small rig built over the static model ---------- */
const MANZ=4.3;
const man=new THREE.Group();man.position.set(0,0,MANZ);outside.add(man);
const parts=[];
const smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
function arm(s){
 const S=V(.19*s,1.375,-.005),E=V(.393*s,1.207,-.025),W=V(.228*s,1.07,.08);
 const rest={w:W.clone(),pole:E.clone(),f:V(-.59*s,-.77,.25).normalize(),n:V(-.37*s,-.02,-.93).normalize()};
 return {s,S,E,W,rest,L1:S.distanceTo(E),L2:E.distanceTo(W),qu:new THREE.Quaternion(),qf:new THREE.Quaternion(),qh:new THREE.Quaternion(),Ep:E.clone(),Wp:W.clone()};
}
const arms={L:arm(1),R:arm(-1)};
const POSE={
 rest:s=>arms[s>0?'L':'R'].rest,
 namaste:s=>({w:V(.022*s,1.21,.215),pole:V(.5*s,.95,.05),f:V(0,.9,.43),n:V(-s,0,0)}),
 tika:s=>s<0?{w:V(-.2,1.3,.42),pole:V(-.5,1.05,.1),f:V(.3,.25,.92),n:V(.9,-.2,-.25)}:arms.L.rest,
 invite:s=>s<0?{w:V(-.55,1.19,.17),pole:V(-.4,1.0,-.15),f:V(-.95,0,.3),n:V(0,1,.1)}:{w:V(.06,1.22,.2),pole:V(.45,1.05,0),f:V(-.85,.5,.15),n:V(0,0,-1)}
};
function basis(f,n){const x=f.clone().normalize(),y=n.clone().addScaledVector(x,-n.dot(x)).normalize();return new THREE.Matrix4().makeBasis(x,y,x.clone().cross(y));}
function solve(a,from,to,k){
 const w=from.w.clone().lerp(to.w,k),pole=from.pole.clone().lerp(to.pole,k),f=from.f.clone().lerp(to.f,k).normalize(),n=from.n.clone().lerp(to.n,k).normalize();
 const d=w.clone().sub(a.S);let len=Math.min(d.length(),a.L1+a.L2-.002);d.normalize();
 const x=(a.L1*a.L1-a.L2*a.L2+len*len)/(2*len),h=Math.sqrt(Math.max(0,a.L1*a.L1-x*x));
 const side=pole.clone().sub(a.S);side.addScaledVector(d,-side.dot(d)).normalize();
 a.Ep.copy(a.S).addScaledVector(d,x).addScaledVector(side,h);a.Wp.copy(a.S).addScaledVector(d,len);
 a.qu.setFromUnitVectors(a.E.clone().sub(a.S).normalize(),a.Ep.clone().sub(a.S).normalize());
 a.qf.setFromUnitVectors(a.W.clone().sub(a.E).normalize(),a.Wp.clone().sub(a.Ep).normalize());
 const m=basis(f,n).multiply(basis(a.rest.f,a.rest.n).transpose());a.qh.setFromRotationMatrix(m);
}
function toFloat(attr,matrix,normal){
 const A=attr.array,n=attr.count,out=new Float32Array(n*3),v=V();
 const max=!attr.normalized?1:A instanceof Int8Array?127:A instanceof Int16Array?32767:A instanceof Uint16Array?65535:255;
 const stride=attr.isInterleavedBufferAttribute?attr.data.stride:attr.itemSize,off=attr.offset||0,D=attr.isInterleavedBufferAttribute?attr.data.array:A;
 const nm=new THREE.Matrix3().getNormalMatrix(matrix);
 for(let i=0;i<n;i++){v.set(D[i*stride+off]/max,D[i*stride+off+1]/max,D[i*stride+off+2]/max);
  if(normal)v.applyMatrix3(nm).normalize();else v.applyMatrix4(matrix);v.toArray(out,i*3);}
 return out;
}
function addMan(gltf){
 gltf.scene.updateMatrixWorld(true);
 const meshes=[];gltf.scene.traverse(o=>{if(o.isMesh)meshes.push(o);});
 for(const o of meshes){
  const name=(o.name||o.parent.name||'').toLowerCase(),src=o.geometry;
  const g=new THREE.BufferGeometry(),P=toFloat(src.attributes.position,o.matrixWorld,false),N=toFloat(src.attributes.normal,o.matrixWorld,true);
  g.setAttribute('position',new THREE.BufferAttribute(P.slice(),3));g.setAttribute('normal',new THREE.BufferAttribute(N.slice(),3));
  for(const k of ['color','uv'])if(src.attributes[k])g.setAttribute(k,src.attributes[k]);
  g.setIndex(src.index);
  const m=new THREE.Mesh(g,o.material);m.frustumCulled=false;man.add(m);
  const n=P.length/3,hand=new Int8Array(n),up=new Float32Array(n),fore=new Float32Array(n);
  const sleeve=name.startsWith('daura')&&!name.includes('skirt'),skin=name.startsWith('skin');
  for(let i=0;i<n;i++){
   const x=P[i*3],y=P[i*3+1],ax=Math.abs(x),a=x>0?arms.L:arms.R;
   if(skin&&y<1.15&&ax>.05){hand[i]=a.s;continue;}
   if(!sleeve||y<.98)continue;
   const p=V(x,y,P[i*3+2]);
   const u1=a.E.clone().sub(a.S).normalize(),u2=a.W.clone().sub(a.E).normalize(),axis=u1.add(u2).normalize();
   let w=smooth(.14,.215,ax);
   if(y<1.27){const d=Math.min(new THREE.Line3(a.S,a.E).closestPointToPoint(p,true,V()).distanceTo(p),new THREE.Line3(a.E,a.W).closestPointToPoint(p,true,V()).distanceTo(p));
    w=(ax>.165&&d<.085)?1:0;}
   up[i]=w*a.s;fore[i]=smooth(-.035,.035,p.sub(a.E).dot(axis));
  }
  parts.push({g,P,N,hand,up,fore});
 }
}
const pose={from:'rest',to:'rest',k:1,bow:0};
function deform(){
 for(const s of ['L','R']){const a=arms[s];solve(a,POSE[pose.from](a.s),POSE[pose.to](a.s),pose.k);}
 const p=V(),n=V(),p2=V(),n2=V();
 const bend=pose.bow*.42,nod=pose.bow*.4;
 for(const q of parts){
  const out=q.g.attributes.position.array,on=q.g.attributes.normal.array;
  for(let i=0;i<q.hand.length;i++){
   p.fromArray(q.P,i*3);n.fromArray(q.N,i*3);const y0=p.y;
   if(q.hand[i]){const a=q.hand[i]>0?arms.L:arms.R;p.sub(a.W).applyQuaternion(a.qh).add(a.Wp);n.applyQuaternion(a.qh);}
   else if(q.up[i]){
    const a=q.up[i]>0?arms.L:arms.R,w=Math.abs(q.up[i]),f=q.fore[i];
    p2.copy(p).sub(a.E).applyQuaternion(a.qf).add(a.Ep);n2.copy(n).applyQuaternion(a.qf);
    const u=p.clone().sub(a.S).applyQuaternion(a.qu).add(a.S);
    u.lerp(p2,f);p.lerp(u,w);
    const un=n.clone().applyQuaternion(a.qu).lerp(n2,f);n.lerp(un,w).normalize();
   }
   if(nod&&y0>1.43){const t=nod*smooth(1.43,1.53,y0),c=Math.cos(t),s=Math.sin(t),ry=p.y-1.46,rz=p.z;p.y=1.46+ry*c-rz*s;p.z=ry*s+rz*c;const ny=n.y;n.y=ny*c-n.z*s;n.z=ny*s+n.z*c;}
   if(bend&&p.y>.95){const t=bend*smooth(.95,1.2,p.y),c=Math.cos(t),s=Math.sin(t),ry=p.y-.98,rz=p.z;p.y=.98+ry*c-rz*s;p.z=ry*s+rz*c;const ny=n.y;n.y=ny*c-n.z*s;n.z=ny*s+n.z*c;}
   p.toArray(out,i*3);n.toArray(on,i*3);
  }
  q.g.attributes.position.needsUpdate=true;q.g.attributes.normal.needsUpdate=true;
 }
}
const shadow=new THREE.Mesh(new THREE.CircleGeometry(.5,32),new THREE.MeshBasicMaterial({map:canvasTex(128,128,g=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(0,0,0,.55)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,128,128);}),transparent:true,depthWrite:false}));
shadow.rotation.x=-Math.PI/2;shadow.position.set(0,.03,MANZ);outside.add(shadow);

/* ---------- marigold mala (worn by the visitor, so it hangs from the camera) ---------- */
const mala=new THREE.Group();cam.add(mala);outside.add(cam);mala.visible=false;
function buildMala(){
 mala.clear();
 const hh=Math.tan(cam.fov*Math.PI/360),hw=hh*cam.aspect;
 const curve=new THREE.CatmullRomCurve3([V(-hw*1.05,hh*1.15,-1),V(-hw*.84,hh*.1,-1),V(-hw*.45,-hh*.7,-1),V(0,-hh*.93,-1),V(hw*.45,-hh*.7,-1),V(hw*.84,hh*.1,-1),V(hw*1.05,hh*1.15,-1)]);
 const r=Math.min(.045,Math.max(.022,hw*.075)),n=Math.round(curve.getLength()/(r*1.25));
 const geo=new THREE.IcosahedronGeometry(r,3),a=geo.attributes.position,v=V();
 for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i);v.multiplyScalar(1+.2*Math.sin(v.x*520)*Math.sin(v.y*470+v.z*500));a.setXYZ(i,v.x,v.y,v.z);}
 geo.computeVertexNormals();
 const mats=[0xd87400,0xe09800,0xc85400].map(c=>new THREE.MeshLambertMaterial({color:c,emissive:c,emissiveIntensity:.04,fog:false}));
 for(let i=0;i<=n;i++){const m=new THREE.Mesh(geo,mats[Math.floor(i/3)%3]);curve.getPointAt(i/n,m.position);m.rotation.set(i,i*2.1,i*.7);mala.add(m);}
}

/* ---------- inside the house: four walk-through rooms ---------- */
inside.background=new THREE.Color(0x1c120c);
inside.add(new THREE.HemisphereLight(0xfff0d8,0x3a2414,.72));
{const d=new THREE.DirectionalLight(0xffe2b8,.28);d.position.set(-3,5,6);inside.add(d);}
const lam=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:new THREE.Color(c).convertSRGBToLinear()},o));
const woodM=lam('#6a3d22'),darkM=lam('#3b2415'),brickM=lam('#b0603c'),limeM=lam('#ead9b6'),goldM=lam('#d6a640',{emissive:0x3a2500}),clayM=lam('#b4552f'),leafM=lam('#3f7a35'),redM=lam('#a3231c'),whiteM=lam('#f4ecdc'),blackM=lam('#1d1a18');
const add=(o,x,y,z,parent)=>{o.position.set(x,y,z);(parent||inside).add(o);return o;};
const box=(w,h,d,m,x,y,z,p)=>add(new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m),x,y,z,p);
const cyl=(a,b,h,m,x,y,z,p)=>add(new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,24),m),x,y,z,p);
const ball=(r,m,x,y,z,p)=>add(new THREE.Mesh(new THREE.SphereGeometry(r,20,16),m),x,y,z,p);
const tex=(w,h,draw)=>new THREE.MeshLambertMaterial({map:canvasTex(w,h,draw)});
const floorTex=canvasTex(256,256,g=>{g.fillStyle='#9c6440';g.fillRect(0,0,256,256);for(let i=0;i<1400;i++){g.fillStyle=Math.random()<.5?'rgba(60,30,15,.16)':'rgba(230,180,130,.14)';g.fillRect(Math.random()*256,Math.random()*256,3,3);}});
floorTex.wrapS=floorTex.wrapT=THREE.RepeatWrapping;floorTex.repeat.set(3,4);
const floorM=new THREE.MeshLambertMaterial({map:floorTex});
const blobM=new THREE.MeshBasicMaterial({map:canvasTex(128,128,g=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(0,0,0,.6)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,128,128);}),transparent:true,depthWrite:false});
function blob(x,z,w,d){const m=add(new THREE.Mesh(new THREE.PlaneGeometry(w,d),blobM),x,.012,z);m.rotation.x=-Math.PI/2;}
/* dhaka-cloth pattern for rugs and cushions */
const dhaka=(base,a,b)=>tex(256,256,g=>{g.fillStyle=base;g.fillRect(0,0,256,256);for(let y=0;y<8;y++)for(let x=0;x<8;x++){const cx=x*32+16,cy=y*32+16;for(const [r,c] of [[15,a],[9,b],[4,base]]){g.fillStyle=c;g.beginPath();g.moveTo(cx,cy-r);g.lineTo(cx+r,cy);g.lineTo(cx,cy+r);g.lineTo(cx-r,cy);g.fill();}}});
const dhakaM=dhaka('#f2e6cf','#b5271e','#23201f'),rugM=dhaka('#7a1f18','#d99a2b','#1f3b4d');
const RW=7,BACK=-3.1,FRONT=5.6,DOOR=2.2,clickable=[],flames=[],anim=[];
const marG=new THREE.SphereGeometry(.055,8,8),marA=lam('#f39200',{emissive:0x402000}),marB=lam('#ffc21a',{emissive:0x403000});
function marigoldString(x,y,z,w){for(let i=0;i<=36;i++){const t=i/36*2-1;const m=new THREE.Mesh(marG,i%2?marA:marB);add(m,x+t*w/2,y-.22*(1-Math.pow((t*3)%1,2)),z);}}
function windowOn(wx,y,z,ry){const g=new THREE.Group();add(g,wx,y,z);g.rotation.y=ry;
 const view=canvasTex(256,256,c=>{const s=c.createLinearGradient(0,0,0,256);s.addColorStop(0,'#79aedd');s.addColorStop(.7,'#f6ddb0');c.fillStyle=s;c.fillRect(0,0,256,256);
  c.fillStyle='#e8eef7';c.beginPath();c.moveTo(0,170);c.lineTo(60,80);c.lineTo(105,150);c.lineTo(170,60);c.lineTo(256,165);c.lineTo(256,256);c.lineTo(0,256);c.fill();
  c.fillStyle='#6f9150';c.beginPath();c.moveTo(0,190);c.quadraticCurveTo(90,140,180,200);c.quadraticCurveTo(220,180,256,195);c.lineTo(256,256);c.lineTo(0,256);c.fill();});
 add(new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.2),new THREE.MeshBasicMaterial({map:view})),0,0,.02,g);
 for(const s of [-1,1]){box(1.55,.13,.14,woodM,0,s*.66,.05,g);box(.13,1.42,.14,woodM,s*.71,0,.05,g);box(.36,1.2,.05,darkM,s*.9,0,.07,g);}
 for(const k of [-.22,.22]){box(.035,1.2,.04,woodM,k,0,.05,g);}box(1.3,.035,.04,woodM,0,0,.05,g);box(1.7,.07,.26,woodM,0,-.75,.1,g);}
function pot(x,z){blob(x,z,.8,.8);cyl(.2,.14,.34,clayM,x,.17,z);for(let i=0;i<11;i++)ball(.09,i%3?leafM:marA,x+Math.cos(i*2.4)*.15,.4+(i%4)*.07,z+Math.sin(i*2.4)*.15);}
function kalash(x,y,z){ball(.14,goldM,x,y+.12,z);cyl(.06,.09,.09,goldM,x,y+.27,z);const t=add(new THREE.Mesh(new THREE.TorusGeometry(.085,.022,8,20),goldM),x,y+.32,z);t.rotation.x=Math.PI/2;for(let i=0;i<6;i++){const l=ball(.05,leafM,x+Math.cos(i)*.07,y+.36,z+Math.sin(i)*.07);l.scale.set(1,.4,1.8);l.rotation.y=-i+1.57;}ball(.07,redM,x,y+.4,z);}
function table(x,z,w,d,h){blob(x,z,w*1.4,d*1.7);box(w,.09,d,woodM,x,h,z);for(const a of [-1,1])for(const b of [-1,1])box(.09,h,.09,darkM,x+a*(w/2-.09),h/2,z+b*(d/2-.09));}

/* shell of every room */
const depth=FRONT-BACK,midz=(FRONT+BACK)/2;
for(let i=0;i<4;i++){
 const x=i*RW,wall=i%2?limeM:lam('#e3c48f');
 box(RW,.1,depth,floorM,x,-.05,midz);box(RW,.1,depth,darkM,x,3.65,midz);
 box(RW,3.6,.2,wall,x,1.8,BACK-.1);box(RW,1,.04,brickM,x,.5,BACK+.02);box(RW,.09,.08,woodM,x,1.03,BACK+.05);
 box(RW,3.6,.2,wall,x,1.8,FRONT+.1);box(1.3,2.4,.06,woodM,x,1.2,FRONT-.02);
 for(let k=-3;k<=3;k++)box(.14,.16,depth,woodM,x+k*1.1,3.52,midz);
 box(RW,.2,.2,woodM,x,3.45,BACK+.1);
 marigoldString(x,3.28,BACK+.2,RW-.8);
 cyl(.008,.008,.6,darkM,x+2.2,3.05,-1.4);cyl(.16,.1,.11,goldM,x+2.2,2.72,-1.4);
 const fl=new THREE.Mesh(new THREE.SphereGeometry(.045,10,10),new THREE.MeshBasicMaterial({color:0xffcf5a}));add(fl,x+2.2,2.85,-1.4);flames.push(fl);
 add(new THREE.PointLight(0xffb45e,.5,9,2),x+1.4,2.6,-.6);
}
/* side walls, with a real doorway between neighbouring rooms */
for(let i=0;i<=4;i++){
 const x=i*RW-RW/2,d0=DOOR-.75,d1=DOOR+.75;
 if(i===0||i===4){box(.2,3.6,depth,brickM,x,1.8,midz);}
 else{box(.24,3.6,d0-BACK,brickM,x,1.8,(BACK+d0)/2);box(.24,3.6,FRONT-d1,brickM,x,1.8,(d1+FRONT)/2);box(.24,1,1.5,brickM,x,3.1,DOOR);
  for(const z of [d0,d1])box(.34,2.62,.14,woodM,x,1.31,z);box(.36,.18,1.85,woodM,x,2.66,DOOR);}
}

/* room 1: sitting room with the vintage photo frame */
const photoTex=canvasTex(600,750,()=>{});
function drawPhoto(img){
 const c=photoTex.image,g=c.getContext('2d'),w=c.width,h=c.height;g.filter='none';g.fillStyle='#d9c29a';g.fillRect(0,0,w,h);
 if(img){const s=Math.max(w/img.width,h/img.height);g.filter='sepia(.55) contrast(1.05)';g.drawImage(img,(w-img.width*s)/2,(h-img.height*s)/2,img.width*s,img.height*s);g.filter='none';}
 else{g.fillStyle='#6d4a2c';g.textAlign='center';g.font='170px "Rozha One",serif';g.fillText('SG',w/2,h/2);g.font='52px Mukta,sans-serif';g.fillText(T[lang].nophoto,w/2,h/2+130);}
 const v=g.createRadialGradient(w/2,h/2,w*.35,w/2,h/2,h*.66);v.addColorStop(0,'rgba(60,35,10,0)');v.addColorStop(1,'rgba(60,35,10,.5)');g.fillStyle=v;g.fillRect(0,0,w,h);
 photoTex.needsUpdate=true;
}
let photoImg=null;
(function loadPhoto(list){if(!list.length)return;const i=new Image();i.crossOrigin='anonymous';i.onload=()=>{photoImg=i;drawPhoto(i);};i.onerror=()=>loadPhoto(list.slice(1));i.src=list[0];})
 ([window.PHOTO,'photo.jpg','https://avatars.githubusercontent.com/shuvamo?s=600'].filter(Boolean));
{
 const f=new THREE.Group();add(f,0,2.2,BACK+.08);
 const pw=1.05,ph=1.3;box(pw+.46,ph+.46,.06,darkM,0,0,-.02,f);
 add(new THREE.Mesh(new THREE.PlaneGeometry(pw,ph),new THREE.MeshBasicMaterial({map:photoTex})),0,0,.03,f);
 for(const [o,t,z] of [[.02,.05,.05],[.12,.1,.04],[.22,.06,.07]]){const W=pw+o*2,H=ph+o*2,m=o===.12?woodM:goldM;
  box(W+t,t,.08,m,0,H/2,z,f);box(W+t,t,.08,m,0,-H/2,z,f);box(t,H,.08,m,-W/2,0,z,f);box(t,H,.08,m,W/2,0,z,f);}
 for(const sx of [-1,1])for(const sy of [-1,1]){const p=[sx*(pw/2+.2),sy*(ph/2+.2),.1];add(new THREE.Mesh(new THREE.TorusGeometry(.085,.027,8,20),goldM),...p,f);ball(.043,goldM,...p,f);}
 add(new THREE.Mesh(new THREE.TorusGeometry(.19,.033,8,24,Math.PI),goldM),0,ph/2+.27,.08,f);
 /* daybed with dhaka cushions */
 blob(0,-2.5,3.6,1.8);box(2.6,.14,.95,woodM,0,.45,-2.5);for(const a of [-1.2,1.2])for(const b of [-2.88,-2.12])cyl(.07,.05,.42,darkM,a,.21,b);
 box(2.5,.16,.88,whiteM,0,.6,-2.5);box(.9,.02,.9,dhakaM,0,.69,-2.5);
 for(const a of [-1,1]){const c=cyl(.19,.19,.7,dhakaM,a*1.05,.87,-2.5);c.rotation.x=Math.PI/2;}
 const rug=box(3.4,.02,2.4,rugM,0,.015,.2);
 table(-2.3,-.6,.8,.8,.55);kalash(-2.3,.6,-.6);
 /* madal drum */
 blob(2.3,-.7,1.1,.7);const md=new THREE.Group();add(md,2.3,.24,-.7);md.rotation.set(0,.4,Math.PI/2);
 cyl(.19,.23,.38,woodM,0,.19,0,md);cyl(.23,.16,.38,woodM,0,-.19,0,md);cyl(.195,.195,.02,whiteM,0,.39,0,md);cyl(.165,.165,.02,whiteM,0,-.39,0,md);cyl(.07,.07,.022,blackM,0,.392,0,md);
 pot(-2.9,-2.6);pot(2.9,-2.6);
 windowOn(-RW/2+.12,1.9,-.8,Math.PI/2);
}

/* painted name boards, redrawn when the language changes */
const boards=[];
function board(x,y,z,w,h,draw,parent){
 const t=canvasTex(Math.round(w*400),Math.round(h*400),()=>{});
 const g3=new THREE.Group();add(g3,x,y,z,parent);
 const m=add(new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t})),0,0,.036,g3);
 box(w+.09,h+.09,.07,woodM,0,0,0,g3);
 boards.push(()=>{const c=t.image,g=c.getContext('2d');g.textAlign='center';g.textBaseline='middle';draw(g,c.width,c.height);t.needsUpdate=true;});
 return m;
}
function fit(g,text,x,y,max,size,font){do{g.font=size+'px '+font;size-=2;}while(g.measureText(text).width>max&&size>12);g.fillText(text,x,y);}
const DISP='"Rozha One",Mukta,serif';
const plate=(bg,line1,line2)=>(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle='#e9c46a';g.lineWidth=6;g.strokeRect(12,12,w-24,h-24);g.fillStyle='#fbeccb';
 if(line2){fit(g,line1(),w/2,h*.38,w-46,64,DISP);fit(g,line2(),w/2,h*.72,w-46,38,'Mukta,sans-serif');}else fit(g,line1(),w/2,h*.52,w-46,60,DISP);};

/* room 2: workshop, one desk per skill */
{
 const x=RW;
 const desk=(dx,i,bg)=>{table(x+dx,-1.5,1.45,.85,.8);board(x+dx,.48,-1.05,1.2,.36,plate(bg,()=>T[lang].s[i][0]));};
 desk(-.95,0,'#7d2f1f');desk(.95,1,'#284b63');
 /* idea: a lit bulb over a sketch pad */
 const bulb=new THREE.Group();add(bulb,x-.95,1.55,-1.5);
 ball(.27,new THREE.MeshLambertMaterial({color:0xfff0b0,emissive:0xffc93c,emissiveIntensity:.8,transparent:true,opacity:.92}),0,.08,0,bulb);
 cyl(.12,.1,.2,goldM,0,-.24,0,bulb);for(let k=0;k<3;k++){const t=add(new THREE.Mesh(new THREE.TorusGeometry(.11,.012,6,20),darkM),0,-.19-k*.055,0,bulb);t.rotation.x=Math.PI/2;}
 add(new THREE.PointLight(0xffd060,.45,3,2),0,.1,0,bulb);
 box(.55,.02,.4,whiteM,x-1.15,.855,-1.4);box(.3,.025,.03,redM,x-.6,.86,-1.3);
 /* 3D web: a tiny spinning house above a screen */
 box(.9,.55,.05,blackM,x+.95,1.22,-1.75);box(.82,.47,.01,lam('#1f6f8b',{emissive:0x0d3a4a}),x+.95,1.22,-1.72);box(.08,.2,.05,blackM,x+.95,.93,-1.76);box(.6,.03,.22,darkM,x+.95,.86,-1.3);
 const mini=new THREE.Group();add(mini,x+.95,1.88,-1.5);
 box(.42,.28,.32,brickM,0,0,0,mini);box(.43,.1,.33,whiteM,0,.09,0,mini);const roof=cyl(0,.36,.24,lam('#5d6166'),0,.26,0,mini);roof.rotation.y=Math.PI/4;box(.09,.16,.02,darkM,0,-.06,.165,mini);
 const ring=add(new THREE.Mesh(new THREE.TorusGeometry(.42,.01,6,48),new THREE.MeshBasicMaterial({color:0x8fe3d0})),0,0,0,mini);ring.rotation.x=Math.PI/2;
 anim.push(t=>{bulb.position.y=1.55+Math.sin(t*1.6)*.05;mini.rotation.y=t*.8;});
 /* bookshelf */
 for(const sy of [1.65,2.25]){box(1.5,.06,.3,woodM,x-2.4,sy,BACK+.18);let bx=x-3.05;for(let k=0;k<11;k++){const h=.26+((k*7)%5)*.035,w=.08+(k%3)*.02;box(w,h,.22,[redM,goldM,leafM,whiteM,darkM][(k+Math.round(sy*3))%5],bx+w/2,sy+.03+h/2,BACK+.18);bx+=w+.015;}}
 box(3,.02,1.8,dhaka('#1f3b4d','#d99a2b','#7a1f18'),x,.015,-.6);
 pot(x+2.9,-2.6);windowOn(x+1.9,2.2,BACK+.02,0);
}

/* room 3: works on three pedestals; tap one to open it */
{
 const x=2*RW,S=1.28;
 ['#163c4a','#5b3a6e','#2f6a86'].forEach((col,i)=>{
  const g=new THREE.Group();add(g,x+(i-1)*S,0,i===1?-1.7:-1.2);g.userData.url=LINKS[i];clickable.push(g);
  const b=add(new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.2),blobM),0,.012,0,g);b.rotation.x=-Math.PI/2;
  cyl(.38,.46,.14,darkM,0,.07,0,g);cyl(.27,.3,.82,woodM,0,.55,0,g);cyl(.43,.37,.12,goldM,0,1.02,0,g);
  board(0,.6,.39,.86,.5,plate(col,()=>T[lang].w[i][0],()=>T[lang].w[i][2]+' ↗'),g);
  const o=new THREE.Group();add(o,0,1.55,0,g);
  if(i===0){const m=lam('#4fd1c5',{emissive:0x0c4a46});ball(.26,m,0,-.06,0,o);add(new THREE.Mesh(new THREE.ConeGeometry(.225,.34,24),m),0,.24,0,o);ball(.05,whiteM,-.1,.02,.23,o);}
  if(i===1){const face=cyl(.33,.33,.1,whiteM,0,0,0,o);face.rotation.x=Math.PI/2;add(new THREE.Mesh(new THREE.TorusGeometry(.34,.045,10,32),goldM),0,0,0,o);
   const hand=(len,w)=>{const p=new THREE.Group();add(p,0,0,.07,o);box(w,len,.02,blackM,0,len/2,0,p);return p;};const mh=hand(.26,.028),hh=hand(.17,.045);ball(.035,redM,0,0,.09,o);
   anim.push(t=>{mh.rotation.z=-t*1.2;hh.rotation.z=-t*.1;});}
  if(i===2){const bird=new THREE.Group();add(bird,0,0,0,o);const body=ball(.2,lam('#ffd23f',{emissive:0x3a2a00}),0,0,0,bird);body.scale.set(1.15,1,1);ball(.075,whiteM,.13,.07,.14,bird);ball(.035,blackM,.15,.07,.205,bird);
   box(.2,.075,.13,lam('#f36f21'),.25,-.04,.04,bird);const wing=ball(.1,whiteM,-.08,-.02,.18,bird);wing.scale.set(1.3,.6,.4);
   const green=lam('#4fa83d');for(const [px,h,y] of [[-.38,.3,-.3],[.42,.36,.36]]){cyl(.07,.07,h,green,px,y,-.05,o);cyl(.095,.095,.07,green,px,y+(y<0?h/2:-h/2),-.05,o);}
   anim.push(t=>{bird.position.y=Math.sin(t*3)*.09;wing.rotation.z=Math.sin(t*14)*.6;});}
  anim.push(t=>{o.rotation.y=Math.sin(t*.8+i)*.45;o.position.y=1.55+Math.sin(t*1.4+i*2)*.035;});
 });
 box(4.4,.02,2.2,rugM,x,.015,-1);
 windowOn(x-1.9,2.3,BACK+.02,0);windowOn(x+1.9,2.3,BACK+.02,0);pot(x-2.9,-2.5);pot(x+2.9,-2.5);
}

/* room 4: the letter corner */
{
 const x=3*RW;
 board(x,2.2,BACK+.08,2.6,1.15,(g,w,h)=>{g.fillStyle='#efe0bb';g.fillRect(0,0,w,h);g.strokeStyle='#a8432a';g.lineWidth=10;g.strokeRect(22,22,w-44,h-44);
  g.fillStyle='#a8432a';fit(g,T[lang].connect[0],w/2,h*.36,w-120,100,DISP);g.fillStyle='#2e1c12';fit(g,EMAIL,w/2,h*.71,w-120,58,'Mukta,sans-serif');});
 table(x,-1.6,1.9,.9,.75);
 /* envelope that floats, and a laptop */
 const env=new THREE.Group();add(env,x-.4,1.25,-1.6);box(.62,.4,.03,whiteM,0,0,0,env);
 for(const s of [-1,1]){const l=box(.37,.018,.012,redM,s*.15,.06,.022,env);l.rotation.z=s*.62;}ball(.045,redM,0,-.03,.025,env);
 anim.push(t=>{env.position.y=1.25+Math.sin(t*1.8)*.07;env.rotation.y=Math.sin(t*.9)*.35;});
 box(.62,.03,.42,blackM,x+.45,.81,-1.5);const lid=box(.62,.4,.025,blackM,x+.45,1.02,-1.74);lid.rotation.x=-.18;const scr=box(.55,.33,.01,lam('#2a7f62',{emissive:0x10402f}),x+.45,1.022,-1.723);scr.rotation.x=-.18;
 /* red post box */
 blob(x-2.2,-1.9,1.1,1.1);cyl(.3,.3,1.05,redM,x-2.2,.62,-1.9);const cap=ball(.33,redM,x-2.2,1.15,-1.9);cap.scale.y=.55;cyl(.36,.36,.1,blackM,x-2.2,.06,-1.9);box(.3,.045,.04,blackM,x-2.2,.95,-1.6);
 /* stools and water vessels */
 for(const sx of [-1,1]){cyl(.3,.3,.08,woodM,x+sx*1.3,.46,-.7);cyl(.07,.1,.44,darkM,x+sx*1.3,.22,-.7);blob(x+sx*1.3,-.7,.9,.9);}
 kalash(x+2.4,0,-2.4);kalash(x+2.75,0,-1.9);
 box(3.4,.02,2.2,dhaka('#f2e6cf','#284b63','#b5271e'),x,.015,-.3);
 pot(x+2.9,-2.7);windowOn(x+RW/2-.12,1.9,-.8,-Math.PI/2);
}

/* ---------- camera and story ---------- */
let mode='load',step=0,t0=0,room=0,from=null,tween=null;
const look=V(0,2,0),drag={x:0,y:0,on:false,px:0,py:0,moved:0};
const phone=()=>stage.clientWidth<=720;
function resize(){
 const w=stage.clientWidth,h=stage.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;
 cam.fov=mode==='house'?(w<h?70:54):(w<h?58:44);cam.clearViewOffset();
 if(mode==='house'&&!auto){
  if(phone())cam.setViewOffset(w,h,0,h*.17,w,h);else cam.setViewOffset(w,h,Math.min(360,w*.38)/2,0,w,h);}
 cam.updateProjectionMatrix();if(mala.visible)buildMala();
 if(mode==='house'){if(auto)shot(tourAt,true);else goRoom(room,true);}
}
const ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
function fly(pos,tar,sec,via){tween={p0:cam.position.clone(),t0:look.clone(),p1:pos,t1:tar,start:performance.now(),dur:Math.max(1,(matchMedia('(prefers-reduced-motion: reduce)').matches?.01:sec)*1000)};
 if(via&&via.length)tween.path=new THREE.CatmullRomCurve3([tween.p0,...via,pos],false,'centripetal');}
function setPose(to){pose.from=pose.to;pose.to=to;pose.k=0;}
function halfTan(){return Math.tan(cam.fov*Math.PI/360);}
function dist(height,width){return Math.max(height/(2*halfTan()),width/(2*halfTan()*cam.aspect));}

function caption(key,button){
 spoken=key;say(key);const c=$('caption'),t=T[lang][key];c.hidden=false;c.innerHTML='<b></b><span></span>';c.children[0].textContent=t[0];c.children[1].textContent=t[1];
 if(button){const d=document.createElement('div'),b=document.createElement('button');b.textContent=T[lang].enter;b.onclick=enter;d.appendChild(b);c.appendChild(d);}
}
const STEPS=[
 {len:5,go(){fly(V(0,1.7,MANZ+dist(2.7,2)),V(0,1.05,MANZ),4.6);setPose('rest');caption('c1');}},
 {len:5.5,go(){fly(V(0,1.5,MANZ+dist(1.45,1.1)),V(0,1.22,MANZ),1.6);setPose('namaste');caption('c2');}},
 {len:4.5,go(){fly(V(-.03,1.52,MANZ+Math.max(1.15,dist(.8,.6))),V(-.03,1.42,MANZ),1.6);setPose('tika');caption('c3');}},
 {len:4,go(){$('tika').hidden=false;setPose('namaste');fly(V(0,1.52,MANZ+dist(1.5,1.1)),V(0,1.22,MANZ),1.4);mala.visible=true;buildMala();mala.position.y=2;caption('c4');}},
 {len:5,go(){fly(V(-.2,1.75,MANZ+dist(2.5,2)),V(-.15,1.05,MANZ),1.8);setPose('invite');caption('c5',true);$('skip').hidden=true;}}
];
function runStep(i){step=i;t0=performance.now();STEPS[i].go();}
function startIntro(){
 mode='intro';auto=false;stage.classList.add('cinema');$('play').hidden=true;$('top').hidden=false;$('skip').hidden=false;$('card').hidden=true;$('tabs').hidden=true;mala.visible=false;$('tika').hidden=true;
 pose.from=pose.to='rest';pose.k=1;pose.bow=0;resize();
 cam.position.set(16,11,MANZ+30);look.set(0,3,-4);runStep(0);words();
}
function fade(fn){hush();const f=$('fade');f.style.opacity=1;setTimeout(()=>{fn();f.style.opacity=0;},650);}
function enter(){
 if(mode!=='intro')return;mode='entering';$('caption').hidden=true;$('skip').hidden=true;mala.visible=false;$('tika').hidden=true;
 fly(V(0,1.8,.9),V(0,1.5,-3),2.8);
 setTimeout(()=>fade(()=>{mode='house';room=0;$('skip').hidden=true;$('tika').hidden=true;$('play').hidden=false;cam.position.set(-.3,2.1,5.4);look.set(0,1.6,-3);setAuto(true,0);}),2100);
}
function roomView(i){
 const x=i*RW;
 return phone()?[V(x,2.05,5.2),V(x,1.45,-1.6)]:[V(x-.35,2.05,4.7),V(x,1.45,-1.6)];
}
function goRoom(i,now){
 const prev=room;room=i;drag.x=drag.y=0;const [p,t]=roomView(i);
 const via=[],dir=Math.sign(i-prev);
 for(let k=prev;!now&&k!==i;k+=dir){const bx=k*RW+dir*RW/2;via.push(V(bx-dir*.7,1.75,DOOR),V(bx+dir*.7,1.75,DOOR));}
 fly(p,t,now?0:1.4+Math.abs(i-prev)*1.1,via);if(i!==prev)say(['me','sk','wk','cn'][i]);renderCard();renderTabs();
}

/* ---------- the automatic film ---------- */
/* [room, camera x/y/z, target x/y/z, seconds, caption] ; x is relative to the room */
const SHOTS=[
 [0,[-.6,2.1,5.2],[0,1.5,-2],4,'home'],[0,[.15,2.2,.3],[0,2.15,-3],5.5,'me'],[0,[1.8,1.8,2],[-.5,1.1,-2],6,'me2'],
 [1,[0,2.1,4.8],[0,1.4,-1.6],4.5,'sk'],[1,[-.35,1.85,1],[-.95,1,-1.5],5.5,'sk1'],[1,[.35,2.15,1],[.95,1.15,-1.5],5.5,'sk2'],
 [2,[0,2.2,4.6],[0,1.2,-1.5],4.5,'wk'],[2,[-1.9,1.8,1.4],[-1.28,.82,-1.2],4.5,'w1'],[2,[.15,1.85,.9],[0,.82,-1.7],4.5,'w2'],[2,[1.9,1.8,1.4],[1.28,.82,-1.2],4.5,'w3'],
 [3,[0,2.1,4.7],[0,1.5,-2],4.5,'cn'],[3,[-.5,1.9,1.6],[0,1.6,-2.4],6,'end']];
let auto=false,tourAt=0,shotStart=0,shotLen=0;
function tourCaption(){spoken=SHOTS[tourAt][4];say(spoken);const c=$('caption'),t=T[lang].tour[spoken];c.hidden=false;c.innerHTML='<b></b><span></span>';c.children[0].textContent=t[0];c.children[1].textContent=t[1];}
function shot(i,now){
 const [r,p,t,sec]=SHOTS[i],x=r*RW,prev=room;tourAt=i;room=r;drag.x=drag.y=0;
 const tar=V(x+t[0],t[1],t[2]),pos=V(x+p[0],p[1],p[2]);
 if(phone()){pos.sub(tar).multiplyScalar(1.35).add(tar);pos.z=Math.min(pos.z,5.3);pos.x=Math.max(x-3,Math.min(x+3,pos.x));}
 const via=[],dir=Math.sign(r-prev);
 for(let k=prev;!now&&k!==r;k+=dir){const bx=k*RW+dir*RW/2;via.push(V(bx-dir*.7,1.75,DOOR),V(bx+dir*.7,1.75,DOOR));}
 const len=sec+via.length*.8;fly(pos,tar,now?0:len,via);shotStart=performance.now();shotLen=Math.max(len+1.2,voiceLen(SHOTS[i][4])+1)*1000;
 tourCaption();renderTabs();
}
function setAuto(on,from){
 auto=on;stage.classList.toggle('cinema',on);$('card').hidden=on;$('caption').hidden=!on;$('play').textContent=T[lang][on?'pause':'play'];
 $('lang').textContent=T[lang].other;boards.forEach(f=>f());drawPhoto(photoImg);
 if(on){tween=null;resizeView();shot(from,false);}else{resizeView();goRoom(room);}
}
function resizeView(){
 const w=stage.clientWidth,h=stage.clientHeight;cam.fov=w<h?70:54;cam.clearViewOffset();
 if(!auto){if(phone())cam.setViewOffset(w,h,0,h*.17,w,h);else cam.setViewOffset(w,h,Math.min(360,w*.38)/2,0,w,h);}
 cam.updateProjectionMatrix();
}
function tourTick(now){
 if(!auto||now-shotStart<shotLen)return;
 if(tourAt<SHOTS.length-1)shot(tourAt+1);else setAuto(false);
}
$('play').onclick=()=>setAuto(!auto,SHOTS.findIndex(s=>s[0]===(room===3&&!auto?0:room)));

/* ---------- soft music made in the browser: a drone and slow plucked notes (raga Bhupali) ---------- */
let ac=null,master=null,muted=false,noteAt=0,degree=2;
function startMusic(){
 const A=window.AudioContext||window.webkitAudioContext;if(!A||ac)return;
 ac=new A();master=ac.createGain();master.gain.value=0;master.connect(ac.destination);master.gain.linearRampToValueAtTime(muted?0:.5,ac.currentTime+3);
 const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=600;lp.connect(master);
 [130.81,196,261.63,131.3].forEach(f=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sawtooth';o.frequency.value=f;g.gain.value=.035;o.connect(g);g.connect(lp);o.start();});
 const scale=[261.63,293.66,329.63,392,440,523.25,587.33,659.25];
 setInterval(()=>{if(!ac||muted||ac.state!=='running')return;const t=ac.currentTime;if(noteAt>t)return;
  degree=Math.max(0,Math.min(scale.length-1,degree+[-2,-1,-1,1,1,2][Math.random()*6|0]));
  const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=scale[degree];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+2.2);o.connect(g);g.connect(master);o.start(t);o.stop(t+2.3);
  noteAt=t+[.45,.9,.9,1.35][Math.random()*4|0];},100);
}
const voiceCache={};let voiceSrc=null,voiceTurn=0;
const voiceOf=key=>((window.VOICE||{})[lang]||{})[key];
function voiceLen(key){const v=voiceOf(key);return v?v.d:0;}
function hush(){voiceTurn++;if(voiceSrc){try{voiceSrc.stop();}catch(e){}voiceSrc=null;}if(ac&&!muted)master.gain.setTargetAtTime(.5,ac.currentTime,.4);}
function say(key){
 hush();const v=voiceOf(key);if(!v||!ac||muted)return;
 const turn=voiceTurn,id=lang+key;
 const ready=voiceCache[id]||(voiceCache[id]=new Promise((ok,no)=>ac.decodeAudioData(bytes(v.a),ok,no)));
 ready.then(buf=>{if(turn!==voiceTurn||muted)return;const s=ac.createBufferSource();s.buffer=buf;s.connect(ac.destination);
  master.gain.setTargetAtTime(.12,ac.currentTime,.2);s.onended=()=>{if(turn===voiceTurn){voiceSrc=null;master.gain.setTargetAtTime(.5,ac.currentTime,.6);}};voiceSrc=s;s.start();}).catch(e=>console.error(e));
}
let spoken='';
addEventListener('pointerdown',e=>{if(!ac&&!muted&&e.target.id!=='sound'){startMusic();soundLabel();if(spoken&&!$('caption').hidden)say(spoken);}},true);
function soundLabel(){const on=ac&&!muted;$('sound').textContent=T[lang][on?'on':'off'];$('sound').setAttribute('aria-pressed',!!on);}
$('sound').onclick=()=>{if(!ac){muted=false;startMusic();if(spoken&&!$('caption').hidden)say(spoken);}else{muted=!muted;ac.resume();if(muted)hush();master.gain.setTargetAtTime(muted?0:.5,ac.currentTime,.2);}soundLabel();};

/* ---------- words on screen ---------- */
const el=(tag,text,parent)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(parent)parent.appendChild(e);return e;};
function link(text,url,parent,cls){const a=el('a',text,parent);a.href=url;a.target='_blank';a.rel='noopener';if(cls)a.className=cls;return a;}
function renderCard(){
 const c=$('card'),L=T[lang];c.hidden=auto;c.textContent='';
 el('h2',[L.about,L.skills,L.works,L.connect][room][0],c);
 el('small','↔ '+L.look,c).style.cssText='display:block;margin:-4px 0 8px;opacity:.7';
 if(room===0){el('h3',L.head,c).style.marginBottom='8px';el('p',null,c).innerHTML=L.about[1];}
 if(room===1){const u=el('ul',null,c);L.s.forEach(s=>{const li=el('li',null,u);el('h3',s[0],li);el('div',s[1],li);});}
 if(room===2){const u=el('ul',null,c);L.w.forEach((w,i)=>{const li=el('li',null,u);el('h3',w[0],li);el('small',L.tags[i],li).style.opacity='.7';el('div',w[1],li);link(w[2]+' ↗',LINKS[i],li);});}
 if(room===3){el('p',L.connect[1],c);el('p',EMAIL,c).style.cssText='font-weight:700;user-select:all;overflow-wrap:anywhere';
  const b=el('button',L.copy,c);b.onclick=()=>{const p=navigator.clipboard&&navigator.clipboard.writeText(EMAIL);if(p)p.then(()=>b.textContent=L.copied).catch(()=>{});};
  const u=el('ul',null,c);u.style.marginTop='12px';SOCIAL.forEach(s=>link(s[0]+' ↗',s[1],el('li',null,u)));el('small',L.foot,c).style.cssText='display:block;margin-top:12px;opacity:.7';}
 if(room<3){const b=el('button',L.next+' →',el('p',null,c));b.parentNode.style.margin='14px 0 0';b.onclick=()=>goRoom(room+1);}
 c.scrollTop=0;
}
function renderTabs(){
 const n=$('tabs');n.hidden=false;n.textContent='';
 T[lang].tabs.forEach((t,i)=>{const b=el('button',t,n);if(i===room)b.setAttribute('aria-current','true');b.onclick=()=>{if(i===4){fade(startIntro);return;}if(auto){room=room;auto=false;stage.classList.remove('cinema');$('caption').hidden=true;$('play').textContent=T[lang].play;resizeView();}goRoom(i);};});
}
function words(){
 document.documentElement.lang=lang;$('brand').textContent=T[lang].brand;$('lang').textContent=T[lang].other;$('skip').textContent=T[lang].skip;
 boards.forEach(f=>f());drawPhoto(photoImg);
 if(mode==='intro')caption('c'+(step+1),step===4);
 if(mode==='house'){renderTabs();if(auto)tourCaption();else renderCard();$('play').textContent=T[lang][auto?'pause':'play'];}
 soundLabel();
}
$('lang').onclick=()=>{lang=lang==='en'?'ne':'en';words();};
$('skip').onclick=enter;

/* drag to look around; tap a work to open it */
const cv=R.domElement,ray=new THREE.Raycaster(),m2=new THREE.Vector2();
cv.addEventListener('pointerdown',e=>{drag.on=true;drag.px=e.clientX;drag.py=e.clientY;drag.moved=0;cv.setPointerCapture(e.pointerId);});
cv.addEventListener('pointermove',e=>{if(!drag.on)return;const dx=e.clientX-drag.px,dy=e.clientY-drag.py;drag.px=e.clientX;drag.py=e.clientY;drag.moved+=Math.abs(dx)+Math.abs(dy);if(mode==='house'&&auto&&drag.moved>12)setAuto(false);
 drag.x=Math.max(-1.25,Math.min(1.25,drag.x-dx/250));drag.y=Math.max(-.5,Math.min(.5,drag.y+dy/400));});
cv.addEventListener('pointerup',e=>{drag.on=false;if(mode!=='house'||drag.moved>8)return;
 const r=cv.getBoundingClientRect();m2.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(m2,cam);
 const h=ray.intersectObjects(clickable,true)[0];if(!h)return;let o=h.object;while(o&&!o.userData.url)o=o.parent;if(o)window.open(o.userData.url,'_blank','noopener');});
addEventListener('keydown',e=>{if(mode!=='house')return;if(auto&&/^Arrow/.test(e.key))setAuto(false);if(e.key==='ArrowRight'&&room<3)goRoom(room+1);if(e.key==='ArrowLeft'&&room>0)goRoom(room-1);});
addEventListener('resize',resize);

const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let last=performance.now();
function frame(now){
 requestAnimationFrame(frame);const dt=Math.min(.1,(now-last)/1000);last=now;
 if(tween){const k=Math.max(0,Math.min(1,(now-tween.start)/tween.dur)),e=ease(k);if(tween.path)tween.path.getPointAt(e,cam.position);else cam.position.lerpVectors(tween.p0,tween.p1,e);look.lerpVectors(tween.t0,tween.t1,e);if(k===1)tween=null;}
 cam.lookAt(look);
 if(mode==='intro'&&(now-t0)/1000>Math.max(STEPS[step].len,voiceLen('c'+(step+1))+1.2)){if(step<STEPS.length-1)runStep(step+1);else enter();}
 if(mode==='intro'||mode==='entering'){
  const moving=pose.k<1;pose.k=Math.min(1,pose.k+dt/1.1);
  const s=(now-t0)/1000,bow=(mode==='intro'&&step===1)?smooth(1,2.2,s)*(1-smooth(3.8,5,s)):0;
  if(moving||bow!==pose.bow){pose.bow=bow;deform();}
  if(mala.visible)mala.position.y*=Math.pow(.03,dt);
  R.render(outside,cam);
 }else if(mode==='house'){
  tourTick(now);
  if(!tween&&!auto){const [p,t]=roomView(room);cam.position.copy(p);look.copy(t);
   const yaw=drag.x,v=look.clone().sub(p),c=Math.cos(yaw),sn=Math.sin(yaw);
   look.set(p.x+v.x*c-v.z*sn,look.y+drag.y*4,p.z+v.x*sn+v.z*c);
   if(!still){cam.position.x+=Math.sin(now/2600)*.12;cam.position.y+=Math.sin(now/3400)*.04;}
   cam.lookAt(look);}
  flames.forEach((f,i)=>f.scale.y=1.6+Math.sin(now/90+i*2)*.2);anim.forEach(a=>a(still?0:now/1000));
  R.render(inside,cam);
 }
}

/* ---------- load ---------- */
setTimeout(()=>{
 try{
  buildHouse();
  window.createImageBitmap=undefined; /* plain <img> textures work under a strict page policy */
  new THREE.GLTFLoader().parse(bytes(window.MAN_BIN),'',g=>{
   addMan(g);deform();resize();$('load').hidden=true;$('choose').hidden=false;
   (document.fonts?document.fonts.ready:Promise.resolve()).then(words);
   requestAnimationFrame(frame);countdown(6);
  },fail);
 }catch(e){fail(e);}
},60);
function fail(e){console.error(e);$('load').textContent='Could not load the house. Please reload. घर लोड भएन, फेरि खोल्नुहोस्।';}
let timer=null;
function begin(){clearInterval(timer);if($('gate').hidden)return;$('gate').hidden=true;startIntro();}
function countdown(n){const say=()=>$('auto').textContent=(lang==='ne'?'आफैँ सुरु हुँदैछ… ':'Starting by itself in… ')+n;say();timer=setInterval(()=>{if(--n<=0)begin();else say();},1000);}
$('choose').onclick=e=>{const b=e.target.closest('button');if(!b)return;lang=b.dataset.l;startMusic();begin();};
$('gate').style.display='flex';
new MutationObserver(()=>{$('gate').style.display=$('gate').hidden?'none':'flex';}).observe($('gate'),{attributes:true,attributeFilter:['hidden']});
window.__site={shot,setAuto,SHOTS,runStep,enter,goRoom,startIntro,pose,deform,cam,get mode(){return mode}};
})();
