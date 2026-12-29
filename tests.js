/* NOVA Academy: international tests (STEP, IELTS, TOEFL) — opens after all English grammar lessons */
(()=>{
const sec=document.getElementById('v-intl');if(!sec)return;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const SV=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const IC={lock:SV('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),cap:SV('<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>'),
 vol:SV('<path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z"/><path d="M16 9a5 5 0 0 1 0 6"/>'),
 mic:SV('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),stop:SV('<rect x="6" y="6" width="12" height="12" rx="2"/>'),
 book:SV('<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h8M8 11h6"/>'),pen:SV('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
 play:SV('<path d="M6 3l14 9-14 9z"/>'),check:SV('<path d="M20 6 9 17l-5-5"/>'),info:SV('<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/>')};
const ic=(k,c)=>{const s=el('span',c||'tsI');s.innerHTML=IC[k];return s};
const has=k=>!!(window.novaHas&&window.novaHas(k));
const say=(t,r)=>{if(window.novaSay)return window.novaSay(t,r||.9);try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=r||.9;speechSynthesis.speak(u);return u}catch(e){}};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const anim=root=>{if(calm())return;root.querySelectorAll('.tsA').forEach((e,i)=>e.animate&&e.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:420,delay:i*45,easing:'cubic-bezier(.22,1.2,.36,1)',fill:'backwards'}))};
const SK='nova-intl';const load=()=>{try{return JSON.parse(localStorage.getItem(SK)||'{}')||{}}catch(e){return{}}};const save=v=>{try{localStorage.setItem(SK,JSON.stringify(v))}catch(e){}};

/* ================= content ================= */
const T=[
{id:'step',n:'STEP',full:'Standardized Test of English Proficiency',org:'هيئة تقويم التعليم والتدريب · قياس',col:'#008E8A',
 why:'اختبار الإنجليزي السعودي، يطلبونه للجامعات والابتعاث وبعض الوظائف',
 facts:[['الأقسام','3 أقسام'],['الأسئلة','اختيار من متعدد'],['الدرجة','من 100'],['الطريقة','على الكمبيوتر']],
 secs:[['فهم المقروء','40%','نصوص قصيرة وطويلة، وأسئلة عن الفكرة الرئيسية والتفاصيل ومعنى الكلمة والاستنتاج'],['التراكيب','40%','قواعد: تختار الصح للفراغ، أو تلقى الكلمة الغلط في الجملة'],['فهم المسموع','20%','محادثات قصيرة تسمعها وتجاوب عليها']],
 note:'توزيع الأقسام حسب آخر المعلن عن الاختبار، وممكن يتغير. تأكد من موقع قياس قبل ما تحجز',
 lessons:[
  {t:'فهم المقروء',ic:'book',p:['اقرأ السؤال أول، وبعدها النص، عشان تعرف وش تدوّر','الفكرة الرئيسية غالباً في أول جملة وآخر جملة من الفقرة','معنى الكلمة: اقرأ الجملة اللي قبلها واللي بعدها، والسياق يعطيك المعنى','الاستنتاج: الجواب ما يكون مكتوب حرفياً، بس النص يدل عليه']},
  {t:'التراكيب (القواعد)',ic:'pen',p:['أكثر شي يجي: تطابق الفاعل والفعل (he goes / they go)','الأزمنة: دوّر على كلمة الوقت في الجملة (yesterday, since, by next year)','المبني للمجهول، والشرط بأنواعه الثلاثة، والأسماء الموصولة','سؤال «الكلمة الغلط»: اقرأ الجملة كاملة، وبعدها افحص كل كلمة تحتها خط لحالها']},
  {t:'فهم المسموع',ic:'vol',p:['اقرأ السؤال والخيارات قبل ما يبدأ التسجيل','ركّز على الكلمات اللي فيها نبرة: but, actually, I thought','غالباً الجواب يجي بعد كلمة but','لا تختار الخيار اللي فيه نفس الكلمة اللي سمعتها، كثير مرات يكون فخ']},
  {t:'إدارة الوقت',ic:'info',p:['لا توقف عند سؤال صعب، علّم عليه وارجع له','خلّ آخر 5 دقايق لمراجعة الأسئلة اللي علّمت عليها','ما فيه خصم على الغلط، فلا تترك سؤال بدون جواب']}],
 q:[
  {k:'read',s:'فهم المقروء',p:'Many people think that coffee was first discovered in Europe. In fact, it was first used in Ethiopia and Yemen, and it reached Europe only in the 17th century, where coffee houses quickly became places for business and discussion.',stem:'What is the main idea of the passage?',o:['Coffee started outside Europe and later spread there','Coffee houses were only used for business','Europe discovered coffee in the 17th century','Ethiopia and Yemen sold coffee to Asia'],why:'النص يقول إن القهوة بدأت في إثيوبيا واليمن، وبعدين وصلت أوروبا'},
  {k:'read',s:'فهم المقروء',p:'The new library will open next month. It will stay open until midnight during exam weeks, and students will be able to book study rooms online.',stem:'The word "book" in the passage is closest in meaning to:',o:['reserve','read','write','buy'],why:'book a room يعني تحجز غرفة'},
  {k:'read',s:'فهم المقروء',p:'Sara missed the bus again this morning, so she decided to buy a bicycle. "At least I will not depend on the bus timetable," she said.',stem:'What can we infer about Sara?',o:['She was often late because of the bus','She dislikes cycling','She works at the bus station','She never takes the bus'],why:'كلمة again تدل إن هذا يصير لها كثير'},
  {k:'mc',s:'التراكيب',stem:'Neither the manager nor the employees ___ at the meeting yesterday.',o:['were','was','is','are'],why:'مع neither…nor الفعل يتبع الأقرب له (employees جمع)، و yesterday ماضي'},
  {k:'mc',s:'التراكيب',stem:'If I ___ about the traffic, I would have left earlier.',o:['had known','knew','have known','would know'],why:'الشرط الثالث: If + had + التصريف الثالث'},
  {k:'mc',s:'التراكيب',stem:'The report ___ by the team before the deadline.',o:['was finished','finished','was finish','has finish'],why:'مبني للمجهول: was + التصريف الثالث'},
  {k:'mc',s:'التراكيب',stem:'Choose the WRONG word: "She have been working here since 2020."',o:['have','been','working','since'],why:'مع she نقول has مو have'},
  {k:'mc',s:'التراكيب',stem:'This is the city ___ I was born.',o:['where','which','who','what'],why:'where للمكان'},
  {k:'listen',s:'فهم المسموع',a:'Woman: Are you coming to the training on Sunday? Man: I was planning to, but my manager asked me to visit a client that day.',stem:'What will the man probably do on Sunday?',o:['Visit a client','Attend the training','Stay at home','Meet his manager for training'],why:'قال but، يعني ما بيحضر، بيروح للعميل'},
  {k:'listen',s:'فهم المسموع',a:'Man: The printer on the second floor is not working again. Woman: Actually, it was fixed this morning. Maybe it just needs paper.',stem:'What does the woman suggest?',o:['The printer may need paper','The printer is broken','They should buy a new printer','The man should call a technician'],why:'قالت Maybe it just needs paper'}]},
{id:'ielts',n:'IELTS',full:'International English Language Testing System',org:'British Council · IDP · Cambridge',col:'#B8456A',
 why:'أشهر اختبار للدراسة والعمل والهجرة في بريطانيا وأستراليا وكندا وغيرها',
 facts:[['الوقت','ساعتين و45 دقيقة'],['الدرجة','Band من 0 إلى 9'],['النوع','Academic أو General Training'],['المقابلة','مع ممتحن حقيقي']],
 secs:[['Listening','30 دقيقة','4 أجزاء: محادثتين ومونولوجين، 40 سؤال'],['Reading','60 دقيقة','3 نصوص (Academic) أو نصوص من الحياة اليومية (General)، 40 سؤال'],['Writing','60 دقيقة','مهمتين: Task 1 (تقرير عن رسم بياني، أو رسالة في General) و Task 2 (مقال). Task 2 درجتها ضعف Task 1'],['Speaking','11 إلى 14 دقيقة','3 أجزاء: أسئلة عنك، كلام دقيقتين عن موضوع، ونقاش']],
 note:'الأوقات والأقسام حسب موقع IELTS الرسمي. تأكد من الموقع قبل ما تحجز',
 lessons:[
  {t:'Listening',ic:'vol',p:['التسجيل ينسمع مرة وحدة بس، فاقرأ الأسئلة قبل ما يبدأ','انتبه للإملاء والأرقام، الغلط فيها يخسرك السؤال','انتبه لعدد الكلمات المطلوب (NO MORE THAN TWO WORDS)','المتكلم كثير مرات يغيّر رأيه، والجواب هو آخر كلام']},
  {t:'Reading',ic:'book',p:['Skimming: اقرأ بسرعة عشان تفهم فكرة كل فقرة','Scanning: دوّر على كلمة أو رقم معيّن','True / False / Not Given: «Not Given» يعني النص ما تكلم عن هذا الشي أبداً','ما فيه وقت زيادة لنقل الأجوبة، فاكتب الجواب أول بأول']},
  {t:'Writing',ic:'pen',p:['Task 1 على الأقل 150 كلمة، و Task 2 على الأقل 250 كلمة','Task 2 درجتها ضعف Task 1، فخلّ لها 40 دقيقة','ترتيب المقال: مقدمة، فقرتين أسباب وأمثلة، خاتمة','استخدم أدوات الربط: However, In addition, As a result, On the other hand']},
  {t:'Speaking',ic:'mic',p:['Part 1: جاوب بجملتين أو ثلاث، مو بكلمة وحدة','Part 2: عندك دقيقة تجهّز، وتتكلم دقيقتين. اكتب 4 نقاط بسرعة','Part 3: عطِ رأيك وسببه ومثال','إذا ما فهمت السؤال، قل: Could you repeat the question, please?']}],
 q:[
  {k:'listen',s:'Listening',a:'Receptionist: Can I have your surname, please? Caller: Yes, it is Al Amiri. That is A-L, then A-M-I-R-I.',stem:'How is the caller’s surname spelled?',o:['Al Amiri','Al Ameery','Al Amery','El Amiri'],why:'تهجّاه حرف حرف: A-L A-M-I-R-I'},
  {k:'listen',s:'Listening',a:'Guide: The tour was going to start at nine, but because of the weather we will now begin at half past ten.',stem:'What time will the tour start?',o:['10:30','9:00','9:30','10:00'],why:'غيّر الوقت: we will now begin at half past ten'},
  {k:'read',s:'Reading',p:'Studies show that people who sleep less than six hours a night are more likely to catch colds. However, the studies did not find a link between sleep and serious illness.',stem:'Statement: "Lack of sleep causes serious illness." Is this True, False or Not Given?',o:['False','True','Not Given'],why:'النص قال ما لقوا علاقة بين النوم والأمراض الخطيرة، فالجملة خطأ'},
  {k:'read',s:'Reading',p:'The museum opened in 1998 and attracts around two million visitors every year. It is free on Fridays.',stem:'Statement: "The museum was designed by a famous architect." Is this True, False or Not Given?',o:['Not Given','True','False'],why:'النص ما ذكر المصمم أبداً'},
  {k:'mc',s:'Writing',stem:'Which sentence is best for describing a graph in Task 1?',o:['The number of visitors rose sharply from 2010 to 2015.','I think visitors liked the place a lot.','Visitors are good for the economy in my opinion.','Everybody knows tourism is important.'],why:'Task 1 وصف للأرقام بدون رأيك'},
  {k:'write',s:'Writing',stem:'Task 2 (تمرين): Some people think working from home is better than working in an office. Discuss both views and give your opinion.',min:250,chk:['مقدمة فيها رأيك بجملة','فقرة لرأي العمل من البيت مع مثال','فقرة لرأي المكتب مع مثال','خاتمة تلخّص رأيك','استخدمت 3 أدوات ربط أو أكثر']},
  {k:'speak',s:'Speaking',stem:'Part 1: Do you work or are you a student? What do you like about it?',tip:'جاوب بجملتين أو ثلاث، وعطِ سبب'},
  {k:'speak',s:'Speaking',stem:'Part 2: Describe a skill you learned recently. You should say: what it is, how you learned it, and why it is useful.',tip:'تكلم دقيقتين كاملة، وغطِّ كل النقاط'}]},
{id:'toefl',n:'TOEFL iBT',full:'Test of English as a Foreign Language',org:'ETS',col:'#2F6FB0',
 why:'مطلوب كثير في الجامعات الأمريكية، وانقبل في آلاف الجامعات حول العالم',
 facts:[['الوقت','حوالي ساعة ونص'],['الدرجة','من 1 إلى 6 (مربوطة بمستويات CEFR)'],['من','21/01/2026 الشكل الجديد'],['الطريقة','على الكمبيوتر أو من البيت']],
 secs:[['Reading','حوالي 30 دقيقة','Complete the Words (كمّل الحروف الناقصة)، Read in Daily Life (إيميل أو إعلان)، Read an Academic Passage'],['Listening','حوالي 29 دقيقة','Listen and Choose a Response، محادثة، إعلان، ومحاضرة قصيرة'],['Writing','حوالي 23 دقيقة','Build a Sentence (رتّب الكلمات)، Write an Email، Write for an Academic Discussion'],['Speaking','حوالي 8 دقائق','Listen and Repeat (7 جمل)، و Take an Interview (أسئلة بدون تجهيز)']],
 note:'هذا الشكل الجديد اللي بدأ من يناير 2026. ETS يغيّر أحياناً، فتأكد من موقعهم قبل ما تحجز',
 lessons:[
  {t:'Reading',ic:'book',p:['Complete the Words: اقرأ الجملة كاملة، وبعدها كمّل الكلمة الناقصة حسب القاعدة والمعنى','Read in Daily Life: إيميلات وإعلانات، ركّز على: مين؟ متى؟ وش المطلوب؟','النص الأكاديمي: افهم فكرة كل فقرة قبل التفاصيل']},
  {t:'Listening',ic:'vol',p:['Choose a Response: تسمع جملة، وتختار الرد الطبيعي عليها','انتبه للنبرة: هل المتكلم مستغرب؟ معتذر؟ يطلب شي؟','المحاضرة: ركّز على الفكرة الرئيسية وطريقة ترتيب الكلام']},
  {t:'Writing',ic:'pen',p:['Build a Sentence: دوّر على الفاعل والفعل أول، وبعدها الباقي','Write an Email: تحية، سبب الإيميل، الطلب، شكر وختام','Academic Discussion: عطِ رأيك، وسببين، ورد على فكرة طالب ثاني']},
  {t:'Speaking',ic:'mic',p:['Listen and Repeat: كرّر الجملة كاملة بنفس النطق والنبرة','Take an Interview: ما فيه وقت تجهيز، فجاوب على طول: رأيك، سبب، مثال','تكلم بهدوء ووضوح، أهم من السرعة']}],
 q:[
  {k:'mc',s:'Reading',stem:'Complete the word: "The students were ask__ to submit the project before Friday."',o:['ed','ing','s','er'],why:'were asked: مبني للمجهول'},
  {k:'read',s:'Reading',p:'Dear residents, the swimming pool will be closed on Monday and Tuesday for cleaning. It will reopen on Wednesday at 7 a.m. Thank you for your patience. – Building Management',stem:'When can residents use the pool again?',o:['Wednesday morning','Monday morning','Tuesday evening','Next week'],why:'It will reopen on Wednesday at 7 a.m.'},
  {k:'listen',s:'Listening',a:'Do you know if the library is open on Saturdays?',stem:'Choose the best response.',o:['Yes, but only until two o’clock.','I like reading novels.','It’s on the third floor.','No, I didn’t borrow it.'],why:'السؤال عن أوقات الدوام، والرد الطبيعي عن الوقت'},
  {k:'listen',s:'Listening',a:'I’m really sorry, I completely forgot to send you the file yesterday.',stem:'Choose the best response.',o:['No problem, can you send it now?','Yes, I sent it yesterday.','The file is very big.','I will forget it too.'],why:'المتكلم يعتذر، والرد الطبيعي تقبل الاعتذار وتطلب الحل'},
  {k:'order',s:'Writing',stem:'Build a sentence:',w:['the','meeting','was','postponed','until','next','week'],ans:'the meeting was postponed until next week'},
  {k:'order',s:'Writing',stem:'Build a sentence:',w:['could','you','tell','me','where','the','station','is'],ans:'could you tell me where the station is'},
  {k:'write',s:'Writing',stem:'Write an Email: You ordered a product online but it arrived damaged. Write to the company. Explain the problem and ask for a solution.',min:80,chk:['تحية مناسبة (Dear …)','ذكرت رقم الطلب أو المنتج','شرحت المشكلة بوضوح','طلبت حل (استبدال أو استرجاع)','ختام وشكر']},
  {k:'speak',s:'Speaking',stem:'Listen and Repeat',say:'Please make sure you bring your student card to the exam.',tip:'اسمع مرة، وكرّر الجملة كاملة'},
  {k:'speak',s:'Speaking',stem:'Interview: What is one habit that helps you study better? Why?',tip:'جاوب على طول بدون تجهيز، حوالي 45 ثانية'}]}
];
window.NOVA_INTL=T;

/* ================= lock ================= */
const allL=()=>(window.NOVA_LESSONS||[]);
const doneL=()=>allL().filter(x=>has('L-'+x.id)).length;
const ready=()=>{const a=allL();return a.length>0&&doneL()>=a.length};
const open=()=>true; /* no lock: he wants to look now, and start after the grammar lessons */

let cur=null,view='home',qi=0,score=0,qs=[],curL=null;
function head(){const h=el('div','tsHero tsA');h.append(ic('cap','tsHi'),el('h2',null,'الاختبارات الدولية'),el('p',null,'STEP · IELTS · TOEFL — دروس وتمارين بنفس شكل الاختبار'));return h}
function lockView(){
 const n=doneL(),tot=allL().length||47,p=Math.round(n/tot*100);
 const w=el('div','tsLock tsA');const lk=el('div','tsLk');lk.append(ic('lock'));
 const ring=el('div','tsRing');ring.style.setProperty('--p',p);ring.append(el('b',null,n+' / '+tot));
 w.append(lk,el('h3',null,'مقفول لين تخلّص كل دروس القواعد'),el('p',null,'هذي الاختبارات تحتاج كل القواعد من A1 لين B2. خلّص الدروس كلها، والقسم يفتح لك تلقائياً 🎓'),ring,el('small',null,'باقي لك '+(tot-n)+' درس'));
 const go=el('button','tsBtn');go.type='button';go.textContent='روح للدروس ←';go.onclick=()=>{const p=document.querySelector('.pill[data-v=lessons]');if(p)p.click()};w.append(go);
 const pv=el('div','tsPrev');T.forEach(t=>{const c=el('div','tsPc tsA');c.style.setProperty('--c',t.col);c.append(el('b',null,t.n),el('small',null,t.why));pv.append(c)});
 return [w,pv];
}
function home(){
 sec.textContent='';const app=el('div','tsApp');sec.append(app);app.append(head());
 if(!open()){lockView().forEach(x=>app.append(x));anim(app);return}
 if(!ready()){const n=doneL(),tot=allL().length||47;const nb=el('div','tsHint tsA');nb.append(ic('info'),el('span',null,'ننصحك تبدأ هنا بعد ما تخلّص كل دروس القواعد · خلّصت '+n+' من '+tot));home.appendChild||0;app.append(nb)}
 const S=load();const g=el('div','tsGrid');
 T.forEach(t=>{const c=el('button','tsCard tsA');c.type='button';c.style.setProperty('--c',t.col);const top=el('div','tsCt');top.append(el('b',null,t.n),el('small',null,t.org));
  const best=S[t.id];const act=el('div','tsAct');const l1=el('span','tsChip');l1.append(ic('book'),document.createTextNode(((window.NOVA_TL||{})[t.id]||t.lessons).length+' دروس'));const l2=el('span','tsChip');l2.append(ic('pen'),document.createTextNode(t.q.length+' سؤال تمرين'));act.append(l1,l2);
  c.append(top,el('p',null,t.why),act,el('span','tsBest',best!=null?'أفضل نتيجة تمرين: '+best+'%':'اضغط عشان تشوف الدروس والأسئلة ←'));c.onclick=()=>{cur=t;view='test';render()};g.append(c)});
 app.append(g);anim(app);
}
function crumb(app,extra){const c=el('nav','tsCrumb');const b=el('button',null,'الاختبارات الدولية');b.type='button';b.onclick=()=>{view='home';cur=null;home()};c.append(b,el('span',null,'/'));
 if(extra){const b2=el('button',null,cur.n);b2.type='button';b2.onclick=()=>{view='test';render()};c.append(b2,el('span',null,'/'),el('span',null,extra))}else c.append(el('span',null,cur.n));app.append(c)}
function testView(){
 sec.textContent='';const app=el('div','tsApp');sec.append(app);crumb(app);
 const t=cur;const hd=el('div','tsTh tsA');hd.style.setProperty('--c',t.col);hd.append(el('h2',null,t.n),el('small',null,t.full+' · '+t.org),el('p',null,t.why));
 const f=el('div','tsFacts');t.facts.forEach(([a,b])=>{const x=el('div');x.append(el('small',null,a),el('b',null,b));f.append(x)});hd.append(f);app.append(hd);
 const sc=el('div','tsBox tsA');sc.append(el('h3',null,'أقسام الاختبار'));const tb=el('div','tsSecs');t.secs.forEach(([n,v,d])=>{const r=el('div','tsSec');const a=el('div');a.append(el('b',null,n),el('em',null,v));r.append(a,el('p',null,d));tb.append(r)});sc.append(tb,el('p','tsNote','ⓘ '+t.note));app.append(sc);
 const TL=(window.NOVA_TL||{})[t.id]||[],SS=load();
 if(TL.length){const ls=el('div','tsBox tsA');const hh=el('div','tsLHead');const dn=TL.filter(l=>SS['L-'+l.id]).length;hh.append(el('h3',null,'📚 الدروس'),el('span','tsChip',dn+' / '+TL.length+' خلّصتها'));ls.append(hh,el('p','tsMuted tsLsub','كل درس فيه شرح خطوة بخطوة، أمثلة تسمعها، وأسئلة في آخره'));
  const lg=el('div','tsLG');TL.forEach((l,i)=>{const d=SS['L-'+l.id];const c=el('button','tsLC'+(d?' done':''));c.type='button';c.style.setProperty('--c',t.col);const no=el('span','tsNo',d?'✓':String(i+1));const tx=el('div');tx.append(el('small',null,l.sec),el('b',null,l.t),el('em',null,l.en));c.append(no,tx,ic(l.ic));c.onclick=()=>{curL=l;view='lesson';render()};lg.append(c)});ls.append(lg);app.append(ls)}
 const tp=el('details','tsBox tsTips tsA');const su=el('summary');su.append(ic('info'),document.createTextNode(' نصائح سريعة للاختبار'));tp.append(su);const lgt=el('div','tsLessons');t.lessons.forEach(l=>{const c=el('div','tsL');const h=el('div','tsLh');h.append(ic(l.ic),el('b',null,l.t));const u=el('ul');l.p.forEach(x=>u.append(el('li',null,x)));c.append(h,u);lgt.append(c)});tp.append(lgt);app.append(tp);
 const pr=el('div','tsBox tsGoBox tsA');pr.append(el('h3',null,'تمرين بنفس شكل الاختبار'),el('p',null,t.q.length+' سؤال من كل الأقسام · الأسئلة مكتوبة للتطبيق على نفس نمط '+t.n+'، مو أسئلة رسمية'));
 const go=el('button','tsBtn');go.type='button';go.append(ic('play'),document.createTextNode('ابدأ التمرين'));go.onclick=()=>{qs=t.q.slice();qi=0;score=0;view='q';render()};pr.append(go);app.append(pr);
 anim(app);scrollTo({top:0,behavior:'smooth'});
}
let rec=null,stream=null,mr=null,url=null;
const stopRec=()=>{try{rec&&rec.stop()}catch(e){}rec=null;try{mr&&mr.state!=='inactive'&&mr.stop()}catch(e){}if(stream){stream.getTracks().forEach(x=>x.stop());stream=null}};
function qView(){
 stopRec();sec.textContent='';const app=el('div','tsApp');sec.append(app);crumb(app,'التمرين');
 const t=cur,card=el('div','tsQ tsA');card.style.setProperty('--c',t.col);app.append(card);
 if(qi>=qs.length){const auto=qs.filter(q=>['mc','read','listen','order'].includes(q.k)).length,p=auto?Math.round(score/auto*100):0;const S=load();if(S[t.id]==null||p>S[t.id]){S[t.id]=p;save(S)}
  const ring=el('div','tsRing big');ring.style.setProperty('--p',p);ring.append(el('b',null,p+'%'));card.append(ring,el('h3',null,score+' من '+auto+' صح'),el('p','tsMuted','أسئلة الكتابة والمحادثة ما تنحسب بالنسبة، قيّمها بنفسك من القائمة'));
  const r=el('div','tsRow');const a=el('button','tsGhost');a.type='button';a.textContent='أعد التمرين';a.onclick=()=>{qs=shuffle(t.q);qi=0;score=0;render()};const b=el('button','tsBtn');b.type='button';b.textContent='رجوع لـ '+t.n;b.onclick=()=>{view='test';render()};r.append(a,b);card.append(r);anim(app);return}
 const q=qs[qi];const top=el('div','tsQt');top.append(el('span','tsTag',q.s),el('span','tsCnt',(qi+1)+' / '+qs.length));const bar=el('div','tsBar');const fi=el('i');fi.style.width=Math.round(qi/qs.length*100)+'%';bar.append(fi);card.append(top,bar);
 const next=el('button','tsBtn');next.type='button';next.textContent=qi<qs.length-1?'التالي ←':'شوف النتيجة ←';next.onclick=()=>{qi++;render()};
 const fb=el('p','tsFb');
 const mc=(opts,ans,why)=>{const g=el('div','tsOpts');let lock=false;shuffle(opts).forEach(o=>{const b=el('button','tsOpt');b.type='button';b.dir='ltr';b.textContent=o;b.onclick=()=>{if(lock)return;lock=true;const ok=o===ans;if(ok)score++;b.classList.add(ok?'ok':'no');if(!ok)g.querySelectorAll('.tsOpt').forEach(x=>{if(x.textContent===ans)x.classList.add('ok')});fb.className='tsFb '+(ok?'ok':'no');fb.textContent=(ok?'✓ صح. ':'✗ ')+(why||'');card.append(fb,next)};g.append(b)});return g};
 if(q.k==='read'){const p=el('div','tsPass');p.dir='ltr';p.textContent=q.p;card.append(p)}
 if(q.k==='listen'){const b=el('button','tsPlay');b.type='button';b.append(ic('vol'),document.createTextNode('اسمع'));let n=0;const lim=t.id==='ielts'?1:2;const cnt=el('small','tsMuted','تقدر تسمعه '+(lim===1?'مرة وحدة بس (مثل IELTS)':'مرتين'));b.onclick=()=>{if(n>=lim)return;n++;say(q.a,.92);if(n>=lim){b.disabled=true;cnt.textContent='خلصت مرات الاستماع'}};const w=el('div','tsRow');w.append(b,cnt);card.append(w)}
 if(['mc','read','listen'].includes(q.k)){const s=el('p','tsStem');s.dir=/[\u0600-\u06FF]/.test(q.stem)&&!/[A-Za-z]{4}/.test(q.stem)?'rtl':'ltr';s.textContent=q.stem;card.append(s,mc(q.o,q.o[0],q.why))}
 if(q.k==='order'){card.append(el('p','tsStem',q.stem));const out=el('div','tsBuilt');out.dir='ltr';const pool=el('div','tsPool');pool.dir='ltr';const pick=[];
  const draw=()=>{out.textContent='';pick.forEach((w,i)=>{const b=el('button','tsW on',w);b.type='button';b.onclick=()=>{pick.splice(i,1);pool.append(mk(w));draw()};out.append(b)})};
  const mk=w=>{const b=el('button','tsW',w);b.type='button';b.onclick=()=>{pick.push(w);b.remove();draw();if(!pool.children.length){const ok=pick.join(' ')===q.ans;if(ok)score++;fb.className='tsFb '+(ok?'ok':'no');fb.textContent=ok?'✓ صح':'✗ الصح: '+q.ans.charAt(0).toUpperCase()+q.ans.slice(1)+'.';card.append(fb,next)}};return b};
  shuffle(q.w).forEach(w=>pool.append(mk(w)));card.append(out,pool)}
 if(q.k==='write'){card.append(el('p','tsStem',q.stem));const ta=el('textarea','tsTa');ta.dir='ltr';ta.placeholder='Write here…';const wc=el('small','tsMuted','0 كلمة · المطلوب '+q.min+' على الأقل');ta.oninput=()=>{const n=(ta.value.trim().match(/\S+/g)||[]).length;wc.textContent=n+' كلمة · المطلوب '+q.min+' على الأقل';wc.style.color=n>=q.min?'#1D6B47':''};
  const ck=el('div','tsChk');ck.append(el('b',null,'قيّم نفسك:'));q.chk.forEach(x=>{const l=el('label');const c=el('input');c.type='checkbox';l.append(c,el('span',null,x));ck.append(l)});card.append(ta,wc,ck,next)}
 if(q.k==='speak'){card.append(el('p','tsStem',q.stem));if(q.tip)card.append(el('p','tsTip','💡 '+q.tip));const r=el('div','tsRow');
  if(q.say){const b=el('button','tsPlay');b.type='button';b.append(ic('vol'),document.createTextNode('اسمع الجملة'));b.onclick=()=>say(q.say,.9);r.append(b)}
  const m=el('button','tsMic');m.type='button';const ml=el('span',null,'سجّل جوابك');m.append(ic('mic'),ml);const au=el('audio');au.controls=true;au.hidden=true;au.className='tsAu';const heard=el('p','tsMuted');
  m.onclick=async()=>{if(m.classList.contains('rec')){stopRec();m.classList.remove('rec');ml.textContent='سجّل مرة ثانية';return}
   try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){heard.textContent='ما قدرت أفتح المايك';return}
   const ch=[];try{mr=new MediaRecorder(stream);mr.ondataavailable=e=>ch.push(e.data);mr.onstop=()=>{if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(new Blob(ch,{type:mr.mimeType||'audio/webm'}));au.src=url;au.hidden=false};mr.start()}catch(e){}
   const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(SR){try{rec=new SR();rec.lang='en-US';rec.continuous=true;rec.interimResults=true;rec.onresult=e=>{let x='';for(const k of e.results)x+=k[0].transcript+' ';heard.textContent='سمعتك: '+x.trim()};rec.start()}catch(e){}}
   m.classList.add('rec');ml.textContent='إيقاف';};
  r.append(m);card.append(r,heard,au,next)}
 anim(app);
}
function lessonView(){
 sec.textContent='';const app=el('div','tsApp');sec.append(app);const t=cur,l=curL,TL=(window.NOVA_TL||{})[t.id]||[];crumb(app,l.t);
 const card=el('div','tsBox tsLsn tsA');card.style.setProperty('--c',t.col);
 const hd=el('div','tsLsnH');const ii=ic(l.ic);hd.append(ii);const tt=el('div');tt.append(el('small',null,t.n+' · '+l.sec),el('h2',null,l.t),el('em',null,l.en));hd.append(tt);card.append(hd);
 const gl=el('div','tsGoal');gl.append(el('b',null,'🎯 وش بتستفيد من الدرس'),el('p',null,l.goal||''));card.append(gl);
 const wy=el('div','tsWhy');wy.append(el('b',null,'📌 وش يجيك في الاختبار'),el('p',null,l.why));card.append(wy);
 const how=el('div','tsHow');how.append(el('b',null,'📖 كيف تذاكر الدرس'));const ol=el('ol');['اقرأ الشرح خطوة خطوة، وكل خطوة فيها مثال مترجم','اضغط 🔊 على الأمثلة واسمعها، وبعدها قلها بصوتك','احفظ الكلمات اللي في «احفظ هذي»','حل الأسئلة في الآخر. لو غلطت، ارجع للخطوة اللي فيها الجواب'].forEach(x=>ol.append(el('li',null,x)));how.append(ol);card.append(how);
 const sp=(en)=>{const b=el('button','tsSay');b.type='button';b.setAttribute('aria-label','اسمع');b.innerHTML=IC.vol;b.onclick=()=>say(en.replace(/_/g,'').replace(/→.*$/,'').replace(/^Text: /,''),.88);return b};
 card.append(el('h3',null,'الشرح خطوة بخطوة'));const st=el('div','tsSteps');l.steps.forEach((x,i)=>{x=Array.isArray(x)?{h:x[0],p:x[1]}:x;const s1=el('div','tsStep');s1.append(el('span','tsNo',String(i+1)));const y=el('div');y.append(el('b',null,x.h),el('p',null,x.p));
  if(x.f){const f=el('div','tsF',x.f);f.dir='ltr';y.append(f)}
  if(x.e){const e=el('div','tsSE');const tx=el('div');const en=el('p','tsExE',x.e[0]);en.dir='ltr';tx.append(en,el('p','tsExA',x.e[1]));e.append(sp(x.e[0]),tx);y.append(e)}
  s1.append(y);st.append(s1)});card.append(st);
 if(l.keep){card.append(el('h3',null,'🧠 احفظ هذي'));const kp=el('div','tsKeep');l.keep.forEach(k=>{const c=el('span','tsK',k);kp.append(c)});card.append(kp)}
 card.append(el('h3',null,'أمثلة أكثر · اضغط 🔊 عشان تسمع'));const ex=el('div','tsExs');l.ex.forEach(([e,a,n])=>{const b=el('div','tsEx');const w=el('div');const en=el('p','tsExE',e);en.dir='ltr';w.append(en,el('p','tsExT',n?a:''),el('p','tsExA',n||a));b.append(sp(e),w);ex.append(b)});card.append(ex);
 app.append(card);
 const qb=el('div','tsBox tsQ tsLq tsA');qb.style.setProperty('--c',t.col);app.append(qb);let i=-1,sc=0;
 const draw=()=>{qb.textContent='';
  if(i<0){qb.append(el('h3',null,'اختبر نفسك'),el('p','tsMuted',l.q.length+' أسئلة · تحتاج '+Math.ceil(l.q.length*.67)+' صح عشان يخلص الدرس'));const b=el('button','tsBtn');b.type='button';b.append(ic('play'),document.createTextNode('ابدأ الأسئلة'));b.onclick=()=>{i=0;sc=0;draw()};qb.append(b);return}
  if(i>=l.q.length){const need=Math.ceil(l.q.length*.67),ok=sc>=need;if(ok){const S=load();S['L-'+l.id]=Date.now();save(S)}
   qb.append(el('h3',null,ok?'🎉 ممتاز! خلّصت الدرس':'قربت! تحتاج '+need+' من '+l.q.length),el('p','tsMuted','نتيجتك: '+sc+' / '+l.q.length));const r=el('div','tsRow');const a=el('button','tsGhost');a.type='button';a.textContent='↻ أعد الأسئلة';a.onclick=()=>{i=0;sc=0;draw()};r.append(a);
   const nx=TL[TL.indexOf(l)+1];if(nx){const n=el('button','tsBtn');n.type='button';n.textContent='الدرس التالي: '+nx.t+' ←';n.onclick=()=>{curL=nx;render()};r.append(n)}const bk=el('button','tsGhost');bk.type='button';bk.textContent='كل دروس '+t.n;bk.onclick=()=>{view='test';render()};r.append(bk);qb.append(r);return}
  const [stem,opts,why]=l.q[i];const top=el('div','tsQTop');top.append(el('b',null,'سؤال '+(i+1)+' من '+l.q.length));qb.append(top);const p=el('p','tsStem',stem);if(/^[A-Za-z“"]/.test(stem))p.dir='ltr';qb.append(p);
  const g=el('div','tsOpts');let lock=false;const fb=el('p','tsFb');const nb=el('button','tsBtn');nb.type='button';nb.textContent=i<l.q.length-1?'التالي ←':'شوف النتيجة ←';nb.onclick=()=>{i++;draw()};
  shuffle(opts).forEach(o=>{const b=el('button','tsOpt');b.type='button';if(/^[A-Za-z0-9“"£$-]/.test(o))b.dir='ltr';b.textContent=o;b.onclick=()=>{if(lock)return;lock=true;const ok=o===opts[0];if(ok)sc++;b.classList.add(ok?'ok':'no');if(!ok)g.querySelectorAll('.tsOpt').forEach(x=>{if(x.textContent===opts[0])x.classList.add('ok')});fb.className='tsFb '+(ok?'ok':'no');fb.textContent=(ok?'✓ صح. ':'✗ الصح: '+opts[0]+' · ')+(why||'');qb.append(fb,nb)};g.append(b)});qb.append(g)};
 draw();anim(app);scrollTo({top:0,behavior:'smooth'});
}
function render(){if(!open()){view='home';cur=null}view==='home'?home():view==='test'?testView():view==='lesson'?lessonView():qView()}
render();
new MutationObserver(()=>{if(sec.classList.contains('on'))render();else stopRec()}).observe(sec,{attributes:true,attributeFilter:['class']});
})();
