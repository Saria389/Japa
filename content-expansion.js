/* content-expansion.js - مكتبة إضافية للدروس والجمل والقواعد */
document.addEventListener("DOMContentLoaded", () => {
  const $ = s => document.querySelector(s);

  const vocab = text => text.split(";").map(row => {
    const p = row.trim().split("|");
    return [p[0] || "", p[1] || p[0] || "", p[2] || "", p[3] || ""];
  });

  const grammar = (title, explanation, example) => [title, explanation, vocab(example)[0]];

  const lesson = (title, intro, words, rules, exampleText) => ({
    title,
    intro,
    vocab: vocab(words),
    grammar: rules,
    sentences: vocab(exampleText)
  });

  window.SARI_EXPANSION = {
    ja: {
      N5: [
        lesson("الحياة اليومية", "أفعال الصباح والمساء والعمل والدراسة.", "起きる|おきる|okiru|يستيقظ;食べる|たべる|taberu|يأكل;飲む|のむ|nomu|يشرب;働く|はたらく|hataraku|يعمل;勉強する|べんきょうする|benkyou suru|يدرس", [
          grammar("～ています", "الصيغة المستمرة تصف فعلاً مستمراً أو عادة.", "私は毎朝走っています。|わたしはまいあさはしっています。|watashi wa maiasa hashitte imasu.|أركض كل صباح.")
        ], "私は朝六時に起きます。|わたしはあさろくじにおきます。|watashi wa asa rokuji ni okimasu.|أستيقظ الساعة السادسة.;仕事の前に朝ご飯を食べます。|しごとのまえにあさごはんをたべます。|shigoto no mae ni asagohan o tabemasu.|آكل الفطور قبل العمل.;夜は本を読みます。|よるはほんをよみます。|yoru wa hon o yomimasu.|أقرأ كتاباً ليلاً."),
        lesson("التسوق والطعام", "السؤال عن السعر وطلب الطعام والملابس.", "メニュー|めにゅー|menyuu|قائمة;注文|ちゅうもん|chuumon|طلب;お会計|おかいけい|okaikei|الحساب;袋|ふくろ|fukuro|كيس;試着|しちゃく|shichaku|قياس", [
          grammar("～がいいです", "صيغة مهذبة لاختيار شيء.", "ラーメンがいいです。|ラーメンがいいです。|raamen ga ii desu.|أفضل الرامن.")
        ], "おすすめは何ですか。|おすすめはなんですか。|osusume wa nan desu ka.|ما الذي تنصح به؟;これはいくらですか。|これはいくらですか。|kore wa ikura desu ka.|بكم هذا؟;試着してもいいですか。|しちゃくしてもいいですか。|shichaku shite mo ii desu ka.|هل يمكنني القياس؟")
      ],
      N4: [
        lesson("الصحة والطبيب", "أعراض شائعة وفحص ودواء.", "頭|あたま|atama|رأس;お腹|おなか|onaka|بطن;薬|くすり|kusuri|دواء;熱|ねつ|netsu|حمى;病院|びょういん|byouin|مستشفى", [
          grammar("～てもいいですか", "تستخدم للسؤال عما إذا كان شيئاً مسموحاً.", "薬を飲んでもいいですか。|くすりをのんでもいいですか。|kusuri o nonde mo ii desu ka.|هل يمكنني تناول الدواء؟")
        ], "二日から頭が痛いです。|ふつかからあたまがいたいです。|futsuka kara atama ga itai desu.|رأسي يؤلمني منذ يومين.;病院で診てもらいました。|びょういんでみてもらいました。|byouin de mite moraimashita.|فحصني الطبيب في المستشفى."),
        lesson("المقارنة والاختيار", "مقارنة مكانين وكثرة وتفضيل.", "人気|にんき|ninki|شعبية;便利|べんり|benri|مريح;静か|しずか|shizuka|هادئ;比べる|くらべる|kuraberu|يقارن;一番|いちばん|ichiban|الأكثر", [
          grammar("XよりYのほうが", "يبين الأفضلية بصيغة Xより Yのほうが.", "電車のほうがバスより速いです。|でんしゃのほうがバスよりはやいです。|densha no hou ga basu yori hayai desu.|القطار أسرع من الحافلة.")
        ], "田中さんのほうが背が高いです。|たなかさんのほうがせがたかいです。|Tanaka no hou ga se ga takai desu.|تانكا أطول.;この町は静かなほうが好きです。|このまちはしずかなほうがすきです。|kono machi wa shizuka na hou ga suki desu.|أفضل المدينة الهادئة.")
      ],
      N3: [
        lesson("السبب والنتيجة", "ربط السبب مع النتيجة في اللغة اليومية.", "理由|りゆう|riyuu|سبب;説明|せつめい|setsumei|شرح;条件|じょうけん|jouken|شرط;結果|けっか|kekka|نتيجة", [
          grammar("～から / ～ので", "から مباشر، وので أكثر رصانة.", "雨なので試合が中止です。|あめなのでしあいがちゅうしです。|ame na node shiai ga chuushi desu.|أُلغيت المباراة بسبب المطر.")
        ], "仕事が終わったから帰ります。|しごとがおわったからかえります。|shigoto ga owatta kara kaerimasu.|سأعود لأن العمل انتهى.;説明が難しいので例を使います。|せつめいがむずかしいのでれいをつかいます。|setsumei ga muzukashii node rei o tsukaimasu.|بما أن الشرح صعب سأعطي مثالاً."),
        lesson("التجربة والحالة السابقة", "تصفّ تجارب الماضي وما لم يحدث بعد.", "経験|けいけん|keiken|تجربة;初めて|はじめて|hajimete|لأول مرة;まだ|まだ|mada|لا يزال", [
          grammar("～たことがある", "تعبر عن تجربة سابقة.", "富士山に登ったことがあります。|ふじさんにのぼったことがあります。|Fuji san ni nobotta koto ga arimasu.|سبق أن صعدت جبل فوجي.")
        ], "寿司を食べたことがありません。|すしをたべたことがありません。|sushi o tabeta koto ga arimasen.|لم آكل السوشي.;彼とはまだ会ったことがありません。|かれとはまだあったことがありません。|kare to wa mada atta koto ga arimasen.|لم أقابله بعد.")
      ],
      N2: [
        lesson("الرأي والأدلة", "تنقل رأياً وتربطه بمصدر ودليل.", "意見|いけん|iken|رأي;資料|しりょう|shiryou|بيانات;傾向|けいこう|keikou|اتجاه;根拠|こんきょ|konkyo|دليل", [
          grammar("～によれば", "تنقل رأياً أو معلومة بمصدرها.", "調査によれば利用者が増えています。|ちょうさによればりようしゃがふえています。|chousa ni yoreba riyousha ga fuete imasu.|وفقاً للاستبيان ازداد المستخدمون.")
        ], "資料が不足している意見もあります。|しりょうがふそくしているいけんもあります。|shiryou ga fusoku shite iru iken mo arimasu.|يوجد رأي بأن البيانات ناقصة.")
      ],
      N1: [
        lesson("لغة الأخبار والأكاديمية", "أدوات تحليل واستنتاج وكتابة رسمية.", "分析|ぶんせき|bunseki|تحليل;示唆|しさ|shisa|إشارة;推移|すいい|suii|اتجاه زمني;相互|そうご|sougo|متبادل", [
          grammar("～を踏まえて", "تعني اتخاذ شيء أساساً لقرار أو استنتاج.", "調査結果を踏まえて方針を決めます。|ちょうさけっかをふまえてほうしんをきめます。|chousa kekka o fumaete houshin o kimemasu.|أقرر السياسة بناءً على نتائج الاستبيان.")
        ], "過去の推移を踏まえると傾向は続きます。|かこのすいいをふまえるとけいこうはつづきます。|kako no suii o fumaeru to keikou wa tsuzukimasu.|بناءً على التطور السابق قد يستمر الاتجاه.")
      ]
    },
    en: {
      A1: [
        lesson("Time and dates", "Tell the time and describe a daily plan.", "today|today||اليوم;tomorrow|tomorrow||غداً;morning|morning||صباح;evening|evening||مساء;hour|hour||ساعة", [
          grammar("at / on / in", "Use at for exact time, on for days, and in for periods.", "We meet at five.||We meet at five.|at five o'clock||نلتقي الساعة الخامسة.")
        ], "I wake up at seven.||I wake up at seven.|at seven||أستيقظ الساعة السابعة.;The lesson is on Monday.||The lesson is on Monday.|on Monday||الدرس يوم الاثنين.;I study in the evening.||I study in the evening.|in the evening||أدرس مساءً."),
        lesson("Shopping and prices", "Ask the price and make simple requests.", "price|price||سعر;size|size||مقاس;bag|bag||حقيبة;cheap|cheap||رخيص;card|card||بطاقة", [
          grammar("Would you like?", "A polite way to offer or ask.", "Would you like a bag?||Would you like a bag.|would you like||هل تريد كيساً؟")
        ], "How much is this?||How much is this?|price||بكم هذا؟;I would like the small size.||I would like the small size.|small size||أريد المقاس الصغير.;Do you accept cards?||Do you accept cards?|card payment||هل تقبلون البطاقة؟")
      ],
      A2: [
        lesson("Past experiences", "Describe finished events and experiences.", "ago|ago||منذ;last year|last year||العام الماضي;never|never||أبداً;experience|experience||تجربة", [
          grammar("Present perfect", "Use have/has + past participle for experience.", "I have visited London.||I have visited London.|experience||زرت لندن من قبل.")
        ], "I went to Japan last year.||I went to Japan last year.|past||ذهبت إلى اليابان العام الماضي.;Have you ever eaten sushi?||Have you ever eaten sushi?|ever||هل أكلت سوشي من قبل؟"),
        lesson("Future plans", "Use going to and will correctly.", "plan|plan||خطة;holiday|holiday||عطلة;ticket|ticket||تذكرة;tomorrow|tomorrow||غداً", [
          grammar("going to / will", "Going to for plans, will for decisions and predictions.", "I am going to travel on Friday.||I am going to travel on Friday.|planned action||سأسافر يوم الجمعة.")
        ], "I will buy a ticket.||I will buy a ticket.|decision||سأشتري تذكرة.;We are going to visit Kyoto.||We are going to visit Kyoto.|plan||نخطط لزيارة كيوتو.")
      ],
      B1: [
        lesson("Opinions and reasons", "Explain opinions and polite disagreement.", "opinion|opinion||رأي;reason|reason||سبب;evidence|evidence||دليل;although|although||رغم", [
          grammar("because / although", "Because gives a reason; although introduces contrast.", "I like it because it is practical.||I like it because it is practical.|reason||أحبه لأنه عملي.")
        ], "In my opinion, the city is improving.||In my opinion, the city is improving.|opinion||في رأيي تتحسن المدينة.;Although it is expensive, it is useful.||Although it is expensive, it is useful.|contrast||رغم أنه غالي فهو مفيد."),
        lesson("Real and imaginary conditions", "Use first and second conditionals.", "if|if||إذا;unless|unless||ما لم;chance|chance||فرصة", [
          grammar("if + will / if + would", "Use will for likely outcomes and would for imaginary ones.", "If I have time, I will help.||If I have time, I will help.|real||إذا كان عندي وقت سأساعد.")
        ], "Unless you hurry, we will be late.||Unless you hurry, we will be late.|unless||ما لم تسرع سنكون متأخرين.;If I lived near the sea, I would swim.||If I lived near the sea, I would swim.|imaginary||لو كنت قرب البحر لأسبحت.")
      ],
      B2: [
        lesson("Reported speech", "Retell statements and promises.", "say|say||يقول;tell|tell||يخبر;promise|promise||يعد;warn|warn||يحذر", [
          grammar("Backshift", "Move present to past in reported speech.", "She said she was tired.||She said she was tired.|reported||قالت إنها متعبة.")
        ], "He promised he would help.||He promised he would help.|promise||وعد بأنه سيساعد.;They said they had finished.||They said they had finished.|past perfect||قالوا إنهم انتهوا."),
        lesson("Passive voice", "Focus on the action rather than the actor.", "build|build||يبني;publish|publish||ينشر;produce|produce||ينتج", [
          grammar("be + past participle", "Use the passive for actions or results.", "The bridge was built in 1990.||The bridge was built in 1990.|passive||بُني الجسر عام 1990.")
        ], "The report is being reviewed.||The report is being reviewed.|progressive passive||يُراجع التقرير؛The novel was translated.||The novel was translated.|passive||تُرجمت الرواية.")
      ],
      C1: [
        lesson("Formal academic language", "Organize arguments and evidence.", "nevertheless|nevertheless||ومع ذلك;consequently|consequently||وبالتالي;furthermore|furthermore||علاوة على ذلك", [
          grammar("Cohesive devices", "Use however, therefore and moreover to connect ideas.", "The evidence is limited; nevertheless, the conclusion is useful.||The evidence is limited; nevertheless, the conclusion is useful.|contrast||الدليل محدود ومع ذلك الاستنتاج مفيد.")
        ], "Consequently, policy should change.||Consequently, policy should change.|result||وبالتالي ينبغي تغيير السياسة."),
        lesson("Hedging and precision", "Avoid absolute claims.", "suggest|suggest||يقترح;tend|tend||يميل;appear|appear||يبدو;may|may||قد", [
          grammar("Tentative language", "May, seems and suggests make a claim cautious.", "The data suggests a gradual change.||The data suggests a gradual change.|hedge||تشير البيانات إلى تغير تدريجي.")
        ], "The result may vary by region.||The result may vary by region.|possibility||قد تختلف النتيجة حسب المنطقة.")
      ],
      C2: [
        lesson("Nuance and idioms", "Use idioms in a natural context.", "hit the nail on the head|hit the nail on the head||يصيب الحقيقة;once in a blue moon|once in a blue moon||نادراً جداً", [
          grammar("Idioms", "Learn the whole expression and its context.", "That explanation hits the nail on the head.||That explanation hits the nail on the head.|idiom||هذا التفسير يصيب الحقيقة.")
        ], "We meet once in a blue moon.||We meet once in a blue moon.|rarity||نلتقي نادراً جداً.")
      ]
    },
    tr: {
      A1: [lesson("Saatler ve günlük günler", "Gün ve saatleri kullan.", "saat|saat||ساعة;bugün|bugün||اليوم;yarın|yarın||غداً;sabah|sabah||صباح", [
        grammar("Saat kaç?", "Saat sorusu ve saat eki.", "Saat üçte buluşalım.||Saat üçte buluşalım.|at three||لنلتق الساعة الثالثة.")
      ], "Her sabah sekizde kalkıyorum.||Her sabah sekizde kalkıyorum.|morning||أستيقظ كل صباح الساعة الثامنة.;Yarın ders on birde.||Yarın ders on birde.|tomorrow||الدرس غداً الساعة الحادية عشرة.")],
      A2: [lesson("Geçmiş ve gelecek", "Dün ve yarın için farklı zamanlar.", "geçen hafta|geçen hafta||الأسبوع الماضي;gelecek|gelecek||قادِم;bilet|bilet||تذكرة", [
        grammar("-di / -ecek", "-di geçmiş، -ecek gelecek içindir.", "Yarın işe başlayacağım.||Yarın işe başlayacağım.|future||سأبدأ العمل غداً.")
      ], "Geçen hafta İstanbul'a gittim.||Geçen hafta İstanbul'a gittim.|past||ذهبت إلى إسطنبول الأسبوع الماضي.;Hafta sonu ailemi ziyaret edeceğim.||Hafta sonu ailemi ziyaret edeceğim.|plan||سأزور عائلتي في عطلة الأسبوع.")],
      B1: [lesson("Koşul ve karşılaştırma", "Koşullar ve seçenekler.", "şart|şart||شرط;hangisi|hangisi||أيها;daha|daha||أكثر", [
        grammar("-se/-sa", "Koşullu ifade ekidir.", "Erken kalkarsan otobüse yetişirsin.||Erken kalkarsan otobüse yetişirsin.|condition||إذا استيقظت باكراً تلحق بالحافلة.")
      ], "Param olursa Japonya'ya giderim.||Param olursa Japonya'ya giderim.|wish||إذا كان عندي مال سأذهب إلى اليابان.;Tren otobüsten daha hızlıdır.||Tren otobüsten daha hızlıdır.|comparison||القطار أسرع من الحافلة.")],
      B2: [lesson("Edilgen yapı", "İşi yapan yerine sonucu anlat.", "yapılmak|yapılmak||يُبنى;açıklanmak|açıklanmak||يُعلن;satılmak|satılmak||يُباع", [
        grammar("-il / -in", "Edilgen ekler fiili nesne odaklı yapar.", "Bu köprü geçen yıl tamamlandı.||Bu köprü geçen yıl tamamlandı.|passive||اكتمل الجسر العام الماضي.")
      ], "Sonuçlar yarın açıklanacak.||Sonuçlar yarın açıklanacak.|future||ستُعلن النتائج غداً.")],
      C1: [lesson("Resmi dil", "Tartışmada bağlayıcılar kullan.", "ancak|ancak||إلا أن;dolayısıyla|dolayısıyla||وبالتالي;ayrıca|ayrıca||علاوة على ذلك", [
        grammar("Resmi bağlayıcılar", "Ancak karşıtlık، dolayısıyla sonuç bildirir.", "Araştırma tamamlandı; dolayısıyla plan değişti.||Araştırma tamamlandı; dolayısıyla plan değişti.|result||انتهى البحث لذا تغيرت الخطة.")
      ], "Ancak veriler yeterli değil.||Ancak veriler yeterli değil.|contrast||لكن البيانات غير كافية.")],
      C2: [lesson("Atasözleri", "Tam atasözüyle konuş.", "damlaya damlaya göl olur|damlaya damlaya göl olur||قطرة قطرة تصبح بحيرة", [
        grammar("Atasözü bağlamı", "Atasözünü kelime kelime değil bütün olarak öğren.", "Damlaya damlaya göl olur.||Damlaya damlaya göl olur.|proverb||قطرة قطرة تصبح بحيرة.")
      ], "Her gün az çalış; damlaya damlaya göl olur.||Her gün az çalış; damlaya damlaya göl olur.|meaning||اعمل قليلاً كل يوم فالقليل يتراكم.")]
    },
    ar: {
      A1: [lesson("الزمن والحياة اليومية", "أيام وأسئلة الوقت.", "اليوم|اليوم||today;غداً|غداً||tomorrow;صباح|صباح||morning;ساعة|ساعة||hour", [
        grammar("الساعة والوقت", "نستخدم في لوقت اليوم، وعلى لليوم.", "أستيقظ في السادسة صباحاً.||أستيقظ في السادسة صباحاً.|time||أستيقظ الساعة السادسة.")
      ], "أذهب إلى المدرسة كل يوم.||أذهب إلى المدرسة كل يوم.|daily||أذهب إلى المدرسة كل يوم.;الدرس غداً في المساء.||الدرس غداً في المساء.|tomorrow||الدرس غداً مساءً.")],
      A2: [lesson("الماضي والمستقبل", "فرّق بين الماضي والخطط القادمة.", "ذهبَ|ذهبَ||went;سوف|سوف||will;خطة|خطة||plan", [
        grammar("الماضي والمستقبل", "الماضي لفعل انتهى، وسـ للمستقبل.", "سأزور القاهرة الأسبوع القادم.||سأزور القاهرة الأسبوع القادم.|future||سأزور القاهرة الأسبوع القادم.")
      ], "ذهبتُ إلى السوق أمس.||ذهبتُ إلى السوق أمس.|past||ذهبت إلى السوق أمس.;سوف اشتري تذكرة.||سوف اشتري تذكرة.|future||سأشتري تذكرة.")],
      B1: [lesson("الرأي والسبب", "علّل رأيك بوضوح.", "رأي|رأي||opinion;سبب|سبب||reason;رغم|رغم||although", [
        grammar("لأنّ / رغم", "لأنّ للسبب، ورغم للتناقض.", "أحب المدينة لأنها هادئة.||أحب المدينة لأنها هادئة.|reason||أحب المدينة لأنها هادئة.")
      ], "رغم أنها بعيدة فهي جميلة.||رغم أنها بعيدة فهي جميلة.|contrast||رغم بعدها فهي جميلة.")],
      B2: [lesson("إنّ والمجهول", "التأكيد والبناء للمجهول.", "إنّ|إنّ||indeed;بُنيَ|بُنيَ||was built;يُقال|يُقال||it is said", [
        grammar("إنّ وأخواتها", "تنصب المبتدأ وترفع الخبر.", "إنّ العلمَ نورٌ.||إنّ العلمَ نورٌ.|inna||إن العلم نور.")
      ], "بُني الجسر عام ألفين.||بُني الجسر عام ألفين.|passive||بُني الجسر عام 2000.;يُقال إن النتائج جيدة.||يُقال إن النتائج جيدة.|reported||يُقال إن النتائج جيدة.")],
      C1: [lesson("لغة الإعلام", "استخدم وصلات رسمية وحجماً واضحاً.", "وفقاً لـ|وفقاً لـ||according to;بالتالي|بالتالي||therefore;إضافة إلى|إضافة إلى||in addition", [
        grammar("وصلات المقال", "وفقاً لـ للمصدر، وبالتالي للنتيجة.", "وفقاً للتقرير ارتفعت الأسعار.||وفقاً للتقرير ارتفعت الأسعار.|media||وفقاً للتقرير ارتفعت الأسعار.")
      ], "بالتالي يتغير القرار.||بالتالي يتغير القرار.|result||بالتالي يتغير القرار.")],
      C2: [lesson("البلاغة والأمثال", "ميّز التشبيه والاستعارة.", "تشبيه|تشبيه||simile;استعارة|استعارة||metaphor;كناية|كناية||metonymy", [
        grammar("التشبيه والاستعارة", "التشبيه يشابه بأداة، والاستعارة تنقل معنى مجازياً.", "العلم كالنور.||العلم كالنور.|simile||العلم كالنور.")
      ], "الوقت كالسيف.||الوقت كالسيف.|wisdom||الوقت كالسيف.")]
    }
  };

  if (window.SARI && typeof window.SARI.mergeExpandedLessons === "function") {
    window.SARI.mergeExpandedLessons();
  }
});
