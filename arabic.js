/* NOVA Academy: Arabic (فصحى) — grammar (متن الآجرومية order) + public speaking */
(()=>{
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const SV=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const IC={vol:SV('<path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z"/><path d="M16 9a5 5 0 0 1 0 6"/>'),
 play:SV('<path d="M6 3l14 9-14 9z"/>'),eye:SV('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
 check:SV('<path d="M20 6 9 17l-5-5"/>'),back:SV('<path d="m9 18 6-6-6-6"/>'),mic:SV('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
 stop:SV('<rect x="6" y="6" width="12" height="12" rx="2"/>'),book:SV('<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h8M8 11h6"/>'),
 star:SV('<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>'),redo:SV('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>')};
const ic=(k,c)=>{const s=el('span',c||'arI');s.innerHTML=IC[k];return s};
const has=k=>!!(window.novaHas&&window.novaHas(k));
const done=k=>{if(window.novaDone)window.novaDone(k)};
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const anim=(sel,root)=>{if(calm())return;(root||document).querySelectorAll(sel).forEach((e,i)=>e.animate&&e.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:420,delay:i*50,easing:'cubic-bezier(.22,1.2,.36,1)',fill:'backwards'}))};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- Arabic voice ---------- */
const VK='nova-voice-ar';
let arVoices=[];
function loadVoices(){try{arVoices=speechSynthesis.getVoices().filter(v=>/^ar/i.test(v.lang))}catch(e){arVoices=[]}
 const rank=v=>(/natural|online|neural/i.test(v.name)?0:1)+(/sa/i.test(v.lang)?0:.5);arVoices.sort((a,b)=>rank(a)-rank(b));
 document.querySelectorAll('.arVoice').forEach(fillSel)}
try{speechSynthesis.addEventListener('voiceschanged',loadVoices)}catch(e){}
loadVoices();
const pickV=()=>{let n='';try{n=localStorage.getItem(VK)||''}catch(e){}return arVoices.find(v=>v.name===n)||arVoices[0]||null};
function say(t,rate){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);const v=pickV();if(v){u.voice=v;u.lang=v.lang}else u.lang='ar-SA';u.rate=rate||.85;speechSynthesis.speak(u);return u}catch(e){return null}}
function fillSel(s){const cur=(pickV()||{}).name;s.textContent='';
 if(!arVoices.length){const o=el('option',null,'ما فيه صوت عربي في جهازك');o.value='';s.append(o);s.disabled=true;return}
 s.disabled=false;arVoices.forEach(v=>{const o=el('option',null,v.name.replace(/Microsoft |Google |Online \(Natural\)| - .*$/g,'').trim()+' · '+v.lang);o.value=v.name;if(v.name===cur)o.selected=true;s.append(o)})}
function voiceBar(){const w=el('div','arVb');w.append(ic('vol','arVbI'));const t=el('div');t.append(el('b',null,'الصوت العربي'),el('small',null,'اختر مين يقرأ لك الأمثلة بالفصحى'));
 const s=el('select','arVoice');s.setAttribute('aria-label','الصوت العربي');fillSel(s);s.addEventListener('change',()=>{try{localStorage.setItem(VK,s.value)}catch(e){}document.querySelectorAll('.arVoice').forEach(x=>{if(x!==s)x.value=s.value});say('أهلاً وسهلاً بك')});
 const tip=el('small','arVbTip','أحلى الأصوات العربية تطلع في متصفح Edge');w.append(t,s,tip);return w}

/* ---------- normalise for speech matching ---------- */
const norm=s=>String(s||'').replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^\u0621-\u064A\s]/g,'').replace(/\s+/g,' ').trim();

