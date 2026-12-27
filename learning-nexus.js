(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const all=selector=>[...document.querySelectorAll(selector)];
  const shell=$('nexus'); if(!shell)return;
  const tabs=all('[data-station]'), panels=all('[data-lab]'), lab=$('lab-panel');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const languages={
    en:'Select a studio to explore|Immersive view|Exit immersive view|Back to map|Interactive concept sample (English)',
    hi:'देखने के लिए स्टूडियो चुनें|इमर्सिव दृश्य|इमर्सिव दृश्य बंद करें|मानचित्र पर लौटें|इंटरैक्टिव नमूना (अंग्रेज़ी)',
    te:'అన్వేషించడానికి స్టూడియోను ఎంచుకోండి|లీనమయ్యే వీక్షణ|వీక్షణ నుండి నిష్క్రమించండి|మ్యాప్‌కు తిరిగి|ఇంటరాక్టివ్ నమూనా (ఆంగ్లం)',
    ta:'ஆராய ஒரு ஸ்டூடியோவைத் தேர்வு செய்யுங்கள்|முழுமையான காட்சி|காட்சியிலிருந்து வெளியேறு|வரைபடத்திற்குத் திரும்பு|ஊடாடும் மாதிரி (ஆங்கிலம்)',
    kn:'ಅನ್ವೇಷಿಸಲು ಸ್ಟುಡಿಯೋ ಆಯ್ಕೆಮಾಡಿ|ತಲ್ಲೀನ ನೋಟ|ನೋಟದಿಂದ ನಿರ್ಗಮಿಸಿ|ನಕ್ಷೆಗೆ ಹಿಂತಿರುಗಿ|ಸಂವಾದಾತ್ಮಕ ಮಾದರಿ (ಇಂಗ್ಲಿಷ್)',
    ml:'പര്യവേക്ഷണം ചെയ്യാൻ സ്റ്റുഡിയോ തിരഞ്ഞെടുക്കുക|ഇമ്മേഴ്‌സീവ് കാഴ്ച|കാഴ്ചയിൽ നിന്ന് പുറത്തുകടക്കുക|മാപ്പിലേക്ക് മടങ്ങുക|സംവേദനാത്മക മാതൃക (ഇംഗ്ലീഷ്)',
    es:'Elige un estudio para explorar|Vista inmersiva|Salir de la vista inmersiva|Volver al mapa|Muestra interactiva (inglés)',
    fr:'Choisissez un studio à explorer|Vue immersive|Quitter la vue immersive|Retour au plan|Exemple interactif (anglais)',
    ar:'اختر استوديو لاستكشافه|عرض غامر|الخروج من العرض الغامر|العودة إلى الخريطة|نموذج تفاعلي (بالإنجليزية)',
    pt:'Escolha um estúdio para explorar|Vista imersiva|Sair da vista imersiva|Voltar ao mapa|Amostra interativa (inglês)',
    it:'Scegli uno studio da esplorare|Vista immersiva|Esci dalla vista immersiva|Torna alla mappa|Esempio interattivo (inglese)',
    bn:'অন্বেষণ করতে একটি স্টুডিও বেছে নিন|নিমগ্ন দৃশ্য|নিমগ্ন দৃশ্য থেকে বের হন|মানচিত্রে ফিরে যান|ইন্টারঅ্যাকটিভ নমুনা (ইংরেজি)',
    mr:'पाहण्यासाठी स्टुडिओ निवडा|इमर्सिव्ह दृश्य|इमर्सिव्ह दृश्यातून बाहेर पडा|नकाशावर परत जा|परस्परसंवादी नमुना (इंग्रजी)',
    gu:'અન્વેષણ કરવા સ્ટુડિયો પસંદ કરો|ઇમર્સિવ દૃશ્ય|ઇમર્સિવ દૃશ્યમાંથી બહાર નીકળો|નકશા પર પાછા જાઓ|ઇન્ટરેક્ટિવ નમૂનો (અંગ્રેજી)',
    ur:'دریافت کرنے کے لیے اسٹوڈیو منتخب کریں|عمیق منظر|عمیق منظر سے باہر نکلیں|نقشے پر واپس جائیں|انٹرایکٹو نمونہ (انگریزی)',
    de:'Wähle ein Studio zum Erkunden|Immersive Ansicht|Immersive Ansicht verlassen|Zurück zur Karte|Interaktives Beispiel (Englisch)',
    ja:'探索するスタジオを選択|没入型ビュー|没入型ビューを終了|マップに戻る|インタラクティブサンプル（英語）',
    ko:'탐색할 스튜디오 선택|몰입형 보기|몰입형 보기 종료|지도로 돌아가기|대화형 샘플 (영어)',
    'zh-Hans':'选择要探索的工作室|沉浸式视图|退出沉浸式视图|返回地图|互动示例（英语）',
    th:'เลือกสตูดิโอเพื่อสำรวจ|มุมมองเสมือนจริง|ออกจากมุมมองเสมือนจริง|กลับไปยังแผนที่|ตัวอย่างแบบโต้ตอบ (ภาษาอังกฤษ)',
    id:'Pilih studio untuk dijelajahi|Tampilan imersif|Keluar dari tampilan imersif|Kembali ke peta|Contoh interaktif (bahasa Inggris)',
    vi:'Chọn một studio để khám phá|Chế độ nhập vai|Thoát chế độ nhập vai|Quay lại bản đồ|Mẫu tương tác (tiếng Anh)',
    tr:'Keşfetmek için bir stüdyo seçin|Sürükleyici görünüm|Sürükleyici görünümden çık|Haritaya dön|Etkileşimli örnek (İngilizce)',
    ru:'Выберите студию для знакомства|Иммерсивный режим|Выйти из иммерсивного режима|Вернуться к карте|Интерактивный пример (английский)',
    nl:'Kies een studio om te verkennen|Meeslepende weergave|Verlaat meeslepende weergave|Terug naar kaart|Interactief voorbeeld (Engels)',
    pl:'Wybierz studio do odkrycia|Widok immersyjny|Zakończ widok immersyjny|Powrót do mapy|Przykład interaktywny (angielski)',
    he:'בחרו סטודיו לסיור|תצוגה חווייתית|יציאה מתצוגה חווייתית|חזרה למפה|דוגמה אינטראקטיבית (באנגלית)',
    fa:'یک استودیو برای کاوش انتخاب کنید|نمای فراگیر|خروج از نمای فراگیر|بازگشت به نقشه|نمونه تعاملی (انگلیسی)',
    el:'Επιλέξτε στούντιο για εξερεύνηση|Εμβυθιστική προβολή|Έξοδος από την προβολή|Επιστροφή στον χάρτη|Διαδραστικό δείγμα (Αγγλικά)',
    da:'Vælg et studie at udforske|Fordybende visning|Afslut fordybende visning|Tilbage til kortet|Interaktivt eksempel (engelsk)',
    nb:'Velg et studio å utforske|Oppslukende visning|Avslutt oppslukende visning|Tilbake til kartet|Interaktivt eksempel (engelsk)',
    fi:'Valitse tutkittava studio|Immersiivinen näkymä|Poistu immersiivisestä näkymästä|Takaisin kartalle|Interaktiivinen esimerkki (englanti)',
    sv:'Välj en studio att utforska|Uppslukande vy|Avsluta uppslukande vy|Tillbaka till kartan|Interaktivt exempel (engelska)',
    sk:'Vyberte štúdio na preskúmanie|Pohlcujúce zobrazenie|Ukončiť pohlcujúce zobrazenie|Späť na mapu|Interaktívna ukážka (angličtina)',
    bg:'Изберете студио за разглеждане|Потапящ изглед|Изход от потапящия изглед|Назад към картата|Интерактивна демонстрация (английски)',
    uk:'Виберіть студію для дослідження|Імерсивний режим|Вийти з імерсивного режиму|Назад до карти|Інтерактивний зразок (англійська)',
    ro:'Alegeți un studio de explorat|Vizualizare imersivă|Ieșire din vizualizarea imersivă|Înapoi la hartă|Exemplu interactiv (engleză)',
    cs:'Vyberte studio k prozkoumání|Pohlcující zobrazení|Ukončit pohlcující zobrazení|Zpět na mapu|Interaktivní ukázka (angličtina)',
    ms:'Pilih studio untuk diterokai|Paparan imersif|Keluar daripada paparan imersif|Kembali ke peta|Contoh interaktif (bahasa Inggeris)',
    hu:'Válasszon felfedezendő stúdiót|Magával ragadó nézet|Kilépés a magával ragadó nézetből|Vissza a térképhez|Interaktív minta (angol)',
    pa:'ਪੜਚੋਲ ਕਰਨ ਲਈ ਸਟੂਡੀਓ ਚੁਣੋ|ਇਮਰਸਿਵ ਦ੍ਰਿਸ਼|ਇਮਰਸਿਵ ਦ੍ਰਿਸ਼ ਤੋਂ ਬਾਹਰ ਜਾਓ|ਨਕਸ਼ੇ ’ਤੇ ਵਾਪਸ|ਇੰਟਰਐਕਟਿਵ ਨਮੂਨਾ (ਅੰਗਰੇਜ਼ੀ)',
    or:'ଅନ୍ୱେଷଣ ପାଇଁ ଷ୍ଟୁଡିଓ ବାଛନ୍ତୁ|ଇମର୍ସିଭ୍ ଦୃଶ୍ୟ|ଇମର୍ସିଭ୍ ଦୃଶ୍ୟରୁ ବାହାରନ୍ତୁ|ମାନଚିତ୍ରକୁ ଫେରନ୍ତୁ|ଇଣ୍ଟରାକ୍ଟିଭ୍ ନମୁନା (ଇଂରାଜୀ)',
    as:'অন্বেষণ কৰিবলৈ ষ্টুডিঅ’ বাছক|নিমগ্ন দৃশ্য|নিমগ্ন দৃশ্যৰ পৰা ওলাই যাওক|মানচিত্ৰলৈ উভতি যাওক|ইন্টাৰেক্টিভ নমুনা (ইংৰাজী)',
    ne:'अन्वेषण गर्न स्टुडियो छान्नुहोस्|इमर्सिभ दृश्य|इमर्सिभ दृश्यबाट बाहिरिनुहोस्|नक्सामा फर्कनुहोस्|अन्तरक्रियात्मक नमुना (अङ्ग्रेजी)',
    si:'ගවේෂණය කිරීමට ස්ටුඩියෝවක් තෝරන්න|ගිලී යන දසුන|දසුනෙන් ඉවත් වන්න|සිතියමට ආපසු|අන්තර්ක්‍රියාකාරී නියැදිය (ඉංග්‍රීසි)',
    fil:'Pumili ng studio na tuklasin|Immersive na view|Lumabas sa immersive na view|Bumalik sa mapa|Interactive na halimbawa (Ingles)'
  };
  const configs=[
    ['Corporate eLearning','#e8bd79',['SCORM','xAPI','Storyline / Rise','LMS']],
    ['Instructional design','#c8a8ff',['ADDIE','Storyboards','Assessment','Learning strategy']],
    ['Software & SAP training','#80d7e9',['Guided practice','SAP Enable Now','Captivate','HTML5']],
    ['AI training videos','#ffa9cf',['Narration','Motion design','MP4','Subtitles']],
    ['Learning localisation','#86dcc3',['Translation','Voiceover','Subtitles','RTL']]
  ];
  let active=0, fallback=false, timer=null, frame=0;
  const immersive=()=>document.fullscreenElement===shell||fallback;
  function ui(){
    const lang=document.documentElement.lang||'en', row=(languages[lang]||languages.en).split('|');
    all('[data-nexus-ui]').forEach(el=>{
      const idx=el.id==='nexus-focus-label'&&immersive()?2:Number(el.dataset.nexusUi);
      el.textContent=row[idx]; el.lang=lang;el.dir='auto';
    });
    $('nexus-focus').setAttribute('aria-pressed',String(immersive()));
  }
  function stopMotion(){
    if(timer!==null){clearInterval(timer);timer=null}
    $('motion-play').textContent='Play storyboard';$('motion-play').setAttribute('aria-pressed','false');
  }
  function select(i,scroll=false){
    active=i; const config=configs[i];
    tabs.forEach((t,j)=>{t.setAttribute('aria-selected',String(j===i));t.tabIndex=j===i?0:-1;});
    panels.forEach((p,j)=>p.hidden=j!==i);
    if(i!==3)stopMotion();
    lab.setAttribute('aria-labelledby','station-'+i);
    lab.style.setProperty('--lab-accent',config[1]);
    $('lab-title').dataset.learningShort=i+3;
    $('lab-description').dataset.learningDetail=i+3;
    window.muvesaLearningLocalize?.(document.documentElement.lang||'en');
    $('lab-tools').replaceChildren(...config[2].map(t=>{const el=document.createElement('span');el.textContent=t;return el}));
    $('learning-email').href='mailto:rkawidsith@gmail.com?subject='+encodeURIComponent('MUVESA Learning – '+config[0]+' enquiry')+'&body='+encodeURIComponent('Hello MUVESA Learning,\n\nWe would like to discuss '+config[0]+'.\n\nCompany:\nLearner audience:\nTraining objective:\nTarget delivery date:\nLanguages and LMS:\nBudget:\n');
    $('learning-wa').href='https://wa.me/917353610007?text='+encodeURIComponent('Hello MUVESA Learning, I would like to discuss '+config[0]+'.');
    if(scroll)lab.scrollIntoView({behavior:reduce.matches?'auto':'smooth',block:'start'});
  }
  tabs.forEach((tab,i)=>{
    tab.addEventListener('click',()=>select(i,true));
    tab.addEventListener('keydown',e=>{
      let n=i, rtl=document.documentElement.dir==='rtl';
      if(e.key==='ArrowRight')n=(i+(rtl?4:1))%5;
      else if(e.key==='ArrowLeft')n=(i+(rtl?1:4))%5;
      else if(e.key==='Home')n=0;
      else if(e.key==='End')n=4;
      else return;
      e.preventDefault();select(n);tabs[n].focus();
    });
  });
  async function exitFocus(){
    if(document.fullscreenElement===shell){try{await document.exitFullscreen()}catch{}}
    fallback=false;shell.classList.remove('immersive-fallback');document.body.classList.remove('nexus-locked');ui();
  }
  $('nexus-focus').addEventListener('click',async()=>{
    if(immersive()){await exitFocus();return}
    try{if(!shell.requestFullscreen)throw Error('Unavailable');await shell.requestFullscreen()}
    catch{fallback=true;shell.classList.add('immersive-fallback');document.body.classList.add('nexus-locked')}
    ui();
  });
  document.addEventListener('fullscreenchange',ui);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&fallback)exitFocus()});
  all('[data-exit-focus]').forEach(a=>a.addEventListener('click',async e=>{
    if(!immersive())return;e.preventDefault();await exitFocus();const target=a.hash.slice(1)||'contact';location.hash=target;$(target)?.scrollIntoView({behavior:reduce.matches?'auto':'smooth'});
  }));
  document.addEventListener('muvesa:learning-language',ui);
  const methods=[
    ['Recognise and report a potential information security incident.','Choose the best response in a realistic workplace scenario.','Select the approved reporting action and explain why.'],
    ['Complete a purchase requisition with accurate required fields.','Follow a guided practice workflow with immediate feedback.','Submit a mock requisition meeting all validation rules.'],
    ['Resolve a customer concern through active listening and clear next steps.','Choose responses during a branching customer conversation.','Demonstrate empathy and select a valid resolution.']
  ];
  all('[data-method]').forEach((b,i)=>b.addEventListener('click',()=>{
    all('[data-method]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    ['method-objective','method-practice','method-evidence'].forEach((id,j)=>$(id).textContent=methods[i][j]);
  }));
  let sim=0;
  function drawSim(){
    const body=$('sim-body'), note=$('sim-feedback');
    $('sim-step').textContent=sim===3?'Complete':(sim+1)+' / 3';
    body.replaceChildren();
    const make=(tag,text,cls)=>{const n=document.createElement(tag);n.textContent=text;if(cls)n.className=cls;return n};
    const action=(label,fn)=>{const b=make('button',label,'btn primary');b.type='button';b.addEventListener('click',fn);return b};
    const advance=()=>{sim++;drawSim()};
    if(sim===0){
      $('sim-instruction').textContent='Open the training requisition to begin your guided workflow.';
      body.append(make('p','Requisition PR-1042 · Office supplies'),action('Open requisition',advance));
      note.textContent='No real system is connected.';
    }else if(sim===1){
      $('sim-instruction').textContent='The department needs 12 notebooks. Update the requested quantity.';
      const label=make('label','Requested quantity');const input=document.createElement('input');input.id='sim-quantity';input.type='number';input.min='1';input.value='1';label.htmlFor=input.id;
      body.append(label,input,action('Review request',()=>{if(Number(input.value)===12)advance();else{note.textContent='Try again: the requested quantity must be 12.';input.focus()}}));
      note.textContent='Training exercise: enter the requested quantity.';
    }else if(sim===2){
      $('sim-instruction').textContent='Review the item and quantity, then submit the practice request.';
      body.append(make('p','PR-1042 · Notebooks · Quantity: 12'),action('Submit practice request',advance));
      note.textContent='This action will not send anything to a real system.';
    }else{
      $('sim-instruction').textContent='Practice completed successfully.';
      body.append(make('h3','✓ Requisition submitted'),make('p','Training record only. You completed all three steps.'));
      note.textContent='Great work. No actual transaction was made.';
    }
  }
  $('sim-restart').addEventListener('click',()=>{sim=0;drawSim()});
  const frames=[['Check the request.','Pause and verify unexpected requests before sharing information.','✓'],['Protect the data.','Share sensitive information only with authorised recipients.','▣'],['Report suspicious activity.','Use your organisation’s approved incident-reporting channel.','!']];
  function showFrame(i){
    frame=i;const row=frames[i];$('motion-title').textContent=row[0];$('motion-caption').textContent=row[1];$('motion-symbol').textContent=row[2];$('motion-step').textContent=(i+1)+' / 3';
    $('motion-screen').dataset.frame=i;
    all('button[data-frame]').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
  }
  all('button[data-frame]').forEach((b,i)=>b.addEventListener('click',()=>{stopMotion();showFrame(i)}));
  $('motion-play').addEventListener('click',()=>{
    if(timer!==null){stopMotion();return}
    if(frame===2)showFrame(0);
    $('motion-play').textContent='Pause storyboard';$('motion-play').setAttribute('aria-pressed','true');
    timer=setInterval(()=>{if(frame===2)stopMotion();else showFrame(frame+1)},2400);
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMotion()});
  const translation={
    es:['Español','Antes de compartir un documento, confirma que la persona destinataria esté autorizada para recibirlo.'],
    hi:['हिन्दी','दस्तावेज़ साझा करने से पहले पुष्टि करें कि प्राप्तकर्ता उसे प्राप्त करने के लिए अधिकृत है।'],
    te:['తెలుగు','పత్రాన్ని పంచుకునే ముందు, స్వీకర్త దానిని స్వీకరించడానికి అధికారం కలిగి ఉన్నారని నిర్ధారించుకోండి.'],
    ar:['العربية','قبل مشاركة مستند، تأكد من أن المستلم مخوّل باستلامه.'],
    ja:['日本語','文書を共有する前に、受信者がその文書を受け取る権限を持っていることを確認してください。']
  };
  all('[data-demo-lang]').forEach(b=>b.addEventListener('click',()=>{
    const code=b.dataset.demoLang, row=translation[code];
    all('[data-demo-lang]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    $('translated-language').textContent=row[0];$('translated-language').lang=code;
    const p=$('translated-sample');p.textContent=row[1];p.lang=code;p.dir=code==='ar'?'rtl':'ltr';
  }));
  drawSim();select(0);ui();
})();
