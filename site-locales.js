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
    sv:'Arbeten|Studio|Tjänster|Starta ett projekt|Webbplatsens språk|Utvalda arbeten|Videospråk|Hitta en film|Inga filmer matchar. Prova ett annat filter.|Se hela reklamfilmen|Stäng|360°-bio|Förhandsvisning av kampanjen|Se vår showreel|Projektbrief|Ditt namn|E-postadress till jobbet|Varumärke / företag|Dina projektmål|Budget (USD)|Publicerade reklamfilmer|Sök reklamfilmer|Bransch|Språk|Marknad / land|Förbered en e-postförfrågan|Förbered en WhatsApp-förfrågan',
    pa:'ਕੰਮ|ਸਟੂਡੀਓ|ਸੇਵਾਵਾਂ|ਪ੍ਰੋਜੈਕਟ ਸ਼ੁਰੂ ਕਰੋ|ਵੈੱਬਸਾਈਟ ਦੀ ਭਾਸ਼ਾ|ਚੁਣੇ ਹੋਏ ਕੰਮ|ਵੀਡੀਓ ਦੀ ਭਾਸ਼ਾ|ਫ਼ਿਲਮ ਲੱਭੋ|ਕੋਈ ਮੇਲ ਖਾਂਦੀ ਫ਼ਿਲਮ ਨਹੀਂ ਮਿਲੀ। ਹੋਰ ਫ਼ਿਲਟਰ ਅਜ਼ਮਾਓ।|ਪੂਰਾ ਇਸ਼ਤਿਹਾਰ ਦੇਖੋ|ਬੰਦ ਕਰੋ|੩੬੦° ਸਿਨੇਮਾ|ਮੁਹਿੰਮ ਦੀ ਝਲਕ|ਸ਼ੋਰੀਲ ਦੇਖੋ|ਪ੍ਰੋਜੈਕਟ ਦਾ ਸੰਖੇਪ|ਤੁਹਾਡਾ ਨਾਂ|ਕਾਰੋਬਾਰੀ ਈਮੇਲ|ਬ੍ਰਾਂਡ / ਕੰਪਨੀ|ਪ੍ਰੋਜੈਕਟ ਦੇ ਟੀਚੇ|ਬਜਟ (USD)|ਪ੍ਰਕਾਸ਼ਿਤ ਇਸ਼ਤਿਹਾਰ|ਇਸ਼ਤਿਹਾਰ ਲੱਭੋ|ਉਦਯੋਗ ਖੇਤਰ|ਭਾਸ਼ਾ|ਬਾਜ਼ਾਰ / ਦੇਸ਼|ਈਮੇਲ ਰਾਹੀਂ ਪੁੱਛਗਿੱਛ ਤਿਆਰ ਕਰੋ|WhatsApp ਪੁੱਛਗਿੱਛ ਤਿਆਰ ਕਰੋ',
    or:'କାର୍ଯ୍ୟ|ଷ୍ଟୁଡିଓ|ସେବା|ଏକ ପ୍ରକଳ୍ପ ଆରମ୍ଭ କରନ୍ତୁ|ୱେବସାଇଟ୍‌ର ଭାଷା|ନିର୍ବାଚିତ କାର୍ଯ୍ୟ|ଭିଡିଓର ଭାଷା|ଚଳଚ୍ଚିତ୍ର ଖୋଜନ୍ତୁ|ମେଳ ଖାଉଥିବା ଚଳଚ୍ଚିତ୍ର ମିଳିଲା ନାହିଁ। ଅନ୍ୟ ଫିଲ୍ଟର ବ୍ୟବହାର କରନ୍ତୁ।|ପୂରା ବିଜ୍ଞାପନ ଦେଖନ୍ତୁ|ବନ୍ଦ କରନ୍ତୁ|୩୬୦° ସିନେମା|ଅଭିଯାନର ଝଲକ|ଶୋରିଲ୍ ଦେଖନ୍ତୁ|ପ୍ରକଳ୍ପର ସଂକ୍ଷିପ୍ତ ବିବରଣୀ|ଆପଣଙ୍କ ନାମ|ବ୍ୟବସାୟିକ ଇମେଲ୍|ବ୍ରାଣ୍ଡ / କମ୍ପାନୀ|ପ୍ରକଳ୍ପର ଉଦ୍ଦେଶ୍ୟ|ବଜେଟ୍ (USD)|ପ୍ରକାଶିତ ବିଜ୍ଞାପନ|ବିଜ୍ଞାପନ ଖୋଜନ୍ତୁ|ଶିଳ୍ପକ୍ଷେତ୍ର|ଭାଷା|ବଜାର / ଦେଶ|ଇମେଲ୍ ଯୋଗେ ପଚାରିବା ପାଇଁ ବାର୍ତ୍ତା ପ୍ରସ୍ତୁତ କରନ୍ତୁ|WhatsApp ବାର୍ତ୍ତା ପ୍ରସ୍ତୁତ କରନ୍ତୁ',
    as:'কাম|ষ্টুডিঅ’|সেৱা|প্ৰকল্প আৰম্ভ কৰক|ৱেবছাইটৰ ভাষা|নিৰ্বাচিত কাম|ভিডিঅ’ৰ ভাষা|চলচ্চিত্ৰ বিচাৰক|মিল থকা চলচ্চিত্ৰ পোৱা নগ’ল। আন এটা ফিল্টাৰ ব্যৱহাৰ কৰক।|সম্পূৰ্ণ বিজ্ঞাপন চাওক|বন্ধ কৰক|৩৬০° চিনেমা|প্ৰচাৰ অভিযানৰ আভাস|শ্ব’ৰীল চাওক|প্ৰকল্পৰ সাৰাংশ|আপোনাৰ নাম|ব্যৱসায়িক ইমেইল|ব্ৰেণ্ড / কোম্পানী|প্ৰকল্পৰ উদ্দেশ্য|বাজেট (USD)|প্ৰকাশিত বিজ্ঞাপন|বিজ্ঞাপন বিচাৰক|উদ্যোগৰ ক্ষেত্ৰ|ভাষা|বজাৰ / দেশ|ইমেইলত অনুসন্ধানৰ বাৰ্তা সাজু কৰক|WhatsApp বাৰ্তা সাজু কৰক',
    ne:'काम|स्टुडियो|सेवाहरू|परियोजना सुरु गर्नुहोस्|वेबसाइटको भाषा|छानिएका कामहरू|भिडियोको भाषा|चलचित्र खोज्नुहोस्|मिल्दो चलचित्र भेटिएन। अर्को फिल्टर प्रयोग गर्नुहोस्।|पूरा विज्ञापन हेर्नुहोस्|बन्द गर्नुहोस्|३६०° सिनेमा|अभियानको झलक|शोरिल हेर्नुहोस्|परियोजनाको संक्षिप्त विवरण|तपाईंको नाम|व्यावसायिक इमेल|ब्रान्ड / कम्पनी|परियोजनाका उद्देश्यहरू|बजेट (USD)|प्रकाशित विज्ञापनहरू|विज्ञापन खोज्नुहोस्|उद्योग क्षेत्र|भाषा|बजार / देश|इमेलमार्फत सोधपुछ तयार गर्नुहोस्|WhatsApp सोधपुछ तयार गर्नुहोस्',
    si:'නිර්මාණ|ස්ටුඩියෝව|සේවා|ව්‍යාපෘතියක් අරඹන්න|වෙබ් අඩවියේ භාෂාව|තෝරාගත් නිර්මාණ|වීඩියෝවේ භාෂාව|චිත්‍රපටයක් සොයන්න|ගැළපෙන චිත්‍රපට හමු නොවීය. වෙනත් පෙරහනක් යොදන්න.|සම්පූර්ණ දැන්වීම බලන්න|වසන්න|360° සිනමාව|ප්‍රචාරණ වැඩසටහනේ පෙරදසුන|නිර්මාණ එකතුව බලන්න|ව්‍යාපෘති සාරාංශය|ඔබේ නම|ව්‍යාපාරික විද්‍යුත් තැපෑල|වෙළඳ නාමය / සමාගම|ව්‍යාපෘතියේ අරමුණු|අයවැය (USD)|පළ කළ දැන්වීම්|දැන්වීම් සොයන්න|කර්මාන්ත ක්ෂේත්‍රය|භාෂාව|වෙළඳපොළ / රට|විද්‍යුත් තැපැල් විමසීමක් සකසන්න|WhatsApp විමසීමක් සකසන්න',
    ms:'Karya|Studio|Perkhidmatan|Mulakan projek|Bahasa laman web|Karya pilihan|Bahasa video|Cari filem|Tiada filem yang sepadan. Cuba penapis lain.|Tonton iklan penuh|Tutup|Pawagam 360°|Pratonton kempen|Tonton video sorotan|Ringkasan projek|Nama anda|E-mel perniagaan|Jenama / syarikat|Objektif projek anda|Bajet (USD)|Iklan yang diterbitkan|Cari iklan|Industri|Bahasa|Pasaran / negara|Sediakan pertanyaan melalui e-mel|Sediakan pertanyaan melalui WhatsApp',
    fil:'Mga gawa|Studio|Mga serbisyo|Magsimula ng proyekto|Wika ng website|Mga piling gawa|Wika ng video|Maghanap ng pelikula|Walang tugmang pelikula. Sumubok ng ibang filter.|Panoorin ang buong ad|Isara|360° na sinehan|Paunang tingin sa kampanya|Panoorin ang showreel|Buod ng proyekto|Pangalan mo|Email sa trabaho|Brand / kumpanya|Mga layunin ng proyekto|Badyet (USD)|Mga inilathalang ad|Maghanap ng ad|Industriya|Wika|Merkado / bansa|Ihanda ang tanong sa email|Ihanda ang tanong sa WhatsApp',
    ro:'Portofoliu|Studio|Servicii|Începe un proiect|Limba site-ului|Lucrări selectate|Limba videoclipului|Caută un film|Nu există filme care să corespundă. Încearcă alt filtru.|Vezi spotul integral|Închide|Cinema la 360°|Previzualizarea campaniei|Vezi showreelul|Rezumatul proiectului|Numele tău|E-mail profesional|Marcă / companie|Obiectivele proiectului|Buget (USD)|Reclame publicate|Caută reclame|Industrie|Limbă|Piață / țară|Pregătește solicitarea prin e-mail|Pregătește solicitarea pe WhatsApp',
    cs:'Tvorba|Studio|Služby|Začít projekt|Jazyk webu|Vybrané práce|Jazyk videa|Najít film|Žádné odpovídající filmy. Zkuste jiný filtr.|Přehrát celý reklamní spot|Zavřít|Kino 360°|Náhled kampaně|Přehrát ukázku tvorby|Zadání projektu|Vaše jméno|Pracovní e-mail|Značka / firma|Cíle projektu|Rozpočet (USD)|Zveřejněné reklamy|Hledat reklamy|Obor|Jazyk|Trh / země|Připravit poptávku e-mailem|Připravit poptávku přes WhatsApp',
    hu:'Munkáink|Stúdió|Szolgáltatások|Projekt indítása|A webhely nyelve|Válogatott munkák|A videó nyelve|Film keresése|Nincs megfelelő film. Próbáljon ki másik szűrőt.|A teljes reklám megtekintése|Bezárás|360°-os mozi|Kampányelőnézet|A bemutatófilm megtekintése|Projektösszefoglaló|Az Ön neve|Munkahelyi e-mail-cím|Márka / cég|A projekt céljai|Költségkeret (USD)|Közzétett reklámok|Reklámok keresése|Ágazat|Nyelv|Piac / ország|E-mailes megkeresés előkészítése|WhatsApp-megkeresés előkészítése',
    da:'Portfolio|Studio|Ydelser|Start et projekt|Webstedets sprog|Udvalgte projekter|Videoens sprog|Find en film|Ingen film matcher. Prøv et andet filter.|Se hele reklamefilmen|Luk|360°-biograf|Forhåndsvisning af kampagnen|Se vores showreel|Projektbeskrivelse|Dit navn|Arbejdsmail|Brand / virksomhed|Mål for projektet|Budget (USD)|Udgivne reklamefilm|Søg efter reklamefilm|Branche|Sprog|Marked / land|Klargør en forespørgsel via e-mail|Klargør en forespørgsel via WhatsApp',
    nb:'Portefølje|Studio|Tjenester|Start et prosjekt|Nettstedets språk|Utvalgte prosjekter|Videoens språk|Finn en film|Ingen filmer samsvarer med søket. Prøv et annet filter.|Se hele reklamefilmen|Lukk|360°-kino|Forhåndsvisning av kampanjen|Se vår showreel|Prosjektbeskrivelse|Ditt navn|E-postadresse på jobb|Merkevare / bedrift|Mål for prosjektet|Budsjett (USD)|Publiserte reklamefilmer|Søk etter reklamefilmer|Bransje|Språk|Marked / land|Klargjør en forespørsel på e-post|Klargjør en forespørsel på WhatsApp',
    fi:'Portfolio|Studio|Palvelut|Aloita projekti|Sivuston kieli|Valikoituja töitä|Videon kieli|Etsi video|Hakuehtoja vastaavia videoita ei löytynyt. Kokeile toista suodatinta.|Katso koko mainos|Sulje|360°-elokuvateatteri|Kampanjan esikatselu|Katso koostevideo|Projektin kuvaus|Nimesi|Työsähköpostiosoite|Brändi / yritys|Projektin tavoitteet|Budjetti (USD)|Julkaistut mainokset|Etsi mainoksia|Toimiala|Kieli|Markkina / maa|Valmistele sähköpostiviesti|Valmistele WhatsApp-viesti',
    sk:'Portfólio|Štúdio|Služby|Začať projekt|Jazyk webu|Vybrané práce|Jazyk videa|Nájsť film|Nenašli sa žiadne zodpovedajúce filmy. Skúste iný filter.|Pozrieť si celý reklamný spot|Zavrieť|Kino 360°|Ukážka kampane|Pozrieť si zostrih našej tvorby|Zadanie projektu|Vaše meno|Pracovný e-mail|Značka / firma|Ciele projektu|Rozpočet (USD)|Zverejnené reklamy|Hľadať reklamy|Odvetvie|Jazyk|Trh / krajina|Pripraviť dopyt e-mailom|Pripraviť dopyt cez WhatsApp',
    bg:'Портфолио|Студио|Услуги|Започнете проект|Език на сайта|Избрани проекти|Език на видеото|Намерете филм|Няма съвпадащи филми. Опитайте с друг филтър.|Гледайте цялата реклама|Затворете|360° кино|Преглед на кампанията|Гледайте подбор от нашите проекти|Описание на проекта|Вашето име|Служебен имейл|Марка / компания|Цели на проекта|Бюджет (USD)|Публикувани реклами|Търсене на реклами|Сектор|Език|Пазар / държава|Подгответе запитване по имейл|Подгответе запитване в WhatsApp'
  };
  const entries = Object.entries(rows);
  const dictionaries = Object.fromEntries(entries.map(([code, text]) => [
    code, Object.fromEntries(text.split('|').map((value, i) => [keys[i], value]))
  ]));
  const supplemental = {
  "da": {
    "Experiences": "Oplevelser",
    "Country": "Land",
    "All countries": "Alle lande",
    "All languages": "Alle sprog",
    "Languages": "Sprog",
    "More languages…": "Flere sprog…",
    "Enter the 360° cinema": "Gå ind i 360°-biografen",
    "Find a campaign style": "Find en kampagnestil",
    "← 360° cinema": "← 360°-biograf",
    "Portfolio": "Portfolio",
    "← Website portfolio": "← Hjemmesidens portfolio",
    "Campaign, industry, or language": "Kampagne, branche eller sprog",
    "All industries": "Alle brancher",
    "No matching ads. Try another search or filter.": "Ingen reklamer matcher. Prøv en anden søgning eller et andet filter.",
    "Save this look": "Gem dette udtryk",
    "Create a campaign like this": "Lav en kampagne som denne",
    "Open campaign ↗": "Åbn kampagnen ↗",
    "Watch on YouTube ↗": "Se på YouTube ↗",
    "Explore the Director’s Cut ↗": "Udforsk instruktørens version ↗",
    "Campaign scenes": "Kampagnescener",
    "Campaign feeling": "Kampagnens stemning",
    "Create a sense of escape": "Giv publikum følelsen af at komme væk",
    "Build desire": "Skab begær",
    "Make a launch feel bold": "Giv lanceringen gennemslagskraft",
    "Choose what you want your audience to feel. Explore a scene and save the direction for your campaign.": "Vælg, hvad publikum skal føle. Udforsk en scene, og gem retningen for din kampagne.",
    "Full-length commercials and their published editions. Each link opens the corresponding video on YouTube.": "Hele reklamefilm og deres udgivne versioner. Hvert link åbner den tilhørende video på YouTube.",
    "Studio music": "Studiemusik",
    "♪ Play music": "♪ Afspil musik",
    "♪ Pause music": "♪ Sæt musikken på pause",
    "♪ Retry music": "♪ Prøv at afspille igen",
    "Original": "Original",
    "Dubbed": "Dubbet",
    "Subtitled": "Med undertekster",
    "Subtitles": "Undertekster",
    "Frame": "Billede",
    "Director’s note": "Instruktørens note",
    "Film and saved moments will carry into your enquiry.": "Filmen og gemte øjeblikke føjes til din forespørgsel.",
    "Skincare": "Hudpleje",
    "Hospitality": "Hotel og turisme",
    "Watches": "Ure",
    "Automotive": "Bilbranchen",
    "Fragrance": "Parfume",
    "Jewellery": "Smykker",
    "Real estate": "Ejendomme",
    "Published editions: {count}": "Udgivne versioner: {count}",
    "Saved to your project references.": "Gemt i dine projektreferencer.",
    "Browser storage is unavailable. You can still open the campaign from this page.": "Browserens lager er utilgængeligt. Du kan stadig åbne kampagnen fra denne side."
  },
  "nb": {
    "Experiences": "Opplevelser",
    "Country": "Land",
    "All countries": "Alle land",
    "All languages": "Alle språk",
    "Languages": "Språk",
    "More languages…": "Flere språk…",
    "Enter the 360° cinema": "Gå inn i 360°-kinoen",
    "Find a campaign style": "Finn en kampanjestil",
    "← 360° cinema": "← 360°-kino",
    "Portfolio": "Portefølje",
    "← Website portfolio": "← Nettstedets portefølje",
    "Campaign, industry, or language": "Kampanje, bransje eller språk",
    "All industries": "Alle bransjer",
    "No matching ads. Try another search or filter.": "Ingen reklamer samsvarer med søket. Prøv et annet søk eller filter.",
    "Save this look": "Lagre dette uttrykket",
    "Create a campaign like this": "Lag en kampanje som denne",
    "Open campaign ↗": "Åpne kampanjen ↗",
    "Watch on YouTube ↗": "Se på YouTube ↗",
    "Explore the Director’s Cut ↗": "Utforsk regissørens versjon ↗",
    "Campaign scenes": "Kampanjescener",
    "Campaign feeling": "Kampanjens stemning",
    "Create a sense of escape": "Gi publikum følelsen av å komme seg bort",
    "Build desire": "Vekk lyst",
    "Make a launch feel bold": "Gi lanseringen gjennomslagskraft",
    "Choose what you want your audience to feel. Explore a scene and save the direction for your campaign.": "Velg hva du vil at publikum skal føle. Utforsk en scene og lagre retningen for kampanjen din.",
    "Full-length commercials and their published editions. Each link opens the corresponding video on YouTube.": "Hele reklamefilmer og publiserte versjoner. Hver lenke åpner den tilhørende videoen på YouTube.",
    "Studio music": "Studiomusikk",
    "♪ Play music": "♪ Spill av musikk",
    "♪ Pause music": "♪ Sett musikken på pause",
    "♪ Retry music": "♪ Prøv å spille av igjen",
    "Original": "Original",
    "Dubbed": "Dubbet",
    "Subtitled": "Med undertekster",
    "Subtitles": "Undertekster",
    "Frame": "Bilde",
    "Director’s note": "Regissørens kommentar",
    "Film and saved moments will carry into your enquiry.": "Filmen og lagrede øyeblikk følger med i forespørselen din.",
    "Skincare": "Hudpleie",
    "Hospitality": "Hotell og reiseliv",
    "Watches": "Klokker",
    "Automotive": "Bilbransjen",
    "Fragrance": "Parfyme",
    "Jewellery": "Smykker",
    "Real estate": "Eiendom",
    "Published editions: {count}": "Publiserte versjoner: {count}",
    "Saved to your project references.": "Lagret i prosjektreferansene dine.",
    "Browser storage is unavailable. You can still open the campaign from this page.": "Nettleserens lagring er utilgjengelig. Du kan fortsatt åpne kampanjen fra denne siden."
  },
  "fi": {
    "Experiences": "Elämykset",
    "Country": "Maa",
    "All countries": "Kaikki maat",
    "All languages": "Kaikki kielet",
    "Languages": "Kielet",
    "More languages…": "Lisää kieliä…",
    "Enter the 360° cinema": "Siirry 360°-elokuvateatteriin",
    "Find a campaign style": "Valitse kampanjan tyyli",
    "← 360° cinema": "← 360°-elokuvateatteri",
    "Portfolio": "Portfolio",
    "← Website portfolio": "← Sivuston portfolio",
    "Campaign, industry, or language": "Kampanja, toimiala tai kieli",
    "All industries": "Kaikki toimialat",
    "No matching ads. Try another search or filter.": "Hakua vastaavia mainoksia ei löytynyt. Kokeile toista hakua tai suodatinta.",
    "Save this look": "Tallenna tämä tyyli",
    "Create a campaign like this": "Luo tällainen kampanja",
    "Open campaign ↗": "Avaa kampanja ↗",
    "Watch on YouTube ↗": "Katso YouTubessa ↗",
    "Explore the Director’s Cut ↗": "Tutustu ohjaajan versioon ↗",
    "Campaign scenes": "Kampanjan kohtaukset",
    "Campaign feeling": "Kampanjan tunnelma",
    "Create a sense of escape": "Luo irtioton tunnelma",
    "Build desire": "Herätä halu",
    "Make a launch feel bold": "Tee lanseerauksesta rohkea",
    "Choose what you want your audience to feel. Explore a scene and save the direction for your campaign.": "Valitse tunne, jonka haluat herättää yleisössä. Tutustu kohtaukseen ja tallenna kampanjasi suunta.",
    "Full-length commercials and their published editions. Each link opens the corresponding video on YouTube.": "Täyspitkät mainoselokuvat ja niiden julkaistut versiot. Jokainen linkki avaa vastaavan videon YouTubessa.",
    "Studio music": "Studiomusiikki",
    "♪ Play music": "♪ Toista musiikki",
    "♪ Pause music": "♪ Keskeytä musiikki",
    "♪ Retry music": "♪ Yritä musiikin toistoa uudelleen",
    "Original": "Alkuperäinen",
    "Dubbed": "Dubattu",
    "Subtitled": "Tekstitetty",
    "Subtitles": "Tekstitykset",
    "Frame": "Kuva",
    "Director’s note": "Ohjaajan kommentti",
    "Film and saved moments will carry into your enquiry.": "Elokuva ja tallennetut hetket liitetään yhteydenottopyyntöösi.",
    "Skincare": "Ihonhoito",
    "Hospitality": "Majoitus ja matkailu",
    "Watches": "Kellot",
    "Automotive": "Autoala",
    "Fragrance": "Hajuvedet",
    "Jewellery": "Korut",
    "Real estate": "Kiinteistöt",
    "Published editions: {count}": "Julkaistut versiot: {count}",
    "Saved to your project references.": "Tallennettu projektin viitteisiin.",
    "Browser storage is unavailable. You can still open the campaign from this page.": "Selaimen tallennustila ei ole käytettävissä. Voit silti avata kampanjan tältä sivulta."
  },
  "sk": {
    "Experiences": "Zážitky",
    "Country": "Krajina",
    "All countries": "Všetky krajiny",
    "All languages": "Všetky jazyky",
    "Languages": "Jazyky",
    "More languages…": "Ďalšie jazyky…",
    "Enter the 360° cinema": "Vstúpiť do kina 360°",
    "Find a campaign style": "Vybrať štýl kampane",
    "← 360° cinema": "← Kino 360°",
    "Portfolio": "Portfólio",
    "← Website portfolio": "← Portfólio na webe",
    "Campaign, industry, or language": "Kampaň, odvetvie alebo jazyk",
    "All industries": "Všetky odvetvia",
    "No matching ads. Try another search or filter.": "Nenašli sa žiadne reklamy. Skúste iné vyhľadávanie alebo filter.",
    "Save this look": "Uložiť tento štýl",
    "Create a campaign like this": "Vytvoriť podobnú kampaň",
    "Open campaign ↗": "Otvoriť kampaň ↗",
    "Watch on YouTube ↗": "Pozrieť na YouTube ↗",
    "Explore the Director’s Cut ↗": "Preskúmať režisérsky zostrih ↗",
    "Campaign scenes": "Scény kampane",
    "Campaign feeling": "Nálada kampane",
    "Create a sense of escape": "Vyvolať pocit úniku",
    "Build desire": "Vzbudiť túžbu",
    "Make a launch feel bold": "Dodať uvedeniu produktu odvahu",
    "Choose what you want your audience to feel. Explore a scene and save the direction for your campaign.": "Vyberte, čo má publikum cítiť. Preskúmajte scénu a uložte si smerovanie svojej kampane.",
    "Full-length commercials and their published editions. Each link opens the corresponding video on YouTube.": "Celé reklamné spoty a ich zverejnené verzie. Každý odkaz otvorí príslušné video na YouTube.",
    "Studio music": "Hudba štúdia",
    "♪ Play music": "♪ Prehrať hudbu",
    "♪ Pause music": "♪ Pozastaviť hudbu",
    "♪ Retry music": "♪ Skúsiť prehrať hudbu znova",
    "Original": "Originál",
    "Dubbed": "Dabované",
    "Subtitled": "S titulkami",
    "Subtitles": "Titulky",
    "Frame": "Záber",
    "Director’s note": "Poznámka režiséra",
    "Film and saved moments will carry into your enquiry.": "Film a uložené momenty sa pridajú k vášmu dopytu.",
    "Skincare": "Starostlivosť o pleť",
    "Hospitality": "Hotely a cestovný ruch",
    "Watches": "Hodinky",
    "Automotive": "Automobilový priemysel",
    "Fragrance": "Parfumy",
    "Jewellery": "Šperky",
    "Real estate": "Nehnuteľnosti",
    "Published editions: {count}": "Zverejnené verzie: {count}",
    "Saved to your project references.": "Uložené medzi podklady k projektu.",
    "Browser storage is unavailable. You can still open the campaign from this page.": "Úložisko prehliadača nie je dostupné. Kampaň môžete aj tak otvoriť z tejto stránky."
  },
  "bg": {
    "Experiences": "Преживявания",
    "Country": "Държава",
    "All countries": "Всички държави",
    "All languages": "Всички езици",
    "Languages": "Езици",
    "More languages…": "Още езици…",
    "Enter the 360° cinema": "Влезте в 360° киното",
    "Find a campaign style": "Изберете стил за кампания",
    "← 360° cinema": "← 360° кино",
    "Portfolio": "Портфолио",
    "← Website portfolio": "← Портфолио на сайта",
    "Campaign, industry, or language": "Кампания, сектор или език",
    "All industries": "Всички сектори",
    "No matching ads. Try another search or filter.": "Няма съвпадащи реклами. Опитайте друго търсене или филтър.",
    "Save this look": "Запазете този стил",
    "Create a campaign like this": "Създайте подобна кампания",
    "Open campaign ↗": "Отворете кампанията ↗",
    "Watch on YouTube ↗": "Гледайте в YouTube ↗",
    "Explore the Director’s Cut ↗": "Разгледайте режисьорската версия ↗",
    "Campaign scenes": "Сцени от кампанията",
    "Campaign feeling": "Настроение на кампанията",
    "Create a sense of escape": "Създайте усещане за бягство от ежедневието",
    "Build desire": "Събудете желание",
    "Make a launch feel bold": "Представете продукта смело",
    "Choose what you want your audience to feel. Explore a scene and save the direction for your campaign.": "Изберете какво искате да почувства публиката. Разгледайте сцена и запазете посоката за кампанията си.",
    "Full-length commercials and their published editions. Each link opens the corresponding video on YouTube.": "Цели рекламни филми и публикуваните им версии. Всяка връзка отваря съответния видеоклип в YouTube.",
    "Studio music": "Музика на студиото",
    "♪ Play music": "♪ Пуснете музиката",
    "♪ Pause music": "♪ Поставете музиката на пауза",
    "♪ Retry music": "♪ Опитайте да пуснете музиката отново",
    "Original": "Оригинал",
    "Dubbed": "Дублирана версия",
    "Subtitled": "Със субтитри",
    "Subtitles": "Субтитри",
    "Frame": "Кадър",
    "Director’s note": "Бележка на режисьора",
    "Film and saved moments will carry into your enquiry.": "Филмът и запазените моменти ще се добавят към запитването ви.",
    "Skincare": "Грижа за кожата",
    "Hospitality": "Хотелиерство и туризъм",
    "Watches": "Часовници",
    "Automotive": "Автомобили",
    "Fragrance": "Парфюмерия",
    "Jewellery": "Бижута",
    "Real estate": "Недвижими имоти",
    "Published editions: {count}": "Публикувани версии: {count}",
    "Saved to your project references.": "Запазено в материалите за проекта ви.",
    "Browser storage is unavailable. You can still open the campaign from this page.": "Хранилището на браузъра е недостъпно. Все пак можете да отворите кампанията от тази страница."
  },
  "te": {
    "Experiences": "అనుభవాలు",
    "Country": "దేశం",
    "All countries": "అన్ని దేశాలు",
    "All languages": "అన్ని భాషలు",
    "Languages": "భాషలు",
    "More languages…": "మరిన్ని భాషలు…",
    "Enter the 360° cinema": "360° సినిమాలోకి వెళ్లండి",
    "Find a campaign style": "ప్రచార శైలిని ఎంచుకోండి",
    "← 360° cinema": "← 360° సినిమా",
    "Portfolio": "పోర్ట్‌ఫోలియో",
    "← Website portfolio": "← వెబ్‌సైట్ పోర్ట్‌ఫోలియో",
    "Campaign, industry, or language": "ప్రచారం, రంగం లేదా భాష",
    "All industries": "అన్ని రంగాలు",
    "No matching ads. Try another search or filter.": "సరిపోలే ప్రకటనలు లేవు. మరో శోధన లేదా ఫిల్టర్‌ను ప్రయత్నించండి.",
    "Save this look": "ఈ శైలిని సేవ్ చేయండి",
    "Create a campaign like this": "ఇలాంటి ప్రచారాన్ని రూపొందించండి",
    "Open campaign ↗": "ప్రచారాన్ని తెరవండి ↗",
    "Watch on YouTube ↗": "YouTubeలో చూడండి ↗",
    "Explore the Director’s Cut ↗": "దర్శకుడి వెర్షన్‌ను చూడండి ↗",
    "Campaign scenes": "ప్రచార దృశ్యాలు",
    "Campaign feeling": "ప్రచార భావం",
    "Create a sense of escape": "రోజువారీ జీవితానికి దూరంగా వెళ్లిన అనుభూతిని కలిగించండి",
    "Build desire": "ఆకర్షణను పెంచండి",
    "Make a launch feel bold": "ఆవిష్కరణను ధైర్యంగా చూపించండి",
    "Choose what you want your audience to feel. Explore a scene and save the direction for your campaign.": "ప్రేక్షకులకు ఏ అనుభూతి కలగాలో ఎంచుకోండి. ఒక దృశ్యాన్ని చూసి మీ ప్రచారానికి ఆ శైలిని సేవ్ చేయండి.",
    "Full-length commercials and their published editions. Each link opens the corresponding video on YouTube.": "పూర్తి నిడివి ప్రకటనలు, వాటి విడుదలైన వెర్షన్లు. ప్రతి లింక్ సంబంధిత వీడియోను YouTubeలో తెరుస్తుంది.",
    "Studio music": "స్టూడియో సంగీతం",
    "♪ Play music": "♪ సంగీతం వినండి",
    "♪ Pause music": "♪ సంగీతాన్ని ఆపండి",
    "♪ Retry music": "♪ సంగీతాన్ని మళ్లీ ప్రయత్నించండి",
    "Original": "మూల వెర్షన్",
    "Dubbed": "డబ్బింగ్ వెర్షన్",
    "Subtitled": "ఉపశీర్షికలతో",
    "Subtitles": "ఉపశీర్షికలు",
    "Frame": "దృశ్యం",
    "Director’s note": "దర్శకుడి గమనిక",
    "Film and saved moments will carry into your enquiry.": "చిత్రం, మీరు సేవ్ చేసిన దృశ్యాలు మీ విచారణకు జతవుతాయి.",
    "Skincare": "చర్మ సంరక్షణ",
    "Hospitality": "ఆతిథ్య రంగం",
    "Watches": "గడియారాలు",
    "Automotive": "ఆటోమొబైల్",
    "Fragrance": "పరిమళాలు",
    "Jewellery": "ఆభరణాలు",
    "Real estate": "స్థిరాస్తి",
    "Published editions: {count}": "విడుదలైన వెర్షన్లు: {count}",
    "Saved to your project references.": "మీ ప్రాజెక్ట్ రిఫరెన్స్‌లలో సేవ్ అయింది.",
    "Browser storage is unavailable. You can still open the campaign from this page.": "బ్రౌజర్‌లో సేవ్ చేయడం సాధ్యం కాలేదు. ఈ పేజీ నుంచి ప్రచారాన్ని తెరవవచ్చు.",
    "Campaign Preview": "ప్రచార చిత్రాల ప్రివ్యూ",
    "Published ads": "విడుదలైన ప్రకటనలు",
    "Search ads": "ప్రకటనలను వెతకండి",
    "Industry": "రంగం",
    "Language": "భాష",
    "Poolside close-up": "కొలను పక్కన క్లోజప్",
    "Dinner composition": "విందు దృశ్యం",
    "Sunset two-shot": "సూర్యాస్తమయంలో ఇద్దరి దృశ్యం",
    "The opening drop": "తొలి నీటి బొట్టు",
    "Light through water": "నీటిలోంచి వెలుగు",
    "The bottle in detail": "సీసా సూక్ష్మ వివరాలు",
    "Night front angle": "రాత్రి ముందు కోణం",
    "Blue-hour profile": "సంధ్యా వెలుగులో పక్క దృశ్యం",
    "Warm open-road frame": "వెచ్చని వెలుగులో విశాలమైన రహదారి",
    "Bring the resort down to a human scale with a shared poolside detail.": "కొలను పక్కన ఇద్దరూ పంచుకునే చిన్న క్షణంతో రిసార్ట్‌ను ప్రేక్షకులకు దగ్గర చేయండి.",
    "Use an evening palette and an intimate two-shot to show what it feels like to stay.": "సాయంత్రపు రంగుల్లో ఇద్దరినీ దగ్గరగా చూపించి అక్కడ బస చేసే అనుభూతిని అందించండి.",
    "Let a warm horizon surround the couple and give the destination a sense of escape.": "వెచ్చని దిగంతం జంటను చుట్టుముట్టేలా చూపించి రోజువారీ జీవితానికి దూరంగా వెళ్లిన అనుభూతిని కలిగించండి.",
    "Open on a single drop framed in violet light.": "ఊదా వెలుగులో ఒక్క నీటి బొట్టుతో ప్రారంభించండి.",
    "Hold the product in silhouette and use water to suggest motion.": "ఉత్పత్తి ఆకారాన్ని నీడలో ఉంచి నీటితో కదలికను సూచించండి.",
    "Let reflections trace the cap before the full product reveal.": "ఉత్పత్తిని పూర్తిగా చూపించే ముందు సీసా మూతపై కాంతి ప్రతిబింబాలను చూపించండి.",
    "Use a front angle and restrained lighting to give the launch a confident opening.": "ముందు కోణం, మితమైన వెలుతురుతో ఆవిష్కరణకు ఆత్మవిశ్వాసమైన ప్రారంభం ఇవ్వండి.",
    "Use a profile view and cool light to show the vehicle’s form.": "చల్లని వెలుగులో పక్క కోణం నుంచి వాహన ఆకృతిని చూపించండి.",
    "Finish the launch with open space, motion and warm light.": "విశాలమైన ప్రదేశం, కదలిక, వెచ్చని వెలుగుతో ఆవిష్కరణను ముగించండి."
  },
  "ta": {
    "Experiences": "அனுபவங்கள்",
    "Country": "நாடு",
    "All countries": "அனைத்து நாடுகளும்",
    "All languages": "அனைத்து மொழிகளும்",
    "Languages": "மொழிகள்",
    "More languages…": "மேலும் மொழிகள்…",
    "Enter the 360° cinema": "360° திரையரங்கிற்குள் செல்லுங்கள்",
    "Find a campaign style": "பிரசார பாணியைத் தேர்ந்தெடுங்கள்",
    "← 360° cinema": "← 360° திரையரங்கம்",
    "Portfolio": "படைப்புத் தொகுப்பு",
    "← Website portfolio": "← இணையதளப் படைப்புத் தொகுப்பு",
    "Campaign, industry, or language": "பிரசாரம், துறை அல்லது மொழி",
    "All industries": "அனைத்துத் துறைகள்",
    "No matching ads. Try another search or filter.": "பொருந்தும் விளம்பரங்கள் இல்லை. வேறு தேடல் அல்லது வடிகட்டியை முயலுங்கள்.",
    "Save this look": "இந்தப் பாணியைச் சேமிக்கவும்",
    "Create a campaign like this": "இதைப் போன்ற பிரசாரத்தை உருவாக்குங்கள்",
    "Open campaign ↗": "பிரசாரத்தைத் திறக்கவும் ↗",
    "Watch on YouTube ↗": "YouTube-இல் பார்க்கவும் ↗",
    "Explore the Director’s Cut ↗": "இயக்குநரின் பதிப்பைப் பாருங்கள் ↗",
    "Campaign scenes": "பிரசாரக் காட்சிகள்",
    "Campaign feeling": "பிரசாரத்தின் உணர்வு",
    "Create a sense of escape": "அன்றாடத்திலிருந்து விலகிச் செல்லும் உணர்வைத் தூண்டுங்கள்",
    "Build desire": "விருப்பத்தைத் தூண்டுங்கள்",
    "Make a launch feel bold": "அறிமுகத்தைத் துணிச்சலாகக் காட்டுங்கள்",
    "Choose what you want your audience to feel. Explore a scene and save the direction for your campaign.": "பார்வையாளர்கள் எந்த உணர்வைப் பெற வேண்டும் என்பதைத் தேர்ந்தெடுங்கள். காட்சியை ஆராய்ந்து உங்கள் பிரசாரத்திற்கான பாணியைச் சேமியுங்கள்.",
    "Full-length commercials and their published editions. Each link opens the corresponding video on YouTube.": "முழு நீள விளம்பரங்களும் வெளியிடப்பட்ட பதிப்புகளும். ஒவ்வொரு இணைப்பும் தொடர்புடைய வீடியோவை YouTube-இல் திறக்கும்.",
    "Studio music": "ஸ்டூடியோ இசை",
    "♪ Play music": "♪ இசையை இயக்கவும்",
    "♪ Pause music": "♪ இசையை இடைநிறுத்தவும்",
    "♪ Retry music": "♪ இசையை மீண்டும் இயக்க முயலவும்",
    "Original": "அசல்",
    "Dubbed": "குரல் மாற்றிய பதிப்பு",
    "Subtitled": "வசன வரிகளுடன்",
    "Subtitles": "வசன வரிகள்",
    "Frame": "காட்சி",
    "Director’s note": "இயக்குநரின் குறிப்பு",
    "Film and saved moments will carry into your enquiry.": "படமும் சேமித்த தருணங்களும் உங்கள் விசாரணையில் சேர்க்கப்படும்.",
    "Skincare": "சருமப் பராமரிப்பு",
    "Hospitality": "விருந்தோம்பல்",
    "Watches": "கைக்கடிகாரங்கள்",
    "Automotive": "வாகனத் துறை",
    "Fragrance": "வாசனைத் திரவியங்கள்",
    "Jewellery": "நகைகள்",
    "Real estate": "வீடு மற்றும் நிலம்",
    "Published editions: {count}": "வெளியிடப்பட்ட பதிப்புகள்: {count}",
    "Saved to your project references.": "உங்கள் திட்டக் குறிப்புகளில் சேமிக்கப்பட்டது.",
    "Browser storage is unavailable. You can still open the campaign from this page.": "உலாவியில் சேமிக்க இயலவில்லை. இந்தப் பக்கத்திலிருந்து பிரசாரத்தைத் திறக்கலாம்.",
    "Campaign Preview": "பிரசார முன்னோட்டம்",
    "Published ads": "வெளியிடப்பட்ட விளம்பரங்கள்",
    "Search ads": "விளம்பரங்களைத் தேடுங்கள்",
    "Industry": "துறை",
    "Language": "மொழி",
    "Poolside close-up": "நீச்சல்குளத்தின் அருகே நெருக்கக் காட்சி",
    "Dinner composition": "இரவு உணவுக் காட்சி",
    "Sunset two-shot": "சூரிய அஸ்தமனத்தில் இருவர் காட்சி",
    "The opening drop": "தொடக்கத்தில் நீர்த்துளி",
    "Light through water": "நீரின் வழியே ஒளி",
    "The bottle in detail": "புட்டியின் நுணுக்கங்கள்",
    "Night front angle": "இரவில் முன்புறக் கோணம்",
    "Blue-hour profile": "அந்தி நீல ஒளியில் பக்கக் காட்சி",
    "Warm open-road frame": "வெம்மையான ஒளியில் திறந்த சாலை",
    "Bring the resort down to a human scale with a shared poolside detail.": "நீச்சல்குளத்தின் அருகே இருவர் பகிரும் ஒரு தருணத்தின் மூலம் விடுதியைப் பார்வையாளர்களுக்கு நெருக்கமாகக் காட்டுங்கள்.",
    "Use an evening palette and an intimate two-shot to show what it feels like to stay.": "மாலை நேர வண்ணங்களிலும் இருவரின் நெருக்கமான காட்சியிலும் அங்கே தங்கும் உணர்வைக் காட்டுங்கள்.",
    "Let a warm horizon surround the couple and give the destination a sense of escape.": "வெம்மையான தொடுவானம் அந்தத் தம்பதியைச் சூழட்டும். அன்றாடத்திலிருந்து விலகிச் சென்ற உணர்வை அது தரும்.",
    "Open on a single drop framed in violet light.": "ஊதா ஒளியில் ஒரு நீர்த்துளியுடன் தொடங்குங்கள்.",
    "Hold the product in silhouette and use water to suggest motion.": "பொருளின் உருவத்தை நிழலாகக் காட்டி, நீரின் வழியாக இயக்கத்தை உணர்த்துங்கள்.",
    "Let reflections trace the cap before the full product reveal.": "பொருளை முழுமையாகக் காட்டுவதற்கு முன், புட்டியின் மூடியை ஒளிப் பிரதிபலிப்புகளால் வெளிப்படுத்துங்கள்.",
    "Use a front angle and restrained lighting to give the launch a confident opening.": "முன்புறக் கோணத்தையும் மிதமான ஒளியையும் கொண்டு அறிமுகத்துக்கு நம்பிக்கையான தொடக்கத்தைக் கொடுங்கள்.",
    "Use a profile view and cool light to show the vehicle’s form.": "குளிர்ந்த ஒளியில் பக்கவாட்டிலிருந்து வாகனத்தின் வடிவத்தைக் காட்டுங்கள்.",
    "Finish the launch with open space, motion and warm light.": "திறந்த வெளி, இயக்கம், வெம்மையான ஒளி ஆகியவற்றுடன் அறிமுகத்தை நிறைவு செய்யுங்கள்."
  }
};
  for (const code of Object.keys(dictionaries)) Object.assign(dictionaries[code], supplemental[code]);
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
  const videoCodes = {
    English:'en', Telugu:'te', Tamil:'ta', Hindi:'hi', Kannada:'kn', Malayalam:'ml',
    French:'fr', Spanish:'es', Portuguese:'pt', Arabic:'ar', Italian:'it', Greek:'el',
    Marathi:'mr', Vietnamese:'vi', Polish:'pl', Dutch:'nl', Bengali:'bn',
    German:'de', Japanese:'ja', Hebrew:'he', Persian:'fa', Turkish:'tr',
    'Simplified Chinese':'zh-Hans'
  };
  const request = () => new URLSearchParams(location.search).get('lang') || stored() || 'en';
  const supported = new Set(['en','te','ta','hi','kn','ml','ar','es','fr','it','pt', ...Object.keys(dictionaries)]);
  const extended = new Map();
  const downloads = new Map();
  function load(code) {
    if (code === 'en' || !supported.has(code)) return Promise.resolve(null);
    if (!downloads.has(code)) {
      const pending = fetch('/locales/'+code+'.json')
        .then(response => {
          if (!response.ok) throw new Error('Locale unavailable');
          return response.json();
        })
        .then(copy => {
          extended.set(code, copy);
          return copy;
        })
        .catch(() => {
          downloads.delete(code);
          return null;
        });
      downloads.set(code, pending);
    }
    return downloads.get(code);
  }
  const canonical = text => text.trim().replace(/\s+/g, ' ');
  const translator = code => {
    if (code === 'en') return source => source;
    const copy = {...dictionaries[code], ...supplemental[code]};
    const names = new Intl.DisplayNames([code], {type:'language'});
    for (const [label, tag] of Object.entries(videoCodes)) copy[label] = names.of(tag);
    const lookup = key => Object.hasOwn(copy,key) ? copy[key] : extended.get(code)?.[key];
    return source => {
      const key = canonical(source);
      if (!key || /^(?:MUVESA STUDIOS|VORELYXA|AELORYA|LYUM|AEVORYX|VELORIAN|AURELIS|AURON X1)$/.test(key)) return source;
      const exact = lookup(key);
      if (exact && exact !== key) return source.replace(source.trim(), () => exact);
      const prefixes = [
        [/^(\d+) ads? (?:or edition|and editions)$/, 'Published editions: {count}'],
        [/^(Edition|Commercial|Frame) (\d+)$/, null]
      ];
      for (const [pattern, label] of prefixes) {
        const match = key.match(pattern);
        if (!match) continue;
        const translated = lookup(label || match[1]);
        if (translated) return label ? translated.replace('{count}', new Intl.NumberFormat(code).format(+match[1])) : translated+' '+match[2];
      }
      const edition = key.match(/^(.+?) (original|subtitles|edition)(?: (\d+))?$/);
      const suffixes = {original:'Original', subtitles:'Subtitles', edition:'Edition'};
      if (edition && Object.hasOwn(videoCodes,edition[1]) && lookup(suffixes[edition[2]])) {
        const [, language, kind, number] = edition;
        return source.replace(source.trim(), () => [lookup(language), lookup(suffixes[kind]), number].filter(Boolean).join(' · '));
      }
      const pieces = key.split(/\s*[·—]\s*/);
      if (pieces.length > 1 && pieces.some(lookup)) {
        let position = 0;
        const translated = key.replace(/[^·—]+/g, part => {
          const value = pieces[position++];
          return lookup(value) ? part.replace(part.trim(), () => lookup(value)) : part;
        });
        return source.replace(source.trim(), () => translated);
      }
      return source;
    };
  };

  const originals = new WeakMap();
  let watcher, activeCode;
  function localizeDocument(code = request()) {
    if (!supported.has(code)) code = 'en';
    activeCode = code;
    const translate = translator(code);
    document.documentElement.lang = code;
    document.body.dir = rtl.has(code) ? 'rtl' : 'ltr';
    const attributes = ['title','alt','aria-label','placeholder'];
    const exclusions = 'script,style,svg,iframe,template,noscript,option[lang],[translate="no"],[data-site-language],[contenteditable],textarea';
    function update(node, attribute) {
      const value = attribute ? node.getAttribute(attribute) : node.nodeValue;
      if (!value?.trim()) return;
      let fields = originals.get(node);
      if (!fields) originals.set(node, fields = new Map());
      const previous = fields.get(attribute);
      const original = previous?.rendered === value ? previous.original : value;
      const rendered = translate(original);
      fields.set(attribute,{original,rendered});
      if (rendered === value) return;
      if (attribute) node.setAttribute(attribute,rendered);
      else {
        if (node.parentElement.matches('option:not([value])')) node.parentElement.value = node.parentElement.value;
        node.nodeValue = rendered;
      }
    }
    function apply(root) {
      if (!root) return;
      if (root.nodeType === Node.TEXT_NODE) {
        if (root.parentElement && !root.parentElement.closest(exclusions)) update(root);
        return;
      }
      if (root.nodeType !== Node.ELEMENT_NODE || root.closest(exclusions)) return;
      for (const attribute of attributes) update(root,attribute);
      root.childNodes.forEach(apply);
    }
    function refresh() {
      if (activeCode !== code) return;
      watcher?.disconnect();
      apply(document.querySelector('title'));
      const summary = document.querySelector('meta[name="description"]');
      if (summary) update(summary,'content');
      apply(document.body);
      watcher = new MutationObserver(records => {
        for (const record of records) {
          if (record.type === 'childList') record.addedNodes.forEach(apply);
          else if (record.type === 'attributes') {
            if (!record.target.closest(exclusions)) update(record.target,record.attributeName);
          } else apply(record.target);
        }
      });
      watcher.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes});
    }
    refresh();
    if (code !== 'en' && !extended.has(code)) load(code).then(copy => {if(copy) refresh()});
    return translate;
  }
  window.muvesaLocales = {dictionaries, rtl, name, addOptions, extendCopy, stored, supplemental, request, translator, localizeDocument, load};
})();