/* ---------- grammar lessons (order of متن الآجرومية) ---------- */
const G=[
{id:'kalam',n:'الكلام وأقسامه',ic:'💬',def:'الكلام عند النحويين هو اللفظ المركّب المفيد. وأقسامه ثلاثة: اسم، وفعل، وحرف جاء لمعنى.',rule:'اسم + فعل + حرف = أقسام الكلام',ex:[['جاءَ زيدٌ','فعل + اسم'],['في البيتِ','حرف + اسم'],['هل حضرَ المعلّمُ؟','حرف + فعل + اسم']],
 q:[['ما نوع كلمة «كَتَبَ»؟',['فعل','اسم','حرف']],['ما نوع كلمة «مِنْ»؟',['حرف','اسم','فعل']],['ما نوع كلمة «قلمٌ»؟',['اسم','فعل','حرف']],['الكلام عند النحويين لازم يكون…',['مفيداً','طويلاً','مكتوباً']]]},
{id:'ism',n:'علامات الاسم',ic:'🏷️',def:'تعرف الاسم بأربع علامات: الخفض (الجر)، والتنوين، ودخول الألف واللام، ودخول حروف الخفض عليه.',rule:'الجر · التنوين · «ال» · حرف الجر',ex:[['كتابٌ','فيه تنوين'],['الشمسُ','فيها «ال»'],['في المسجدِ','دخل عليه حرف جر']],
 q:[['ما علامة الاسم في «كتابٌ»؟',['التنوين','«ال»','حرف الجر']],['ما علامة الاسم في «الشمسُ»؟',['«ال»','التنوين','الخفض']],['كلمة «المسجدِ» في «في المسجدِ» اسم لأنها…',['دخل عليها حرف جر','آخرها دال','فيها ميم']],['أي كلمة من هذي اسم؟',['رجلٌ','ذهبَ','هلْ']]]},
{id:'fil',n:'علامات الفعل والحرف',ic:'⚡',def:'تعرف الفعل بـ: قد، والسين، وسوف، وتاء التأنيث الساكنة. والحرف هو اللي ما يقبل علامات الاسم ولا علامات الفعل.',rule:'قد · السين · سوف · تاء التأنيث الساكنة',ex:[['قد قامَ','قد'],['سيكتبُ','السين'],['قامتْ هندُ','تاء التأنيث الساكنة'],['سوفَ نسافرُ','سوف']],
 q:[['ما علامة الفعل في «سيكتبُ»؟',['السين','التنوين','«ال»']],['ما علامة الفعل في «قامتْ»؟',['تاء التأنيث الساكنة','التنوين','حرف الجر']],['أي كلمة من هذي فعل؟',['سافرَ','سفرٌ','إلى']],['الحرف هو اللي…',['ما يقبل علامات الاسم ولا الفعل','يقبل التنوين','يقبل «قد»']]]},
{id:'irab',n:'الإعراب والبناء',ic:'🔄',def:'الإعراب هو تغيّر أواخر الكلم لاختلاف العوامل الداخلة عليها. والمبني يلزم آخره حالة وحدة ما تتغير. وأقسام الإعراب أربعة: رفع، ونصب، وخفض، وجزم.',rule:'رفع · نصب · خفض (للأسماء) · جزم (للأفعال)',ex:[['جاءَ الطالبُ','رفع'],['رأيتُ الطالبَ','نصب'],['مررتُ بالطالبِ','خفض'],['هؤلاءِ طلابٌ','«هؤلاءِ» مبني ما يتغيّر']],
 q:[['كلمة «الطالب» في «جاء الطالبُ، رأيت الطالبَ» تعتبر…',['معربة','مبنية']],['كلمة «هؤلاءِ»…',['مبنية','معربة']],['كم قسم للإعراب؟',['أربعة','ثلاثة','اثنان']],['الجزم يختص بـ…',['الأفعال','الأسماء','الحروف']]]},
{id:'alamat',n:'علامات الإعراب الأصلية',ic:'🔤',def:'الضمة علامة الرفع، والفتحة علامة النصب، والكسرة علامة الخفض، والسكون علامة الجزم.',rule:'ـُ رفع · ـَ نصب · ـِ خفض · ـْ جزم',ex:[['يلعبُ الولدُ','الضمة للرفع'],['لنْ يتأخرَ','الفتحة للنصب'],['في البيتِ','الكسرة للخفض'],['لمْ يذهبْ','السكون للجزم']],
 q:[['ما علامة الجزم في «لم يذهبْ»؟',['السكون','الضمة','الفتحة']],['«لن يتأخرَ»، الفعل…',['منصوب','مرفوع','مجزوم']],['ما علامة الخفض في «في البيتِ»؟',['الكسرة','الفتحة','الضمة']],['«الولدُ» في «يلعب الولدُ» مرفوع وعلامته…',['الضمة','الفتحة','الكسرة']]]},
{id:'huruf',n:'الإعراب بالحروف',ic:'👥',def:'المثنى يرفع بالألف وينصب ويخفض بالياء. وجمع المذكر السالم يرفع بالواو وينصب ويخفض بالياء. والأسماء الخمسة (أبوك، أخوك، حموك، فوك، ذو مال) ترفع بالواو وتنصب بالألف وتخفض بالياء.',rule:'المثنى: ا / ي · الجمع: و / ي · الأسماء الخمسة: و / ا / ي',ex:[['نجحَ اللاعبانِ','المثنى مرفوع بالألف'],['رأيتُ الطالبَيْنِ','المثنى منصوب بالياء'],['جاءَ المهندسونَ','الجمع مرفوع بالواو'],['سلّمتُ على أبيكَ','من الأسماء الخمسة، مجرور بالياء']],
 q:[['«جاء المهندسونَ»، علامة الرفع…',['الواو','الضمة','الألف']],['«رأيت الطالبَيْنِ»، علامة النصب…',['الياء','الألف','الفتحة']],['«سلّمت على أبيكَ»، علامة الخفض…',['الياء','الكسرة','الألف']],['«نجح اللاعبانِ»، علامة الرفع…',['الألف','الواو','الضمة']]]},
{id:'afal',n:'الأفعال',ic:'⏱️',def:'الأفعال ثلاثة: ماضٍ مبني على الفتح، وأمر مبني على السكون، ومضارع يبدأ بأحد حروف «أنيت» وهو مرفوع دائماً لين يدخل عليه ناصب أو جازم.',rule:'ماضٍ: كتبَ · مضارع: يكتبُ · أمر: اكتبْ',ex:[['كتبَ الطالبُ الدرسَ','ماضٍ'],['نكتبُ الدرسَ','مضارع'],['اكتبْ الدرسَ','أمر'],['لنْ أكتبَ · لمْ أكتبْ','ناصب وجازم']],
 q:[['ما نوع الفعل «اكتبْ»؟',['أمر','ماضٍ','مضارع']],['ما نوع الفعل «نكتبُ»؟',['مضارع','أمر','ماضٍ']],['حروف المضارعة يجمعها قولك…',['أنيت','سألتمونيها','هويت']],['«لن» تعمل في المضارع…',['النصب','الجزم','الرفع']]]},
{id:'faail',n:'الفاعل',ic:'🧍',def:'الفاعل هو الاسم المرفوع المذكور قبله فعله، يعني اللي سوّى الفعل.',rule:'فعل + فاعل مرفوع',ex:[['نجحَ الطالبُ','الطالبُ فاعل مرفوع بالضمة'],['حضرَ المعلّمانِ','فاعل مرفوع بالألف'],['كتبَ محمدٌ الدرسَ','محمدٌ هو الفاعل']],
 q:[['في «فازَ الفريقُ»، الفاعل هو…',['الفريقُ','فازَ']],['حكم الفاعل…',['مرفوع دائماً','منصوب','مجرور']],['«حضر المعلّمانِ»، علامة رفع الفاعل…',['الألف','الضمة','الواو']],['في «كتب محمدٌ الدرسَ»، الفاعل…',['محمدٌ','الدرسَ','كتبَ']]]},
{id:'mafool',n:'المفعول به',ic:'🎯',def:'المفعول به هو الاسم المنصوب اللي يقع عليه الفعل.',rule:'فعل + فاعل + مفعول به منصوب',ex:[['قرأتُ الكتابَ','الكتابَ مفعول به منصوب بالفتحة'],['فتحَ الحارسُ البابَ','البابَ مفعول به'],['شاهدتُ اللاعبينَ','منصوب بالياء']],
 q:[['في «فتح الحارسُ البابَ»، المفعول به…',['البابَ','الحارسُ','فتحَ']],['حكم المفعول به…',['منصوب','مرفوع','مجرور']],['«أكرمت الضيوفَ»، علامة النصب…',['الفتحة','الياء','الألف']],['«شاهدت اللاعبينَ»، علامة النصب…',['الياء','الفتحة','الواو']]]},
{id:'mubtada',n:'المبتدأ والخبر',ic:'🧱',def:'المبتدأ اسم مرفوع نبدأ فيه الجملة، والخبر اسم مرفوع يكمّل معناه.',rule:'مبتدأ مرفوع + خبر مرفوع',ex:[['العلمُ نورٌ','مبتدأ + خبر'],['الجوُّ جميلٌ','مبتدأ + خبر'],['الطالبانِ مجتهدانِ','مرفوعان بالألف']],
 q:[['في «البيتُ واسعٌ»، الخبر…',['واسعٌ','البيتُ']],['حكم المبتدأ والخبر…',['مرفوعان','منصوبان','مجروران']],['اختر الصحيح: «الصدقُ ___»',['منجاةٌ','منجاةً','منجاةٍ']],['«الطالبانِ مجتهدانِ»، علامة الرفع…',['الألف','الضمة','الواو']]]},
{id:'kana',n:'كان وأخواتها',ic:'🌅',def:'كان وأخواتها تدخل على المبتدأ والخبر، فترفع الاسم وتنصب الخبر. ومن أخواتها: أصبح، أمسى، أضحى، ظلّ، بات، صار، ليس، ما زال.',rule:'كان + اسمها مرفوع + خبرها منصوب',ex:[['كانَ الجوُّ جميلاً','خبر كان منصوب'],['أصبحَ الطالبُ نشيطاً','من أخوات كان'],['ليسَ الطريقُ بعيداً','ليس من أخوات كان']],
 q:[['اختر الصحيح: «كان الجوُّ ___»',['جميلاً','جميلٌ','جميلٍ']],['أي فعل من أخوات كان؟',['أصبحَ','إنَّ','ظنَّ']],['اسم كان…',['مرفوع','منصوب','مجرور']],['في «ليس الامتحانُ صعباً»، خبر ليس…',['صعباً','الامتحانُ']]]},
{id:'inna',n:'إنّ وأخواتها',ic:'🔒',def:'إنّ وأخواتها عكس كان: تنصب الاسم وترفع الخبر. وأخواتها: أنّ، كأنّ (للتشبيه)، لكنّ (للاستدراك)، ليت (للتمني)، لعلّ (للترجي).',rule:'إنّ + اسمها منصوب + خبرها مرفوع',ex:[['إنَّ العلمَ مفيدٌ','اسم إنّ منصوب'],['كأنَّ القمرَ مصباحٌ','للتشبيه'],['لعلَّ الجوَّ معتدلٌ','للترجي']],
 q:[['اختر الصحيح: «إنَّ ___ مفيدٌ»',['العلمَ','العلمُ','العلمِ']],['أي حرف من أخوات إنّ؟',['لكنَّ','صارَ','ما زالَ']],['خبر إنّ…',['مرفوع','منصوب','مجرور']],['«ليت» تفيد…',['التمني','التشبيه','الترجي']]]},
{id:'naat',n:'النعت',ic:'🎨',def:'النعت (الصفة) يتبع المنعوت في رفعه ونصبه وخفضه، وفي تعريفه وتنكيره.',rule:'المنعوت + النعت (نفس الإعراب ونفس التعريف)',ex:[['جاءَ رجلٌ كريمٌ','نكرة ونكرة، مرفوع'],['رأيتُ الطالبَ المجتهدَ','معرفة ومعرفة، منصوب'],['مررتُ ببيتٍ كبيرٍ','مجرور']],
 q:[['اختر الصحيح: «قرأتُ كتاباً ___»',['مفيداً','مفيدٌ','مفيدٍ']],['اختر الصحيح: «جاء الطالبُ ___»',['المجتهدُ','مجتهدٌ','المجتهدَ']],['النعت يتبع المنعوت في…',['الإعراب والتعريف والتنكير','الإعراب بس','ما يتبعه']],['اختر الصحيح: «سكنتُ في مدينةٍ ___»',['جميلةٍ','جميلةً','جميلةٌ']]]},
{id:'atf',n:'العطف',ic:'🔗',def:'العطف يربط كلمة بكلمة قبلها فتأخذ نفس إعرابها. وحروفه: الواو، والفاء، وثمّ، وأو، وأم، وبل، ولا، ولكن، وحتى.',rule:'المعطوف يأخذ إعراب المعطوف عليه',ex:[['جاءَ زيدٌ وعمرٌو','مرفوع مثل زيد'],['دخلَ المديرُ فالمعلّمُ','الفاء: ترتيب وتعقيب'],['سافرتُ ثمّ رجعتُ','ثم: ترتيب مع تراخٍ']],
 q:[['«حضر المديرُ والمعلّمُ»، المعلّم…',['مرفوع','منصوب','مجرور']],['أي حرف يفيد الترتيب مع التعقيب؟',['الفاء','ثمّ','أو']],['«ثمّ» تفيد…',['الترتيب مع التراخي','التخيير','الإضراب']],['اختر الصحيح: «أكلتُ التمرَ و___»',['الخبزَ','الخبزُ','الخبزِ']]]},
{id:'jar',n:'حروف الجر',ic:'📍',def:'حروف الجر تخفض الاسم اللي بعدها. ومنها: مِن، إلى، عن، على، في، رُبّ، الباء، الكاف، اللام، وحروف القسم (الواو والباء والتاء).',rule:'حرف جر + اسم مجرور',ex:[['سافرتُ إلى المدينةِ','إلى'],['كتبتُ بالقلمِ','الباء'],['الكتابُ على الطاولةِ','على'],['تاللهِ لأجتهدنَّ','تاء القسم']],
 q:[['اختر الصحيح: «سافرتُ إلى ___»',['المدينةِ','المدينةَ','المدينةُ']],['أي كلمة حرف جر؟',['على','لمْ','قدْ']],['«كتبت بالقلمِ»، القلم…',['مجرور بالباء','منصوب','مرفوع']],['اختر الصحيح: «الطالبُ في ___»',['الفصلِ','الفصلَ','الفصلُ']]]},
{id:'idafa',n:'الإضافة',ic:'🧩',def:'الإضافة اسمين ورا بعض: الأول مضاف ويتغير إعرابه حسب مكانه، والثاني مضاف إليه مجرور دائماً. والمضاف ما ينوّن وما تدخله «ال».',rule:'مضاف (بدون تنوين وبدون ال) + مضاف إليه مجرور',ex:[['كتابُ الطالبِ','الطالبِ مضاف إليه مجرور'],['فتحتُ بابَ الغرفةِ','الغرفةِ مضاف إليه'],['هذا قلمُ المعلّمِ','المعلّمِ مضاف إليه']],
 q:[['اختر الصحيح: «هذا قلمُ ___»',['المعلّمِ','المعلّمُ','المعلّمَ']],['حكم المضاف إليه…',['مجرور دائماً','مرفوع','منصوب']],['اختر الصحيح: «فتحتُ بابَ ___»',['الغرفةِ','الغرفةُ','الغرفةَ']],['المضاف ما يجوز فيه…',['التنوين ودخول «ال»','الرفع','النصب']]]}
];
window.NOVA_AR=G;

