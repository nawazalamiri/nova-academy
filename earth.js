/* NOVA Earth: a 3D globe of the places in the library's books */
(()=>{
const PLACES=[
 {id:'riyadh',en:'Riyadh',ar:'الرياض',lat:24.71,lon:46.68,me:1,d:'هنا تدرس كل يوم. ومن هنا تبدأ رحلتك مع الكتب.'},
 {id:'baker',en:'Baker Street, London',ar:'شارع بيكر، لندن',lat:51.5238,lon:-0.1586,b:['sherlock','scarlet','four'],d:'بيت شيرلوك هولمز ودكتور واتسون: 221B Baker Street.'},
 {id:'dartmoor',en:'Dartmoor, England',ar:'مستنقعات دارتمور، إنجلترا',lat:50.57,lon:-3.92,b:['hound'],d:'المستنقعات المخيفة اللي يظهر فيها كلب عائلة باسكرفيل.'},
 {id:'agra',en:'Agra, India',ar:'أجرا، الهند',lat:27.18,lon:78.01,b:['four'],d:'من هنا بدأت قصة كنز أجرا في «علامة الأربعة».'},
 {id:'saltlake',en:'Salt Lake City, USA',ar:'سولت ليك سيتي، أمريكا',lat:40.76,lon:-111.89,b:['scarlet'],d:'الجزء الثاني من «دراسة في اللون القرمزي» يصير هنا.'},
 {id:'essex',en:'Essex, England',ar:'إسكس، إنجلترا',lat:51.86,lon:0.75,b:['styles','brown'],d:'قرية ستايلز الخيالية، أول قضية للمحقق بوارو.'},
 {id:'soho',en:'Soho, London',ar:'سوهو، لندن',lat:51.513,lon:-0.136,b:['agent','jekyll','thursday'],d:'شوارع لندن الضيقة: العميل السري، ودكتور جيكل، ونادي الأيام السري.'},
 {id:'stpete',en:'St Petersburg, Russia',ar:'سانت بطرسبرغ، روسيا',lat:59.93,lon:30.36,b:['crime'],d:'المدينة اللي ارتكب فيها راسكولنيكوف جريمته.'},
 {id:'galloway',en:'Galloway, Scotland',ar:'غالواي، اسكتلندا',lat:54.95,lon:-4.4,b:['steps'],d:'التلال اللي هرب فيها ريتشارد هاني من الجواسيس.'},
 {id:'wu',en:'Suzhou (Kingdom of Wu), China',ar:'سوجو (مملكة وو)، الصين',lat:31.3,lon:120.6,b:['war'],d:'سون تزو قدّم كتابه لملك وو قبل أكثر من 2500 سنة.'},
 {id:'florence',en:'Florence, Italy',ar:'فلورنسا، إيطاليا',lat:43.77,lon:11.25,b:['prince'],d:'مدينة مكيافيلي، كتب «الأمير» وهو منفي قريب منها.'},
 {id:'philly',en:'Philadelphia, USA',ar:'فيلادلفيا، أمريكا',lat:39.95,lon:-75.17,b:['sense'],d:'هنا انطبع كتيّب «الحس السليم» سنة 1776.'},
 {id:'boston',en:'Boston, USA',ar:'بوسطن، أمريكا',lat:42.36,lon:-71.06,b:['commonlaw','rules'],d:'محاضرات هولمز عن القانون انلقت هنا سنة 1880.'},
 {id:'newyork',en:'New York, USA',ar:'نيويورك، أمريكا',lat:40.71,lon:-74.0,b:['opinion','brass'],d:'مدينة الصحف الكبيرة اللي كتب عنها ليبمان وسنكلير.'},
 {id:'iceland',en:'Snæfellsjökull, Iceland',ar:'بركان سنايفلسيوكل، آيسلندا',lat:64.8,lon:-23.78,b:['journey'],d:'فوهة البركان اللي نزلوا منها لقلب الأرض.'},
 {id:'richmond',en:'Richmond, London',ar:'ريتشموند، لندن',lat:51.46,lon:-0.30,b:['time'],d:'بيت المخترع اللي بنى آلة الزمن.'},
 {id:'avignon',en:'Avignon, France',ar:'أفينيون، فرنسا',lat:43.95,lon:4.81,b:['liberty'],d:'جون ستيوارت مل عاش هنا وكمّل كتاب «عن الحرية».'},
 {id:'chicago',en:'Chicago, USA',ar:'شيكاغو، أمريكا',lat:41.88,lon:-87.63,b:['focus','speaking'],d:'كتب الثقة والتركيز انطبعت وانتشرت من هنا.'},
 {id:'leicester',en:'Leicester, England',ar:'ليستر، إنجلترا',lat:52.64,lon:-1.13,b:['thinketh'],d:'مدينة جيمس ألن صاحب «كما يفكر الإنسان».'},
 {id:'adversary',en:'Lusitania wreck, Atlantic',ar:'غرق لوسيتانيا، المحيط الأطلسي',lat:51.42,lon:-8.55,b:['adversary'],d:'قصة «الخصم السري» تبدأ بأوراق سرية وقت غرق السفينة.'}
];
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const SV=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const ICO={x:SV('<path d="M18 6 6 18M6 6l12 12"/>'),cloud:SV('<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9z"/>'),moon:SV('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>'),rot:SV('<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>'),home:SV('<path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),pin:SV('<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),book:SV('<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>'),plus:SV('<path d="M12 5v14M5 12h14"/>'),minus:SV('<path d="M5 12h14"/>')};
const btn=(cls,ic,txt,title)=>{const b=el('button',cls);b.type='button';if(ic){const s=el('span','gIc');s.innerHTML=ICO[ic];b.append(s)}if(txt)b.append(document.createTextNode(txt));if(title){b.title=title;b.setAttribute('aria-label',title)}return b};
let libsP=null;
function loadScript(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.append(s)})}
function libs(){if(!libsP)libsP=(window.THREE?Promise.resolve():loadScript('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js')).then(()=>THREE.OrbitControls?0:loadScript('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js'));return libsP}
const vec=(lat,lon,r)=>{const phi=(90-lat)*Math.PI/180,th=(lon+180)*Math.PI/180;return new THREE.Vector3(-r*Math.sin(phi)*Math.cos(th),r*Math.cos(phi),r*Math.sin(phi)*Math.sin(th))};

