(() => {
'use strict';
const $=id=>document.getElementById(id), all=s=>[...document.querySelectorAll(s)];
const map=$('nexus-map');if(!map)return;
const tabs=all('[data-station]'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
const goals={
en:['Build workforce capability','Design training that delivers','Accelerate software adoption','Make complex topics visible','Reach a global workforce'],
hi:['कार्यबल की क्षमता बढ़ाएँ','प्रभावी प्रशिक्षण डिज़ाइन करें','सॉफ़्टवेयर अपनाने में तेजी लाएँ','जटिल विषयों को सरल बनाएँ','वैश्विक कार्यबल तक पहुँचें'],
te:['ఉద్యోగుల సామర్థ్యాన్ని పెంచండి','ప్రభావవంతమైన శిక్షణను రూపొందించండి','సాఫ్ట్‌వేర్ వినియోగాన్ని వేగవంతం చేయండి','క్లిష్టమైన విషయాలను సులభతరం చేయండి','ప్రపంచవ్యాప్త ఉద్యోగులకు చేరుకోండి'],
es:['Desarrollar capacidades','Diseñar formación eficaz','Acelerar la adopción de software','Visualizar temas complejos','Formar a un equipo global'],
fr:['Développer les compétences','Concevoir une formation efficace','Accélérer l’adoption logicielle','Rendre les sujets complexes visibles','Former des équipes mondiales'],
ar:['تطوير قدرات الموظفين','تصميم تدريب فعّال','تسريع اعتماد البرامج','تبسيط المفاهيم المعقدة','تدريب القوى العاملة حول العالم'],
de:['Kompetenzen aufbauen','Wirksame Schulungen gestalten','Softwareeinführung beschleunigen','Komplexe Themen visualisieren','Globale Teams schulen'],
ja:['人材の能力を高める','効果的な研修を設計する','ソフトウェア導入を加速する','複雑なテーマを可視化する','世界中の従業員を育成する'],
pt:['Desenvolver competências','Criar formação eficaz','Acelerar a adoção de software','Visualizar temas complexos','Formar uma equipa global'],
'zh-Hans':['提升员工能力','设计有效培训','加快软件应用','让复杂主题可视化','培训全球团队']
};
const questions={
en:'What would you like to achieve?|Choose an outcome to experience a solution.|Build my learning solution',
hi:'आप क्या हासिल करना चाहते हैं?|समाधान का अनुभव करने के लिए लक्ष्य चुनें।|मेरा प्रशिक्षण समाधान बनाएँ',
te:'మీరు ఏమి సాధించాలనుకుంటున్నారు?|పరిష్కారాన్ని అనుభవించడానికి లక్ష్యాన్ని ఎంచుకోండి.|నా అభ్యాస పరిష్కారాన్ని రూపొందించండి',
ta:'நீங்கள் எதை அடைய விரும்புகிறீர்கள்?|ஒரு தீர்வை அனுபவிக்கத் தேர்வு செய்யுங்கள்.|எனது கற்றல் தீர்வை உருவாக்கு',
kn:'ನೀವು ಏನನ್ನು ಸಾಧಿಸಲು ಬಯಸುತ್ತೀರಿ?|ಪರಿಹಾರ ಅನುಭವಿಸಲು ಗುರಿ ಆಯ್ಕೆಮಾಡಿ.|ನನ್ನ ಕಲಿಕಾ ಪರಿಹಾರ ರೂಪಿಸಿ',
ml:'നിങ്ങൾ എന്താണ് നേടാൻ ആഗ്രഹിക്കുന്നത്?|പരിഹാരം അനുഭവിക്കാൻ ലക്ഷ്യം തിരഞ്ഞെടുക്കുക.|എന്റെ പഠന പരിഹാരം രൂപപ്പെടുത്തുക',
es:'¿Qué te gustaría conseguir?|Elige un objetivo para experimentar una solución.|Crear mi solución de aprendizaje',
fr:'Que souhaitez-vous accomplir ?|Choisissez un objectif pour découvrir une solution.|Créer ma solution de formation',
ar:'ما الذي ترغب في تحقيقه؟|اختر هدفًا لتجربة الحل.|صمم حل التعلم الخاص بي',
pt:'O que gostaria de alcançar?|Escolha um objetivo para experimentar uma solução.|Criar a minha solução de aprendizagem',
it:'Cosa vorresti ottenere?|Scegli un obiettivo per provare una soluzione.|Crea la mia soluzione formativa',
bn:'আপনি কী অর্জন করতে চান?|সমাধান অনুভব করতে একটি লক্ষ্য বেছে নিন।|আমার শেখার সমাধান তৈরি করুন',
mr:'तुम्हाला काय साध्य करायचे आहे?|उपाय अनुभवण्यासाठी उद्दिष्ट निवडा.|माझे शिक्षण समाधान तयार करा',
gu:'તમે શું હાંસલ કરવા માંગો છો?|ઉકેલ અનુભવવા માટે લક્ષ્ય પસંદ કરો.|મારો શીખવાનો ઉકેલ બનાવો',
ur:'آپ کیا حاصل کرنا چاہتے ہیں؟|حل کا تجربہ کرنے کے لیے مقصد منتخب کریں۔|میرا تعلیمی حل بنائیں',
de:'Was möchten Sie erreichen?|Wählen Sie ein Ziel, um eine Lösung zu erleben.|Meine Lernlösung erstellen',
ja:'何を実現したいですか？|目標を選び、解決策を体験してください。|学習ソリューションを作成',
ko:'무엇을 달성하고 싶으신가요?|목표를 선택하여 솔루션을 체험하세요.|나의 학습 솔루션 만들기',
'zh-Hans':'您想实现什么目标？|选择一个目标，体验相应的解决方案。|创建我的学习解决方案',
th:'คุณต้องการบรรลุอะไร?|เลือกเป้าหมายเพื่อสัมผัสโซลูชัน|สร้างโซลูชันการเรียนรู้ของฉัน',
id:'Apa yang ingin Anda capai?|Pilih tujuan untuk mencoba solusi.|Buat solusi pembelajaran saya',
vi:'Bạn muốn đạt được điều gì?|Chọn mục tiêu để trải nghiệm giải pháp.|Tạo giải pháp học tập của tôi',
tr:'Neyi başarmak istiyorsunuz?|Bir çözümü deneyimlemek için hedef seçin.|Öğrenme çözümümü oluştur',
ru:'Чего вы хотите достичь?|Выберите цель, чтобы испытать решение.|Создать моё учебное решение',
nl:'Wat wilt u bereiken?|Kies een doel om een oplossing te ervaren.|Maak mijn leeroplossing',
pl:'Co chcesz osiągnąć?|Wybierz cel, aby wypróbować rozwiązanie.|Stwórz moje rozwiązanie szkoleniowe',
he:'מה תרצו להשיג?|בחרו יעד כדי לחוות פתרון.|בנו את פתרון הלמידה שלי',
fa:'می‌خواهید چه چیزی به دست آورید؟|برای تجربه یک راهکار، هدفی انتخاب کنید.|راهکار یادگیری من را بسازید',
el:'Τι θέλετε να επιτύχετε;|Επιλέξτε στόχο για να βιώσετε μια λύση.|Δημιουργήστε τη μαθησιακή μου λύση',
da:'Hvad vil du opnå?|Vælg et mål for at opleve en løsning.|Byg min læringsløsning',
nb:'Hva ønsker du å oppnå?|Velg et mål for å oppleve en løsning.|Bygg min læringsløsning',
fi:'Mitä haluat saavuttaa?|Valitse tavoite ja kokeile ratkaisua.|Luo oppimisratkaisuni',
sv:'Vad vill du uppnå?|Välj ett mål för att uppleva en lösning.|Skapa min utbildningslösning',
sk:'Čo chcete dosiahnuť?|Vyberte cieľ a vyskúšajte riešenie.|Vytvoriť moje vzdelávacie riešenie',
bg:'Какво искате да постигнете?|Изберете цел, за да изпробвате решение.|Създайте моето учебно решение',
uk:'Чого ви хочете досягти?|Оберіть мету, щоб випробувати рішення.|Створити моє навчальне рішення',
ro:'Ce doriți să realizați?|Alegeți un obiectiv pentru a experimenta o soluție.|Creează soluția mea de învățare',
cs:'Čeho chcete dosáhnout?|Vyberte cíl a vyzkoušejte řešení.|Vytvořit mé vzdělávací řešení',
ms:'Apakah yang ingin anda capai?|Pilih matlamat untuk mengalami penyelesaian.|Bina penyelesaian pembelajaran saya',
hu:'Mit szeretne elérni?|Válasszon célt a megoldás kipróbálásához.|Készítse el a tanulási megoldásomat',
pa:'ਤੁਸੀਂ ਕੀ ਹਾਸਲ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋ?|ਹੱਲ ਦਾ ਅਨੁਭਵ ਕਰਨ ਲਈ ਟੀਚਾ ਚੁਣੋ।|ਮੇਰਾ ਸਿੱਖਣ ਹੱਲ ਬਣਾਓ',
or:'ଆପଣ କଣ ହାସଲ କରିବାକୁ ଚାହାଁନ୍ତି?|ସମାଧାନ ଅନୁଭବ ପାଇଁ ଲକ୍ଷ୍ୟ ବାଛନ୍ତୁ।|ମୋ ଶିକ୍ଷଣ ସମାଧାନ ଗଢ଼ନ୍ତୁ',
as:'আপুনি কি অৰ্জন কৰিব বিচাৰে?|সমাধান অনুভৱ কৰিবলৈ লক্ষ্য বাছক।|মোৰ শিকন সমাধান গঢ়ক',
ne:'तपाईं के हासिल गर्न चाहनुहुन्छ?|समाधान अनुभव गर्न लक्ष्य छान्नुहोस्।|मेरो सिकाइ समाधान बनाउनुहोस्',
si:'ඔබට ලබාගැනීමට අවශ්‍ය කුමක්ද?|විසඳුමක් අත්විඳීමට ඉලක්කයක් තෝරන්න.|මගේ ඉගෙනුම් විසඳුම සාදන්න',
fil:'Ano ang nais mong makamit?|Pumili ng layunin upang maranasan ang solusyon.|Buuin ang aking solusyon sa pagkatuto'
};
const colors=['#edc587','#ccadff','#86dff4','#ffc0d8','#90e5c9'];
const business=[
['Corporate eLearning','Build capability through scenario-based practice and feedback.','Scenarios and assessment','Interactive course and launch support'],
['Instructional design','Align clear performance goals, meaningful practice and evidence of learning.','Learning strategy and storyboard','Design documents and assessment plan'],
['Software & SAP training','Let learners practise safely before using real enterprise systems.','Guided workflows and practice checkpoints','Software simulation and performance support'],
['AI training videos','Make complicated ideas understandable through cinematic explanations.','Script, visual storyboard and review','Training video and subtitles'],
['Learning localisation','Adapt the same objective for learners across languages and cultures.','Terminology, translation and cultural review','Localised learning assets and QA'],
["Content Development","Create one reliable knowledge source, reduce rework and improve clarity at the point of need.","Content strategy, task analysis and SME review","Content strategy and curriculum maps; Learner and task analysis"],
["eLearning Course Development","Increase engagement and give learners a safe environment to practise decisions before applying them at work.","Scenario design, practice and assessment","Interactive courses and learning pathways; Scenario-based and gamified modules"],
["Instructor-Led Training (ILT & VILT)","Give facilitators consistent delivery tools and learners opportunities to practise, discuss and receive coaching.","Facilitated activities and workshop planning","ILT facilitator guides and slide decks; VILT run-of-show and virtual facilitation plans"],
["Video Training Development","Make complex concepts easier to visualise and use short, focused sequences for flexible learning.","Script, shot design and accessibility","Concept, script and shot plan; Original visuals and visual explainers"],
["Simulation Development","Reduce avoidable errors, accelerate adoption and let learners build confidence before using production systems.","Workflow analysis and guided practice","Workflow and task analysis; Software walkthroughs and guided practice"],
["Storyboard Services","Align stakeholders early, reduce production revisions and protect instructional intent throughout development.","Screen-level design and interaction specifications","High-level and detailed design documents; Screen-by-screen visual storyboards"]
];
let active=0;
function translate(){
 const code=document.documentElement.lang||'en', row=(questions[code]||questions.en).split('|');
 ['question','instruction','config'].forEach((k,i)=>document.querySelector('[data-universe="'+k+'"]').textContent=row[i]);
 const list=goals[code], loc=window.muvesaLearningCopy?.(code)||[];
 tabs.forEach((t,i)=>{const title=t.querySelector('.outcome-title'), service=t.querySelector('.station-title'); if(list){title.textContent=list[i];service.hidden=false;}else{title.textContent=(loc[i+3]||goals.en[i]).split(/[:：]/)[0];service.hidden=true}});
 $('impact-outcome').textContent=goals.en[active];
}
document.addEventListener('muvesa:learning-language',translate);translate();
function activeStudio(i){active=i;map.style.setProperty('--universe-halo',colors[i]+'65');map.style.setProperty('--universe-color',colors[i]);$('impact-outcome').textContent=goals.en[i];const panel=document.querySelector('[data-lab="'+i+'"]');panel.classList.remove('universe-enter');requestAnimationFrame(()=>panel.classList.add('universe-enter'));$('solution-service').value=String(i);proposal();}
tabs.forEach((t,i)=>t.addEventListener('click',()=>activeStudio(i)));
new MutationObserver(()=>{const i=tabs.findIndex(t=>t.getAttribute('aria-selected')==='true');if(i!==active&&i>=0)activeStudio(i)}).observe(map,{subtree:true,attributes:true,attributeFilter:['aria-selected']});
map.addEventListener('pointermove',e=>{if(reduced.matches||e.pointerType==='touch')return;const r=map.getBoundingClientRect();map.style.setProperty('--px',((e.clientX-r.left-r.width/2)/r.width*17)+'px');map.style.setProperty('--py',((e.clientY-r.top-r.height/2)/r.height*12)+'px')});
map.addEventListener('pointerleave',()=>{map.style.setProperty('--px','0px');map.style.setProperty('--py','0px')});
const branch={
start:{stage:'DECISION 1',title:'A customer needs urgent help.',story:'A frustrated customer reports that a training module will not open. How do you respond?',signal:'?',choices:[['Acknowledge the problem and ask what they see.','listen'],['Tell them to restart without asking questions.','rush']]},
listen:{stage:'DECISION 2',title:'You have the customer’s trust.',story:'They share that the screen is blank after signing in. What do you do next?',signal:'✓',feedback:'Listening helped you understand the issue.',choices:[['Guide them through a safe check and offer a follow-up.','resolved'],['Promise an immediate fix without checking.','risk']]},
rush:{stage:'DECISION 2',title:'The frustration grows.',story:'Restarting did not help. The customer asks for a manager. How can you recover?',signal:'!',feedback:'The initial response failed to address the customer’s needs.',choices:[['Apologise, clarify the issue and agree on next steps.','recover'],['Ignore the concern and close the ticket.','lost']]},
resolved:{stage:'OUTCOME',title:'Customer confidence restored.',story:'The support team has the information needed to investigate. The customer understands what will happen next.',signal:'✓',feedback:'Strong result: empathy, accurate diagnosis and clear ownership.'},
risk:{stage:'OUTCOME',title:'An uncertain promise creates risk.',story:'The customer expects a fix you may not be able to deliver on time.',signal:'!',feedback:'Better: set realistic expectations and confirm the next action.'},
recover:{stage:'OUTCOME',title:'Trust can be rebuilt.',story:'You reset the conversation and establish a clear support path.',signal:'✓',feedback:'Good recovery: acknowledge the issue and agree on follow-up.'},
lost:{stage:'OUTCOME',title:'The customer remains unsupported.',story:'The unresolved issue may damage confidence in the training.',signal:'×',feedback:'Try again to practise a more customer-focused response.'}
};
function branchShow(key){const v=branch[key];$('branch-stage').textContent=v.stage;$('branch-title').textContent=v.title;$('branch-story').textContent=v.story;$('branch-signal').textContent=v.signal;$('branch-feedback').textContent=v.feedback||'Choose a response to see what happens next.';const c=$('branch-choices');c.replaceChildren();(v.choices||[]).forEach(([label,next])=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',()=>{branchShow(next);(c.firstElementChild||$('branch-reset')).focus()});c.append(b)});}
$('branch-reset').addEventListener('click',()=>branchShow('start'));branchShow('start');
const seq=['Define performance objective','Explain and model the skill','Practise with feedback','Assess the outcome'];
let order=[2,0,3,1], drag=null;
function reorder(a,b){if(a===b||a<0||b<0||a>=order.length||b>=order.length)return;order.splice(b,0,order.splice(a,1)[0]);drawOrder();$('sequence-feedback').textContent='Sequence updated. Check your design.'}
function drawOrder(){
 const list=$('drag-list');list.replaceChildren();
 order.forEach((k,i)=>{const row=document.createElement('div');row.className='drag-piece';row.dataset.index=i;
 const grab=document.createElement('button');grab.type='button';grab.className='grab';grab.textContent='⠿';grab.setAttribute('aria-label','Drag '+seq[k]);grab.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();grab.setPointerCapture(e.pointerId);const ghost=document.createElement('div');ghost.className='drag-ghost';ghost.textContent=seq[k];document.body.append(ghost);drag={source:i,ghost,row};row.dataset.dragging='true';move(e)});
 const title=document.createElement('span');title.textContent=seq[k];row.append(grab,title);
 [-1,1].forEach(dir=>{const b=document.createElement('button');b.type='button';b.className='shift';b.textContent=dir<0?'↑':'↓';b.disabled=i+dir<0||i+dir>=order.length;b.setAttribute('aria-label','Move '+seq[k]+(dir<0?' up':' down'));b.addEventListener('click',()=>{reorder(i,i+dir);const nr=list.children[i+dir];(nr.querySelectorAll('.shift')[dir<0?0:1].disabled?nr.querySelector('.grab'):nr.querySelectorAll('.shift')[dir<0?0:1]).focus()});row.append(b)});
 list.append(row);
 });
}
function move(e){if(!drag)return;drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px';all('.drag-piece').forEach(r=>r.classList.remove('drop-over'));document.elementFromPoint(e.clientX,e.clientY)?.closest('.drag-piece')?.classList.add('drop-over')}
document.addEventListener('pointermove',move);function finish(e){if(!drag)return;const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('.drag-piece');const from=drag.source;drag.ghost.remove();delete drag.row.dataset.dragging;drag=null;all('.drag-piece').forEach(r=>r.classList.remove('drop-over'));if(target&&e.type==='pointerup')reorder(from,Number(target.dataset.index))}
document.addEventListener('pointerup',finish);document.addEventListener('pointercancel',finish);
$('sequence-check').addEventListener('click',()=>{$('sequence-feedback').textContent=order.every((v,i)=>v===i)?'Excellent. The learning journey aligns objectives, instruction, practice and assessment.':'Not quite. Start with the objective, model the skill, allow practice, then assess.'});
$('sequence-reset').addEventListener('click',()=>{order=[2,0,3,1];drawOrder();$('sequence-feedback').textContent='Arrange the stages from start to finish.'});drawOrder();
const scrub=$('motion-scrub');scrub.addEventListener('input',()=>document.querySelector('button[data-frame="'+scrub.value+'"]').click());new MutationObserver(()=>{const selected=all('button[data-frame]').find(b=>b.getAttribute('aria-pressed')==='true');if(selected)scrub.value=selected.dataset.frame}).observe($('motion-screen').parentElement,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
const form=$('solution-form');let currentBrief='';
function proposal(){
 const i=Number($('solution-service').value), row=business[i], audience=$('solution-audience').value,size=$('solution-size').value,langs=$('solution-lang').value,timing=$('solution-timing').value, features=[...form.querySelectorAll('input:checked')].map(x=>x.value),notes=$('solution-notes').value.trim();
 $('proposal-title').textContent=row[0];$('proposal-benefit').textContent=row[1];$('proposal-design').textContent=row[2];$('proposal-deliver').textContent=row[3];
 $('proposal-scope').textContent=audience+' · '+size+' learners · '+langs+'\n'+(features.join(' · ')||'Core learning experience')+'\nRequested timing: '+timing;
 currentBrief='Hello MUVESA Learning,\nI would like a tailored proposal.\n\nRequirement: '+row[0]+'\nAudience: '+audience+'\nLearners: '+size+'\nLanguages: '+langs+'\nFeatures: '+(features.join(', ')||'Core learning experience')+'\nDesired timing: '+timing+'\nBusiness goal: '+(notes||'To discuss')+'\n\nPlease advise on scope, delivery schedule and pricing.';
 $('proposal-wa').href='https://wa.me/917353610007?text='+encodeURIComponent(currentBrief);
 $('proposal-mail').href='mailto:rkawidsith@gmail.com?subject='+encodeURIComponent('MUVESA Learning – '+row[0]+' proposal')+'&body='+encodeURIComponent(currentBrief);
}
form.addEventListener('input',proposal);form.addEventListener('change',proposal);form.addEventListener('submit',e=>e.preventDefault());$('proposal-copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(currentBrief);$('proposal-status').textContent='Brief copied. You can paste it into your own message.'}catch{$('proposal-status').textContent='Copy unavailable. Open the email draft instead.'}});proposal();
})();