/* ---------- speaking sets (فصحى) ---------- */
const SP=[
{id:'intro',ic:'🙋',n:'التعريف بالنفس',bg:'linear-gradient(160deg,#D9EEF0,#7FBFC4)',s:['السلامُ عليكم ورحمةُ اللهِ وبركاتُه.','أنا سعيدٌ بلقائكم اليوم.','أعملُ في مجالِ الأثاثِ والتصميم.','أتعلّمُ كلَّ يومٍ شيئاً جديداً.','هل يمكنُك أن تعيدَ ما قلتَ من فضلك؟','شكراً جزيلاً على وقتِك.']},
{id:'work',ic:'💼',n:'العمل والعملاء',bg:'linear-gradient(160deg,#FBE3C8,#E9A86C)',s:['حيّاكَ الله، كيف أستطيعُ مساعدتَك؟','سيصلُك الطلبُ خلالَ ثلاثةِ أيام.','نعتذرُ عن التأخير، وسنحلُّ المشكلةَ حالاً.','هذا المنتجُ متوفرٌ بعدّةِ ألوان.','يسعدُنا تواصلُك معنا في أيِّ وقت.','دعنا نتّفقْ على موعدٍ مناسب.']},
{id:'open',ic:'🎤',n:'افتتاح الكلمة',bg:'linear-gradient(160deg,#E4DAF5,#A98BD8)',s:['الحمدُ للهِ، والصلاةُ والسلامُ على رسولِ الله.','أيّها الحضورُ الكرام، السلامُ عليكم ورحمةُ الله.','يسعدُني أن أقفَ بينكم اليومَ.','اسمحوا لي أن أبدأَ بسؤالٍ بسيط.','موضوعُ حديثي اليومَ هو قيمةُ الوقت.']},
{id:'body',ic:'🧭',n:'بناء الكلمة والانتقال',bg:'linear-gradient(160deg,#D8EFD9,#86C48B)',s:['أولاً، لننظرْ إلى المشكلةِ من قريب.','ثانياً، إليكم مثالاً من الواقع.','وهذا يقودُنا إلى النقطةِ الأهم.','بعبارةٍ أخرى، النجاحُ يحتاجُ إلى صبر.','والدليلُ على ذلك ما نراه كلَّ يوم.']},
{id:'close',ic:'🏁',n:'الختام',bg:'linear-gradient(160deg,#F7D9DE,#E08A98)',s:['وفي الختام، أشكرُكم على حسنِ الاستماع.','تذكّروا دائماً أنّ البدايةَ أصعبُ خطوة.','أرجو أن تكونَ هذه الكلمةُ قد أفادتكم.','وأتركُ لكم المجالَ للأسئلة.','والسلامُ عليكم ورحمةُ اللهِ وبركاتُه.']},
{id:'conf',ic:'💪',n:'الثقة قبل الإلقاء',bg:'linear-gradient(160deg,#D6E6F7,#7FA9DA)',s:['أنا مستعدٌّ، وقد تدرّبتُ جيداً.','التوتّرُ طبيعيٌّ، وسأتحكّمُ فيه.','سأتكلّمُ بهدوءٍ ووضوح.','الخطأُ الصغيرُ لا يُفسدُ الكلمةَ كلَّها.','كلَّ مرّةٍ أتكلّمُ فيها أصبحُ أقوى.']}
];
window.NOVA_AR_SP=SP;
const TIPS=['اقرأ الجملة بصوت واضح، وخلّ آخر الكلمة يبان (الضمة والفتحة والكسرة)','وقّف وقفة قصيرة عند الفاصلة، وأطول عند النقطة','ارفع صوتك شوي في أول الجملة، وخفّفه في آخرها','تخيّل إنك قدام جمهور، وطالع قدامك مو تحت'];

