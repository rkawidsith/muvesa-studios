(() => {
  const keys = [
    'Work','Studio','Services','Start a project','Website language','Selected work','Video language',
    'Find a film','No matching films. Try another filter.','Watch full ad','Close','360° Cinema',
    'Campaign Preview','Watch the showreel','Project brief','Your name','Business email','Brand / company',
    'Your project objectives','Budget (USD)','Published ads','Search ads','Industry','Language',
    'Market / country','Prepare email enquiry','Prepare WhatsApp enquiry'
  ];
  const rows = {
    bn:'কাজ|স্টুডিও|সেবা|প্রকল্প শুরু করুন|ওয়েবসাইটের ভাষা|নির্বাচিত কাজ|ভিডিওর ভাষা|ফিল্ম খুঁজুন|কোনো ফিল্ম মেলেনি। অন্য ফিল্টার ব্যবহার করুন।|সম্পূর্ণ বিজ্ঞাপন দেখুন|বন্ধ করুন|৩৬০° সিনেমা|প্রচারাভিযানের ঝলক|শোরিল দেখুন|প্রকল্পের বিবরণ|আপনার নাম|ব্যবসায়িক ইমেইল|ব্র্যান্ড / প্রতিষ্ঠান|প্রকল্পের লক্ষ্য|বাজেট (USD)|প্রকাশিত বিজ্ঞাপন|বিজ্ঞাপন খুঁজুন|শিল্পখাত|ভাষা|বাজার / দেশ|ইমেইল বার্তা তৈরি করুন|WhatsApp বার্তা তৈরি করুন',
    mr:'काम|स्टुडिओ|सेवा|प्रकल्प सुरू करा|वेबसाइटची भाषा|निवडक काम|व्हिडिओची भाषा|चित्रफीत शोधा|जुळणारी चित्रफीत नाही. दुसरा फिल्टर वापरा.|संपूर्ण जाहिरात पाहा|बंद करा|३६०° सिनेमा|मोहिमेची झलक|शोरील पाहा|प्रकल्पाचा आराखडा|तुमचे नाव|व्यावसायिक ईमेल|ब्रँड / कंपनी|प्रकल्पाची उद्दिष्टे|बजेट (USD)|प्रकाशित जाहिराती|जाहिराती शोधा|उद्योगक्षेत्र|भाषा|बाजारपेठ / देश|ईमेल चौकशी तयार करा|WhatsApp चौकशी तयार करा',
    gu:'કામ|સ્ટુડિયો|સેવાઓ|પ્રોજેક્ટ શરૂ કરો|વેબસાઇટની ભાષા|પસંદ કરેલાં કામ|વિડિયોની ભાષા|ફિલ્મ શોધો|મેળ ખાતી ફિલ્મ મળી નથી. બીજું ફિલ્ટર અજમાવો.|સંપૂર્ણ જાહેરાત જુઓ|બંધ કરો|૩૬૦° સિનેમા|ઝુંબેશની ઝલક|શોરીલ જુઓ|પ્રોજેક્ટની રૂપરેખા|તમારું નામ|વ્યવસાયિક ઈમેઇલ|બ્રાન્ડ / કંપની|પ્રોજેક્ટના હેતુઓ|બજેટ (USD)|પ્રકાશિત જાહેરાતો|જાહેરાતો શોધો|ઉદ્યોગક્ષેત્ર|ભાષા|બજાર / દેશ|ઈમેઇલ દ્વારા પૂછપરછ તૈયાર કરો|WhatsApp દ્વારા પૂછપરછ તૈયાર કરો',
    ur:'کام|اسٹوڈیو|خدمات|پروجیکٹ شروع کریں|ویب سائٹ کی زبان|منتخب کام|ویڈیو کی زبان|فلم تلاش کریں|کوئی فلم نہیں ملی۔ دوسرا فلٹر آزمائیں۔|پورا اشتہار دیکھیں|بند کریں|۳۶۰° سنیما|مہم کی جھلک|شوریل دیکھیں|پروجیکٹ کا خلاصہ|آپ کا نام|کاروباری ای میل|برانڈ / کمپنی|پروجیکٹ کے مقاصد|بجٹ (USD)|شائع شدہ اشتہارات|اشتہارات تلاش کریں|شعبہ|زبان|مارکیٹ / ملک|ای میل میں استفسار تیار کریں|WhatsApp پر استفسار تیار کریں',
    de:'Arbeiten|Studio|Leistungen|Projekt starten|Website-Sprache|Ausgewählte Arbeiten|Videosprache|Film suchen|Keine passenden Filme. Wählen Sie einen anderen Filter.|Ganzen Werbefilm ansehen|Schließen|360°-Kino|Kampagnenvorschau|Showreel ansehen|Projektbriefing|Ihr Name|Geschäftliche E-Mail-Adresse|Marke / Unternehmen|Ihre Projektziele|Budget (USD)|Veröffentlichte Werbefilme|Werbefilme suchen|Branche|Sprache|Markt / Land|E-Mail-Anfrage vorbereiten|WhatsApp-Anfrage vorbereiten',
    ja:'作品|スタジオ|サービス|プロジェクトの相談|サイトの言語|主な制作実績|動画の言語|作品を検索|該当する作品がありません。絞り込み条件を変更してください。|広告映像を全編見る|閉じる|360°シネマ|キャンペーンプレビュー|ショーリールを見る|プロジェクト概要|お名前|業務用メールアドレス|ブランド／企業名|プロジェクトの目的|予算（米ドル）|公開済みの広告映像|広告映像を検索|業種|言語|市場／国|メールでの問い合わせを作成|WhatsAppでの問い合わせを作成',
    ko:'작품|스튜디오|서비스|프로젝트 시작하기|웹사이트 언어|주요 작품|영상 언어|영상 찾기|일치하는 영상이 없습니다. 다른 필터를 사용해 보세요.|광고 전체 보기|닫기|360° 시네마|캠페인 미리보기|쇼릴 보기|프로젝트 개요|이름|업무용 이메일|브랜드 / 회사|프로젝트 목표|예산(미국 달러)|공개된 광고|광고 검색|업종|언어|시장 / 국가|이메일 문의 작성|WhatsApp 문의 작성',
    'zh-Hans':'作品|工作室|服务|开始项目|网站语言|精选作品|视频语言|查找影片|没有符合条件的影片。请更换筛选条件。|观看完整广告|关闭|360° 影院|广告企划预览|观看作品集锦|项目简报|您的姓名|工作邮箱|品牌／公司|项目目标|预算（美元）|已发布广告|搜索广告|行业|语言|市场／国家|准备邮件咨询|准备 WhatsApp 咨询',
    th:'ผลงาน|สตูดิโอ|บริการ|เริ่มโปรเจกต์|ภาษาของเว็บไซต์|ผลงานคัดสรร|ภาษาของวิดีโอ|ค้นหาภาพยนตร์|ไม่พบภาพยนตร์ที่ตรงกัน ลองใช้ตัวกรองอื่น|ชมโฆษณาฉบับเต็ม|ปิด|โรงภาพยนตร์ 360°|ตัวอย่างแคมเปญ|ชมโชว์รีล|บรีฟโปรเจกต์|ชื่อของคุณ|อีเมลธุรกิจ|แบรนด์ / บริษัท|เป้าหมายของโปรเจกต์|งบประมาณ (ดอลลาร์สหรัฐ)|โฆษณาที่เผยแพร่แล้ว|ค้นหาโฆษณา|อุตสาหกรรม|ภาษา|ตลาด / ประเทศ|เตรียมข้อความสอบถามทางอีเมล|เตรียมข้อความสอบถามทาง WhatsApp',
    id:'Karya|Studio|Layanan|Mulai proyek|Bahasa situs web|Karya pilihan|Bahasa video|Cari film|Tidak ada film yang cocok. Coba filter lain.|Tonton iklan lengkap|Tutup|Sinema 360°|Pratinjau kampanye|Tonton showreel|Ringkasan proyek|Nama Anda|Email bisnis|Merek / perusahaan|Tujuan proyek Anda|Anggaran (USD)|Iklan yang dipublikasikan|Cari iklan|Industri|Bahasa|Pasar / negara|Siapkan pertanyaan via email|Siapkan pertanyaan via WhatsApp',
    nl:'Werk|Studio|Diensten|Start een project|Websitetaal|Geselecteerd werk|Videotaal|Zoek een film|Geen passende films. Probeer een ander filter.|Bekijk de volledige reclamefilm|Sluiten|360°-bioscoop|Campagnevoorvertoning|Bekijk de showreel|Projectbriefing|Uw naam|Zakelijk e-mailadres|Merk / bedrijf|Uw projectdoelen|Budget (USD)|Gepubliceerde reclamefilms|Zoek reclamefilms|Sector|Taal|Markt / land|E-mailaanvraag voorbereiden|WhatsApp-aanvraag voorbereiden',
    pl:'Portfolio|Studio|Usługi|Rozpocznij projekt|Język strony|Wybrane realizacje|Język filmu|Znajdź film|Brak pasujących filmów. Zmień filtr.|Obejrzyj pełną reklamę|Zamknij|Kino 360°|Podgląd kampanii|Obejrzyj showreel|Brief projektu|Imię i nazwisko|Służbowy adres e-mail|Marka / firma|Cele projektu|Budżet (USD)|Opublikowane reklamy|Szukaj reklam|Branża|Język|Rynek / kraj|Przygotuj zapytanie e-mail|Przygotuj zapytanie w WhatsApp',
    ru:'Работы|Студия|Услуги|Начать проект|Язык сайта|Избранные работы|Язык видео|Найти фильм|Подходящих фильмов нет. Попробуйте другой фильтр.|Смотреть рекламу целиком|Закрыть|Кинотеатр 360°|Предпросмотр кампании|Смотреть шоурил|Бриф проекта|Ваше имя|Рабочая почта|Бренд / компания|Цели проекта|Бюджет (USD)|Опубликованная реклама|Поиск рекламы|Отрасль|Язык|Рынок / страна|Подготовить запрос по почте|Подготовить запрос в WhatsApp',
    uk:'Роботи|Студія|Послуги|Розпочати проєкт|Мова сайту|Вибрані роботи|Мова відео|Знайти фільм|Відповідних фільмів немає. Спробуйте інший фільтр.|Дивитися рекламу повністю|Закрити|Кінотеатр 360°|Попередній перегляд кампанії|Дивитися шоуріл|Бриф проєкту|Ваше ім’я|Робоча електронна пошта|Бренд / компанія|Цілі проєкту|Бюджет (USD)|Опублікована реклама|Пошук реклами|Галузь|Мова|Ринок / країна|Підготувати запит електронною поштою|Підготувати запит у WhatsApp',
    tr:'Çalışmalar|Stüdyo|Hizmetler|Proje başlat|Site dili|Seçili çalışmalar|Video dili|Film ara|Eşleşen film yok. Başka bir filtre deneyin.|Reklamın tamamını izle|Kapat|360° sinema|Kampanya ön izlemesi|Tanıtım videosunu izle|Proje özeti|Adınız|İş e-posta adresiniz|Marka / şirket|Proje hedefleriniz|Bütçe (USD)|Yayımlanan reklamlar|Reklam ara|Sektör|Dil|Pazar / ülke|E-posta talebi hazırla|WhatsApp talebi hazırla',
    fa:'نمونه‌کارها|استودیو|خدمات|شروع پروژه|زبان وب‌سایت|نمونه‌کارهای منتخب|زبان ویدئو|جست‌وجوی فیلم|فیلمی پیدا نشد. فیلتر دیگری را امتحان کنید.|تماشای نسخهٔ کامل آگهی|بستن|سینمای ۳۶۰ درجه|پیش‌نمایش کمپین|تماشای گزیدهٔ آثار|شرح پروژه|نام شما|ایمیل کاری|برند / شرکت|اهداف پروژه|بودجه (دلار آمریکا)|آگهی‌های منتشرشده|جست‌وجوی آگهی‌ها|صنعت|زبان|بازار / کشور|آماده‌سازی درخواست ایمیلی|آماده‌سازی درخواست در واتس‌اپ',
    he:'עבודות|סטודיו|שירותים|התחלת פרויקט|שפת האתר|עבודות נבחרות|שפת הסרטון|חיפוש סרט|לא נמצאו סרטים מתאימים. נסו מסנן אחר.|צפייה בפרסומת המלאה|סגירה|קולנוע 360°|תצוגה מקדימה של הקמפיין|צפייה בסרטון העבודות|תקציר פרויקט|השם שלך|דוא״ל עסקי|מותג / חברה|מטרות הפרויקט|תקציב (USD)|פרסומות שפורסמו|חיפוש פרסומות|ענף|שפה|שוק / מדינה|הכנת פנייה בדוא״ל|הכנת פנייה ב-WhatsApp',
    vi:'Tác phẩm|Studio|Dịch vụ|Bắt đầu dự án|Ngôn ngữ trang web|Tác phẩm tiêu biểu|Ngôn ngữ video|Tìm phim|Không có phim phù hợp. Hãy thử bộ lọc khác.|Xem toàn bộ quảng cáo|Đóng|Rạp chiếu phim 360°|Xem trước chiến dịch|Xem video tổng hợp|Bản mô tả dự án|Tên của bạn|Email công việc|Thương hiệu / công ty|Mục tiêu dự án|Ngân sách (USD)|Quảng cáo đã phát hành|Tìm quảng cáo|Ngành|Ngôn ngữ|Thị trường / quốc gia|Soạn email yêu cầu tư vấn|Soạn tin nhắn WhatsApp',
    el:'Έργα|Στούντιο|Υπηρεσίες|Έναρξη έργου|Γλώσσα ιστοτόπου|Επιλεγμένα έργα|Γλώσσα βίντεο|Αναζήτηση ταινίας|Δεν βρέθηκαν ταινίες. Δοκιμάστε άλλο φίλτρο.|Δείτε ολόκληρη τη διαφήμιση|Κλείσιμο|Κινηματογράφος 360°|Προεπισκόπηση καμπάνιας|Δείτε το showreel|Σύνοψη έργου|Το όνομά σας|Επαγγελματικό email|Επωνυμία / εταιρεία|Στόχοι του έργου σας|Προϋπολογισμός (USD)|Δημοσιευμένες διαφημίσεις|Αναζήτηση διαφημίσεων|Κλάδος|Γλώσσα|Αγορά / χώρα|Προετοιμασία μηνύματος email|Προετοιμασία μηνύματος WhatsApp',
    sv:'Arbeten|Studio|Tjänster|Starta ett projekt|Webbplatsens språk|Utvalda arbeten|Videospråk|Hitta en film|Inga filmer matchar. Prova ett annat filter.|Se hela reklamfilmen|Stäng|360°-bio|Förhandsvisning av kampanjen|Se vår showreel|Projektbrief|Ditt namn|E-postadress till jobbet|Varumärke / företag|Dina projektmål|Budget (USD)|Publicerade reklamfilmer|Sök reklamfilmer|Bransch|Språk|Marknad / land|Förbered en e-postförfrågan|Förbered en WhatsApp-förfrågan'
  };
  const entries = Object.entries(rows);
  const dictionaries = Object.fromEntries(entries.map(([code, text]) => [
    code, Object.fromEntries(text.split('|').map((value, i) => [keys[i], value]))
  ]));
  const rtl = new Set(['ar','ur','fa','he']);
  const name = code => new Intl.DisplayNames([code], {type:'language'}).of(code);
  const addOptions = menu => {
    for (const [code] of entries) {
      if ([...menu.options].some(option => option.value === code)) continue;
      const option = new Option(name(code), code);
      option.lang = code;
      option.dir = rtl.has(code) ? 'rtl' : 'auto';
      menu.add(option);
    }
  };
  const extendCopy = (base, code) => base.map(text => dictionaries[code]?.[text] ?? text);
  const stored = () => {
    try { return localStorage.getItem('muvesa-interface-language'); } catch { return null; }
  };
  window.muvesaLocales = {dictionaries, rtl, name, addOptions, extendCopy, stored};
})();
