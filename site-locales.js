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
  const studioLabels = {
    "te":["భావన", "కీలక దృశ్యం", "తుది చిత్రం"],
    "ta":["கருத்தாக்கம்", "முக்கிய காட்சி", "இறுதிப் படம்"],
    "hi":["अवधारणा", "मुख्य दृश्य", "अंतिम फ़िल्म"],
    "kn":["ಪರಿಕಲ್ಪನೆ", "ಪ್ರಮುಖ ದೃಶ್ಯ", "ಅಂತಿಮ ಚಿತ್ರ"],
    "ml":["ആശയം", "പ്രധാന ദൃശ്യം", "അന്തിമ ചിത്രം"],
    "ar":["الفكرة", "اللقطة الرئيسية", "الفيلم النهائي"],
    "es":["Concepto", "Plano clave", "Película final"],
    "fr":["Concept", "Plan clé", "Film final"],
    "it":["Concetto", "Inquadratura chiave", "Film finale"],
    "pt":["Conceito", "Plano-chave", "Filme final"],
    "bn":["ধারণা", "মূল দৃশ্য", "চূড়ান্ত চলচ্চিত্র"],
    "mr":["संकल्पना", "मुख्य दृश्य", "अंतिम चित्रपट"],
    "gu":["વિચાર", "મુખ્ય દૃશ્ય", "અંતિમ ફિલ્મ"],
    "ur":["تصور", "اہم منظر", "حتمی فلم"],
    "de":["Konzept", "Schlüsseleinstellung", "Fertiger Film"],
    "ja":["コンセプト", "キーショット", "完成映像"],
    "ko":["콘셉트", "핵심 장면", "완성 영상"],
    "zh-Hans":["创意概念", "关键镜头", "最终成片"],
    "th":["แนวคิด", "ช็อตสำคัญ", "ภาพยนตร์ฉบับสมบูรณ์"],
    "id":["Konsep", "Adegan utama", "Film akhir"],
    "nl":["Concept", "Sleutelshot", "Eindfilm"],
    "pl":["Koncepcja", "Kluczowe ujęcie", "Gotowy film"],
    "ru":["Концепция", "Ключевой кадр", "Готовый фильм"],
    "uk":["Концепція", "Ключовий кадр", "Готовий фільм"],
    "tr":["Konsept", "Ana çekim", "Bitmiş film"],
    "fa":["ایده", "نمای کلیدی", "فیلم نهایی"],
    "he":["קונספט", "שוט מרכזי", "הסרט הסופי"],
    "vi":["Ý tưởng", "Cảnh quay chủ đạo", "Phim hoàn chỉnh"],
    "el":["Ιδέα", "Βασικό πλάνο", "Τελική ταινία"],
    "sv":["Koncept", "Nyckelbild", "Färdig film"],
    "pa":["ਸੰਕਲਪ", "ਮੁੱਖ ਦ੍ਰਿਸ਼", "ਅੰਤਿਮ ਫ਼ਿਲਮ"],
    "or":["ଧାରଣା", "ମୁଖ୍ୟ ଦୃଶ୍ୟ", "ଅନ୍ତିମ ଚଳଚ୍ଚିତ୍ର"],
    "as":["ধাৰণা", "মুখ্য দৃশ্য", "চূড়ান্ত ছবি"],
    "ne":["अवधारणा", "मुख्य दृश्य", "अन्तिम चलचित्र"],
    "si":["සංකල්පය", "ප්‍රධාන දර්ශනය", "අවසන් චිත්‍රපටය"],
    "ms":["Konsep", "Babak utama", "Filem akhir"],
    "fil":["Konsepto", "Pangunahing eksena", "Pinal na pelikula"],
    "ro":["Concept", "Cadru-cheie", "Filmul final"],
    "cs":["Koncept", "Klíčový záběr", "Hotový film"],
    "hu":["Koncepció", "Kulcsjelenet", "Kész film"],
    "da":["Koncept", "Nøgleoptagelse", "Færdig film"],
    "nb":["Konsept", "Nøkkelopptak", "Ferdig film"],
    "fi":["Konsepti", "Avainotos", "Valmis elokuva"],
    "sk":["Koncept", "Kľúčový záber", "Hotový film"],
    "bg":["Концепция", "Ключов кадър", "Завършен филм"],
  };
  for(const [code,labels] of Object.entries(studioLabels)){
    Object.assign(dictionaries[code] ??= {},Object.fromEntries(['Concept','Key shot','Final film'].map((key,index)=>[key,labels[index]])));
  }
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
  const supported = new Set(['en','te','ta','hi','kn','ml','ar','es','fr','it','pt', ...Object.keys(dictionaries)]);
  const matchCode = value => {
    if (!value) return null;
    const lower = value.toLowerCase();
    return [...supported].find(code => code.toLowerCase() === lower) || null;
  };
  const resolve = value => matchCode(value) || 'en';
  const request = () => resolve(new URLSearchParams(location.search).get('lang') || stored());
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
  const caseKeys = ["A resort brand film, shorter edits for seasonal offers, and versions for different travel markets.", "A skincare launch film, shorter product close-ups for social channels, and versions for new markets.", "A fragrance launch film, shorter product reveals, and voiceover or subtitle editions for new markets."];
  const caseRows = {"ar":["فيلم العلامة التجارية للمنتجع، وتعديلات أقصر للعروض الموسمية، وإصدارات لأسواق السفر المختلفة.","فيلم إطلاق للعناية بالبشرة، ولقطات مقربة أقصر للمنتج للقنوات الاجتماعية، وإصدارات للأسواق الجديدة.","فيلم إطلاق العطر، وكشف أقصر عن المنتج، وإصدارات التعليق الصوتي أو الترجمة للأسواق الجديدة."],"as":["এটা ৰিজৰ্ট ব্ৰেণ্ড ছবি, ঋতুভিত্তিক অফাৰৰ বাবে চুটি সম্পাদনা, আৰু বিভিন্ন ভ্ৰমণ বজাৰৰ বাবে সংস্কৰণ।","এটা স্কিনকেয়াৰ লঞ্চ ফিল্ম, ছ'চিয়েল চেনেলৰ বাবে চুটি প্ৰডাক্ট ক্ল'জ-আপ, আৰু নতুন বজাৰৰ বাবে সংস্কৰণ।","এটা সুগন্ধি মুকলি ছবি, চুটি প্ৰডাক্ট ৰিভিল, আৰু নতুন বজাৰৰ বাবে ভইচ অভাৰ বা চাবটাইটেল সংস্কৰণ।"],"bg":["Филм за курортна марка, по-кратки редакции за сезонни оферти и версии за различни туристически пазари.","Филм за представяне на грижа за кожата, по-кратки едри планове на продукти за социални канали и версии за нови пазари.","Филм за представяне на аромат, по-кратки разкрития на продукта и издания с глас или субтитри за нови пазари."],"bn":["একটি রিসর্ট ব্র্যান্ড ফিল্ম, মৌসুমী অফারগুলির জন্য সংক্ষিপ্ত সম্পাদনা, এবং বিভিন্ন ভ্রমণ বাজারের সংস্করণ।","একটি স্কিনকেয়ার লঞ্চ ফিল্ম, সামাজিক চ্যানেলগুলির জন্য ছোট পণ্যের ক্লোজ-আপ এবং নতুন বাজারের সংস্করণ।","একটি সুগন্ধি লঞ্চ ফিল্ম, ছোট পণ্য প্রকাশ করে এবং নতুন বাজারের জন্য ভয়েসওভার বা সাবটাইটেল সংস্করণ।"],"cs":["Film značky resortu, kratší sestřihy pro sezónní nabídky a verze pro různé cestovní trhy.","Úvodní film péče o pleť, kratší detailní záběry produktů pro sociální kanály a verze pro nové trhy.","Film na uvedení vůně, kratší představení produktu a edice komentáře nebo titulků pro nové trhy."],"da":["En feriemærkefilm, kortere redigeringer til sæsonbestemte tilbud og versioner til forskellige rejsemarkeder.","En hudpleje-lanceringsfilm, kortere produktnærbilleder til sociale kanaler og versioner til nye markeder.","En duftlanceringsfilm, kortere produktafsløringer og voiceover- eller undertekstudgaver til nye markeder."],"de":["Ein Resort-Markenfilm, kürzere Schnitte für saisonale Angebote und Versionen für verschiedene Reisemärkte.","Ein Hautpflege-Launchfilm, kürzere Produktnahaufnahmen für soziale Kanäle und Versionen für neue Märkte.","Ein Duft-Launch-Film, kürzere Produktvorstellungen und Voiceover- oder Untertitelausgaben für neue Märkte."],"el":["Μια ταινία επωνυμίας θέρετρου, μικρότερες επεξεργασίες για εποχιακές προσφορές και εκδόσεις για διαφορετικές ταξιδιωτικές αγορές.","Μια ταινία κυκλοφορίας περιποίησης δέρματος, πιο σύντομες κοντινές λήψεις προϊόντων για κανάλια κοινωνικής δικτύωσης και εκδόσεις για νέες αγορές.","Μια ταινία κυκλοφορίας αρωμάτων, πιο σύντομες αποκαλύψεις προϊόντων και εκδόσεις φωνής ή υπότιτλων για νέες αγορές."],"es":["Una película de marca turística, ediciones más breves para ofertas de temporada y versiones para diferentes mercados de viajes.","Una película de lanzamiento del cuidado de la piel, primeros planos más breves del producto para canales sociales y versiones para nuevos mercados.","Una película de lanzamiento de fragancias, revelaciones más breves de productos y ediciones de voz en off o subtítulos para nuevos mercados."],"fa":["یک فیلم برند تفریحی، ویرایش‌های کوتاه‌تر برای پیشنهادهای فصلی، و نسخه‌هایی برای بازارهای مختلف سفر.","یک فیلم راه اندازی مراقبت از پوست، نمای نزدیک تر محصول برای کانال های اجتماعی، و نسخه هایی برای بازارهای جدید.","یک فیلم معرفی عطر، نمایش کوتاه‌تر محصول، و صداپیشگی یا نسخه‌های زیرنویس برای بازارهای جدید."],"fi":["Lomakeskusbrändielokuva, lyhyempiä editointeja kausitarjouksiin ja versioita eri matkailumarkkinoille.","Ihonhoidon lanseerauselokuva, lyhyempiä tuotelähikuvia sosiaalisille kanaville ja versioita uusille markkinoille.","Tuoksun lanseerauselokuva, lyhyemmät tuoteesittelyt ja selostus- tai tekstitysversiot uusille markkinoille."],"fil":["Isang pelikula sa brand ng resort, mas maiikling pag-edit para sa mga pana-panahong alok, at mga bersyon para sa iba't ibang market ng paglalakbay.","Isang pelikula sa paglulunsad ng skincare, mas maiikling close-up ng produkto para sa mga social channel, at mga bersyon para sa mga bagong market.","Isang pelikula sa paglulunsad ng halimuyak, mas maikling produkto na nagpapakita, at voiceover o subtitle na mga edisyon para sa mga bagong merkado."],"fr":["Un film de marque de station, des montages plus courts pour les offres saisonnières et des versions pour différents marchés du voyage.","Un film de lancement de soins de la peau, des gros plans de produits plus courts pour les réseaux sociaux et des versions pour les nouveaux marchés.","Un film de lancement de parfum, des révélations de produits plus courtes et des éditions en voix off ou sous-titrées pour les nouveaux marchés."],"gu":["એક રિસોર્ટ બ્રાન્ડ ફિલ્મ, મોસમી ઑફર્સ માટે ટૂંકા સંપાદનો અને વિવિધ ટ્રાવેલ માર્કેટ માટે વર્ઝન.","સ્કિનકેર લોન્ચ ફિલ્મ, સામાજિક ચેનલો માટે ટૂંકા ઉત્પાદન ક્લોઝ-અપ્સ અને નવા બજારો માટે સંસ્કરણો.","ફ્રેગરન્સ લોન્ચ ફિલ્મ, ટૂંકી પ્રોડક્ટ જાહેર કરે છે અને નવા બજારો માટે વૉઇસઓવર અથવા સબટાઈટલ એડિશન."],"he":["סרט מותג נופש, עריכות קצרות יותר למבצעים עונתיים וגרסאות לשווקי תיירות שונים.","סרט השקה לטיפוח העור, תקריב מוצרים קצרים יותר לערוצים חברתיים וגרסאות לשווקים חדשים.","סרט השקת ניחוח, חשיפות מוצר קצרות יותר ומהדורות קריינות או כתוביות לשווקים חדשים."],"hi":["एक रिज़ॉर्ट ब्रांड फ़िल्म, मौसमी ऑफ़र के लिए छोटे संपादन और विभिन्न यात्रा बाज़ारों के लिए संस्करण।","एक स्किनकेयर लॉन्च फिल्म, सोशल चैनलों के लिए छोटे उत्पाद क्लोज-अप और नए बाजारों के लिए संस्करण।","एक खुशबू लॉन्च फिल्म, छोटे उत्पाद का खुलासा, और नए बाजारों के लिए वॉयसओवर या उपशीर्षक संस्करण।"],"hu":["Üdülőhelyi márkafilm, rövidebb szerkesztések a szezonális ajánlatokhoz és változatok a különböző utazási piacokhoz.","Bőrápoló-bemutató film, rövidebb termékközeli képek a közösségi csatornáknak, és változatok új piacokra.","Illatbemutató film, rövidebb termékbemutatók, valamint hangbeszéd vagy feliratozás az új piacokhoz."],"id":["Film merek resor, pengeditan singkat untuk penawaran musiman, dan versi untuk pasar perjalanan yang berbeda.","Film peluncuran perawatan kulit, close-up produk yang lebih pendek untuk saluran sosial, dan versi untuk pasar baru.","Film peluncuran wewangian, pengungkapan produk pendek, dan edisi sulih suara atau subtitle untuk pasar baru."],"it":["Un film sul brand del resort, montaggi più brevi per le offerte stagionali e versioni per diversi mercati di viaggio.","Un film di lancio sulla cura della pelle, brevi primi piani dei prodotti per i canali social e versioni per i nuovi mercati.","Un film sul lancio delle fragranze, presentazioni più brevi dei prodotti ed edizioni con doppiaggio o sottotitoli per nuovi mercati."],"ja":["リゾート ブランドのフィルム、季節限定のオファーの短縮編集、さまざまな旅行市場向けのバージョン。","スキンケアのローンチ フィルム、ソーシャル チャネル向けの短い製品のクローズアップ、および新しい市場向けのバージョン。","フレグランスの発売フィルム、短い製品発表、そして新しい市場向けのナレーションまたは字幕版。"],"kn":["ರೆಸಾರ್ಟ್ ಬ್ರಾಂಡ್ ಫಿಲ್ಮ್, ಕಾಲೋಚಿತ ಕೊಡುಗೆಗಳಿಗಾಗಿ ಕಡಿಮೆ ಸಂಪಾದನೆಗಳು ಮತ್ತು ವಿಭಿನ್ನ ಪ್ರಯಾಣ ಮಾರುಕಟ್ಟೆಗಳಿಗೆ ಆವೃತ್ತಿಗಳು.","ಸ್ಕಿನ್‌ಕೇರ್ ಲಾಂಚ್ ಫಿಲ್ಮ್, ಸಾಮಾಜಿಕ ಚಾನೆಲ್‌ಗಳಿಗಾಗಿ ಕಡಿಮೆ ಉತ್ಪನ್ನ ಕ್ಲೋಸ್-ಅಪ್‌ಗಳು ಮತ್ತು ಹೊಸ ಮಾರುಕಟ್ಟೆಗಳಿಗಾಗಿ ಆವೃತ್ತಿಗಳು.","ಸುಗಂಧ ಲಾಂಚ್ ಫಿಲ್ಮ್, ಕಡಿಮೆ ಉತ್ಪನ್ನವನ್ನು ಬಹಿರಂಗಪಡಿಸುತ್ತದೆ ಮತ್ತು ಹೊಸ ಮಾರುಕಟ್ಟೆಗಳಿಗಾಗಿ ಧ್ವನಿಮುದ್ರಿಕೆ ಅಥವಾ ಉಪಶೀರ್ಷಿಕೆ ಆವೃತ್ತಿಗಳು."],"ko":["리조트 브랜드 영화, 계절 상품에 대한 짧은 편집본, 다양한 여행 시장을 위한 버전.","스킨케어 출시 영상, 소셜 채널을 위한 짧은 제품 클로즈업, 신규 시장용 버전.","향수 출시 영상, 짧은 제품 공개, 새로운 시장을 위한 음성 해설 또는 자막 에디션."],"ml":["ഒരു റിസോർട്ട് ബ്രാൻഡ് ഫിലിം, സീസണൽ ഓഫറുകൾക്കുള്ള ചെറിയ എഡിറ്റുകൾ, വ്യത്യസ്ത യാത്രാ വിപണികൾക്കുള്ള പതിപ്പുകൾ.","ഒരു സ്കിൻ കെയർ ലോഞ്ച് ഫിലിം, സോഷ്യൽ ചാനലുകൾക്കായുള്ള ഹ്രസ്വ ഉൽപ്പന്ന ക്ലോസപ്പുകൾ, പുതിയ വിപണികൾക്കുള്ള പതിപ്പുകൾ.","ഒരു സുഗന്ധ ലോഞ്ച് ഫിലിം, ചെറിയ ഉൽപ്പന്നം വെളിപ്പെടുത്തൽ, പുതിയ വിപണികൾക്കായി വോയ്‌സ്ഓവർ അല്ലെങ്കിൽ സബ്‌ടൈറ്റിൽ പതിപ്പുകൾ."],"mr":["एक रिसॉर्ट ब्रँड फिल्म, हंगामी ऑफरसाठी लहान संपादने आणि वेगवेगळ्या ट्रॅव्हल मार्केटसाठी आवृत्त्या.","स्किनकेअर लॉन्च फिल्म, सोशल चॅनेलसाठी लहान उत्पादन क्लोज-अप आणि नवीन मार्केटसाठी आवृत्त्या.","एक सुगंध लॉन्च फिल्म, लहान उत्पादन प्रकट करते आणि नवीन बाजारपेठांसाठी व्हॉइसओव्हर किंवा उपशीर्षक आवृत्त्या."],"ms":["Filem jenama resort, suntingan yang lebih pendek untuk tawaran bermusim dan versi untuk pasaran pelancongan yang berbeza.","Filem pelancaran penjagaan kulit, produk dekat dengan lebih pendek untuk saluran sosial dan versi untuk pasaran baharu.","Filem pelancaran wangian, dedahan produk yang lebih pendek dan edisi ganti suara atau sari kata untuk pasaran baharu."],"nb":["En feriestedsmerkefilm, kortere redigeringer for sesongtilbud og versjoner for forskjellige reisemarkeder.","En hudpleielanseringsfilm, kortere produktnærbilder for sosiale kanaler og versjoner for nye markeder.","En duftlanseringsfilm, kortere produktavsløringer og voiceover- eller undertekstutgaver for nye markeder."],"ne":["एक रिसोर्ट ब्रान्ड फिल्म, मौसमी प्रस्तावहरूको लागि छोटो सम्पादनहरू, र विभिन्न यात्रा बजारहरूको लागि संस्करणहरू।","स्किनकेयर लन्च फिल्म, सामाजिक च्यानलहरूको लागि छोटो उत्पादन क्लोज-अप, र नयाँ बजारहरूको लागि संस्करणहरू।","एउटा सुगन्ध प्रक्षेपण चलचित्र, छोटो उत्पादन प्रकट गर्दछ, र नयाँ बजारहरूको लागि भ्वाइसओभर वा उपशीर्षक संस्करणहरू।"],"nl":["Een resortmerkfilm, kortere montages voor seizoensaanbiedingen en versies voor verschillende reismarkten.","Een huidverzorgingslanceringsfilm, kortere productclose-ups voor sociale kanalen en versies voor nieuwe markten.","Een geurlanceringsfilm, kortere productonthullingen en voice-over- of ondertiteledities voor nieuwe markten."],"or":["ଏକ ରିସୋର୍ଟ ବ୍ରାଣ୍ଡ ଚଳଚ୍ଚିତ୍ର, ମ al ସୁମୀ ଅଫର ପାଇଁ ଛୋଟ ଏଡିଟ୍ ଏବଂ ବିଭିନ୍ନ ଭ୍ରମଣ ବଜାର ପାଇଁ ସଂସ୍କରଣ |","ଏକ ସ୍କିନ୍ କେୟାର ଲଞ୍ଚ ଫିଲ୍ମ, ସାମାଜିକ ଚ୍ୟାନେଲ ପାଇଁ କ୍ଷୁଦ୍ର ଉତ୍ପାଦ କ୍ଲୋଜ ଅପ୍ ଏବଂ ନୂତନ ବଜାର ପାଇଁ ସଂସ୍କରଣ |","ଏକ ସୁଗନ୍ଧ ଲଞ୍ଚ ଚଳଚ୍ଚିତ୍ର, କ୍ଷୁଦ୍ର ଉତ୍ପାଦ ପ୍ରକାଶ କରେ, ଏବଂ ନୂତନ ବଜାର ପାଇଁ ଭଏସ୍ ଓଭର କିମ୍ବା ସବ୍ଟାଇଟ୍ ସଂସ୍କରଣ |"],"pa":["ਇੱਕ ਰਿਜੋਰਟ ਬ੍ਰਾਂਡ ਫਿਲਮ, ਮੌਸਮੀ ਪੇਸ਼ਕਸ਼ਾਂ ਲਈ ਛੋਟੇ ਸੰਪਾਦਨ, ਅਤੇ ਵੱਖ-ਵੱਖ ਯਾਤਰਾ ਬਾਜ਼ਾਰਾਂ ਲਈ ਸੰਸਕਰਣ।","ਇੱਕ ਸਕਿਨਕੇਅਰ ਲਾਂਚ ਫਿਲਮ, ਸੋਸ਼ਲ ਚੈਨਲਾਂ ਲਈ ਛੋਟੇ ਉਤਪਾਦ ਕਲੋਜ਼-ਅੱਪ, ਅਤੇ ਨਵੇਂ ਬਾਜ਼ਾਰਾਂ ਲਈ ਸੰਸਕਰਣ।","ਇੱਕ ਸੁਗੰਧ ਲਾਂਚ ਫਿਲਮ, ਛੋਟੇ ਉਤਪਾਦ ਪ੍ਰਗਟ ਕਰਦਾ ਹੈ, ਅਤੇ ਨਵੇਂ ਬਾਜ਼ਾਰਾਂ ਲਈ ਵੌਇਸਓਵਰ ਜਾਂ ਉਪਸਿਰਲੇਖ ਸੰਸਕਰਨ।"],"pl":["Film o marce kurortu, krótsze montaże ofert sezonowych i wersje dla różnych rynków turystycznych.","Film wprowadzający na rynek produktów do pielęgnacji skóry, krótsze zbliżenia produktów dla kanałów społecznościowych oraz wersje na nowe rynki.","Film przedstawiający premierę zapachu, krótsze zapowiedzi produktów oraz edycje z lektorem lub napisami na nowe rynki."],"pt":["Um filme da marca resort, edições mais curtas para ofertas sazonais e versões para diferentes mercados de viagens.","Um filme de lançamento de cuidados com a pele, close-ups mais curtos de produtos para canais sociais e versões para novos mercados.","Um filme de lançamento de fragrância, revelações mais curtas de produtos e edições de narração ou legendas para novos mercados."],"ro":["Un film de brand de stațiune, editări mai scurte pentru oferte sezoniere și versiuni pentru diferite piețe de turism.","Un film de lansare pentru îngrijirea pielii, prim-planuri mai scurte ale produselor pentru canalele sociale și versiuni pentru piețe noi.","Un film de lansare a parfumului, dezvăluiri mai scurte despre produse și ediții de voce off sau subtitrare pentru noi piețe."],"ru":["Фильм о курортном бренде, короткие монтажные версии для сезонных предложений и версии для разных туристических рынков.","Ролик о запуске средств по уходу за кожей, более короткие крупные планы продукта для социальных каналов и версии для новых рынков.","Фильм о презентации аромата, более короткое описание продукта, а также закадровый перевод или выпуск с субтитрами для новых рынков."],"si":["නිවාඩු නිකේතන සන්නාම චිත්‍රපටයක්, සෘතුමය දීමනා සඳහා කෙටි සංස්කරණ සහ විවිධ සංචාරක වෙලඳපොලවල් සඳහා අනුවාද.","සම ආරක්ෂණ දියත් කිරීමේ චිත්‍රපටයක්, සමාජ නාලිකා සඳහා කෙටි නිෂ්පාදන සමීප රූප, සහ නව වෙළඳපල සඳහා අනුවාද.","සුවඳ ද්‍රව්‍ය එළිදැක්වීමේ චිත්‍රපටයක්, කෙටි නිෂ්පාදනයක් හෙළිදරව් කිරීම් සහ නව වෙළඳපල සඳහා හඬ කැවීම් හෝ උපසිරැසි සංස්කරණ."],"sk":["Film značky rezortu, kratšie zostrihy sezónnych ponúk a verzie pre rôzne trhy cestovania.","Uvedený film starostlivosti o pleť, kratšie detailné zábery produktov pre sociálne kanály a verzie pre nové trhy.","Film na uvedenie vône, kratšie odhalenia produktu a edície komentárov alebo titulkov pre nové trhy."],"sv":["En semesterortsfilm, kortare redigeringar för säsongserbjudanden och versioner för olika resemarknader.","En hudvårdslanseringsfilm, kortare produktnärbilder för sociala kanaler och versioner för nya marknader.","En doftlanseringsfilm, kortare produktavslöjanden och voiceover- eller undertextutgåvor för nya marknader."],"ta":["ரிசார்ட் பிராண்ட் திரைப்படம், பருவகால சலுகைகளுக்கான குறுகிய திருத்தங்கள் மற்றும் வெவ்வேறு பயணச் சந்தைகளுக்கான பதிப்புகள்.","தோல் பராமரிப்பு வெளியீட்டுத் திரைப்படம், சமூக சேனல்களுக்கான குறுகிய தயாரிப்பு நெருக்கமான காட்சிகள் மற்றும் புதிய சந்தைகளுக்கான பதிப்புகள்.","ஒரு வாசனை வெளியீட்டுத் திரைப்படம், குறுகிய தயாரிப்பு வெளிப்படுத்துதல் மற்றும் புதிய சந்தைகளுக்கான குரல்வழி அல்லது வசன பதிப்புகள்."],"te":["రిసార్ట్ బ్రాండ్ ఫిల్మ్, కాలానుగుణ ఆఫర్‌ల కోసం చిన్న సవరణలు మరియు విభిన్న ట్రావెల్ మార్కెట్‌ల కోసం వెర్షన్‌లు.","స్కిన్‌కేర్ లాంచ్ ఫిల్మ్, సోషల్ ఛానెల్‌ల కోసం షార్ట్ ప్రోడక్ట్ క్లోజప్‌లు మరియు కొత్త మార్కెట్‌ల కోసం వెర్షన్‌లు.","కొత్త మార్కెట్‌ల కోసం సువాసన లాంచ్ ఫిల్మ్, షార్ట్ ప్రొడక్ట్ రివీల్స్ మరియు వాయిస్‌ఓవర్ లేదా సబ్‌టైటిల్ ఎడిషన్‌లు."],"th":["ภาพยนตร์แบรนด์รีสอร์ท การตัดต่อสั้นสำหรับข้อเสนอตามฤดูกาล และเวอร์ชันสำหรับตลาดการท่องเที่ยวต่างๆ","ภาพยนตร์เปิดตัวผลิตภัณฑ์ดูแลผิว ภาพระยะใกล้ของผลิตภัณฑ์สำหรับช่องทางโซเชียล และเวอร์ชันสำหรับตลาดใหม่","ภาพยนตร์เปิดตัวน้ำหอม การแสดงผลิตภัณฑ์ขนาดสั้น และการพากย์เสียงหรือคำบรรยายสำหรับตลาดใหม่"],"tr":["Bir tatil köyü markası filmi, sezonluk teklifler için daha kısa düzenlemeler ve farklı seyahat pazarlarına yönelik versiyonlar.","Cilt bakımı lansman filmi, sosyal kanallar için daha kısa ürün yakın çekimleri ve yeni pazarlara yönelik versiyonlar.","Bir koku lansman filmi, daha kısa ürün tanıtımları ve yeni pazarlar için seslendirme veya altyazı sürümleri."],"uk":["Фільм про бренд курорту, короткі монтажі для сезонних пропозицій і версії для різних туристичних ринків.","Фільм про презентацію засобів догляду за шкірою, короткі зображення продукту крупним планом для соціальних каналів і версії для нових ринків.","Фільм про презентацію аромату, короткі відомості про продукт, озвучення чи субтитри для нових ринків."],"ur":["ایک ریزورٹ برانڈ فلم، موسمی پیشکشوں کے لیے مختصر ترامیم، اور مختلف ٹریول مارکیٹس کے ورژن۔","سکن کیئر لانچ فلم، سوشل چینلز کے لیے مختصر پروڈکٹ کلوز اپس، اور نئی مارکیٹوں کے لیے ورژن۔","ایک خوشبو لانچ کرنے والی فلم، مختصر پروڈکٹ کا انکشاف، اور نئی مارکیٹوں کے لیے وائس اوور یا سب ٹائٹل ایڈیشن۔"],"vi":["Phim về thương hiệu khu nghỉ dưỡng, các bản chỉnh sửa ngắn hơn cho các ưu đãi theo mùa và các phiên bản dành cho các thị trường du lịch khác nhau.","Một đoạn phim giới thiệu sản phẩm chăm sóc da, những thông tin ngắn hơn về sản phẩm dành cho các kênh mạng xã hội và các phiên bản dành cho thị trường mới.","Một đoạn phim giới thiệu nước hoa, tiết lộ sản phẩm ngắn hơn và phiên bản lồng tiếng hoặc phụ đề cho các thị trường mới."],"zh-Hans":["度假胜地品牌电影、针对季节性优惠的较短剪辑以及针对不同旅游市场的版本。","护肤品发布影片、社交渠道的较短产品特写镜头以及针对新市场的版本。","香水发布影片、较短的产品展示以及针对新市场的画外音或字幕版本。"]};
  const translator = code => {
    code=resolve(code);
    if (code === 'en') return source => source;
    const copy = {...dictionaries[code], ...supplemental[code]};
    caseRows[code]?.forEach((value,index)=>{copy[caseKeys[index]]=value});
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
  const dubCopy = {"ar":{"Dubbed videos":"فيديوهات مدبلجة","No dubbed videos are available in this language yet.":"لا تتوفر مقاطع فيديو مدبلجة بهذه اللغة حتى الآن."},"as":{"Dubbed videos":"ডাব কৰা ভিডিঅ'","No dubbed videos are available in this language yet.":"এই ভাষাত এতিয়ালৈকে কোনো ডাব কৰা ভিডিঅ' উপলব্ধ নহয়।"},"bg":{"Dubbed videos":"Дублирани видеоклипове","No dubbed videos are available in this language yet.":"Все още няма налични дублирани видеоклипове на този език."},"bn":{"Dubbed videos":"ডাব করা ভিডিও","No dubbed videos are available in this language yet.":"এই ভাষায় এখনো কোনো ডাব করা ভিডিও পাওয়া যায় না।"},"cs":{"Dubbed videos":"Dabovaná videa","No dubbed videos are available in this language yet.":"V tomto jazyce zatím nejsou k dispozici žádná dabovaná videa."},"da":{"Dubbed videos":"Dubbede videoer","No dubbed videos are available in this language yet.":"Ingen dubbede videoer er tilgængelige på dette sprog endnu."},"de":{"Dubbed videos":"Synchronisierte Videos","No dubbed videos are available in this language yet.":"In dieser Sprache sind noch keine synchronisierten Videos verfügbar."},"el":{"Dubbed videos":"Μεταγλωττισμένα βίντεο","No dubbed videos are available in this language yet.":"Δεν διατίθενται ακόμη μεταγλωττισμένα βίντεο σε αυτήν τη γλώσσα."},"es":{"Dubbed videos":"Vídeos doblados","No dubbed videos are available in this language yet.":"Aún no hay vídeos doblados disponibles en este idioma."},"fa":{"Dubbed videos":"ویدیوهای دوبله شده","No dubbed videos are available in this language yet.":"هنوز هیچ ویدیوی دوبله شده به این زبان موجود نیست."},"fi":{"Dubbed videos":"Dubattuja videoita","No dubbed videos are available in this language yet.":"Kopioituja videoita ei ole vielä saatavilla tällä kielellä."},"fil":{"Dubbed videos":"Mga naka-dub na video","No dubbed videos are available in this language yet.":"Wala pang naka-dub na video na available sa wikang ito."},"fr":{"Dubbed videos":"Vidéos doublées","No dubbed videos are available in this language yet.":"Aucune vidéo doublée n'est encore disponible dans cette langue."},"gu":{"Dubbed videos":"ડબ કરેલા વીડિયો","No dubbed videos are available in this language yet.":"આ ભાષામાં હજુ સુધી કોઈ ડબ કરેલા વીડિયો ઉપલબ્ધ નથી."},"he":{"Dubbed videos":"סרטונים מדובבים","No dubbed videos are available in this language yet.":"אין עדיין סרטונים מדובבים זמינים בשפה זו."},"hi":{"Dubbed videos":"डब किए गए वीडियो","No dubbed videos are available in this language yet.":"इस भाषा में अभी तक कोई डब वीडियो उपलब्ध नहीं है।"},"hu":{"Dubbed videos":"Szinkronizált videók","No dubbed videos are available in this language yet.":"Ezen a nyelven még nem állnak rendelkezésre szinkronizált videók."},"id":{"Dubbed videos":"Video yang di-dubbing","No dubbed videos are available in this language yet.":"Belum ada video yang di-dubbing dalam bahasa ini."},"it":{"Dubbed videos":"Dubbed videos","No dubbed videos are available in this language yet.":"Nessun video doppiato è ancora disponibile in questa lingua."},"ja":{"Dubbed videos":"吹き替えビデオ","No dubbed videos are available in this language yet.":"この言語で利用できる吹き替えビデオはまだありません。"},"kn":{"Dubbed videos":"ಡಬ್ ಮಾಡಿದ ವೀಡಿಯೊಗಳು","No dubbed videos are available in this language yet.":"ಈ ಭಾಷೆಯಲ್ಲಿ ಯಾವುದೇ ಡಬ್ಬಿಂಗ್ ವೀಡಿಯೊಗಳು ಇನ್ನೂ ಲಭ್ಯವಿಲ್ಲ."},"ko":{"Dubbed videos":"더빙된 비디오","No dubbed videos are available in this language yet.":"아직 이 언어로 제공되는 더빙된 동영상이 없습니다."},"ml":{"Dubbed videos":"ഡബ്ബ് ചെയ്ത വീഡിയോകൾ","No dubbed videos are available in this language yet.":"ഈ ഭാഷയിൽ ഇതുവരെ ഡബ്ബ് ചെയ്ത വീഡിയോകളൊന്നും ലഭ്യമല്ല."},"mr":{"Dubbed videos":"डब केलेले व्हिडिओ","No dubbed videos are available in this language yet.":"या भाषेत अद्याप कोणतेही डब केलेले व्हिडिओ उपलब्ध नाहीत."},"ms":{"Dubbed videos":"Video yang dialih suara","No dubbed videos are available in this language yet.":"Tiada video alih suara tersedia dalam bahasa ini lagi."},"nb":{"Dubbed videos":"Dubbede videoer","No dubbed videos are available in this language yet.":"Ingen dubbede videoer er tilgjengelige på dette språket ennå."},"ne":{"Dubbed videos":"डब गरिएका भिडियोहरू","No dubbed videos are available in this language yet.":"यस भाषामा अहिलेसम्म कुनै पनि डब गरिएका भिडियोहरू उपलब्ध छैनन्।"},"nl":{"Dubbed videos":"Gesynchroniseerde video's","No dubbed videos are available in this language yet.":"Er zijn nog geen nagesynchroniseerde video's beschikbaar in deze taal."},"or":{"Dubbed videos":"ଡବଡ୍ ଭିଡିଓଗୁଡିକ |","No dubbed videos are available in this language yet.":"ଏହି ଭାଷାରେ ଏପର୍ଯ୍ୟନ୍ତ କ d ଣସି ଡବଡ୍ ଭିଡିଓ ଉପଲବ୍ଧ ନାହିଁ |"},"pa":{"Dubbed videos":"ਡੱਬ ਕੀਤੇ ਵੀਡੀਓ","No dubbed videos are available in this language yet.":"ਇਸ ਭਾਸ਼ਾ ਵਿੱਚ ਅਜੇ ਤੱਕ ਕੋਈ ਵੀ ਡੱਬ ਕੀਤੇ ਵੀਡੀਓ ਉਪਲਬਧ ਨਹੀਂ ਹਨ।"},"pl":{"Dubbed videos":"Dubbingowane filmy","No dubbed videos are available in this language yet.":"Żadne filmy z dubbingiem nie są jeszcze dostępne w tym języku."},"pt":{"Dubbed videos":"Vídeos dublados","No dubbed videos are available in this language yet.":"Ainda não há vídeos dublados disponíveis neste idioma."},"ro":{"Dubbed videos":"Videoclipuri dublate","No dubbed videos are available in this language yet.":"Încă nu sunt disponibile videoclipuri dublate în această limbă."},"ru":{"Dubbed videos":"Дублированные видео","No dubbed videos are available in this language yet.":"На этом языке пока нет дублированных видео."},"si":{"Dubbed videos":"ඩබ් කරන ලද වීඩියෝ","No dubbed videos are available in this language yet.":"මෙම භාෂාවෙන් හඬකැවූ වීඩියෝ තවමත් නොමැත."},"sk":{"Dubbed videos":"Dabované videá","No dubbed videos are available in this language yet.":"V tomto jazyku zatiaľ nie sú dostupné žiadne dabované videá."},"sv":{"Dubbed videos":"Dubbade videor","No dubbed videos are available in this language yet.":"Inga dubbade videor är tillgängliga på detta språk än."},"ta":{"Dubbed videos":"டப்பிங் வீடியோக்கள்","No dubbed videos are available in this language yet.":"இந்த மொழியில் இதுவரை டப்பிங் வீடியோக்கள் எதுவும் கிடைக்கவில்லை."},"te":{"Dubbed videos":"డబ్బింగ్ వీడియోలు","No dubbed videos are available in this language yet.":"ఈ భాషలో డబ్బింగ్ వీడియోలు ఇంకా అందుబాటులో లేవు."},"th":{"Dubbed videos":"วิดีโอพากย์","No dubbed videos are available in this language yet.":"ยังไม่มีวิดีโอพากย์ในภาษานี้"},"tr":{"Dubbed videos":"Dublajlı videolar","No dubbed videos are available in this language yet.":"Bu dilde henüz dublajlı video mevcut değil."},"uk":{"Dubbed videos":"Дубльовані відео","No dubbed videos are available in this language yet.":"Цією мовою ще немає дубльованих відео."},"ur":{"Dubbed videos":"ڈب شدہ ویڈیوز","No dubbed videos are available in this language yet.":"اس زبان میں ابھی تک کوئی ڈب شدہ ویڈیوز دستیاب نہیں ہیں۔"},"vi":{"Dubbed videos":"Video được lồng tiếng","No dubbed videos are available in this language yet.":"Chưa có video lồng tiếng nào bằng ngôn ngữ này."},"zh-Hans":{"Dubbed videos":"配音视频","No dubbed videos are available in this language yet.":"目前还没有这种语言的配音视频。"}};
  function selectLanguage(code) {
    const url = new URL(location.href);
    url.searchParams.set('lang', code);
    url.searchParams.delete('translate');
    history.replaceState(history.state, '', url);
    try { localStorage.setItem('muvesa-interface-language', code); } catch {}
  }
  const playerLanguage = code => code === 'zh-Hans' ? 'zh-CN' : code || 'en';
  window.muvesaLocales = {dictionaries, rtl, name, addOptions, extendCopy, stored, supplemental, request, resolve, translator, localizeDocument, load, dubCopy, selectLanguage, playerLanguage};
})();