/* ================= GRAMMAR VIEW ================= */
function mountGrammar(sec){
 const app=el('div','arApp');sec.append(app);
 let cur=null,step=0,score=0;
 function list(){
  app.textContent='';
  const n=G.filter(x=>has('AR-'+x.id)).length,nx=G.find(x=>!has('AR-'+x.id));
  const hd=el('div','arHd');const hi=ic('book','arHi');const t=el('div');t.append(el('h2',null,'قواعد العربي'),el('small',null,'على ترتيب متن الآجرومية · '+G.length+' درس · '+n+' مكتمل'));hd.append(hi,t);
  const bar=el('div','arProg');const fill=el('i');fill.style.width=Math.round(n/G.length*100)+'%';bar.append(fill);
  app.append(hd,bar,voiceBar());
  if(nx){const go=el('button','arGo');go.type='button';go.append(ic('play'),document.createTextNode('الدرس التالي: '+nx.n));go.onclick=()=>open(nx);app.append(go)}
  const g=el('div','arGrid');
  G.forEach((x,i)=>{const d=has('AR-'+x.id),isN=nx&&nx.id===x.id;const c=el('button','arCard'+(d?' done':'')+(isN?' next':''));c.type='button';
   const no=el('span','arNo',String(i+1));const e=el('span','arEm',x.ic);const b=el('b',null,x.n);const s=el('small',null,d?'مكتمل ✓':isN?'الدرس التالي':x.q.length+' أسئلة');
   c.append(no,e,b,s);c.onclick=()=>open(x);g.append(c)});
  app.append(g,el('p','arSrc','الترتيب مأخوذ من «متن الآجرومية» لابن آجُرّوم، والشرح والأمثلة مكتوبة للتطبيق'));
  anim('.arCard',app);
 }
 function open(x){cur=x;step=0;score=0;render()}
 function crumb(){const c=el('nav','arCrumb');const b=el('button',null,'قواعد العربي');b.type='button';b.onclick=list;c.append(b,el('span',null,'/'),el('span',null,cur.n));return c}
 function render(){
  app.textContent='';app.append(crumb());const card=el('div','arPlay');app.append(card);
  const top=el('div','arTop');top.append(el('b',null,cur.ic+' '+cur.n),el('span','arCnt',step===0?'الشرح':step>cur.q.length?'النتيجة':'سؤال '+step+' من '+cur.q.length));
  const bar=el('div','arSteps');for(let i=0;i<=cur.q.length;i++){const s=el('i');if(i<step)s.className='ok';else if(i===step)s.className='on';bar.append(s)}
  card.append(top,bar);
  if(step===0){
   card.append(el('p','arDef',cur.def));
   const r=el('div','arRule');r.append(el('small',null,'القاعدة'),el('b',null,cur.rule));card.append(r);
   const ex=el('div','arEx');cur.ex.forEach(([a,b])=>{const row=el('button','arExR');row.type='button';row.append(ic('vol','arExI'),el('b',null,a),el('small',null,b));row.onclick=()=>{say(a,.8);row.classList.remove('say');void row.offsetWidth;row.classList.add('say')};ex.append(row)});
   card.append(el('h4',null,'أمثلة · اضغط عشان تسمعها'),ex);
   const go=el('button','arNext');go.type='button';go.textContent='ابدأ الأسئلة ←';go.onclick=()=>{step=1;render()};card.append(go);
  }else if(step<=cur.q.length){
   const [qs,opts]=cur.q[step-1];const ans=opts[0];
   card.append(el('p','arAsk',qs));const g=el('div','arOpts');let locked=false;
   shuffle(opts).forEach(o=>{const b=el('button','arOpt');b.type='button';b.textContent=o;b.onclick=()=>{if(locked)return;locked=true;const ok=o===ans;if(ok)score++;b.classList.add(ok?'ok':'no');
     if(!ok)g.querySelectorAll('.arOpt').forEach(x=>{if(x.textContent===ans)x.classList.add('ok')});
     const f=el('p','arFb'+(ok?' ok':' no'),ok?'صح عليك ✓':'الجواب الصح: '+ans);card.append(f);
     const nx=el('button','arNext');nx.type='button';nx.textContent=step<cur.q.length?'التالي ←':'شوف النتيجة ←';nx.onclick=()=>{step++;render()};card.append(nx);nx.focus()};g.append(b)});
   card.append(g);
  }else{
   const pass=score>=Math.ceil(cur.q.length*.75);if(pass)done('AR-'+cur.id);
   const res=el('div','arRes');const ring=el('div','arRing');ring.style.setProperty('--p',Math.round(score/cur.q.length*100));ring.append(el('b',null,score+' / '+cur.q.length));
   res.append(ring,el('h3',null,pass?'ممتاز! خلّصت الدرس 🎉':'قريب! تحتاج '+Math.ceil(cur.q.length*.75)+' من '+cur.q.length+' عشان ينحسب الدرس'));
   const row=el('div','arRow');const again=el('button','arGhost');again.type='button';again.append(ic('redo'),document.createTextNode('أعد الدرس'));again.onclick=()=>open(cur);
   const i=G.indexOf(cur),nxt=G[i+1];row.append(again);
   if(nxt){const n=el('button','arNext');n.type='button';n.textContent='الدرس اللي بعده: '+nxt.n+' ←';n.onclick=()=>open(nxt);row.append(n)}
   const bk=el('button','arGhost');bk.type='button';bk.textContent='كل الدروس';bk.onclick=list;row.append(bk);
   res.append(row);card.append(res);
  }
  anim('.arPlay > *',app);
 }
 list();
 new MutationObserver(()=>{if(sec.classList.contains('on')&&!cur)list()}).observe(sec,{attributes:true,attributeFilter:['class']});
}

