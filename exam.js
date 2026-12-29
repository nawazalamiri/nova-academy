/* NOVA Academy: locked exam tab */
(()=>{
const LIVE='nova-exam-live',HIST='nova-exams';
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const SV=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const IC={clock:SV('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),lock:SV('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),eye:SV('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),copy:SV('<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'),alert:SV('<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>'),vol:SV('<path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z"/><path d="M16 9a5 5 0 0 1 0 6"/>'),trophy:SV('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>'),list:SV('<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>'),play:SV('<path d="M6 3l14 9-14 9z"/>')};
const ic=k=>{const s=el('span','exI');s.innerHTML=IC[k];return s};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>shuffle(a).slice(0,n);
const pad=n=>String(n).padStart(2,'0');const fmtD=t=>{const d=new Date(t);return pad(d.getDate())+'/'+pad(d.getMonth()+1)+'/'+d.getFullYear()};
const fmtT=s=>{s=Math.max(0,Math.ceil(s));return pad(Math.floor(s/60))+':'+pad(s%60)};
const load=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const TYPES=[{id:'quick',ar:'اختبار سريع',n:10,min:8},{id:'full',ar:'اختبار شامل',n:25,min:20},{id:'final',ar:'اختبار نهائي',n:40,min:35}];

/* ---------- question bank ---------- */
function bank(){
 const out=[];const ST=window.NOVA_LESSON_ST||[];
 (window.NOVA_AR||[]).forEach(x=>x.q.forEach(q=>out.push({k:'mc',tag:'العربي · '+x.n,ar:'اختر الإجابة الصحيحة',stem:q[0],rtl:1,optRtl:1,opts:shuffle(q[1]),ans:q[1][0]})));
 ST.forEach(s=>s.items.forEach(x=>{
  if(s.type==='mc')x.q.forEach(q=>out.push({k:'mc',tag:x.en,ar:'اختر الكلمة الصح للفراغ',stem:q[0],opts:shuffle(q[1]),ans:q[1][0]}));
  else x.q.forEach(q=>{const words=q[0].split(' ').map(w=>w.replace(/[^A-Za-z’']/g,'')).filter(Boolean);const right=q[1].map(w=>w.replace(/[^A-Za-z’']/g,''));const wrong=words.filter(w=>!right.includes(w));const a=right[Math.floor(Math.random()*right.length)];if(wrong.length<2)return;
   out.push({k:'pos',tag:x.en,ar:'أي كلمة هي '+x.ar+' ('+x.en+') في الجملة؟',stem:q[0],opts:shuffle([a,...pick(wrong,3)]),ans:a})});
 }));
 const S=window.NOVA_SITU_FULL||[];const allS=S.flatMap(x=>x.s.map(p=>({en:p[0],ar:p[1],sit:x.ar})));
 allS.forEach(p=>{const others=allS.filter(o=>o!==p);
  out.push({k:'tr',tag:p.sit,ar:'وش الترجمة الصح للجملة؟',stem:p.ar,rtl:1,opts:shuffle([p.en,...pick(others,3).map(o=>o.en)]),ans:p.en});
  out.push({k:'rev',tag:p.sit,ar:'وش معنى الجملة بالعربي؟',stem:p.en,opts:shuffle([p.ar,...pick(others,3).map(o=>o.ar)]),ans:p.ar,optRtl:1});
  out.push({k:'listen',tag:p.sit,ar:'اسمع الجملة واختر اللي سمعته',stem:'',say:p.en,opts:shuffle([p.en,...pick(others,3).map(o=>o.en)]),ans:p.en})});
 let W=[];try{W=(JSON.parse(localStorage.getItem('nova-lib-v1')||'{}').words||[]).filter(w=>w.m)}catch(e){}
 if(W.length>=4)W.forEach(w=>{const o=W.filter(x=>x.k!==w.k);out.push({k:'word',tag:'كلماتي',ar:'وش معنى الكلمة؟',stem:w.w,opts:shuffle([w.m,...pick(o,3).map(x=>x.m)]),ans:w.m,optRtl:1})});
 return out;
}
function build(n){
 const B=bank();const by=k=>shuffle(B.filter(q=>q.k===k));
 const plan=[['mc',.35],['pos',.15],['tr',.15],['rev',.1],['listen',.15],['word',.1]];
 let qs=[];plan.forEach(([k,f])=>qs.push(...by(k).slice(0,Math.round(n*f))));
 if(qs.length<n){const rest=shuffle(B.filter(q=>!qs.includes(q)));qs.push(...rest.slice(0,n-qs.length))}
 return shuffle(qs.slice(0,n)).map(q=>({...q,opts:[...new Set(q.opts)]}));
}

/* ---------- start screen ---------- */
const sec=document.getElementById('v-exam');if(!sec)return;
let typ=TYPES[0];
function renderStart(){
 sec.textContent='';
 const H=load(HIST)||[];
 const best=H.length?Math.max(...H.map(r=>Math.round(r.score/r.n*100))):null,avg=H.length?Math.round(H.reduce((a,r)=>a+r.score/r.n,0)/H.length*100):null;
 /* hero */
 const hero=el('div','exHero');const lk=el('div','exLk');lk.append(ic('lock'));
 hero.append(lk,el('h2',null,'الاختبار'),el('p',null,'اختبار مقفول: ما تطلع منه لين يخلص أو يخلص الوقت'));
 const st=el('div','exStats');[['list',String(H.length),'اختباراتك'],['trophy',best===null?'—':best+'%','أفضل نتيجة'],['clock',avg===null?'—':avg+'%','المعدّل'],['eye',H.length?fmtD(H[H.length-1].t):'—','آخر اختبار']].forEach(([k,v,l])=>{const c=el('div','exStat');c.append(ic(k),el('b',null,v),el('small',null,l));st.append(c)});
 hero.append(st);sec.append(hero);
 /* main */
 const main=el('div','exMain');
 const pick=el('div','card exPick');pick.append(el('h3',null,'اختر نوع الاختبار'));
 const DESC={quick:'تمرين سريع لليوم',full:'مراجعة الأسبوع',final:'نهاية المرحلة'},TIC={quick:'clock',full:'list',final:'trophy'};
 const opts=el('div','exTypes');TYPES.forEach(x=>{const b=el('button','exType'+(x===typ?' on':''));b.type='button';const ti=el('span','exTi');ti.append(ic(TIC[x.id]));const tx=el('span','exTx');tx.append(el('b',null,x.ar),el('small',null,DESC[x.id]));
  const nums=el('span','exNums');nums.append(el('i',null,x.n+' سؤال'),el('i',null,x.min+' دقيقة'));b.append(ti,tx,nums);b.onclick=()=>{typ=x;opts.querySelectorAll('.exType').forEach(e=>e.classList.toggle('on',e===b))};opts.append(b)});
 pick.append(opts);
 const B=bank(),cnt=k=>B.filter(q=>q.k===k).length,ar=B.filter(q=>q.k==='mc'&&q.rtl).length;
 const inc=el('div','exInc');inc.append(el('small',null,'يشمل:'));[['قواعد الإنجليزي',cnt('mc')-ar+cnt('pos')],['قواعد العربي',ar],['الترجمة',cnt('tr')+cnt('rev')],['الاستماع',cnt('listen')],['كلماتي',cnt('word')]].forEach(([t,n])=>{if(n)inc.append(el('span',null,t+' · '+n))});pick.append(inc);
 const ag=el('label','exAgree');const cb=el('input');cb.type='checkbox';ag.append(cb,el('span',null,'قريت القوانين وأوافق عليها'));pick.append(ag);
 const go=el('button','exGo');go.type='button';go.disabled=true;go.append(ic('play'),document.createTextNode('ابدأ الاختبار'));cb.onchange=()=>go.disabled=!cb.checked;
 go.onclick=()=>{const qs=build(typ.n);if(qs.length<5){alertBox('ما فيه أسئلة كافية');return}const st={type:typ.id,name:typ.ar,qs,idx:0,ans:[],start:Date.now(),endAt:Date.now()+typ.min*60000,warn:0};save(LIVE,st);runExam(st)};
 pick.append(go);
 const rc=el('div','card exRulesC');rc.append(el('h3',null,'قوانين الاختبار'));
 const rules=el('ol','exRules');[['clock','الوقت محدود، ويمشي حتى لو حدّثت الصفحة'],['lock','القائمة والأزرار تتقفل، وما فيه زر خروج'],['copy','ممنوع النسخ واللصق والترجمة والمكتبة'],['alert','إذا طلعت من الصفحة 3 مرات ينسلّم الاختبار تلقائياً'],['eye','ما تشوف الإجابات الصح إلا بالنهاية، وما فيه رجوع للسؤال اللي قبل']].forEach(([k,x],i)=>{const r=el('li','exRule'+(k==='alert'?' hot':''));r.style.animationDelay=(i*60)+'ms';r.append(ic(k),el('span',null,x));rules.append(r)});
 rc.append(rules);main.append(pick,rc);sec.append(main);
 /* history */
 const hc=el('div','card exHist');hc.append(el('h3',null,'اختباراتك السابقة'));
 if(!H.length)hc.append(el('p','muted','لسه ما سويت أي اختبار. أول نتيجة بتطلع هنا.'));
 else{const ch=el('div','exChart');H.slice(-12).forEach(r=>{const p=Math.round(r.score/r.n*100);const c=el('div','exCol');const bar=el('i','exPct '+(p>=80?'g':p>=60?'y':'r'));bar.style.height=Math.max(6,p)+'%';c.append(el('b',null,p+'%'),bar,el('small',null,fmtD(r.t).slice(0,5)));ch.append(c)});hc.append(ch);
  const tb=el('div','exTbl');const hr=el('div','exRow head');['التاريخ','النوع','الدرجة','النسبة','الوقت','تحذيرات'].forEach(x=>hr.append(el('span',null,x)));tb.append(hr);
  H.slice().reverse().forEach(r=>{const row=el('div','exRow');const p=Math.round(r.score/r.n*100);[fmtD(r.t),r.name,r.score+' / '+r.n,p+'%',fmtT(r.dur),String(r.warn)].forEach((x,i)=>{const c=el('span',i===3?'exPct '+(p>=80?'g':p>=60?'y':'r'):null,x);row.append(c)});tb.append(row)});hc.append(tb)}
 sec.append(hc);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)sec.querySelectorAll('.exHero,.exStat,.exType,.exRule,.exCol,.exHist').forEach((x,i)=>x.animate&&x.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:420,delay:i*40,easing:'cubic-bezier(.22,1.2,.36,1)',fill:'backwards'}));
}
function alertBox(t){const a=el('div','exToast',t);document.body.append(a);setTimeout(()=>a.remove(),2600)}

/* ---------- locked exam ---------- */
let ov=null,tick=0;
const block=e=>{e.preventDefault();e.stopPropagation();return false};
const keyBlock=e=>{const k=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&['c','v','x','a','f','p','s','u','r'].includes(k))return block(e);if(['f5','f12','escape'].includes(k))return block(e);if(e.altKey&&['arrowleft','arrowright'].includes(k))return block(e)};
const unloadBlock=e=>{e.preventDefault();e.returnValue='';return ''};
function lockOn(){document.body.classList.add('examOn');['copy','cut','paste','contextmenu','selectstart','dragstart'].forEach(t=>document.addEventListener(t,block,true));document.addEventListener('keydown',keyBlock,true);addEventListener('beforeunload',unloadBlock)}
function lockOff(){document.body.classList.remove('examOn');['copy','cut','paste','contextmenu','selectstart','dragstart'].forEach(t=>document.removeEventListener(t,block,true));document.removeEventListener('keydown',keyBlock,true);removeEventListener('beforeunload',unloadBlock)}
function runExam(st){
 try{speechSynthesis.cancel()}catch(e){}
 lockOn();ov=el('div','exOv');ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');document.body.append(ov);
 const top=el('div','exTop');const nm=el('b',null,st.name);const cnt=el('span','exCnt');const warnEl=el('span','exWarn');const tm=el('div','exTimer');tm.append(ic('clock'),el('span'));top.append(nm,cnt,warnEl,tm);
 const bar=el('div','exBar');const fill=el('i');bar.append(fill);
 const body=el('div','exBody');const banner=el('div','exBanner');banner.hidden=true;
 ov.append(top,bar,banner,body);
 const paintWarn=()=>{warnEl.textContent='';warnEl.append(ic('alert'),document.createTextNode(' تحذيرات '+st.warn+' / 3'));warnEl.classList.toggle('hot',st.warn>0)};paintWarn();
 const warn=why=>{if(st.done)return;st.warn++;save(LIVE,st);paintWarn();banner.hidden=false;banner.textContent='⚠️ '+why+' · تحذير '+st.warn+' من 3'+(st.warn>=3?' · انسلّم الاختبار':'');clearTimeout(banner._t);banner._t=setTimeout(()=>banner.hidden=true,4000);if(st.warn>=3)finish('warn')};
 const vis=()=>{if(document.hidden)warn('طلعت من صفحة الاختبار')};const blur=()=>{setTimeout(()=>{if(!document.hasFocus()&&!document.hidden)warn('تركت نافذة الاختبار')},300)};
 document.addEventListener('visibilitychange',vis);addEventListener('blur',blur);
 const tickF=()=>{const left=(st.endAt-Date.now())/1000;tm.lastChild.textContent=fmtT(left);tm.classList.toggle('low',left<=60);if(left<=0)finish('time')};
 tick=setInterval(tickF,250);tickF();
 function show(){
  body.textContent='';const q=st.qs[st.idx];if(!q)return finish('done');
  cnt.textContent='سؤال '+(st.idx+1)+' من '+st.qs.length;fill.style.width=(st.idx/st.qs.length*100)+'%';
  const card=el('div','exQ');card.append(el('span','exTag',q.tag),el('p','exAsk',q.ar));
  if(q.k==='listen'){const b=el('button','exSay');b.type='button';b.append(ic('vol'),document.createTextNode('اسمع الجملة'));let n=0;b.onclick=()=>{if(n>=3)return;n++;window.novaSay?window.novaSay(q.say,.85):0;b.lastChild.textContent=n>=3?'خلصت مرات الاستماع':'اسمع مرة ثانية ('+(3-n)+')';if(n>=3)b.disabled=true};card.append(b,el('small','muted','تقدر تسمعها 3 مرات بس'))}
  else{const s=el('div','exStem');s.dir=q.rtl?'rtl':'ltr';if(q.stem.includes('___')){const p=q.stem.split('___');s.append(document.createTextNode(p[0]),el('u',null,'      '),document.createTextNode(p[1]||''))}else s.textContent=q.stem;card.append(s)}
  const g=el('div','exOpts');let chosen=null;const nx=el('button','exNext');nx.type='button';nx.disabled=true;nx.textContent=st.idx===st.qs.length-1?'سلّم الاختبار':'التالي ←';
  q.opts.forEach((o,i)=>{const b=el('button','exOpt');b.type='button';b.dir=q.optRtl?'rtl':'ltr';b.append(el('span','exL','ABCD'[i]),el('span',null,o));b.onclick=()=>{chosen=o;g.querySelectorAll('.exOpt').forEach(x=>x.classList.toggle('sel',x===b));nx.disabled=false};g.append(b)});
  nx.onclick=()=>{if(chosen==null)return;st.ans[st.idx]=chosen;st.idx++;save(LIVE,st);if(st.idx>=st.qs.length)finish('done');else show()};
  card.append(g,nx);body.append(card);card.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'});
  if(q.k==='listen')setTimeout(()=>card.querySelector('.exSay').click(),400);
 }
 function finish(why){
  if(st.done)return;st.done=true;clearInterval(tick);document.removeEventListener('visibilitychange',vis);removeEventListener('blur',blur);
  let score=0;st.qs.forEach((q,i)=>{if(st.ans[i]===q.ans)score++});const n=st.qs.length,dur=Math.min((Date.now()-st.start)/1000,(st.endAt-st.start)/1000),p=Math.round(score/n*100);
  const H=load(HIST)||[];H.push({t:Date.now(),type:st.type,name:st.name,score,n,dur:Math.round(dur),warn:st.warn,why});save(HIST,H);try{localStorage.removeItem(LIVE)}catch(e){}
  lockOff();fill.style.width='100%';cnt.textContent='النتيجة';tm.remove();
  body.textContent='';const r=el('div','exRes');
  const ring=el('div','exRing');ring.style.setProperty('--p',p);ring.append(el('b',null,p+'%'),el('small',null,score+' من '+n));
  const msg=p>=90?'ممتاز! مستواك قوي 🏆':p>=75?'زين جداً! كمّل كذا 👏':p>=60?'مقبول، راجع أخطاءك وبتتحسّن 💪':'تحتاج مراجعة، عيد الدروس وجرّب مرة ثانية 📚';
  const why2=why==='time'?'خلص الوقت وانسلّم الاختبار':why==='warn'?'انسلّم الاختبار بسبب 3 تحذيرات':'سلّمت الاختبار';
  r.append(ring,el('h3',null,msg),el('p','muted',why2+' · الوقت '+fmtT(dur)+' · التحذيرات '+st.warn));
  const wrong=st.qs.map((q,i)=>({q,a:st.ans[i]})).filter(x=>x.a!==x.q.ans);
  if(wrong.length){const rv=el('div','exRev');rv.append(el('h4',null,'أخطاءك ('+wrong.length+')'));wrong.forEach(({q,a})=>{const it=el('div','exRi');const s=el('div','exRs');s.dir=q.rtl?'rtl':'ltr';s.textContent=q.k==='listen'?'🔊 '+q.say:q.stem;const y=el('div','exRy');y.dir=q.optRtl?'rtl':'ltr';y.textContent='جوابك: '+(a==null?'ما جاوبت':a);const c=el('div','exRc');c.dir=q.optRtl?'rtl':'ltr';c.textContent='الصح: '+q.ans;it.append(el('span','exTag',q.tag),s,y,c);rv.append(it)});r.append(rv)}
  const done=el('button','exGo');done.type='button';done.textContent='رجوع للتطبيق';done.onclick=()=>{ov.remove();ov=null;renderStart()};r.append(done);body.append(r);
 }
 show();
}
renderStart();
const live=load(LIVE);if(live&&!live.done){if(Date.now()>=live.endAt){live.idx=live.qs.length;runExam(live)}else{live.warn=(live.warn||0)+1;save(LIVE,live);runExam(live);setTimeout(()=>alertBox('رجعناك للاختبار · تحديث الصفحة انحسب تحذير'),300)}}
window.NOVA_EXAMS=()=>load(HIST)||[];
})();
