(() => {
  const keys = ["What will my ad cost?", "Choose what you want to make. You can ask for a quote even if you’re still exploring.", "Planning estimates in USD. No payment or commitment required.", "What are you looking for?", "A short ad to test an idea", "An ad to launch or promote my brand", "A campaign across several channels", "I’m still exploring", "Estimated production budget · USD", "One 30-second brand film with script, storyboard, editing, sound design and two revision rounds.", "Customize your ad", "Optional extras. One language and one delivery format are included.", "Add a vertical version", "Add a shorter edit", "Add translated captions in one language", "Add a voiceover in one more language", "Paid media, applicable taxes and special licences are quoted separately.", "Get a quote for my ad", "One 15-second ad for one product, with one concept and one revision round.", "A 30–60-second hero film. We’ll scope the versions and channels with you.", "Tell us what you have in mind. You can request a quote without choosing a package.", "Quote to be discussed", "Planning estimate"];
  const rows = {"ar":["ما هي تكلفة إعلاني؟","اختر ما تريد القيام به. يمكنك طلب عرض أسعار حتى لو كنت لا تزال تستكشف.","تقديرات التخطيط بالدولار الأمريكي. لا يوجد دفع أو التزام مطلوب.","ما الذي تبحث عنه؟","إعلان قصير لاختبار فكرة","إعلان لإطلاق علامتي التجارية أو الترويج لها","حملة عبر عدة قنوات","مازلت أستكشف","ميزانية الإنتاج المقدرة · دولار أمريكي","فيلم العلامة التجارية مدته 30 ثانية مع السيناريو والقصة المصورة والتحرير وتصميم الصوت وجولتين للمراجعة.","تخصيص إعلانك","إضافات اختيارية. يتم تضمين لغة واحدة وتنسيق تسليم واحد.","إضافة نسخة عمودية","أضف تعديلًا أقصر","أضف التسميات التوضيحية المترجمة بلغة واحدة","أضف تعليقًا صوتيًا بلغة أخرى","يتم عرض وسائل الإعلام المدفوعة والضرائب المطبقة والتراخيص الخاصة بشكل منفصل.","الحصول على الاقتباس لإعلاني","إعلان مدته 15 ثانية لمنتج واحد، بمفهوم واحد وجولة مراجعة واحدة.","فيلم بطل مدته 30-60 ثانية. سنقوم بنطاق الإصدارات والقنوات معك.","أخبرنا بما يدور في ذهنك. يمكنك طلب عرض أسعار دون اختيار الحزمة.","اقتباس للمناقشة","تقدير التخطيط"],"as":["মোৰ বিজ্ঞাপনটোৰ মূল্য কিমান হ’ব?","আপুনি কি বনাব বিচাৰে সেইটো বাছি লওক। আপুনি এতিয়াও অন্বেষণ কৰি থাকিলেও এটা উদ্ধৃতি বিচাৰিব পাৰে৷","পৰিকল্পনা অনুমান USD ত। কোনো ধৰণৰ পেমেণ্ট বা কমিটমেণ্টৰ প্ৰয়োজন নাই।","আপুনি কি বিচাৰিছে?","এটা ধাৰণা পৰীক্ষা কৰিবলৈ এটা চুটি বিজ্ঞাপন","মোৰ ব্ৰেণ্ড আৰম্ভ বা প্ৰচাৰৰ বাবে এটা বিজ্ঞাপন","কেইবাটাও চেনেলৰ মাজেৰে এক অভিযান","এতিয়াও অন্বেষণ কৰি আছো৷","আনুমানিক উৎপাদন বাজেট · মাৰ্কিন ডলাৰ","চিত্ৰনাট্য, ষ্ট’ৰীব’ৰ্ড, সম্পাদনা, শব্দ ডিজাইন আৰু দুটা পুনৰীক্ষণ ৰাউণ্ডৰ সৈতে এখন ৩০ ছেকেণ্ডৰ ব্ৰেণ্ড ছবি।","আপোনাৰ বিজ্ঞাপনটো কাষ্টমাইজ কৰক","ঐচ্ছিক অতিৰিক্ত। এটা ভাষা আৰু এটা ডেলিভাৰী ফৰ্মেট অন্তৰ্ভুক্ত কৰা হৈছে।","এটা উলম্ব সংস্কৰণ যোগ কৰক","এটা চুটি সম্পাদনা যোগ কৰক","এটা ভাষাত অনুবাদ কৰা কেপচন যোগ কৰক","আৰু এটা ভাষাত ভইচ অভাৰ যোগ কৰক","পেইড মিডিয়া, প্ৰযোজ্য কৰ আৰু বিশেষ অনুজ্ঞাপত্ৰ পৃথকে উদ্ধৃত কৰা হয়।","মোৰ বিজ্ঞাপনৰ বাবে এটা উদ্ধৃতি লওক","এটা প্ৰডাক্টৰ বাবে এটা ১৫ ছেকেণ্ডৰ বিজ্ঞাপন, এটা কনচেপ্ট আৰু এটা ৰিভিজন ৰাউণ্ডৰ সৈতে।","৩০–৬০ ছেকেণ্ডৰ এখন নায়ক ছবি। আমি আপোনাৰ সৈতে সংস্কৰণ আৰু চেনেলসমূহৰ স্কোপ কৰিম৷","আপোনাৰ মনত কি আছে কওকচোন। আপুনি এটা সৰঞ্জাম নিৰ্ব্বাচন নকৰাকৈ এটা উদ্ধৃতি অনুৰোধ কৰিব পাৰে।","আলোচনা কৰিবলগীয়া উদ্ধৃতি","পৰিকল্পনা অনুমান"],"bg":["Колко ще струва рекламата ми?","Изберете какво искате да направите. Можете да поискате оферта, дори ако все още проучвате.","Планови оценки в USD. Не се изисква плащане или ангажимент.","какво търсиш","Кратка реклама за тестване на идея","Реклама за стартиране или популяризиране на моята марка","Кампания в няколко канала","Все още проучвам","Очакван производствен бюджет · USD","Един 30-секунден филм на марката със сценарий, сценарий, монтаж, звуков дизайн и два кръга на редакция.","Персонализирайте рекламата си","Екстри по избор. Включени са един език и един формат за доставка.","Добавете вертикална версия","Добавете по-кратка редакция","Добавете преведени надписи на един език","Добавете глас зад кадър на още един език","Платените медии, приложимите данъци и специалните лицензи се цитират отделно.","Получете оферта за моята реклама","Една 15-секундна реклама за един продукт, с една концепция и един кръг на ревизия.","30–60-секунден героичен филм. Ние ще обхванем версиите и каналите с вас.","Кажете ни какво имате предвид. Можете да поискате оферта без да избирате пакет.","Цитат за обсъждане","Планова оценка"],"bn":["আমার বিজ্ঞাপনের দাম কত হবে?","আপনি কি করতে চান তা চয়ন করুন। আপনি একটি উদ্ধৃতি চাইতে পারেন এমনকি যদি আপনি এখনও অন্বেষণ করছেন।","মার্কিন ডলারে পরিকল্পনা অনুমান। কোন অর্থপ্রদান বা প্রতিশ্রুতি প্রয়োজন.","আপনি কি খুঁজছেন?","একটি ধারণা পরীক্ষা করার জন্য একটি ছোট বিজ্ঞাপন","আমার ব্র্যান্ড চালু বা প্রচার করার জন্য একটি বিজ্ঞাপন","বিভিন্ন চ্যানেল জুড়ে প্রচারণা","আমি এখনও অন্বেষণ করছি","আনুমানিক উৎপাদন বাজেট · USD","স্ক্রিপ্ট, স্টোরিবোর্ড, এডিটিং, সাউন্ড ডিজাইন এবং দুটি রিভিশন রাউন্ড সহ একটি 30-সেকেন্ডের ব্র্যান্ড ফিল্ম।","আপনার বিজ্ঞাপন কাস্টমাইজ করুন","ঐচ্ছিক অতিরিক্ত. একটি ভাষা এবং একটি বিতরণ বিন্যাস অন্তর্ভুক্ত করা হয়েছে.","একটি উল্লম্ব সংস্করণ যোগ করুন","একটি সংক্ষিপ্ত সম্পাদনা যোগ করুন","একটি ভাষায় অনূদিত ক্যাপশন যোগ করুন","আরও একটি ভাষায় একটি ভয়েসওভার যোগ করুন","প্রদত্ত মিডিয়া, প্রযোজ্য কর এবং বিশেষ লাইসেন্স আলাদাভাবে উদ্ধৃত করা হয়।","আমার বিজ্ঞাপনের জন্য একটি উদ্ধৃতি পান","একটি পণ্যের জন্য একটি 15-সেকেন্ডের বিজ্ঞাপন, একটি ধারণা এবং একটি রিভিশন রাউন্ড সহ৷","একটি 30-60-সেকেন্ডের নায়ক চলচ্চিত্র। আমরা আপনার সাথে সংস্করণ এবং চ্যানেল স্কোপ করব।","আপনার মনে কি আছে আমাদের বলুন. আপনি একটি প্যাকেজ নির্বাচন না করে একটি উদ্ধৃতি অনুরোধ করতে পারেন.","উদ্ধৃতি আলোচনা করা হবে","পরিকল্পনা অনুমান"],"cs":["Kolik bude moje reklama stát?","Vyberte si, co chcete vyrobit. Můžete požádat o cenovou nabídku, i když stále zkoumáte.","Plánovací odhady v USD. Nevyžaduje se žádná platba ani závazek.","Co hledáte?","Krátká reklama na otestování nápadu","Reklama na spuštění nebo propagaci mé značky","Kampaň napříč několika kanály","stále zkoumám","Odhadovaný rozpočet výroby · USD","Jeden 30sekundový značkový film se scénářem, scénářem, střihem, zvukovým designem a dvěma revizními koly.","Přizpůsobte si reklamu","Volitelné doplňky. Zahrnuje jeden jazyk a jeden formát doručení.","Přidejte vertikální verzi","Přidejte kratší úpravu","Přidejte přeložené titulky v jednom jazyce","Přidejte hlasový komentář v dalším jazyce","Placená média, příslušné daně a speciální licence jsou uvedeny samostatně.","Získejte cenovou nabídku na můj inzerát","Jedna 15sekundová reklama na jeden produkt s jedním konceptem a jedním revizním kolem.","30–60sekundový film o hrdinech. Probereme s vámi verze a kanály.","Řekněte nám, co máte na mysli. Můžete požádat o cenovou nabídku bez výběru balíčku.","Citace k diskuzi","Plánovací odhad"],"da":["Hvad vil min annonce koste?","Vælg, hvad du vil lave. Du kan bede om et tilbud, selvom du stadig er ved at udforske.","Planlægningsestimater i USD. Der kræves ingen betaling eller tilsagn.","Hvad leder du efter?","En kort annonce for at teste en idé","En annonce for at lancere eller promovere mit brand","En kampagne på tværs af flere kanaler","Jeg udforsker stadig","Estimeret produktionsbudget · USD","En 30-sekunders brandfilm med manuskript, storyboard, klipning, lyddesign og to revisionsrunder.","Tilpas din annonce","Ekstraudstyr. Et sprog og et leveringsformat er inkluderet.","Tilføj en lodret version","Tilføj en kortere redigering","Tilføj oversatte billedtekster på ét sprog","Tilføj en voiceover på endnu et sprog","Betalte medier, gældende afgifter og særlige licenser er citeret separat.","Få et tilbud på min annonce","Én 15-sekunders annonce for ét produkt med ét koncept og én revisionsrunde.","En heltefilm på 30-60 sekunder. Vi tager højde for versionerne og kanalerne med dig.","Fortæl os, hvad du har i tankerne. Du kan anmode om et tilbud uden at vælge en pakke.","Citat skal diskuteres","Planlægningsoverslag"],"de":["Was kostet meine Anzeige?","Wählen Sie, was Sie machen möchten. Sie können ein Angebot anfordern, auch wenn Sie noch auf der Suche sind.","Planungsschätzungen in USD. Keine Zahlung oder Verpflichtung erforderlich.","Wonach suchst du?","Eine kurze Anzeige, um eine Idee zu testen","Eine Anzeige zur Einführung oder Förderung meiner Marke","Eine Kampagne über mehrere Kanäle","Ich bin immer noch auf der Suche","Geschätztes Produktionsbudget · USD","Ein 30-sekündiger Markenfilm mit Drehbuch, Storyboard, Schnitt, Sounddesign und zwei Überarbeitungsrunden.","Passen Sie Ihre Anzeige an","Optionale Extras. Eine Sprache und ein Lieferformat sind enthalten.","Fügen Sie eine vertikale Version hinzu","Fügen Sie eine kürzere Bearbeitung hinzu","Fügen Sie übersetzte Untertitel in einer Sprache hinzu","Fügen Sie einen Voiceover in einer weiteren Sprache hinzu","Bezahlte Medien, anfallende Steuern und Sonderlizenzen werden gesondert ausgewiesen.","Fordern Sie ein Angebot für meine Anzeige an","Eine 15-sekündige Anzeige für ein Produkt, mit einem Konzept und einer Überarbeitungsrunde.","Ein 30–60 Sekunden langer Heldenfilm. Wir stimmen die Versionen und Kanäle mit Ihnen ab.","Sagen Sie uns, was Sie vorhaben. Sie können ein Angebot anfordern, ohne ein Paket auszuwählen.","Angebot zur Diskussion","Planungsschätzung"],"el":["Τι θα κοστίσει η διαφήμισή μου;","Επιλέξτε τι θέλετε να φτιάξετε. Μπορείτε να ζητήσετε μια προσφορά ακόμα κι αν εξακολουθείτε να εξερευνάτε.","Εκτιμήσεις προγραμματισμού σε USD. Δεν απαιτείται πληρωμή ή δέσμευση.","Τι ψάχνεις;","Μια σύντομη διαφήμιση για να δοκιμάσετε μια ιδέα","Μια διαφήμιση για την κυκλοφορία ή την προώθηση της επωνυμίας μου","Μια καμπάνια σε πολλά κανάλια","ακόμα εξερευνώ","Εκτιμώμενος προϋπολογισμός παραγωγής · USD","Μία επώνυμη ταινία 30 δευτερολέπτων με σενάριο, storyboard, μοντάζ, ηχητικό σχέδιο και δύο κύκλους αναθεώρησης.","Προσαρμόστε τη διαφήμισή σας","Προαιρετικά πρόσθετα. Περιλαμβάνονται μία γλώσσα και μία μορφή παράδοσης.","Προσθέστε μια κάθετη έκδοση","Προσθέστε μια συντομότερη επεξεργασία","Προσθέστε μεταφρασμένους υπότιτλους σε μία γλώσσα","Προσθέστε μια φωνή σε μια ακόμη γλώσσα","Τα πληρωμένα μέσα ενημέρωσης, οι ισχύοντες φόροι και οι ειδικές άδειες αναφέρονται ξεχωριστά.","Λάβετε μια προσφορά για τη διαφήμισή μου","Μια διαφήμιση 15 δευτερολέπτων για ένα προϊόν, με ένα concept και έναν κύκλο αναθεώρησης.","Μια ταινία με ήρωες 30–60 δευτερολέπτων. Θα επικοινωνήσουμε μαζί σας τις εκδόσεις και τα κανάλια.","Πες μας τι έχεις στο μυαλό σου. Μπορείτε να ζητήσετε προσφορά χωρίς να επιλέξετε πακέτο.","Παράθεση προς συζήτηση","Εκτίμηση προγραμματισμού"],"es":["¿Cuánto costará mi anuncio?","Elige lo que quieres hacer. Puedes solicitar un presupuesto incluso si todavía estás explorando.","Estimaciones de planificación en USD. No se requiere pago ni compromiso.","¿Qué estás buscando?","Un anuncio corto para probar una idea.","Un anuncio para lanzar o promocionar mi marca.","Una campaña en varios canales","todavía estoy explorando","Presupuesto de producción estimado · USD","Una película de marca de 30 segundos con guión, storyboard, edición, diseño de sonido y dos rondas de revisión.","Personaliza tu anuncio","Extras opcionales. Se incluyen un idioma y un formato de entrega.","Agregar una versión vertical","Agregar una edición más corta","Agregar subtítulos traducidos en un idioma","Añade una voz en off en un idioma más","Los medios pagos, los impuestos aplicables y las licencias especiales se cotizan por separado.","Obtener una cotización para mi anuncio","Un anuncio de 15 segundos para un producto, con un concepto y una ronda de revisión.","Una película de héroes de 30 a 60 segundos. Analizaremos las versiones y los canales con usted.","Cuéntanos qué tienes en mente. Puedes solicitar presupuesto sin elegir paquete.","Cita a discutir","Estimación de planificación"],"fa":["هزینه تبلیغ من چقدر خواهد بود؟","آنچه می خواهید بسازید را انتخاب کنید. حتی اگر هنوز در حال کاوش هستید، می توانید یک قیمت درخواست کنید.","برآورد برنامه ریزی به دلار بدون نیاز به پرداخت یا تعهد","دنبال چی هستی؟","یک تبلیغ کوتاه برای آزمایش یک ایده","تبلیغی برای راه اندازی یا تبلیغ برند من","یک کمپین در چندین کانال","من هنوز در حال کاوش هستم","بودجه تخمینی تولید · USD","یک فیلم برند 30 ثانیه ای با فیلمنامه، استوری بورد، تدوین، طراحی صدا و دو دور بازبینی.","تبلیغ خود را سفارشی کنید","موارد اضافی اختیاری یک زبان و یک قالب تحویل گنجانده شده است.","یک نسخه عمودی اضافه کنید","یک ویرایش کوتاه تر اضافه کنید","زیرنویس های ترجمه شده را به یک زبان اضافه کنید","صدا را به یک زبان دیگر اضافه کنید","رسانه های پرداخت شده، مالیات های قابل اعمال و مجوزهای ویژه به طور جداگانه نقل شده است.","برای آگهی من قیمت بگیرید","یک تبلیغ 15 ثانیه ای برای یک محصول، با یک مفهوم و یک دور بازبینی.","یک فیلم قهرمان 30 تا 60 ثانیه ای. ما نسخه‌ها و کانال‌ها را با شما ارائه می‌کنیم.","آنچه را که در ذهن دارید به ما بگویید. شما می توانید بدون انتخاب بسته درخواست قیمت دهید.","نقل قول مورد بحث","برآورد برنامه ریزی"],"fi":["Mitä mainokseni maksaa?","Valitse mitä haluat tehdä. Voit pyytää tarjouksen, vaikka olisit vielä tutkimassa.","Suunnitteluarviot USD. Maksua tai sitoumusta ei vaadita.","Mitä etsit?","Lyhyt mainos idean testaamiseksi","Mainos brändini lanseeraamiseksi tai mainostamiseksi","Kampanja useissa kanavissa","tutkin edelleen","Arvioitu tuotantobudjetti · USD","Yksi 30 sekunnin merkkielokuva, jossa käsikirjoitus, kuvakäsikirjoitus, editointi, äänisuunnittelu ja kaksi tarkistuskierrosta.","Muokkaa mainostasi","Valinnaiset lisävarusteet. Mukana on yksi kieli ja yksi toimitusmuoto.","Lisää pystyversio","Lisää lyhyempi muokkaus","Lisää käännetyt tekstitykset yhdellä kielellä","Lisää selostus yhdellä kielellä","Maksullinen media, sovellettavat verot ja erikoislisenssit mainitaan erikseen.","Pyydä tarjous ilmoituksestani","Yksi 15 sekunnin mainos yhdelle tuotteelle, yhdellä konseptilla ja yhdellä tarkistuskierroksella.","30–60 sekunnin sankarielokuva. Selvitämme versiot ja kanavat kanssasi.","Kerro meille, mitä sinulla on mielessäsi. Voit pyytää tarjouksen valitsematta pakettia.","Lainaus keskustellaan","Suunnitteluarvio"],"fil":["Ano ang halaga ng aking ad?","Piliin kung ano ang gusto mong gawin. Maaari kang humingi ng quote kahit na nag-e-explore ka pa.","Mga pagtatantya sa pagpaplano sa USD. Walang kinakailangang pagbabayad o pangako.","Ano ang hinahanap mo?","Isang maikling ad upang subukan ang isang ideya","Isang ad upang ilunsad o i-promote ang aking brand","Isang campaign sa ilang channel","nag-e-explore pa ako","Tinantyang badyet sa produksyon · USD","Isang 30-segundong brand film na may script, storyboard, editing, sound design at dalawang revision rounds.","I-customize ang iyong ad","Mga opsyonal na extra. Isang wika at isang format ng paghahatid ang kasama.","Magdagdag ng patayong bersyon","Magdagdag ng mas maikling pag-edit","Magdagdag ng mga isinaling caption sa isang wika","Magdagdag ng voiceover sa isa pang wika","Ang bayad na media, mga naaangkop na buwis at mga espesyal na lisensya ay hiwalay na sinipi.","Kumuha ng quote para sa aking ad","Isang 15 segundong ad para sa isang produkto, na may isang konsepto at isang pag-ikot ng rebisyon.","Isang 30–60-segundong bayaning pelikula. Sasakupin namin ang mga bersyon at channel sa iyo.","Sabihin sa amin kung ano ang nasa isip mo. Maaari kang humiling ng isang quote nang hindi pumipili ng isang pakete.","Quote na tatalakayin","Pagtatantya sa pagpaplano"],"fr":["Combien coûtera mon annonce ?","Choisissez ce que vous voulez faire. Vous pouvez demander un devis même si vous êtes encore en exploration.","Devis de planification en USD. Aucun paiement ni engagement requis.","Qu'est-ce que tu cherches?","Une courte annonce pour tester une idée","Une publicité pour lancer ou promouvoir ma marque","Une campagne sur plusieurs canaux","j'explore toujours","Budget de production estimé · USD","Un film de marque de 30 secondes avec scénario, storyboard, montage, sound design et deux tours de révision.","Personnalisez votre annonce","Suppléments optionnels. Une langue et un format de livraison sont inclus.","Ajouter une version verticale","Ajouter une modification plus courte","Ajouter des sous-titres traduits dans une seule langue","Ajouter une voix off dans une langue supplémentaire","Les médias payants, les taxes applicables et les licences spéciales sont indiqués séparément.","Obtenir un devis pour mon annonce","Une publicité de 15 secondes pour un produit, avec un concept et un cycle de révision.","Un film de héros de 30 à 60 secondes. Nous définirons les versions et les canaux avec vous.","Dites-nous ce que vous avez en tête. Vous pouvez demander un devis sans choisir de forfait.","Devis à discuter","Devis de planification"],"gu":["મારી જાહેરાતની કિંમત શું હશે?","તમે શું બનાવવા માંગો છો તે પસંદ કરો. જો તમે હજુ પણ શોધખોળ કરી રહ્યાં હોવ તો પણ તમે ક્વોટ માટે પૂછી શકો છો.","USD માં આયોજન અંદાજ. કોઈ ચુકવણી અથવા પ્રતિબદ્ધતા જરૂરી નથી.","તમે શું શોધી રહ્યા છો?","વિચારને ચકાસવા માટે ટૂંકી જાહેરાત","મારી બ્રાંડને લોંચ કરવા અથવા પ્રમોટ કરવા માટેની જાહેરાત","વિવિધ ચેનલો પર એક ઝુંબેશ","હું હજુ પણ શોધ કરી રહ્યો છું","અંદાજિત ઉત્પાદન બજેટ · USD","સ્ક્રિપ્ટ, સ્ટોરીબોર્ડ, એડિટિંગ, સાઉન્ડ ડિઝાઇન અને બે રિવિઝન રાઉન્ડ સાથેની એક 30-સેકન્ડની બ્રાન્ડ ફિલ્મ.","તમારી જાહેરાતને કસ્ટમાઇઝ કરો","વૈકલ્પિક વધારાઓ. એક ભાષા અને એક ડિલિવરી ફોર્મેટ શામેલ છે.","ઊભી આવૃત્તિ ઉમેરો","ટૂંકું સંપાદન ઉમેરો","એક ભાષામાં અનુવાદિત કૅપ્શન્સ ઉમેરો","વધુ એક ભાષામાં વૉઇસઓવર ઉમેરો","પેઇડ મીડિયા, લાગુ કર અને ખાસ લાઇસન્સ અલગથી ટાંકવામાં આવે છે.","મારી જાહેરાત માટે ક્વોટ મેળવો","એક ઉત્પાદન માટે એક 15-સેકન્ડની જાહેરાત, એક ખ્યાલ અને એક પુનરાવર્તન રાઉન્ડ સાથે.","30-60-સેકન્ડની હીરો ફિલ્મ. અમે તમારી સાથે સંસ્કરણો અને ચેનલોને અવકાશ કરીશું.","તમારા મનમાં શું છે તે અમને જણાવો. તમે પેકેજ પસંદ કર્યા વિના ક્વોટની વિનંતી કરી શકો છો.","ક્વોટ ચર્ચા કરવા માટે","આયોજન અંદાજ"],"he":["כמה תעלה המודעה שלי?","בחר מה אתה רוצה להכין. אתה יכול לבקש הצעת מחיר גם אם אתה עדיין בוחן.","הערכות תכנון בדולר ארה\"ב. אין צורך בתשלום או התחייבות.","מה אתה מחפש?","מודעה קצרה לבדיקת רעיון","מודעה להשקה או קידום המותג שלי","קמפיין במספר ערוצים","אני עדיין בוחן","תקציב ייצור משוער · דולר","סרט מותג אחד באורך 30 שניות עם תסריט, סטוריבורד, עריכה, עיצוב סאונד ושני סבבי עדכון.","התאם אישית את המודעה שלך","תוספות אופציונליות. שפה אחת ופורמט מסירה אחד כלולים.","הוסף גרסה אנכית","הוסף עריכה קצרה יותר","הוסף כיתובים מתורגמים בשפה אחת","הוסף קריינות בשפה אחת נוספת","מדיה בתשלום, מסים רלוונטיים ורישיונות מיוחדים מצוינים בנפרד.","קבל הצעת מחיר עבור המודעה שלי","מודעה אחת של 15 שניות למוצר אחד, עם קונספט אחד וסבב עדכון אחד.","סרט גיבורים של 30–60 שניות. אנו נסתפק איתך בהיקף הגרסאות והערוצים.","ספר לנו מה יש לך בראש. ניתן לבקש הצעת מחיר מבלי לבחור חבילה.","ציטוט לדיון","אומדן תכנוני"],"hi":["मेरे विज्ञापन की लागत क्या होगी?","चुनें कि आप क्या बनाना चाहते हैं. भले ही आप अभी भी खोज कर रहे हों, आप उद्धरण मांग सकते हैं।","यूएसडी में योजना अनुमान. किसी भुगतान या प्रतिबद्धता की आवश्यकता नहीं है.","तुम क्या ढूंढ रहे हो?","किसी विचार का परीक्षण करने के लिए एक संक्षिप्त विज्ञापन","मेरे ब्रांड को लॉन्च करने या प्रचारित करने के लिए एक विज्ञापन","कई चैनलों पर एक अभियान","मैं अभी भी खोज कर रहा हूं","अनुमानित उत्पादन बजट · यूएसडी","स्क्रिप्ट, स्टोरीबोर्ड, संपादन, ध्वनि डिजाइन और दो पुनरीक्षण दौर के साथ एक 30 सेकंड की ब्रांड फिल्म।","अपना विज्ञापन अनुकूलित करें","वैकल्पिक अतिरिक्त. एक भाषा और एक वितरण प्रारूप शामिल है।","एक लंबवत संस्करण जोड़ें","एक छोटा संपादन जोड़ें","एक भाषा में अनुवादित कैप्शन जोड़ें","किसी अन्य भाषा में वॉयसओवर जोड़ें","भुगतान किया गया मीडिया, लागू कर और विशेष लाइसेंस अलग से उद्धृत किए गए हैं।","मेरे विज्ञापन के लिए एक उद्धरण प्राप्त करें","एक उत्पाद के लिए एक 15-सेकंड का विज्ञापन, एक अवधारणा और एक संशोधन दौर के साथ।","30-60 सेकंड की हीरो फिल्म। हम आपके साथ संस्करणों और चैनलों का दायरा बढ़ाएंगे।","हमें बताएं कि आपके मन में क्या है. आप पैकेज चुने बिना कोटेशन का अनुरोध कर सकते हैं।","चर्चा के लिए उद्धरण","योजना अनुमान"],"hu":["Mennyibe kerül a hirdetésem?","Válassza ki, mit szeretne készíteni. Akkor is kérhet árajánlatot, ha még keresgél.","Tervezési becslések USD-ben. Nincs szükség fizetésre vagy kötelezettségvállalásra.","Mit keres?","Rövid hirdetés egy ötlet tesztelésére","Hirdetés a márkám bevezetésére vagy népszerűsítésére","Kampány több csatornán keresztül","még kutatom","Becsült gyártási költségkeret · USD","Egy 30 másodperces márkafilm forgatókönyvvel, storyboarddal, vágással, hangtervezéssel és két átdolgozással.","Szabja személyre hirdetését","Opcionális extrák. Egy nyelvet és egy szállítási formátumot tartalmaz.","Függőleges változat hozzáadása","Adjon hozzá egy rövidebb szerkesztést","Adjon hozzá lefordított feliratokat egy nyelven","Adjon hozzá beszédhangot még egy nyelven","A fizetett média, a vonatkozó adók és a speciális licencek külön feltüntetésre kerülnek.","Kérjen árajánlatot hirdetésemre","Egy 15 másodperces hirdetés egy termékhez, egy koncepcióval és egy felülvizsgálati körrel.","30-60 másodperces hősfilm. A verziókat és a csatornákat áttekintjük Önnel.","Mondja el, mire gondol. Csomagválasztás nélkül is kérhet árajánlatot.","Megvitatandó idézet","Tervezési becslés"],"id":["Berapa biaya iklan saya?","Pilih apa yang ingin Anda buat. Anda dapat meminta penawaran meskipun Anda masih menjelajah.","Perkiraan perencanaan dalam USD. Tidak diperlukan pembayaran atau komitmen.","Anda cari apa?","Iklan singkat untuk menguji sebuah ide","Iklan untuk meluncurkan atau mempromosikan merek saya","Kampanye di beberapa saluran","Saya masih menjelajah","Perkiraan anggaran produksi · Rp","Satu film merek berdurasi 30 detik dengan naskah, storyboard, pengeditan, desain suara, dan dua putaran revisi.","Sesuaikan iklan Anda","Ekstra opsional. Satu bahasa dan satu format pengiriman disertakan.","Tambahkan versi vertikal","Tambahkan hasil edit yang lebih pendek","Tambahkan teks terjemahan dalam satu bahasa","Tambahkan sulih suara dalam satu bahasa lagi","Media berbayar, pajak yang berlaku, dan lisensi khusus dikutip secara terpisah.","Dapatkan penawaran untuk iklan saya","Satu iklan berdurasi 15 detik untuk satu produk, dengan satu konsep dan satu putaran revisi.","Film pahlawan berdurasi 30–60 detik. Kami akan membahas versi dan salurannya bersama Anda.","Beritahu kami apa yang ada dalam pikiran Anda. Anda dapat meminta penawaran tanpa memilih paket.","Kutipan untuk dibahas","Perkiraan perencanaan"],"it":["Quanto costerà il mio annuncio?","Scegli cosa vuoi realizzare. Puoi chiedere un preventivo anche se stai ancora esplorando.","Stime di pianificazione in USD. Nessun pagamento o impegno richiesto.","Che cosa sta cercando?","Un breve annuncio per testare un'idea","Un annuncio per lanciare o promuovere il mio marchio","Una campagna su più canali","Sto ancora esplorando","Budget di produzione stimato · USD","Un film brandizzato di 30 secondi con sceneggiatura, storyboard, montaggio, sound design e due cicli di revisione.","Personalizza il tuo annuncio","Extra opzionali. Sono inclusi una lingua e un formato di consegna.","Aggiungi una versione verticale","Aggiungi una modifica più breve","Aggiungi sottotitoli tradotti in una lingua","Aggiungi una voce fuori campo in un'altra lingua","I mezzi a pagamento, le tasse applicabili e le licenze speciali sono quotati separatamente.","Richiedi un preventivo per il mio annuncio","Un annuncio di 15 secondi per un prodotto, con un concetto e un ciclo di revisione.","Un film di eroi di 30-60 secondi. Esamineremo insieme a te le versioni e i canali.","Raccontaci cosa hai in mente. Puoi richiedere un preventivo senza scegliere un pacchetto.","Citazione da discutere","Stima della pianificazione"],"ja":["私の広告の費用はいくらですか?","作りたいものを選んでください。検討中であってもお見積りを依頼することができます。","計画の見積もりは米ドルで表示されます。支払いや約束は必要ありません。","何を探していますか？","アイデアをテストするための短い広告","私のブランドを立ち上げまたは宣伝するための広告","複数のチャネルにわたるキャンペーン","まだ模索中です","推定制作予算 · 米ドル","脚本、絵コンテ、編集、サウンド デザイン、2 回の改訂を含む 30 秒のブランド フィルム 1 つ。","広告をカスタマイズする","オプションの追加物。 1 つの言語と 1 つの配信形式が含まれています。","縦バージョンを追加","短い編集を追加する","1 つの言語に翻訳されたキャプションを追加する","もう 1 つの言語でナレーションを追加する","有料メディア、適用される税金、特別なライセンスは別途お見積りとなります。","広告の見積もりを取得する","1 つの製品に対して 1 つの 15 秒広告、1 つのコンセプトと 1 つの改訂ラウンド。","30 ～ 60 秒のヒーロー映画。バージョンとチャネルの範囲を確認します。","あなたが考えていることを教えてください。パッケージを選択せず​​に見積りを依頼することもできます。","議論される引用","計画見積り"],"kn":["ನನ್ನ ಜಾಹೀರಾತಿನ ಬೆಲೆ ಎಷ್ಟು?","ನೀವು ಮಾಡಲು ಬಯಸುವದನ್ನು ಆರಿಸಿ. ನೀವು ಇನ್ನೂ ಅನ್ವೇಷಿಸುತ್ತಿದ್ದರೂ ಸಹ ನೀವು ಉಲ್ಲೇಖವನ್ನು ಕೇಳಬಹುದು.","USD ನಲ್ಲಿ ಯೋಜನಾ ಅಂದಾಜುಗಳು. ಯಾವುದೇ ಪಾವತಿ ಅಥವಾ ಬದ್ಧತೆಯ ಅಗತ್ಯವಿಲ್ಲ.","ನೀವು ಏನು ಹುಡುಕುತ್ತಿದ್ದೀರಿ?","ಕಲ್ಪನೆಯನ್ನು ಪರೀಕ್ಷಿಸಲು ಒಂದು ಸಣ್ಣ ಜಾಹೀರಾತು","ನನ್ನ ಬ್ರ್ಯಾಂಡ್ ಅನ್ನು ಪ್ರಾರಂಭಿಸಲು ಅಥವಾ ಪ್ರಚಾರ ಮಾಡಲು ಜಾಹೀರಾತು","ಹಲವಾರು ಚಾನಲ್‌ಗಳಲ್ಲಿ ಪ್ರಚಾರ","ನಾನು ಇನ್ನೂ ಅನ್ವೇಷಿಸುತ್ತಿದ್ದೇನೆ","ಅಂದಾಜು ಉತ್ಪಾದನಾ ಬಜೆಟ್ · USD","ಸ್ಕ್ರಿಪ್ಟ್, ಸ್ಟೋರಿಬೋರ್ಡ್, ಎಡಿಟಿಂಗ್, ಧ್ವನಿ ವಿನ್ಯಾಸ ಮತ್ತು ಎರಡು ಪರಿಷ್ಕರಣೆ ಸುತ್ತುಗಳೊಂದಿಗೆ ಒಂದು 30-ಸೆಕೆಂಡ್ ಬ್ರಾಂಡ್ ಫಿಲ್ಮ್.","ನಿಮ್ಮ ಜಾಹೀರಾತನ್ನು ಕಸ್ಟಮೈಸ್ ಮಾಡಿ","ಐಚ್ಛಿಕ ಹೆಚ್ಚುವರಿಗಳು. ಒಂದು ಭಾಷೆ ಮತ್ತು ಒಂದು ವಿತರಣಾ ಸ್ವರೂಪವನ್ನು ಸೇರಿಸಲಾಗಿದೆ.","ಲಂಬ ಆವೃತ್ತಿಯನ್ನು ಸೇರಿಸಿ","ಚಿಕ್ಕ ಸಂಪಾದನೆಯನ್ನು ಸೇರಿಸಿ","ಒಂದು ಭಾಷೆಯಲ್ಲಿ ಅನುವಾದಿತ ಶೀರ್ಷಿಕೆಗಳನ್ನು ಸೇರಿಸಿ","ಇನ್ನೊಂದು ಭಾಷೆಯಲ್ಲಿ ವಾಯ್ಸ್‌ಓವರ್ ಸೇರಿಸಿ","ಪಾವತಿಸಿದ ಮಾಧ್ಯಮ, ಅನ್ವಯವಾಗುವ ತೆರಿಗೆಗಳು ಮತ್ತು ವಿಶೇಷ ಪರವಾನಗಿಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಉಲ್ಲೇಖಿಸಲಾಗಿದೆ.","ನನ್ನ ಜಾಹೀರಾತಿಗೆ ಉಲ್ಲೇಖವನ್ನು ಪಡೆಯಿರಿ","ಒಂದು ಉತ್ಪನ್ನಕ್ಕಾಗಿ ಒಂದು 15-ಸೆಕೆಂಡ್ ಜಾಹೀರಾತು, ಒಂದು ಪರಿಕಲ್ಪನೆ ಮತ್ತು ಒಂದು ಪರಿಷ್ಕರಣೆ ಸುತ್ತು.","30-60-ಸೆಕೆಂಡ್ ಹೀರೋ ಚಿತ್ರ. ನಾವು ನಿಮ್ಮೊಂದಿಗೆ ಆವೃತ್ತಿಗಳು ಮತ್ತು ಚಾನಲ್‌ಗಳನ್ನು ಸ್ಕೋಪ್ ಮಾಡುತ್ತೇವೆ.","ನಿಮ್ಮ ಮನಸ್ಸಿನಲ್ಲಿರುವುದನ್ನು ನಮಗೆ ತಿಳಿಸಿ. ಪ್ಯಾಕೇಜ್ ಅನ್ನು ಆಯ್ಕೆ ಮಾಡದೆಯೇ ನೀವು ಉಲ್ಲೇಖವನ್ನು ವಿನಂತಿಸಬಹುದು.","ಚರ್ಚಿಸಬೇಕಾದ ಉಲ್ಲೇಖ","ಯೋಜನಾ ಅಂದಾಜು"],"ko":["내 광고 비용은 얼마입니까?","만들고 싶은 것을 선택하세요. 아직 탐색 중이더라도 견적을 요청할 수 있습니다.","계획 견적은 USD로 표시됩니다. 지불이나 약정이 필요하지 않습니다.","무엇을 찾고 계신가요?","아이디어를 테스트하기 위한 짧은 광고","내 브랜드를 출시하거나 홍보하기 위한 광고","여러 채널에 걸친 캠페인","아직 탐색 중이에요","예상 제작예산 · USD","대본, 스토리보드, 편집, 사운드 디자인 및 두 번의 수정 라운드가 포함된 30초짜리 브랜드 영화 1편.","광고를 맞춤설정하세요","선택적 추가 사항. 하나의 언어와 하나의 전달 형식이 포함됩니다.","세로 버전 추가","더 짧은 수정사항 추가","한 언어로 번역된 캡션 추가","하나 이상의 언어로 음성 해설 추가","유료 미디어, 해당 세금 및 특별 라이센스는 별도로 견적됩니다.","내 광고에 대한 견적 받기","하나의 컨셉과 하나의 수정 라운드가 포함된 하나의 제품에 대한 하나의 15초 광고입니다.","30~60초짜리 영웅영화. 우리는 귀하와 함께 버전과 채널의 범위를 정할 것입니다.","염두에 두고 있는 사항을 알려주십시오. 패키지를 선택하지 않고도 견적을 요청할 수 있습니다.","논의할 견적","기획견적"],"ml":["എൻ്റെ പരസ്യത്തിന് എന്ത് വില വരും?","നിങ്ങൾ നിർമ്മിക്കാൻ ആഗ്രഹിക്കുന്നത് തിരഞ്ഞെടുക്കുക. നിങ്ങൾ ഇപ്പോഴും പര്യവേക്ഷണം നടത്തുകയാണെങ്കിൽപ്പോലും നിങ്ങൾക്ക് ഒരു ഉദ്ധരണി ആവശ്യപ്പെടാം.","USD-ൽ പ്ലാനിംഗ് എസ്റ്റിമേറ്റ്. പേയ്‌മെൻ്റോ പ്രതിബദ്ധതയോ ആവശ്യമില്ല.","എന്താണ് നിങ്ങൾ തിരയുന്നത്?","ഒരു ആശയം പരീക്ഷിക്കുന്നതിനുള്ള ഒരു ചെറിയ പരസ്യം","എൻ്റെ ബ്രാൻഡ് സമാരംഭിക്കാനോ പ്രമോട്ട് ചെയ്യാനോ ഉള്ള ഒരു പരസ്യം","നിരവധി ചാനലുകളിൽ ഒരു പ്രചാരണം","ഞാൻ ഇപ്പോഴും പര്യവേക്ഷണം ചെയ്യുന്നു","കണക്കാക്കിയ ഉൽപ്പാദന ബജറ്റ് · USD","സ്ക്രിപ്റ്റ്, സ്റ്റോറിബോർഡ്, എഡിറ്റിംഗ്, സൗണ്ട് ഡിസൈൻ, രണ്ട് റിവിഷൻ റൗണ്ടുകൾ എന്നിവയുള്ള ഒരു 30 സെക്കൻഡ് ബ്രാൻഡ് ഫിലിം.","നിങ്ങളുടെ പരസ്യം ഇഷ്ടാനുസൃതമാക്കുക","ഓപ്ഷണൽ എക്സ്ട്രാകൾ. ഒരു ഭാഷയും ഒരു ഡെലിവറി ഫോർമാറ്റും ഉൾപ്പെടുത്തിയിട്ടുണ്ട്.","ഒരു ലംബ പതിപ്പ് ചേർക്കുക","ഒരു ചെറിയ എഡിറ്റ് ചേർക്കുക","ഒരു ഭാഷയിൽ വിവർത്തനം ചെയ്ത അടിക്കുറിപ്പുകൾ ചേർക്കുക","മറ്റൊരു ഭാഷയിൽ വോയ്‌സ്ഓവർ ചേർക്കുക","പണമടച്ച മീഡിയ, ബാധകമായ നികുതികൾ, പ്രത്യേക ലൈസൻസുകൾ എന്നിവ പ്രത്യേകം ഉദ്ധരിക്കുന്നു.","എൻ്റെ പരസ്യത്തിന് ഒരു ഉദ്ധരണി നേടുക","ഒരു ഉൽപ്പന്നത്തിനായുള്ള ഒരു 15 സെക്കൻഡ് പരസ്യം, ഒരു ആശയവും ഒരു പുനരവലോകന റൗണ്ടും.","30-60 സെക്കൻഡ് ദൈർഘ്യമുള്ള ഒരു ഹീറോ ഫിലിം. പതിപ്പുകളും ചാനലുകളും ഞങ്ങൾ നിങ്ങളോടൊപ്പം കണ്ടെത്തും.","നിങ്ങളുടെ മനസ്സിലുള്ളത് ഞങ്ങളോട് പറയുക. ഒരു പാക്കേജ് തിരഞ്ഞെടുക്കാതെ തന്നെ നിങ്ങൾക്ക് ഒരു ഉദ്ധരണി അഭ്യർത്ഥിക്കാം.","ചർച്ച ചെയ്യേണ്ട ഉദ്ധരണി","പ്ലാനിംഗ് എസ്റ്റിമേറ്റ്"],"mr":["माझ्या जाहिरातीची किंमत किती असेल?","तुम्हाला काय बनवायचे आहे ते निवडा. तुम्ही अद्याप एक्सप्लोर करत असलात तरीही तुम्ही कोट मागू शकता.","USD मध्ये नियोजन अंदाज. कोणतेही पेमेंट किंवा वचनबद्धता आवश्यक नाही.","आपण काय शोधत आहात?","कल्पना तपासण्यासाठी एक छोटी जाहिरात","माझ्या ब्रँड लाँच किंवा प्रचार करण्यासाठी जाहिरात","अनेक चॅनेलवर मोहीम","मी अजून शोधत आहे","अंदाजे उत्पादन बजेट · USD","स्क्रिप्ट, स्टोरीबोर्ड, संपादन, ध्वनी डिझाइन आणि दोन पुनरावृत्ती फेऱ्यांसह एक 30-सेकंदाचा ब्रँड चित्रपट.","तुमची जाहिरात सानुकूल करा","पर्यायी अतिरिक्त. एक भाषा आणि एक वितरण स्वरूप समाविष्ट आहे.","अनुलंब आवृत्ती जोडा","एक लहान संपादन जोडा","एका भाषेत अनुवादित मथळे जोडा","आणखी एका भाषेत व्हॉइसओव्हर जोडा","सशुल्क माध्यम, लागू कर आणि विशेष परवाने स्वतंत्रपणे उद्धृत केले आहेत.","माझ्या जाहिरातीसाठी एक कोट मिळवा","एका उत्पादनासाठी एक 15-सेकंद जाहिरात, एक संकल्पना आणि एक पुनरावृत्ती फेरी.","30-60 सेकंदाचा नायक चित्रपट. आम्ही तुमच्यासोबत आवृत्त्या आणि चॅनेल स्कोप करू.","तुमच्या मनात काय आहे ते सांगा. तुम्ही पॅकेज न निवडता कोटची विनंती करू शकता.","चर्चा करण्यासाठी कोट","नियोजन अंदाज"],"ms":["Apakah kos iklan saya?","Pilih apa yang anda mahu buat. Anda boleh meminta sebut harga walaupun anda masih meneroka.","Anggaran perancangan dalam USD. Tiada bayaran atau komitmen diperlukan.","Apa yang anda cari?","Iklan ringkas untuk menguji idea","Iklan untuk melancarkan atau mempromosikan jenama saya","Kempen merentas beberapa saluran","Saya masih meneroka","Anggaran belanjawan pengeluaran · USD","Satu filem jenama 30 saat dengan skrip, papan cerita, penyuntingan, reka bentuk bunyi dan dua pusingan semakan.","Sesuaikan iklan anda","Tambahan pilihan. Satu bahasa dan satu format penghantaran disertakan.","Tambah versi menegak","Tambah suntingan yang lebih pendek","Tambahkan kapsyen terjemahan dalam satu bahasa","Tambahkan alih suara dalam satu lagi bahasa","Media berbayar, cukai yang dikenakan dan lesen khas disebut secara berasingan.","Dapatkan sebut harga untuk iklan saya","Satu iklan 15 saat untuk satu produk, dengan satu konsep dan satu pusingan semakan.","Filem wira 30–60 saat. Kami akan merangkumi versi dan saluran dengan anda.","Beritahu kami apa yang anda fikirkan. Anda boleh meminta sebut harga tanpa memilih pakej.","Petikan untuk dibincangkan","Anggaran perancangan"],"nb":["Hva vil annonsen min koste?","Velg hva du vil lage. Du kan be om et tilbud selv om du fortsatt utforsker.","Planleggingsestimater i USD. Ingen betaling eller forpliktelse kreves.","Hva leter du etter?","En kort annonse for å teste en idé","En annonse for å lansere eller markedsføre merkevaren min","En kampanje på tvers av flere kanaler","Jeg utforsker fortsatt","Estimert produksjonsbudsjett · USD","Én 30-sekunders merkefilm med manus, storyboard, klipping, lyddesign og to revisjonsrunder.","Tilpass annonsen din","Tilleggsutstyr. Ett språk og ett leveringsformat er inkludert.","Legg til en vertikal versjon","Legg til en kortere redigering","Legg til oversatte bildetekster på ett språk","Legg til en voiceover på ett språk til","Betalte medier, gjeldende avgifter og spesielle lisenser er oppgitt separat.","Få et tilbud på annonsen min","Én 15-sekunders annonse for ett produkt, med ett konsept og én revisjonsrunde.","En heltefilm på 30–60 sekunder. Vi tar for deg versjonene og kanalene.","Fortell oss hva du har i tankene. Du kan be om et tilbud uten å velge pakke.","Sitat skal diskuteres","Planestimat"],"ne":["मेरो विज्ञापनको लागत के हुनेछ?","तपाई के बनाउन चाहानुहुन्छ छान्नुहोस्। तपाईंले अझै अन्वेषण गरिरहनुभएको भए पनि तपाईंले उद्धरणको लागि सोध्न सक्नुहुन्छ।","USD मा योजना अनुमान। कुनै भुक्तानी वा प्रतिबद्धता आवश्यक छैन।","के खोज्दै हुनुहुन्छ?","एक विचार परीक्षण गर्न छोटो विज्ञापन","मेरो ब्रान्ड सुरु गर्न वा प्रचार गर्नको लागि एउटा विज्ञापन","धेरै च्यानलहरूमा एक अभियान","म अझै अन्वेषण गर्दैछु","अनुमानित उत्पादन बजेट · USD","स्क्रिप्ट, स्टोरीबोर्ड, सम्पादन, साउन्ड डिजाइन र दुई रिभिजन राउन्ड सहितको एउटा ३० सेकेन्डको ब्रान्ड फिल्म।","आफ्नो विज्ञापन अनुकूलित गर्नुहोस्","वैकल्पिक अतिरिक्त। एउटा भाषा र एउटा डेलिभरी ढाँचा समावेश छ।","ठाडो संस्करण थप्नुहोस्","छोटो सम्पादन थप्नुहोस्","एउटै भाषामा अनुवादित क्याप्शनहरू थप्नुहोस्","अर्को भाषामा भ्वाइसओभर थप्नुहोस्","भुक्तान गरिएको मिडिया, लागू करहरू र विशेष इजाजतपत्रहरू अलग रूपमा उद्धृत गरिएको छ।","मेरो विज्ञापनको लागि उद्धरण प्राप्त गर्नुहोस्","एउटा उत्पादनको लागि एउटा 15-सेकेन्डको विज्ञापन, एउटा अवधारणा र एउटा संशोधन राउन्डको साथ।","३०–६० सेकेन्डको नायक फिल्म। हामी तपाइँसँग संस्करणहरू र च्यानलहरू स्कोप गर्नेछौं।","तपाईको दिमागमा के छ हामीलाई भन्नुहोस्। तपाइँ प्याकेज छनौट नगरी उद्धरण अनुरोध गर्न सक्नुहुन्छ।","उद्धरण छलफल गर्न","योजना अनुमान"],"nl":["Wat kost mijn advertentie?","Kies wat je wilt maken. U kunt een offerte aanvragen, zelfs als u nog aan het verkennen bent.","Planningsschattingen in USD. Geen betaling of verplichting vereist.","Waar bent u naar op zoek?","Een korte advertentie om een idee te testen","Een advertentie om mijn merk te lanceren of te promoten","Een campagne via meerdere kanalen","Ik ben nog steeds aan het verkennen","Geschat productiebudget · USD","Eén merkfilm van 30 seconden met script, storyboard, montage, sounddesign en twee revisierondes.","Pas uw advertentie aan","Optionele extra's. Er is één taal en één leveringsformaat inbegrepen.","Voeg een verticale versie toe","Voeg een kortere bewerking toe","Voeg vertaalde bijschriften in één taal toe","Voeg een voice-over toe in nog een taal","Betaalde media, toepasselijke belastingen en speciale licenties worden afzonderlijk vermeld.","Vraag een offerte aan voor mijn advertentie","Eén advertentie van 15 seconden voor één product, met één concept en één revisieronde.","Een heldenfilm van 30-60 seconden. Samen met u bekijken we de versies en kanalen.","Vertel ons wat u in gedachten heeft. U kunt een offerte aanvragen zonder een pakket te kiezen.","Citaat te bespreken","Planningsschatting"],"or":["ମୋର ବିଜ୍ଞାପନର ମୂଲ୍ୟ କ’ଣ ହେବ?","ଆପଣ ଯାହା କରିବାକୁ ଚାହୁଁଛନ୍ତି ତାହା ବାଛନ୍ତୁ | ଯଦିଓ ଆପଣ ଏପର୍ଯ୍ୟନ୍ତ ଅନୁସନ୍ଧାନ କରୁଛନ୍ତି ତଥାପି ଆପଣ ଏକ କୋଟ୍ ମାଗିପାରିବେ |","USD ରେ ଯୋଜନା ଆକଳନ | କ payment ଣସି ଦେୟ କିମ୍ବା ପ୍ରତିବଦ୍ଧତା ଆବଶ୍ୟକ ନାହିଁ |","ତୁମେ କଣ ଖୋଜୁଛ?","ଏକ ଧାରଣା ପରୀକ୍ଷା କରିବାକୁ ଏକ ଛୋଟ ବିଜ୍ଞାପନ |","ମୋ ବ୍ରାଣ୍ଡ ଲଞ୍ଚ କିମ୍ବା ପ୍ରୋତ୍ସାହିତ କରିବାକୁ ଏକ ବିଜ୍ଞାପନ |","ଅନେକ ଚ୍ୟାନେଲରେ ଏକ ଅଭିଯାନ |","ମୁଁ ତଥାପି ଅନୁସନ୍ଧାନ କରୁଛି","ଆନୁମାନିକ ଉତ୍ପାଦନ ବଜେଟ୍ · USD |","ସ୍କ୍ରିପ୍ଟ, ଷ୍ଟୋରୀବୋର୍ଡ, ଏଡିଟିଂ, ସାଉଣ୍ଡ ଡିଜାଇନ୍ ଏବଂ ଦୁଇଟି ରିଭିଜନ୍ ରାଉଣ୍ଡ ସହିତ ଗୋଟିଏ 30 ସେକେଣ୍ଡ୍ ବ୍ରାଣ୍ଡ ଫିଲ୍ମ |","ଆପଣଙ୍କର ବିଜ୍ଞାପନ କଷ୍ଟମାଇଜ୍ କରନ୍ତୁ |","ବ tion କଳ୍ପିକ ଅତିରିକ୍ତ ଗୋଟିଏ ଭାଷା ଏବଂ ଗୋଟିଏ ବିତରଣ ଫର୍ମାଟ୍ ଅନ୍ତର୍ଭୂକ୍ତ କରାଯାଇଛି |","ଏକ ଭୂଲମ୍ବ ସଂସ୍କରଣ ଯୋଡନ୍ତୁ |","ଏକ ଛୋଟ ସଂପାଦନା ଯୋଡନ୍ତୁ |","ଗୋଟିଏ ଭାଷାରେ ଅନୁବାଦିତ କ୍ୟାପସନ୍ ଯୋଡନ୍ତୁ |","ଆଉ ଏକ ଭାଷାରେ ଏକ ଭଏସ୍ ଓଭର ଯୋଡନ୍ତୁ |","ଦେୟ ଗଣମାଧ୍ୟମ, ପ୍ରଯୁଜ୍ୟ କର ଏବଂ ସ୍ୱତନ୍ତ୍ର ଲାଇସେନ୍ସଗୁଡିକ ପୃଥକ ଭାବରେ ଉଦ୍ଧୃତ ହୋଇଛି |","ମୋ ବିଜ୍ଞାପନ ପାଇଁ ଏକ କୋଟ୍ ପାଆନ୍ତୁ |","ଗୋଟିଏ ଉତ୍ପାଦ ପାଇଁ ଗୋଟିଏ 15 ସେକେଣ୍ଡର ବିଜ୍ଞାପନ, ଗୋଟିଏ ଧାରଣା ଏବଂ ଗୋଟିଏ ସଂଶୋଧନ ରାଉଣ୍ଡ ସହିତ |","ଏକ 30-60 ସେକେଣ୍ଡ୍ ହିରୋ ଚଳଚ୍ଚିତ୍ର | ଆମେ ଆପଣଙ୍କ ସହିତ ସଂସ୍କରଣ ଏବଂ ଚ୍ୟାନେଲଗୁଡିକୁ ପରିସରଭୁକ୍ତ କରିବୁ |","ତୁମର ମନରେ କଣ ଅଛି ଆମକୁ କୁହ | ଆପଣ ଏକ ପ୍ୟାକେଜ୍ ଚୟନ ନକରି ଏକ କୋଟ୍ ଅନୁରୋଧ କରିପାରିବେ |","ଆଲୋଚନା ହେବାକୁ ଥିବା ଉଦ୍ଧୃତି |","ଯୋଜନା ଆକଳନ"],"pa":["ਮੇਰੇ ਵਿਗਿਆਪਨ ਦੀ ਕੀਮਤ ਕੀ ਹੋਵੇਗੀ?","ਚੁਣੋ ਕਿ ਤੁਸੀਂ ਕੀ ਬਣਾਉਣਾ ਚਾਹੁੰਦੇ ਹੋ। ਤੁਸੀਂ ਹਵਾਲਾ ਮੰਗ ਸਕਦੇ ਹੋ ਭਾਵੇਂ ਤੁਸੀਂ ਅਜੇ ਵੀ ਖੋਜ ਕਰ ਰਹੇ ਹੋ।","USD ਵਿੱਚ ਯੋਜਨਾਬੰਦੀ ਅਨੁਮਾਨ। ਕੋਈ ਭੁਗਤਾਨ ਜਾਂ ਵਚਨਬੱਧਤਾ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।","ਤੁਸੀਂ ਕੀ ਲੱਭ ਰਹੇ ਹੋ?","ਇੱਕ ਵਿਚਾਰ ਦੀ ਜਾਂਚ ਕਰਨ ਲਈ ਇੱਕ ਛੋਟਾ ਵਿਗਿਆਪਨ","ਮੇਰੇ ਬ੍ਰਾਂਡ ਨੂੰ ਲਾਂਚ ਕਰਨ ਜਾਂ ਪ੍ਰਚਾਰ ਕਰਨ ਲਈ ਇੱਕ ਵਿਗਿਆਪਨ","ਕਈ ਚੈਨਲਾਂ ਵਿੱਚ ਇੱਕ ਮੁਹਿੰਮ","ਮੈਂ ਅਜੇ ਵੀ ਖੋਜ ਕਰ ਰਿਹਾ/ਰਹੀ ਹਾਂ","ਅਨੁਮਾਨਿਤ ਉਤਪਾਦਨ ਬਜਟ · USD","ਸਕ੍ਰਿਪਟ, ਸਟੋਰੀਬੋਰਡ, ਸੰਪਾਦਨ, ਸਾਊਂਡ ਡਿਜ਼ਾਈਨ ਅਤੇ ਦੋ ਸੰਸ਼ੋਧਨ ਦੌਰ ਦੇ ਨਾਲ ਇੱਕ 30-ਸਕਿੰਟ ਦੀ ਬ੍ਰਾਂਡ ਫਿਲਮ।","ਆਪਣੇ ਵਿਗਿਆਪਨ ਨੂੰ ਅਨੁਕੂਲਿਤ ਕਰੋ","ਵਿਕਲਪਿਕ ਵਾਧੂ। ਇੱਕ ਭਾਸ਼ਾ ਅਤੇ ਇੱਕ ਡਿਲਿਵਰੀ ਫਾਰਮੈਟ ਸ਼ਾਮਲ ਹਨ।","ਇੱਕ ਲੰਬਕਾਰੀ ਸੰਸਕਰਣ ਸ਼ਾਮਲ ਕਰੋ","ਇੱਕ ਛੋਟਾ ਸੰਪਾਦਨ ਸ਼ਾਮਲ ਕਰੋ","ਇੱਕ ਭਾਸ਼ਾ ਵਿੱਚ ਅਨੁਵਾਦਿਤ ਸੁਰਖੀਆਂ ਸ਼ਾਮਲ ਕਰੋ","ਇੱਕ ਹੋਰ ਭਾਸ਼ਾ ਵਿੱਚ ਇੱਕ ਵੌਇਸਓਵਰ ਸ਼ਾਮਲ ਕਰੋ","ਭੁਗਤਾਨ ਕੀਤਾ ਮੀਡੀਆ, ਲਾਗੂ ਟੈਕਸ ਅਤੇ ਵਿਸ਼ੇਸ਼ ਲਾਇਸੰਸ ਵੱਖਰੇ ਤੌਰ 'ਤੇ ਦਿੱਤੇ ਗਏ ਹਨ।","ਮੇਰੇ ਵਿਗਿਆਪਨ ਲਈ ਇੱਕ ਹਵਾਲਾ ਪ੍ਰਾਪਤ ਕਰੋ","ਇੱਕ ਉਤਪਾਦ ਲਈ ਇੱਕ 15-ਸਕਿੰਟ ਦਾ ਵਿਗਿਆਪਨ, ਇੱਕ ਸੰਕਲਪ ਅਤੇ ਇੱਕ ਸੰਸ਼ੋਧਨ ਦੌਰ ਦੇ ਨਾਲ।","ਇੱਕ 30-60-ਸੈਕਿੰਡ ਦੀ ਹੀਰੋ ਫਿਲਮ। ਅਸੀਂ ਤੁਹਾਡੇ ਨਾਲ ਸੰਸਕਰਣਾਂ ਅਤੇ ਚੈਨਲਾਂ ਦਾ ਘੇਰਾ ਬਣਾਵਾਂਗੇ।","ਸਾਨੂੰ ਦੱਸੋ ਕਿ ਤੁਹਾਡੇ ਮਨ ਵਿੱਚ ਕੀ ਹੈ। ਤੁਸੀਂ ਇੱਕ ਪੈਕੇਜ ਦੀ ਚੋਣ ਕੀਤੇ ਬਿਨਾਂ ਇੱਕ ਹਵਾਲਾ ਦੀ ਬੇਨਤੀ ਕਰ ਸਕਦੇ ਹੋ।","ਚਰਚਾ ਕਰਨ ਲਈ ਹਵਾਲਾ","ਯੋਜਨਾਬੰਦੀ ਦਾ ਅਨੁਮਾਨ"],"pl":["Ile będzie kosztować moja reklama?","Wybierz, co chcesz zrobić. Możesz poprosić o wycenę, nawet jeśli nadal szukasz.","Szacunki planistyczne w USD. Nie jest wymagana żadna płatność ani zobowiązanie.","Czego Pan szuka?","Krótka reklama w celu przetestowania pomysłu","Reklama wprowadzająca lub promująca moją markę","Kampania w kilku kanałach","Wciąż odkrywam","Szacunkowy budżet produkcji · USD","Jeden 30-sekundowy film firmowy ze scenariuszem, scenorysem, montażem, udźwiękowieniem i dwiema rundami poprawek.","Dostosuj swoją reklamę","Opcjonalne dodatki. Uwzględniono jeden język i jeden format dostawy.","Dodaj wersję pionową","Dodaj krótszą edycję","Dodaj przetłumaczone napisy w jednym języku","Dodaj lektora w jeszcze jednym języku","Płatne media, obowiązujące podatki i licencje specjalne są podane osobno.","Uzyskaj wycenę mojego ogłoszenia","Jedna 15-sekundowa reklama jednego produktu, z jedną koncepcją i jedną rundą rewizji.","30–60-sekundowy film bohaterski. Ustalimy z Tobą zakres wersji i kanałów.","Powiedz nam, co masz na myśli. Możesz poprosić o wycenę bez wybierania pakietu.","Cytat do omówienia","Szacunek planistyczny"],"pt":["Quanto custará meu anúncio?","Escolha o que você deseja fazer. Você pode pedir um orçamento mesmo se ainda estiver explorando.","Estimativas de planejamento em USD. Nenhum pagamento ou compromisso é necessário.","O que você está procurando?","Um pequeno anúncio para testar uma ideia","Um anúncio para lançar ou promover minha marca","Uma campanha em vários canais","ainda estou explorando","Orçamento de produção estimado · USD","Um brand film de 30 segundos com roteiro, storyboard, edição, sonoplastia e duas rodadas de revisão.","Personalize seu anúncio","Extras opcionais. Um idioma e um formato de entrega estão incluídos.","Adicione uma versão vertical","Adicione uma edição mais curta","Adicione legendas traduzidas em um idioma","Adicione uma narração em mais um idioma","Mídia paga, impostos aplicáveis e licenças especiais são cotados separadamente.","Obter uma cotação para meu anúncio","Um anúncio de 15 segundos para um produto, com um conceito e uma rodada de revisão.","Um filme de herói de 30 a 60 segundos. Avaliaremos as versões e canais com você.","Diga-nos o que você tem em mente. Você pode solicitar um orçamento sem escolher um pacote.","Citação a ser discutida","Estimativa de planejamento"],"ro":["Cât va costa anunțul meu?","Alege ce vrei sa faci. Puteți cere o cotație chiar dacă încă explorați.","Estimări de planificare în USD. Nu este necesară nicio plată sau angajament.","Ce căutați?","O scurtă reclamă pentru a testa o idee","Un anunț pentru lansarea sau promovarea mărcii mele","O campanie pe mai multe canale","inca explorez","Bugetul de producție estimat · USD","Un film de marcă de 30 de secunde cu scenariu, storyboard, editare, design audio și două runde de revizuire.","Personalizați-vă anunțul","Suplimente opționale. Sunt incluse o limbă și un format de livrare.","Adăugați o versiune verticală","Adăugați o editare mai scurtă","Adăugați subtitrări traduse într-o singură limbă","Adăugați o voce off într-o altă limbă","Media plătită, taxele aplicabile și licențele speciale sunt cotate separat.","Obțineți o ofertă pentru anunțul meu","Un anunț de 15 secunde pentru un produs, cu un concept și o rundă de revizuire.","Un film cu erou de 30-60 de secunde. Vom analiza versiunile și canalele împreună cu dvs.","Spune-ne ce ai în minte. Puteți solicita o ofertă fără a alege un pachet.","Citat de discutat","Deviz de planificare"],"ru":["Сколько будет стоить моя реклама?","Выберите, что вы хотите сделать. Вы можете запросить цену, даже если вы все еще исследуете.","Планировочная смета в долларах США. Никакой оплаты или обязательств не требуется.","Что Вы ищете?","Короткая реклама для проверки идеи","Реклама для запуска или продвижения моего бренда","Кампания по нескольким каналам","Я все еще исследую","Ориентировочный производственный бюджет · долл. США","Один 30-секундный брендовый фильм со сценарием, раскадровкой, монтажом, звуковым оформлением и двумя этапами доработки.","Настройте свое объявление","Дополнительные опции. Включены один язык и один формат доставки.","Добавить вертикальную версию","Добавить более короткое редактирование","Добавьте переведенные субтитры на одном языке","Добавьте озвучку еще на одном языке","Платные носители, применимые налоги и специальные лицензии оцениваются отдельно.","Получить цену на мое объявление","Одна 15-секундная реклама для одного продукта, с одной концепцией и одним раундом доработок.","30–60-секундный геройский фильм. Мы вместе с вами определим версии и каналы.","Расскажите нам, что вы имеете в виду. Вы можете запросить ценовое предложение, не выбирая пакет.","Цитата для обсуждения","Планировочная смета"],"si":["මගේ දැන්වීමට කොපමණ මුදලක් වැය වේද?","ඔබට සෑදීමට අවශ්‍ය දේ තෝරන්න. ඔබ තවමත් ගවේෂණය කරමින් සිටියද ඔබට උද්ධෘතයක් ඉල්ලා සිටිය හැක.","සැලසුම් ඇස්තමේන්තු USD වලින්. ගෙවීමක් හෝ කැපවීමක් අවශ්‍ය නොවේ.","ඔයා බලමින් සිටින්නේ කුමක් ද?","අදහසක් පරීක්ෂා කිරීමට කෙටි දැන්වීමක්","මගේ සන්නාමය දියත් කිරීමට හෝ ප්‍රවර්ධනය කිරීමට දැන්වීමක්","නාලිකා කිහිපයක් හරහා ව්‍යාපාරයක්","මම තවමත් ගවේෂණය කරමින් සිටිමි","ඇස්තමේන්තුගත නිෂ්පාදන අයවැය · USD","තිර රචනය, ස්ටෝරිබෝඩ්, සංස්කරණය, ශබ්ද නිර්මාණය සහ සංශෝධන වට දෙකක් සහිත තත්පර 30ක සන්නාම චිත්‍රපටයක්.","ඔබේ දැන්වීම අභිරුචිකරණය කරන්න","විකල්ප අමතර. එක් භාෂාවක් සහ එක් බෙදාහැරීමේ ආකෘතියක් ඇතුළත් වේ.","සිරස් අනුවාදයක් එක් කරන්න","කෙටි සංස්කරණයක් එක් කරන්න","එක් භාෂාවකින් පරිවර්තනය කළ සිරස්තල එක් කරන්න","තවත් එක් භාෂාවකින් කටහඬක් එක් කරන්න","ගෙවූ මාධ්‍ය, අදාළ බදු සහ විශේෂ බලපත්‍ර වෙන වෙනම උපුටා දක්වා ඇත.","මගේ දැන්වීම සඳහා උපුටා ගැනීමක් ලබා ගන්න","එක් සංකල්පයක් සහ එක් සංශෝධන වටයක් සමඟ, එක් නිෂ්පාදනයක් සඳහා තත්පර 15ක දැන්වීමක්.","තත්පර 30-60 වීර චිත්‍රපටයක්. අපි ඔබ සමඟ අනුවාද සහ නාලිකා පරීක්ෂා කරන්නෙමු.","ඔබේ සිතේ ඇති දේ අපට කියන්න. පැකේජයක් තෝරා නොගෙන ඔබට මිල කැඳවීමක් ඉල්ලා සිටිය හැක.","සාකච්ඡා කළ යුතු උපුටා ගැනීම","සැලසුම් ඇස්තමේන්තුව"],"sk":["Koľko bude stáť moja reklama?","Vyberte si, čo chcete vyrobiť. Môžete požiadať o cenovú ponuku, aj keď stále skúmate.","Plánovacie odhady v USD. Nevyžaduje sa žiadna platba ani záväzok.","čo hľadáš?","Krátka reklama na testovanie nápadu","Reklama na spustenie alebo propagáciu mojej značky","Kampaň vo viacerých kanáloch","stále skúmam","Odhadovaný rozpočet výroby · USD","Jeden 30-sekundový značkový film so scenárom, storyboardom, strihom, zvukovým dizajnom a dvoma revíznymi kolami.","Prispôsobte si reklamu","Voliteľné doplnky. Jeden jazyk a jeden formát doručenia sú zahrnuté.","Pridajte vertikálnu verziu","Pridajte kratšiu úpravu","Pridajte preložené titulky v jednom jazyku","Pridajte komentár v ďalšom jazyku","Platené médiá, príslušné dane a špeciálne licencie sú uvedené samostatne.","Získajte cenovú ponuku na môj inzerát","Jedna 15-sekundová reklama na jeden produkt s jedným konceptom a jedným kolom revízie.","30–60-sekundový film o hrdinovi. Preskúmame s vami verzie a kanály.","Povedzte nám, čo máte na mysli. Môžete požiadať o cenovú ponuku bez výberu balíka.","Citát na diskusiu","Plánovací odhad"],"sv":["Vad kommer min annons att kosta?","Välj vad du vill göra. Du kan be om en offert även om du fortfarande utforskar.","Planeringsuppskattningar i USD. Ingen betalning eller åtagande krävs.","Vad letar du efter?","En kort annons för att testa en idé","En annons för att lansera eller marknadsföra mitt varumärke","En kampanj i flera kanaler","Jag utforskar fortfarande","Beräknad produktionsbudget · USD","En varumärkesfilm på 30 sekunder med manus, storyboard, klippning, ljuddesign och två revideringsrundor.","Anpassa din annons","Tillval. Ett språk och ett leveransformat ingår.","Lägg till en vertikal version","Lägg till en kortare redigering","Lägg till översatta bildtexter på ett språk","Lägg till en voiceover på ytterligare ett språk","Betald media, tillämpliga skatter och speciallicenser anges separat.","Få en offert för min annons","En 15-sekunders annons för en produkt, med ett koncept och en revideringsrunda.","En hjältefilm på 30–60 sekunder. Vi tar upp versionerna och kanalerna med dig.","Berätta vad du har i åtanke. Du kan begära en offert utan att välja paket.","Citat som ska diskuteras","Planeringsuppskattning"],"ta":["எனது விளம்பரத்தின் விலை என்ன?","நீங்கள் செய்ய விரும்புவதைத் தேர்ந்தெடுக்கவும். நீங்கள் இன்னும் ஆராய்ந்து கொண்டிருந்தாலும் மேற்கோளைக் கேட்கலாம்.","USD இல் திட்டமிடல் மதிப்பீடுகள். கட்டணம் அல்லது அர்ப்பணிப்பு தேவையில்லை.","நீங்கள் என்ன தேடுகிறீர்கள்?","யோசனையைச் சோதிக்க ஒரு சிறிய விளம்பரம்","எனது பிராண்டைத் தொடங்க அல்லது விளம்பரப்படுத்த ஒரு விளம்பரம்","பல சேனல்களில் ஒரு பிரச்சாரம்","நான் இன்னும் ஆராய்ந்து கொண்டிருக்கிறேன்","மதிப்பிடப்பட்ட உற்பத்தி பட்ஜெட் · USD","ஸ்கிரிப்ட், ஸ்டோரிபோர்டு, எடிட்டிங், சவுண்ட் டிசைன் மற்றும் இரண்டு ரிவிஷன் ரவுண்டுகள் கொண்ட ஒரு 30-வினாடி பிராண்ட் படம்.","உங்கள் விளம்பரத்தைத் தனிப்பயனாக்குங்கள்","விருப்ப கூடுதல். ஒரு மொழி மற்றும் ஒரு விநியோக வடிவம் சேர்க்கப்பட்டுள்ளது.","செங்குத்து பதிப்பைச் சேர்க்கவும்","சிறிய திருத்தத்தைச் சேர்க்கவும்","ஒரு மொழியில் மொழிபெயர்க்கப்பட்ட தலைப்புகளைச் சேர்க்கவும்","மேலும் ஒரு மொழியில் குரல்வழியைச் சேர்க்கவும்","கட்டண ஊடகம், பொருந்தக்கூடிய வரிகள் மற்றும் சிறப்பு உரிமங்கள் தனித்தனியாக மேற்கோள் காட்டப்பட்டுள்ளன.","எனது விளம்பரத்திற்கான மேற்கோளைப் பெறுங்கள்","ஒரு தயாரிப்புக்கான ஒரு 15-வினாடி விளம்பரம், ஒரு கருத்து மற்றும் ஒரு திருத்தம் சுற்று.","30-60 வினாடி ஹீரோ படம். நாங்கள் உங்களுடன் பதிப்புகள் மற்றும் சேனல்களைக் கண்டுபிடிப்போம்.","உங்கள் மனதில் இருப்பதை எங்களிடம் கூறுங்கள். தொகுப்பைத் தேர்ந்தெடுக்காமல் மேற்கோளைக் கோரலாம்.","விவாதிக்கப்பட வேண்டிய மேற்கோள்","திட்டமிடல் மதிப்பீடு"],"te":["నా ప్రకటన ధర ఎంత?","మీరు ఏమి చేయాలనుకుంటున్నారో ఎంచుకోండి. మీరు ఇప్పటికీ అన్వేషిస్తున్నప్పటికీ మీరు కోట్ కోసం అడగవచ్చు.","USDలో ప్రణాళిక అంచనాలు. చెల్లింపు లేదా నిబద్ధత అవసరం లేదు.","మీరు దేని కోసం చూస్తున్నారు?","ఆలోచనను పరీక్షించడానికి ఒక చిన్న ప్రకటన","నా బ్రాండ్‌ని ప్రారంభించడానికి లేదా ప్రచారం చేయడానికి ఒక ప్రకటన","అనేక ఛానెల్‌లలో ప్రచారం","నేను ఇంకా అన్వేషిస్తూనే ఉన్నాను","అంచనా వేసిన ఉత్పత్తి బడ్జెట్ · USD","స్క్రిప్ట్, స్టోరీబోర్డ్, ఎడిటింగ్, సౌండ్ డిజైన్ మరియు రెండు రివిజన్ రౌండ్‌లతో కూడిన ఒక 30-సెకన్ల బ్రాండ్ ఫిల్మ్.","మీ ప్రకటనను అనుకూలీకరించండి","ఐచ్ఛిక అదనపు. ఒక భాష మరియు ఒక డెలివరీ ఫార్మాట్ చేర్చబడ్డాయి.","నిలువు సంస్కరణను జోడించండి","చిన్న సవరణను జోడించండి","ఒక భాషలో అనువదించబడిన శీర్షికలను జోడించండి","మరో భాషలో వాయిస్‌ఓవర్‌ని జోడించండి","చెల్లించిన మీడియా, వర్తించే పన్నులు మరియు ప్రత్యేక లైసెన్స్‌లు విడిగా కోట్ చేయబడ్డాయి.","నా ప్రకటన కోసం కోట్ పొందండి","ఒక ఉత్పత్తి కోసం ఒక 15-సెకన్ల ప్రకటన, ఒక కాన్సెప్ట్ మరియు ఒక రివిజన్ రౌండ్.","30-60 సెకన్ల హీరో చిత్రం. మేము మీతో సంస్కరణలు మరియు ఛానెల్‌లను స్కోప్ చేస్తాము.","మీ మనసులో ఏముందో మాకు చెప్పండి. మీరు ప్యాకేజీని ఎంచుకోకుండానే కోట్‌ను అభ్యర్థించవచ్చు.","చర్చించవలసిన కోట్","ప్రణాళిక అంచనా"],"th":["โฆษณาของฉันจะมีค่าใช้จ่ายเท่าไร?","เลือกสิ่งที่คุณต้องการทำ คุณสามารถขอใบเสนอราคาได้แม้ว่าคุณจะยังสำรวจอยู่ก็ตาม","ประมาณการการวางแผนในสกุลเงิน USD ไม่ต้องชำระเงินหรือข้อผูกมัด","คุณกำลังมองหาอะไร?","โฆษณาสั้นๆ เพื่อทดสอบแนวคิด","โฆษณาเพื่อเปิดตัวหรือโปรโมตแบรนด์ของฉัน","แคมเปญในหลายช่องทาง","ฉันยังคงสำรวจอยู่","งบประมาณการผลิตโดยประมาณ · USD","ภาพยนตร์แบรนด์ความยาว 30 วินาทีหนึ่งเรื่องพร้อมสคริปต์ สตอรี่บอร์ด การตัดต่อ การออกแบบเสียง และรอบการแก้ไขสองรอบ","ปรับแต่งโฆษณาของคุณ","อุปกรณ์เสริมเพิ่มเติม รวมหนึ่งภาษาและรูปแบบการจัดส่งหนึ่งรูปแบบ","เพิ่มเวอร์ชันแนวตั้ง","เพิ่มการแก้ไขที่สั้นลง","เพิ่มคำบรรยายที่แปลเป็นภาษาเดียว","เพิ่มเสียงพากย์ในอีกหนึ่งภาษา","สื่อที่ต้องชำระเงิน ภาษีที่เกี่ยวข้อง และใบอนุญาตพิเศษจะมีการเสนอราคาแยกต่างหาก","รับใบเสนอราคาสำหรับโฆษณาของฉัน","โฆษณา 15 วินาทีหนึ่งรายการสำหรับหนึ่งผลิตภัณฑ์ โดยมีหนึ่งแนวคิดและหนึ่งรอบการแก้ไข","ภาพยนตร์ฮีโร่ความยาว 30–60 วินาที เราจะกำหนดขอบเขตเวอร์ชันและช่องให้กับคุณ","บอกเราว่าคุณมีอะไรอยู่ในใจ คุณสามารถขอใบเสนอราคาได้โดยไม่ต้องเลือกแพ็คเกจ","ใบเสนอราคาที่จะหารือ","การวางแผนประมาณการ"],"tr":["Reklamımın maliyeti ne olacak?","Ne yapmak istediğinizi seçin. Hala araştırıyor olsanız bile fiyat teklifi isteyebilirsiniz.","USD cinsinden planlama tahminleri. Hiçbir ödeme veya taahhüt gerekmez.","Ne arıyorsunuz?","Bir fikri test etmek için kısa bir reklam","Markamı piyasaya sürmek veya tanıtmak için bir reklam","Birçok kanalda bir kampanya","Hala araştırıyorum","Tahmini üretim bütçesi · USD","Senaryo, storyboard, kurgu, ses tasarımı ve iki revizyon turu içeren 30 saniyelik bir marka filmi.","Reklamınızı özelleştirin","İsteğe bağlı ekstralar. Bir dil ve bir teslimat biçimi dahildir.","Dikey sürüm ekle","Daha kısa bir düzenleme ekleyin","Tek dilde çevrilmiş altyazı ekleyin","Bir dilde daha seslendirme ekleyin","Ücretli medya, geçerli vergiler ve özel lisanslar ayrıca fiyatlandırılır.","İlanım için fiyat teklifi al","Bir ürün için, tek bir konsept ve bir revizyon turu içeren 15 saniyelik bir reklam.","30-60 saniyelik bir kahraman filmi. Sürümlerin ve kanalların kapsamını sizinle birlikte belirleyeceğiz.","Aklınızdan geçenleri bize anlatın. Paket seçmeden fiyat teklifi isteyebilirsiniz.","Tartışılacak alıntı","Planlama tahmini"],"uk":["Скільки коштуватиме моє оголошення?","Виберіть, що ви хочете зробити. Ви можете запитати пропозицію, навіть якщо ви все ще вивчаєте.","Планова оцінка в дол. Ніяких платежів або зобов'язань не потрібно.","що ти шукаєш","Коротке оголошення для перевірки ідеї","Оголошення для запуску або просування мого бренду","Кампанія в кількох каналах","Я все ще досліджую","Розрахунковий бюджет виробництва · дол","Один 30-секундний фірмовий фільм зі сценарієм, розкадровкою, монтажем, звуковим оформленням і двома раундами перегляду.","Налаштуйте свою рекламу","Додаткові аксесуари. Є одна мова та один формат доставки.","Додайте вертикальну версію","Додайте коротшу правку","Додайте перекладені субтитри однією мовою","Додайте голос за кадром ще однією мовою","Платні ЗМІ, відповідні податки та спеціальні ліцензії вказуються окремо.","Отримайте ціну для моєї реклами","Одна 15-секундна реклама для одного продукту з однією концепцією та одним циклом перегляду.","30–60-секундний фільм-герой. Ми разом з вами обговоримо версії та канали.","Розкажіть нам, що ви маєте на увазі. Ви можете запитати ціну, не вибираючи пакет.","Цитата для обговорення","Плановий кошторис"],"ur":["میرے اشتہار کی قیمت کیا ہوگی؟","آپ جو بنانا چاہتے ہیں اسے منتخب کریں۔ آپ ایک اقتباس طلب کر سکتے ہیں یہاں تک کہ اگر آپ ابھی بھی تلاش کر رہے ہیں۔","USD میں منصوبہ بندی کا تخمینہ۔ کوئی ادائیگی یا عزم کی ضرورت نہیں ہے۔","آپ کیا ڈھونڈ رہے ہیں؟","خیال کو جانچنے کے لیے ایک مختصر اشتہار","میرے برانڈ کو لانچ کرنے یا فروغ دینے کے لیے ایک اشتہار","کئی چینلز پر ایک مہم","میں ابھی بھی دریافت کر رہا ہوں۔","تخمینی پیداواری بجٹ · USD","اسکرپٹ، اسٹوری بورڈ، ایڈیٹنگ، ساؤنڈ ڈیزائن اور دو ریویژن راؤنڈز کے ساتھ ایک 30 سیکنڈ کی برانڈ فلم۔","اپنے اشتہار کو حسب ضرورت بنائیں","اختیاری اضافی۔ ایک زبان اور ایک ترسیل کی شکل شامل ہے۔","عمودی ورژن شامل کریں۔","ایک مختصر ترمیم شامل کریں۔","ایک زبان میں ترجمہ شدہ سرخیاں شامل کریں۔","ایک اور زبان میں وائس اوور شامل کریں۔","ادا شدہ میڈیا، قابل اطلاق ٹیکس اور خصوصی لائسنسوں کا الگ سے حوالہ دیا گیا ہے۔","میرے اشتہار کے لیے ایک اقتباس حاصل کریں۔","ایک پروڈکٹ کے لیے ایک 15 سیکنڈ کا اشتہار، ایک تصور اور ایک نظر ثانی کے ساتھ۔","30-60 سیکنڈ کی ہیرو فلم۔ ہم آپ کے ساتھ ورژن اور چینلز کا دائرہ کار بنائیں گے۔","آپ کے ذہن میں کیا ہے ہمیں بتائیں۔ آپ پیکج کا انتخاب کیے بغیر اقتباس کی درخواست کر سکتے ہیں۔","زیر بحث اقتباس","منصوبہ بندی کا تخمینہ"],"vi":["Quảng cáo của tôi sẽ có giá bao nhiêu?","Chọn những gì bạn muốn làm. Bạn có thể yêu cầu báo giá ngay cả khi bạn vẫn đang khám phá.","Dự toán quy hoạch bằng USD. Không cần thanh toán hoặc cam kết.","Bạn đang tìm kiếm gì?","Một quảng cáo ngắn để thử nghiệm một ý tưởng","Một quảng cáo để ra mắt hoặc quảng bá thương hiệu của tôi","Một chiến dịch trên nhiều kênh","Tôi vẫn đang khám phá","Ngân sách sản xuất dự kiến · USD","Một bộ phim thương hiệu dài 30 giây có kịch bản, kịch bản, biên tập, thiết kế âm thanh và hai vòng chỉnh sửa.","Tùy chỉnh quảng cáo của bạn","Các tính năng bổ sung tùy chọn. Một ngôn ngữ và một định dạng phân phối được bao gồm.","Thêm phiên bản dọc","Thêm bản chỉnh sửa ngắn hơn","Thêm chú thích đã dịch bằng một ngôn ngữ","Thêm giọng nói bằng một ngôn ngữ khác","Phương tiện trả phí, thuế hiện hành và giấy phép đặc biệt được trích dẫn riêng.","Nhận báo giá cho quảng cáo của tôi","Một quảng cáo dài 15 giây cho một sản phẩm, với một ý tưởng và một vòng chỉnh sửa.","Một bộ phim anh hùng dài 30–60 giây. Chúng tôi sẽ cùng bạn xác định phạm vi phiên bản và kênh.","Hãy cho chúng tôi biết bạn đang nghĩ gì. Bạn có thể yêu cầu báo giá mà không cần chọn gói.","Trích dẫn cần thảo luận","Dự toán quy hoạch"],"zh-Hans":["我的广告费用是多少？","选择你想做什么。即使您仍在探索，也可以询问报价。","规划估算以美元计算。无需付款或承诺。","你要买什么？","测试想法的简短广告","用于推出或推广我的品牌的广告","跨多个渠道的活动","我还在探索中","预计生产预算·美元","一部 30 秒的品牌电影，包含剧本、故事板、剪辑、声音设计和两轮修改。","定制您的广告","可选附加功能。包括一种语言和一种交付格式。","添加竖版","添加较短的编辑","添加一种语言的翻译字幕","添加另一种语言的画外音","付费媒体、适用税费和特殊许可证单独报价。","获取我的广告报价","一款产品的一则 15 秒广告，包含一个概念和一轮修订。","一部 30-60 秒的英雄电影。我们将与您一起确定版本和渠道范围。","告诉我们您的想法。您无需选择套餐即可索取报价。","待讨论的报价","规划估算"]};
  window.muvesaBudgetCopy = Object.fromEntries(Object.entries(rows).map(([code, row]) => [code, Object.fromEntries(keys.map((key, index) => [key, row[index]]))]));
  const estimatorHeadings={pt:'Quanto vai custar o meu anúncio?',bn:'আমার বিজ্ঞাপনের খরচ কত হবে?',sv:'Vad kommer min annons att kosta?',fil:'Magkano ang gagastusin ko sa aking ad?'};
  for(const [code, heading] of Object.entries(estimatorHeadings)){
    (window.muvesaBudgetCopy[code]??={})['What will my ad cost?']=heading;
  }
  window.muvesaBudgetExamples = {
  "hi": [
    "उदाहरण",
    "15 सेकंड का स्किनकेयर विज्ञापन",
    "30 सेकंड का परफ़्यूम लॉन्च वीडियो",
    "45 सेकंड की रिज़ॉर्ट फ़िल्म और छोटे सोशल मीडिया वीडियो",
    "नए उत्पाद के लिए सही वीडियो फ़ॉर्मैट चुनने में मदद"
  ],
  "te": [
    "ఉదాహరణ",
    "15 సెకన్ల చర్మ సంరక్షణ ప్రకటన",
    "30 సెకన్ల పరిమళ ఉత్పత్తి విడుదల వీడియో",
    "45 సెకన్ల రిసార్ట్ చిత్రం, సోషల్ మీడియా కోసం చిన్న వీడియోలు",
    "కొత్త ఉత్పత్తికి సరైన వీడియో ఫార్మాట్ ఎంచుకోవడానికి సహాయం"
  ],
  "es": [
    "Ejemplo",
    "Anuncio de cuidado de la piel de 15 segundos",
    "Vídeo de 30 segundos para lanzar un perfume",
    "Vídeo de 45 segundos para un resort y versiones cortas para redes",
    "Asesoramiento sobre el formato de vídeo para un producto nuevo"
  ],
  "fr": [
    "Exemple",
    "Publicité de 15 secondes pour un soin de la peau",
    "Film de lancement de 30 secondes pour un parfum",
    "Film de 45 secondes pour un hôtel et versions courtes pour les réseaux sociaux",
    "Conseil sur le format vidéo adapté à un nouveau produit"
  ],
  "ar": [
    "مثال",
    "إعلان للعناية بالبشرة مدته 15 ثانية",
    "فيديو لإطلاق عطر مدته 30 ثانية",
    "فيلم لمنتجع مدته 45 ثانية ونسخ قصيرة لمنصات التواصل",
    "مساعدة في اختيار صيغة الفيديو المناسبة لمنتج جديد"
  ],
  "pt": [
    "Exemplo",
    "Anúncio de 15 segundos para um produto de cuidados da pele",
    "Vídeo de 30 segundos para lançar um perfume",
    "Filme de 45 segundos para um resort e versões curtas para redes sociais",
    "Ajuda para escolher o formato de vídeo de um novo produto"
  ],
  "it": [
    "Esempio",
    "Spot di 15 secondi per un prodotto per la pelle",
    "Video di 30 secondi per il lancio di un profumo",
    "Filmato di 45 secondi per un resort e versioni brevi per i social",
    "Aiuto nella scelta del formato video per un nuovo prodotto"
  ],
  "ta": [
    "எடுத்துக்காட்டு",
    "15 விநாடி சருமப் பராமரிப்பு விளம்பரம்",
    "30 விநாடி வாசனைத் திரவிய அறிமுக வீடியோ",
    "45 விநாடி விடுதி விளம்பரமும் சமூக ஊடகச் சிறு பதிப்புகளும்",
    "புதிய தயாரிப்புக்கான வீடியோ வடிவத்தைத் தேர்ந்தெடுக்க உதவி"
  ],
  "kn": [
    "ಉದಾಹರಣೆ",
    "15 ಸೆಕೆಂಡಿನ ತ್ವಚೆ ಆರೈಕೆ ಜಾಹೀರಾತು",
    "30 ಸೆಕೆಂಡಿನ ಸುಗಂಧದ್ರವ್ಯ ಬಿಡುಗಡೆ ವಿಡಿಯೊ",
    "45 ಸೆಕೆಂಡಿನ ರೆಸಾರ್ಟ್ ವಿಡಿಯೊ ಮತ್ತು ಸಾಮಾಜಿಕ ಜಾಲತಾಣಗಳಿಗೆ ಕಿರು ಆವೃತ್ತಿಗಳು",
    "ಹೊಸ ಉತ್ಪನ್ನಕ್ಕೆ ಸೂಕ್ತ ವಿಡಿಯೊ ಸ್ವರೂಪ ಆಯ್ಕೆ ಮಾಡಲು ನೆರವು"
  ],
  "ml": [
    "ഉദാഹരണം",
    "15 സെക്കൻഡ് ചർമസംരക്ഷണ പരസ്യം",
    "30 സെക്കൻഡ് സുഗന്ധദ്രവ്യ ലോഞ്ച് വീഡിയോ",
    "45 സെക്കൻഡ് റിസോർട്ട് വീഡിയോയും സോഷ്യൽ മീഡിയയ്ക്കുള്ള ഹ്രസ്വ പതിപ്പുകളും",
    "പുതിയ ഉൽപ്പന്നത്തിന് അനുയോജ്യമായ വീഡിയോ ഫോർമാറ്റ് തിരഞ്ഞെടുക്കാൻ സഹായം"
  ],
  "bn": [
    "উদাহরণ",
    "ত্বকের যত্নের ১৫ সেকেন্ডের বিজ্ঞাপন",
    "সুগন্ধি বাজারে আনার ৩০ সেকেন্ডের ভিডিও",
    "রিসোর্টের ৪৫ সেকেন্ডের ভিডিও ও সামাজিক মাধ্যমের ছোট সংস্করণ",
    "নতুন পণ্যের উপযোগী ভিডিও ফরম্যাট বেছে নিতে সহায়তা"
  ],
  "mr": [
    "उदाहरण",
    "त्वचेच्या काळजीसाठी १५ सेकंदांची जाहिरात",
    "परफ्यूम लाँचसाठी ३० सेकंदांचा व्हिडिओ",
    "रिसॉर्टसाठी ४५ सेकंदांचा व्हिडिओ आणि सोशल मीडियासाठी छोट्या आवृत्त्या",
    "नवीन उत्पादनासाठी योग्य व्हिडिओ स्वरूप निवडण्यास मदत"
  ],
  "gu": [
    "ઉદાહરણ",
    "ત્વચાની સંભાળ માટે ૧૫ સેકન્ડની જાહેરાત",
    "પરફ્યુમ લોન્ચ માટે ૩૦ સેકન્ડનો વીડિયો",
    "રિસોર્ટ માટે ૪૫ સેકન્ડનો વીડિયો અને સોશિયલ મીડિયા માટે ટૂંકી આવૃત્તિઓ",
    "નવા ઉત્પાદન માટે યોગ્ય વીડિયો ફોર્મેટ પસંદ કરવામાં મદદ"
  ],
  "ur": [
    "مثال",
    "جلد کی دیکھ بھال کا 15 سیکنڈ کا اشتہار",
    "عطر متعارف کرانے کی 30 سیکنڈ کی ویڈیو",
    "ریزورٹ کی 45 سیکنڈ کی فلم اور سوشل میڈیا کے لیے مختصر ورژن",
    "نئی مصنوعات کے لیے موزوں ویڈیو فارمیٹ منتخب کرنے میں مدد"
  ],
  "de": [
    "Beispiel",
    "15-Sekunden-Spot für ein Hautpflegeprodukt",
    "30-Sekunden-Video zur Einführung eines Parfüms",
    "45-Sekunden-Film für ein Resort und Kurzfassungen für soziale Medien",
    "Beratung zum Videoformat für ein neues Produkt"
  ],
  "ja": [
    "例",
    "スキンケア商品の15秒広告",
    "香水の発売を告知する30秒動画",
    "リゾートの45秒映像とSNS向け短縮版",
    "新商品に合う動画形式の選定をサポート"
  ],
  "ko": [
    "예시",
    "스킨케어 제품 15초 광고",
    "향수 출시용 30초 영상",
    "리조트 홍보용 45초 영상과 소셜 미디어용 짧은 버전",
    "신제품에 적합한 영상 형식 선택 지원"
  ],
  "zh-Hans": [
    "示例",
    "15 秒护肤品广告",
    "30 秒香水发布视频",
    "45 秒度假村宣传片及社交媒体短版",
    "协助为新产品选择合适的视频形式"
  ],
  "th": [
    "ตัวอย่าง",
    "โฆษณาผลิตภัณฑ์ดูแลผิว 15 วินาที",
    "วิดีโอเปิดตัวน้ำหอม 30 วินาที",
    "วิดีโอโปรโมตรีสอร์ต 45 วินาทีและฉบับสั้นสำหรับโซเชียลมีเดีย",
    "ช่วยเลือกรูปแบบวิดีโอที่เหมาะกับสินค้าใหม่"
  ],
  "id": [
    "Contoh",
    "Iklan perawatan kulit 15 detik",
    "Video peluncuran parfum 30 detik",
    "Video resor 45 detik dan versi pendek untuk media sosial",
    "Bantuan memilih format video untuk produk baru"
  ],
  "nl": [
    "Voorbeeld",
    "Een huidverzorgingsspot van 15 seconden",
    "Een lanceringsvideo van 30 seconden voor een parfum",
    "Een resortfilm van 45 seconden met korte versies voor sociale media",
    "Advies over het videoformaat voor een nieuw product"
  ],
  "pl": [
    "Przykład",
    "15-sekundowa reklama kosmetyku do pielęgnacji skóry",
    "30-sekundowy film na premierę perfum",
    "45-sekundowy film dla ośrodka wypoczynkowego i krótkie wersje do mediów społecznościowych",
    "Pomoc w wyborze formatu filmu dla nowego produktu"
  ],
  "ru": [
    "Пример",
    "15-секундная реклама средства по уходу за кожей",
    "30-секундный ролик для запуска парфюма",
    "45-секундный фильм о курорте и короткие версии для соцсетей",
    "Помощь в выборе формата видео для нового продукта"
  ],
  "uk": [
    "Приклад",
    "15-секундна реклама засобу для догляду за шкірою",
    "30-секундне відео для запуску парфумів",
    "45-секундний фільм про курорт і короткі версії для соцмереж",
    "Допомога з вибором формату відео для нового продукту"
  ],
  "tr": [
    "Örnek",
    "15 saniyelik cilt bakım reklamı",
    "30 saniyelik parfüm lansman videosu",
    "45 saniyelik tesis tanıtımı ve sosyal medya için kısa sürümler",
    "Yeni bir ürün için video formatı seçme desteği"
  ],
  "fa": [
    "نمونه",
    "تبلیغ ۱۵ ثانیه‌ای محصول مراقبت از پوست",
    "ویدیوی ۳۰ ثانیه‌ای معرفی عطر",
    "فیلم ۴۵ ثانیه‌ای اقامتگاه و نسخه‌های کوتاه برای شبکه‌های اجتماعی",
    "کمک به انتخاب قالب ویدیو برای محصول جدید"
  ],
  "he": [
    "דוגמה",
    "פרסומת של 15 שניות למוצר טיפוח העור",
    "סרטון השקה של 30 שניות לבושם",
    "סרטון של 45 שניות לאתר נופש וגרסאות קצרות לרשתות החברתיות",
    "עזרה בבחירת פורמט וידאו למוצר חדש"
  ],
  "vi": [
    "Ví dụ",
    "Quảng cáo chăm sóc da dài 15 giây",
    "Video ra mắt nước hoa dài 30 giây",
    "Phim quảng bá khu nghỉ dưỡng dài 45 giây và bản ngắn cho mạng xã hội",
    "Tư vấn chọn định dạng video cho sản phẩm mới"
  ],
  "el": [
    "Παράδειγμα",
    "Διαφήμιση 15 δευτερολέπτων για προϊόν περιποίησης δέρματος",
    "Βίντεο 30 δευτερολέπτων για το λανσάρισμα αρώματος",
    "Ταινία 45 δευτερολέπτων για θέρετρο και σύντομες εκδοχές για τα κοινωνικά δίκτυα",
    "Βοήθεια στην επιλογή μορφής βίντεο για νέο προϊόν"
  ],
  "sv": [
    "Exempel",
    "15 sekunders reklam för hudvård",
    "30 sekunders lanseringsfilm för en parfym",
    "45 sekunders film för en semesteranläggning och korta versioner för sociala medier",
    "Hjälp att välja videoformat för en ny produkt"
  ],
  "pa": [
    "ਉਦਾਹਰਨ",
    "ਚਮੜੀ ਦੀ ਦੇਖਭਾਲ ਲਈ 15 ਸਕਿੰਟ ਦਾ ਇਸ਼ਤਿਹਾਰ",
    "ਪਰਫਿਊਮ ਲਾਂਚ ਲਈ 30 ਸਕਿੰਟ ਦੀ ਵੀਡੀਓ",
    "ਰਿਜ਼ੋਰਟ ਦੀ 45 ਸਕਿੰਟ ਦੀ ਵੀਡੀਓ ਅਤੇ ਸੋਸ਼ਲ ਮੀਡੀਆ ਲਈ ਛੋਟੇ ਸੰਸਕਰਣ",
    "ਨਵੇਂ ਉਤਪਾਦ ਲਈ ਵੀਡੀਓ ਫਾਰਮੈਟ ਚੁਣਨ ਵਿੱਚ ਮਦਦ"
  ],
  "or": [
    "ଉଦାହରଣ",
    "ତ୍ୱଚା ଯତ୍ନ ପାଇଁ ୧୫ ସେକେଣ୍ଡର ବିଜ୍ଞାପନ",
    "ସୁଗନ୍ଧି ଉନ୍ମୋଚନ ପାଇଁ ୩୦ ସେକେଣ୍ଡର ଭିଡିଓ",
    "ରିସର୍ଟ ପାଇଁ ୪୫ ସେକେଣ୍ଡର ଭିଡିଓ ଓ ସାମାଜିକ ମାଧ୍ୟମ ପାଇଁ ଛୋଟ ସଂସ୍କରଣ",
    "ନୂଆ ଉତ୍ପାଦ ପାଇଁ ଭିଡିଓ ଫର୍ମାଟ ବାଛିବାରେ ସହାୟତା"
  ],
  "as": [
    "উদাহৰণ",
    "ছালৰ যত্নৰ বাবে ১৫ ছেকেণ্ডৰ বিজ্ঞাপন",
    "সুগন্ধি মুকলিৰ বাবে ৩০ ছেকেণ্ডৰ ভিডিঅ’",
    "ৰিজ’ৰ্টৰ বাবে ৪৫ ছেকেণ্ডৰ ভিডিঅ’ আৰু সামাজিক মাধ্যমৰ বাবে চুটি সংস্কৰণ",
    "নতুন সামগ্ৰীৰ বাবে ভিডিঅ’ৰ ৰূপ বাছিবলৈ সহায়"
  ],
  "ne": [
    "उदाहरण",
    "छालाको हेरचाहसम्बन्धी १५ सेकेन्डको विज्ञापन",
    "अत्तर सार्वजनिक गर्न ३० सेकेन्डको भिडियो",
    "रिसोर्टका लागि ४५ सेकेन्डको भिडियो र सामाजिक सञ्जालका लागि छोटा संस्करण",
    "नयाँ उत्पादनका लागि उपयुक्त भिडियो ढाँचा छान्न सहयोग"
  ],
  "si": [
    "උදාහරණය",
    "සම රැකවරණ නිෂ්පාදනයකට තත්පර 15ක දැන්වීමක්",
    "සුවඳ විලවුන් එළිදැක්වීමට තත්පර 30ක වීඩියෝවක්",
    "නිවාඩු නිකේතනයකට තත්පර 45ක වීඩියෝවක් සහ සමාජ මාධ්‍ය සඳහා කෙටි අනුවාද",
    "නව නිෂ්පාදනයකට ගැළපෙන වීඩියෝ ආකෘතිය තෝරා ගැනීමට සහාය"
  ],
  "ms": [
    "Contoh",
    "Iklan penjagaan kulit selama 15 saat",
    "Video pelancaran minyak wangi selama 30 saat",
    "Video resort selama 45 saat dan versi pendek untuk media sosial",
    "Bantuan memilih format video untuk produk baharu"
  ],
  "fil": [
    "Halimbawa",
    "15 segundong ad para sa produktong pangangalaga sa balat",
    "30 segundong video para sa paglulunsad ng pabango",
    "45 segundong video ng resort at maiikling bersiyon para sa social media",
    "Tulong sa pagpili ng format ng video para sa bagong produkto"
  ],
  "ro": [
    "Exemplu",
    "Reclamă de 15 secunde pentru îngrijirea pielii",
    "Video de lansare de 30 de secunde pentru un parfum",
    "Film de 45 de secunde pentru un resort și versiuni scurte pentru rețele sociale",
    "Ajutor la alegerea formatului video pentru un produs nou"
  ],
  "cs": [
    "Příklad",
    "Patnáctisekundová reklama na péči o pleť",
    "Třicetisekundové video k uvedení parfému",
    "Pětačtyřicetisekundové video pro resort a krátké verze pro sociální sítě",
    "Pomoc s výběrem formátu videa pro nový produkt"
  ],
  "hu": [
    "Példa",
    "15 másodperces bőrápolási reklám",
    "30 másodperces parfümbemutató videó",
    "45 másodperces üdülőhelyi film és rövid változatok közösségi médiára",
    "Segítség az új termékhez illő videóformátum kiválasztásában"
  ],
  "da": [
    "Eksempel",
    "15 sekunders reklame for hudpleje",
    "30 sekunders lanceringsvideo for en parfume",
    "45 sekunders film for et feriested og korte versioner til sociale medier",
    "Hjælp til at vælge videoformat til et nyt produkt"
  ],
  "nb": [
    "Eksempel",
    "15 sekunders reklame for hudpleie",
    "30 sekunders lanseringsvideo for en parfyme",
    "45 sekunders film for et feriested og korte versjoner til sosiale medier",
    "Hjelp til å velge videoformat for et nytt produkt"
  ],
  "fi": [
    "Esimerkki",
    "15 sekunnin ihonhoitomainos",
    "30 sekunnin lanseerausvideo hajuvedelle",
    "45 sekunnin lomakeskusvideo ja lyhyet versiot someen",
    "Apua uuden tuotteen videoformaatin valintaan"
  ],
  "sk": [
    "Príklad",
    "15-sekundová reklama na starostlivosť o pleť",
    "30-sekundové video na uvedenie parfumu",
    "45-sekundový film pre rezort a krátke verzie na sociálne siete",
    "Pomoc pri výbere formátu videa pre nový produkt"
  ],
  "bg": [
    "Пример",
    "15-секундна реклама на продукт за грижа за кожата",
    "30-секундно видео за представяне на парфюм",
    "45-секунден филм за курорт и кратки версии за социалните мрежи",
    "Помощ при избор на видеоформат за нов продукт"
  ]
};
})();