/* ================= SPEAKING VIEW ================= */
function mountSpeak(sec){
 const app=el('div','arApp');sec.append(app);
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 let cur=null,i=0,rec=null,mr=null,stream=null,chunks=[],url=null;
 const stopAll=()=>{try{rec&&rec.stop()}catch(e){}rec=null;try{mr&&mr.state!=='inactive'&&mr.stop()}catch(e){}if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}};
 function list(){
  stopAll();cur=null;app.textContent='';
  const n=SP.filter(x=>has('ARS-'+x.id)).length;
  const hd=el('div','arHd');hd.append(ic('mic','arHi'));const t=el('div');t.append(el('h2',null,'الخطابة بالفصحى'),el('small',null,'اسمع الجملة، كرّرها بصوتك، وقارن · '+SP.length+' مجموعات · '+n+' مكتملة'));hd.append(t);
  app.append(hd,voiceBar());
  const g=el('div','arSets');
  SP.forEach(x=>{const d=has('ARS-'+x.id);const c=el('button','arSet'+(d?' done':''));c.type='button';const top=el('div','arSetT');top.style.background=x.bg;top.append(el('span',null,x.ic));if(d)top.append(ic('check','arSetD'));
   const b=el('div','arSetB');b.append(el('b',null,x.n),el('small',null,x.s.length+' جمل'));c.append(top,b);c.onclick=()=>{cur=x;i=0;render()};g.append(c)});
  app.append(g);anim('.arSet',app);
 }
 function render(){
  stopAll();app.textContent='';
  const c=el('nav','arCrumb');const b=el('button',null,'الخطابة بالفصحى');b.type='button';b.onclick=list;c.append(b,el('span',null,'/'),el('span',null,cur.n));app.append(c);
  const card=el('div','arPlay');app.append(card);
  if(i>=cur.s.length){done('ARS-'+cur.id);
   const res=el('div','arRes');res.append(el('div','arBig','🎉'),el('h3',null,'خلّصت مجموعة «'+cur.n+'»'),el('p','arDef','كرّرها بكرة مرة ثانية بدون ما تسمع الأصلي أول'));
   const row=el('div','arRow');const a=el('button','arGhost');a.type='button';a.append(ic('redo'),document.createTextNode('أعد المجموعة'));a.onclick=()=>{i=0;render()};const k=el('button','arNext');k.type='button';k.textContent='كل المجموعات';k.onclick=list;row.append(a,k);res.append(row);card.append(res);anim('.arPlay > *',app);return}
  const s=cur.s[i];
  const top=el('div','arTop');top.append(el('b',null,cur.ic+' '+cur.n),el('span','arCnt',(i+1)+' / '+cur.s.length));
  const bar=el('div','arSteps');cur.s.forEach((_,k)=>{const x=el('i');if(k<i)x.className='ok';else if(k===i)x.className='on';bar.append(x)});
  card.append(top,bar);
  const sent=el('div','arSent');const words=s.split(' ').map(w=>{const sp=el('span',null,w);sent.append(sp,document.createTextNode(' '));return sp});card.append(sent);
  card.append(el('p','arTip','💡 '+TIPS[i%TIPS.length]));
  const row=el('div','arRow');
  const lb=el('button','arNext');lb.type='button';lb.append(ic('vol'),document.createTextNode('اسمع الجملة'));
  const rate=el('select','arRate');[[.6,'بطيء'],[.85,'عادي'],[1,'سريع']].forEach(([v,t])=>{const o=el('option',null,t);o.value=v;if(v===.85)o.selected=true;rate.append(o)});rate.setAttribute('aria-label','السرعة');
  lb.onclick=()=>{const u=say(s,+rate.value);if(u&&!calm()){let k=0;words.forEach(w=>w.classList.remove('rd'));u.onboundary=e=>{if(e.name&&e.name!=='word')return;if(words[k]){words.forEach(w=>w.classList.remove('rd'));words[k].classList.add('rd');k++}};u.onend=()=>words.forEach(w=>w.classList.remove('rd'))}};
  const mic=el('button','arMic');mic.type='button';const ml=el('span',null,'سجّل صوتك');mic.append(ic('mic'),ml);
  const heard=el('p','arHeard');const my=el('audio');my.controls=true;my.hidden=true;my.className='arAudio';
  const mark=txt=>{const got=new Set(norm(txt).split(' '));let hit=0;words.forEach(w=>{const ok=got.has(norm(w.textContent));if(ok)hit++;w.className=ok?'hit':'miss'});return hit};
  mic.onclick=async()=>{
   if(mic.classList.contains('rec')){stopAll();mic.classList.remove('rec');ml.textContent='سجّل مرة ثانية';mic.querySelector('.arI').innerHTML=IC.mic;return}
   heard.textContent='';words.forEach(w=>w.className='');
   try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){heard.textContent='ما قدرت أفتح المايك. اسمح للمتصفح يستخدم المايك وجرّب مرة ثانية';return}
   chunks=[];try{mr=new MediaRecorder(stream);mr.ondataavailable=e=>chunks.push(e.data);mr.onstop=()=>{if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(new Blob(chunks,{type:mr.mimeType||'audio/webm'}));my.src=url;my.hidden=false};mr.start()}catch(e){}
   mic.classList.add('rec');ml.textContent='إيقاف التسجيل';mic.querySelector('.arI').innerHTML=IC.stop;
   if(SR){try{rec=new SR();rec.lang='ar-SA';rec.interimResults=true;rec.continuous=true;rec.onresult=e=>{let t='';for(const r of e.results)t+=r[0].transcript+' ';heard.textContent='سمعتك تقول: '+t.trim();const h=mark(t);if(h===words.length)heard.textContent+=' ✓ ممتاز'};rec.start()}catch(e){}}
   else heard.textContent='متصفحك ما يدعم التعرّف على الكلام، بس تقدر تسجّل وتسمع صوتك وتقارن';
  };
  const nx=el('button','arGhost');nx.type='button';nx.textContent=i<cur.s.length-1?'قلتها ← التالية':'قلتها ← خلّصت';nx.onclick=()=>{i++;render()};
  row.append(lb,rate,mic,nx);card.append(row,heard,my);
  anim('.arPlay > *',app);setTimeout(()=>lb.click(),350);
 }
 list();
 new MutationObserver(()=>{if(!sec.classList.contains('on'))stopAll()}).observe(sec,{attributes:true,attributeFilter:['class']});
}

const g=document.getElementById('v-argram'),s=document.getElementById('v-arspeak');
if(g)mountGrammar(g);if(s)mountSpeak(s);
})();