async function openEarth(from){
 const ov=el('div','geo');const top=el('div','gTop');
 const back=btn('gBtn','x','رجوع للمكتبة');const tt=el('div','gTt');tt.append(el('b',null,'NOVA Earth'),el('small',null,'خريطة الأماكن اللي تصير فيها قصص كتبك'));
 const tools=el('div','gTools');const bCl=btn('gBtn sq on','cloud',null,'الغيوم'),bNi=btn('gBtn sq','moon',null,'الليل'),bRo=btn('gBtn sq on','rot',null,'تدوير تلقائي'),bHo=btn('gBtn sq','home',null,'الرياض');
 tools.append(bHo,bRo,bNi,bCl);top.append(back,tt,tools);
 const stage=el('div','gStage');const cv=el('canvas','gCv');const labels=el('div','gLabels');stage.append(cv,labels);
 const zoom=el('div','gZoom');const zi=btn('gBtn sq','plus',null,'تقريب'),zo=btn('gBtn sq','minus',null,'تبعيد');zoom.append(zi,zo);stage.append(zoom);
 const side=el('aside','gSide');const q=el('input','gQ');q.type='search';q.placeholder='دوّر مكان أو كتاب… (London, Iceland)';q.setAttribute('aria-label','بحث');const list=el('div','gList');side.append(el('h3',null,'أماكن من كتبك'),q,list);
 const card=el('div','gCard');card.hidden=true;stage.append(card);
 const load=el('div','gLoad');load.append(el('i','gSpin'),el('span',null,'جاري تجهيز الكرة الأرضية…'));stage.append(load);
 ov.append(top,stage,side);document.body.append(ov);document.body.classList.add('reading','geoOn');
 if(from){const r=from.getBoundingClientRect();ov.style.transformOrigin=(r.left+r.width/2)+'px '+(r.top+r.height/2)+'px'}
 ov.animate([{opacity:0,transform:'scale(.2)'},{opacity:1,transform:'none'}],{duration:650,easing:'cubic-bezier(.2,1,.3,1)'});
 let alive=true,raf=0;const cleanup=[];
 const close=()=>{alive=false;cancelAnimationFrame(raf);cleanup.forEach(f=>{try{f()}catch(e){}});const a=ov.animate([{opacity:1,transform:'none'},{opacity:0,transform:'scale(.6)'}],{duration:300,easing:'ease-in'});a.onfinish=()=>{ov.remove();document.body.classList.remove('reading','geoOn')}};
 back.onclick=close;const key=e=>{if(e.key==='Escape')close()};addEventListener('keydown',key);cleanup.push(()=>removeEventListener('keydown',key));
 try{await libs()}catch(e){load.textContent='ما قدرت أحمّل الكرة الأرضية، تأكد من الاتصال وجرّب مرة ثانية';return}
 if(!alive)return;
 const W=()=>stage.clientWidth,H=()=>stage.clientHeight;
 const renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:false});renderer.setPixelRatio(Math.min(2,devicePixelRatio||1));renderer.setSize(W(),H(),false);
 cleanup.push(()=>{renderer.dispose()});
 const scene=new THREE.Scene();const cam=new THREE.PerspectiveCamera(42,W()/H(),.01,100);cam.position.set(0,0,9);
 const ctr=new THREE.OrbitControls(cam,cv);ctr.enableDamping=true;ctr.dampingFactor=.07;ctr.enablePan=false;ctr.minDistance=1.25;ctr.maxDistance=7;ctr.rotateSpeed=.5;ctr.zoomSpeed=.8;ctr.autoRotate=true;ctr.autoRotateSpeed=.35;
 const TL=new THREE.TextureLoader();const tx=u=>new Promise(r=>TL.load(u,t=>r(t),undefined,()=>r(null)));
 const [day,night,bump,water,clouds,sky]=await Promise.all(['earth/day.jpg','earth/night.jpg','earth/bump.jpg','earth/water.jpg','earth/clouds.jpg','earth/sky.jpg'].map(tx));
 if(!alive)return;
 [day,night,sky].forEach(t=>{if(t){t.encoding=THREE.sRGBEncoding;t.anisotropy=8}});renderer.outputEncoding=THREE.sRGBEncoding;
 const skyM=new THREE.Mesh(new THREE.SphereGeometry(50,48,32),new THREE.MeshBasicMaterial({map:sky,side:THREE.BackSide,color:0x8899aa}));scene.add(skyM);
 const earthMat=new THREE.MeshPhongMaterial({map:day,bumpMap:bump,bumpScale:.025,specularMap:water,specular:new THREE.Color(0x2a3a44),shininess:14});
 const earth=new THREE.Mesh(new THREE.SphereGeometry(1,96,96),earthMat);scene.add(earth);
 const cloudM=new THREE.Mesh(new THREE.SphereGeometry(1.012,80,80),new THREE.MeshPhongMaterial({color:0xffffff,alphaMap:clouds,transparent:true,opacity:.85,depthWrite:false}));scene.add(cloudM);
 const atm=new THREE.Mesh(new THREE.SphereGeometry(1.09,64,64),new THREE.ShaderMaterial({transparent:true,side:THREE.BackSide,blending:THREE.AdditiveBlending,depthWrite:false,vertexShader:'varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:'varying vec3 vN;void main(){float i=pow(0.72-dot(vN,vec3(0,0,1.0)),3.0);gl_FragColor=vec4(0.35,0.7,1.0,1.0)*i*1.6;}'}));scene.add(atm);
 scene.add(new THREE.AmbientLight(0x404858,.9));const sun=new THREE.DirectionalLight(0xffffff,1.15);sun.position.set(5,2,4);scene.add(sun);
 // pins
 const pinG=new THREE.Group();earth.add(pinG);const pins=[];
 PLACES.forEach(p=>{const pos=vec(p.lat,p.lon,1.003);const col=p.me?0xF2C35B:0x19D3C5;
  const dot=new THREE.Mesh(new THREE.SphereGeometry(.0095,16,16),new THREE.MeshBasicMaterial({color:col}));dot.position.copy(pos);pinG.add(dot);
  const ring=new THREE.Mesh(new THREE.RingGeometry(.012,.017,32),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.8,side:THREE.DoubleSide,depthWrite:false}));ring.position.copy(pos);ring.lookAt(pos.clone().multiplyScalar(2));pinG.add(ring);
  const lb=el('button','gLb'+(p.me?' me':''));lb.type='button';lb.append(el('b',null,p.en),el('small',null,p.ar));lb.onclick=e=>{e.stopPropagation();select(p)};labels.append(lb);
  pins.push({p,dot,ring,lb,ph:Math.random()*6})});
 // list
 const META=window.NOVA_BOOKS_META||{};
 const renderList=()=>{list.textContent='';const s=q.value.trim().toLowerCase();PLACES.filter(p=>!s||(p.en+' '+p.ar+' '+(p.b||[]).map(id=>META[id]?META[id].t:'').join(' ')).toLowerCase().includes(s)).forEach((p,i)=>{const r=el('button','gIt'+(p.me?' me':''));r.type='button';r.style.animationDelay=(i*35)+'ms';const ic=el('span','gIc');ic.innerHTML=ICO.pin;const tx2=el('span','gIt2');tx2.append(el('b',null,p.ar),el('small',null,p.en+(p.b?' · '+p.b.length+(p.b.length>1?' كتب':' كتاب'):'')));r.append(ic,tx2);r.onclick=()=>select(p);list.append(r)})};
 q.oninput=renderList;renderList();
 // fly
 let fly=null;
 const flyTo=(lat,lon,dist)=>{ctr.autoRotate=false;bRo.classList.remove('on');const target=vec(lat,lon,1).applyMatrix4(earth.matrixWorld).normalize().multiplyScalar(dist||1.9);const start=cam.position.clone();const sl=start.length(),tl=target.length();fly={t0:performance.now(),start:start.clone().normalize(),end:target.clone().normalize(),sl,tl}};
 const select=p=>{flyTo(p.lat,p.lon,p.b&&p.b.length>2?1.7:1.9);card.hidden=false;card.textContent='';const h=el('div','gCh');const ic=el('span','gIc');ic.innerHTML=ICO.pin;const t2=el('div');t2.append(el('b',null,p.ar),el('small',null,p.en));const x=btn('gX','x',null,'إغلاق');x.onclick=()=>{card.hidden=true};h.append(ic,t2,x);card.append(h,el('p',null,p.d));
  const say=btn('gSay',null,'🔊 '+p.en);say.onclick=()=>{if(window.novaSay)return window.novaSay(p.en,.85);try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(p.en);u.lang='en-US';u.rate=.85;speechSynthesis.speak(u)}catch(e){}};card.append(say);
  (p.b||[]).forEach(id=>{const m=META[id];if(!m)return;const b=el('button','gBk');b.type='button';if(window.NOVA_COVERS&&window.NOVA_COVERS[id]){const im=new Image();im.src='covers/'+id+'.jpg';im.alt='';b.append(im)}else{const sp=el('span','gIc');sp.innerHTML=ICO.book;b.append(sp)}const t3=el('span');t3.append(el('b',null,m.t),el('small',null,m.a+' · افتح الكتاب'));b.append(t3);b.onclick=()=>{close();setTimeout(()=>window.__nova&&window.__nova.openBook(id),320)};card.append(b)});
  card.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'});
  pins.forEach(x=>x.lb.classList.toggle('sel',x.p===p))};
 // tools
 bCl.onclick=()=>{cloudM.visible=!cloudM.visible;bCl.classList.toggle('on',cloudM.visible)};
 let isNight=false;bNi.onclick=()=>{isNight=!isNight;bNi.classList.toggle('on',isNight);earthMat.map=isNight?night:day;earthMat.emissive=new THREE.Color(isNight?0x333333:0x000000);earthMat.emissiveMap=isNight?night:null;earthMat.needsUpdate=true;sun.intensity=isNight?.25:1.15;cloudM.material.opacity=isNight?.25:.85};
 bRo.onclick=()=>{ctr.autoRotate=!ctr.autoRotate;bRo.classList.toggle('on',ctr.autoRotate)};
 bHo.onclick=()=>select(PLACES[0]);
 const zoomBy=f=>{const l=cam.position.length();cam.position.setLength(Math.max(ctr.minDistance,Math.min(ctr.maxDistance,l*f)))};zi.onclick=()=>zoomBy(.75);zo.onclick=()=>zoomBy(1.33);
 cv.addEventListener('pointerdown',()=>{fly=null});
 const rs=()=>{renderer.setSize(W(),H(),false);cam.aspect=W()/H();cam.updateProjectionMatrix()};const ro=new ResizeObserver(rs);ro.observe(stage);cleanup.push(()=>ro.disconnect());
 load.remove();
 // intro zoom from far
 let intro=0;window.__i0=0;const v=new THREE.Vector3(),camDir=new THREE.Vector3();
 const loop=()=>{if(!alive)return;raf=requestAnimationFrame(loop);
  if(intro<1){if(!window.__i0)window.__i0=performance.now();intro=Math.min(1,(performance.now()-window.__i0)/1800);const e=1-Math.pow(1-intro,3);cam.position.setLength(9-e*5.2)}
  if(fly){fly.t=Math.min(1,(performance.now()-fly.t0)/1700);const e=fly.t<.5?4*fly.t**3:1-Math.pow(-2*fly.t+2,3)/2;const d=new THREE.Vector3().copy(fly.start).lerp(fly.end,e).normalize();const len=fly.sl+(fly.tl-fly.sl)*e+Math.sin(e*Math.PI)*.8;cam.position.copy(d.multiplyScalar(len));if(fly.t>=1)fly=null}
  cloudM.rotation.y+=.00025;ctr.update();
  const t=performance.now()/1000;camDir.copy(cam.position).normalize();const L=[];const k=Math.max(.12,Math.min(1.3,(cam.position.length()-1)/2.6));
  pins.forEach(x=>{const s=(1+((t+x.ph)%2)/2*1.6)*k;x.ring.scale.set(s,s,s);x.dot.scale.set(k,k,k);x.ring.material.opacity=.8*(1-((t+x.ph)%2)/2);
   x.dot.getWorldPosition(v);const facing=v.clone().normalize().dot(camDir);const sp=v.clone().project(cam);const X=(sp.x*.5+.5)*W(),Y=(-sp.y*.5+.5)*H();
   const vis=facing>.18;x.lb.style.transform='translate('+X.toFixed(1)+'px,'+Y.toFixed(1)+'px)';let show=vis;if(show){for(const q2 of L){if(Math.abs(q2[0]-X)<120&&Math.abs(q2[1]-Y)<34&&!x.lb.classList.contains('sel')){show=false;break}}if(show)L.push([X,Y])}x.lb.classList.toggle('hid',!show)});
  renderer.render(scene,cam)};
 loop();
}
window.__novaEarth={openEarth};
})();
