/* all-sections.js - تحسينات محتوى موحدة للأقسام المتبقية */
document.addEventListener("DOMContentLoaded", () => {
  const S = window.SARI;
  if (!S) return;
  const store = S.store;
  const language = () => store.get("learnLang", "ja");

  const sectionLabels = {
    ja: { bank:"بنك المفردات", kanji:"الكانجي والكتابة", challenge:"التحديات", lab:"الجمل والقراءة", grammar:"القواعد", diary:"المفكرة", culture:"الثقافة والمعلومات" },
    en: { bank:"Word Bank", kanji:"Not used", challenge:"Challenges", lab:"Reading", grammar:"Grammar", diary:"Diary", culture:"Culture" },
    tr: { bank:"Kelime Bankası", kanji:"Kullanılmıyor", challenge:"Meydan Okumalar", lab:"Okuma", grammar:"Dilbilgisi", diary:"Günlük", culture:"Kültür" },
    ar: { bank:"بنك المفردات", kanji:"غير مستخدم", challenge:"التحديات", lab:"القراءة", grammar:"القواعد", diary:"المفكرة", culture:"الثقافة" }
  };

  function updateLabels() {
    const labels = sectionLabels[language()] || sectionLabels.ar;
    [["bank","b"],["challenge","c"],["lab","l"],["grammar","g"],["diary","d"],["culture","cu"]].forEach(([id,key]) => {
      const heading = document.querySelector(`#${id} h2`);
      if (!heading) return;
      const clean = heading.textContent.replace(/\s+[📚✍🏁📖🧩📓🌏].*$/, "").trim();
      const map = { b: ["📚"], c:["🏁"], l:["📖"], g:["🧩"], d:["📓"], cu:["🌏"] };
      heading.textContent = `${labels[id]} ${map[key][0]}`;
    });
  }

  const extraDialogs = {
    en: [
      {t:"At the library", l:[["A","Excuse me, where are the novels?" ,"","","Excuse me, where are the novels?"],["B","They are on the second floor.","","","They are on the second floor."],["A","Is there a quiet study room?","","","Is there a quiet study room?"],["B","Yes, turn left after the stairs.","","","Yes, turn left after the stairs."]]},
      {t:"At the doctor", l:[["A","I have a headache and a fever.","","","I have a headache and a fever."],["B","How long have you had it?","","","How long have you had it?"],["A","Since yesterday evening.","","","Since yesterday evening."],["B","I will examine you first.","","","I will examine you first."]]},
      {t:"Making a plan", l:[["A","Would you like to go out this weekend?","","","Would you like to go out this weekend?"],["B","Yes, what do you suggest?","","","Yes, what do you suggest?"],["A","We could visit the museum.","","","We could visit the museum."],["B","That sounds great.","","","That sounds great."]]}
    ],
    tr: [
      {t:"Kütüphanede", l:[["A","Affedersiniz, romanlar nerede?","","","Affedersiniz, romanlar nerede?"],["B","İkinci katta.","","","İkinci katta."],["A","Sessiz çalışma odası var mı?","","","Sessiz çalışma odası var mı?"],["B","Merdivenden sola dönün.","","","Merdivenden sola dönün."]]},
      {t:"Doktorda", l:[["A","Başım ağrıyor ve ateşim var.","","","Başım ağrıyor ve ateşim var."],["B","Ne zamandır böyle?","","","Ne zamandır böyle?"],["A","Dünden beri.","","","Dünden beri."],["B","Önce sizi muayene edeceğim.","","","Önce sizi muayene edeceğim."]]}
    ],
    ar: [
      {t:"في المكتبة", l:[["A","المعذرة، أين الروايات؟","","","المعذرة، أين الروايات؟"],["B","في الطابق الثاني.","","","في الطابق الثاني."],["A","هل توجد غرفة هادئة للدراسة؟","","","هل توجد غرفة هادئة للدراسة؟"],["B","نعم، انعطف يساراً بعد الدرج.","","","نعم، انعطف يساراً بعد الدرج."]]},
      {t:"عند الطبيب", l:[["A","أشعر صداعاً وأعاني من حرارة.","","","أشعر صداعاً وأعاني من حرارة."],["B","منذ متى؟","","","منذ متى؟"],["A","منذ الأمس مساءً.","","","منذ الأمس مساءً."],["B","سأفحصك أولاً.","","","سأفحصك أولاً."]]}
    ]
  };

  function refreshDialogs() {
    const lang = language();
    if (lang === "ja") return;
    const extra = extraDialogs[lang];
    if (!extra) return;
    const dialogs = document.querySelector("#dialogs");
    if (!dialogs) return;
    dialogs.querySelectorAll("[data-extra-dialog]").forEach(el=>el.remove());
    extra.forEach(d => {
      const html = `<div class="dlg" data-extra-dialog><h3>${d.t}</h3>` + d.l.map(line =>
        `<div class="line ${line[0] === "B" ? "b" : ""}"><div class="av">${line[0]}</div><div class="bub"><div class="sent-jp">${line[1]}</div><div class="sent-ar">${line[4]}</div></div></div>`
      ).join("") + "</div>";
      dialogs.insertAdjacentHTML("beforeend", html);
    });
  }

  function enhanceBank() {
    const box = document.querySelector("#bList");
    if (!box) return;
    const count = document.createElement("p");
    count.id = "bCount";
    count.className = "u-note";
    const parent = box.parentElement;
    if (parent && !document.querySelector("#bCount")) parent.insertBefore(count, box);
    const updateCount = () => {
      const countEl=document.querySelector("#bCount");
      if(countEl)countEl.textContent=`النتائج الظاهرة: ${box.children.length}`;
    };
    new MutationObserver(updateCount).observe(box,{childList:true});
    updateCount();
  }

  function enhanceDiary() {
    const input = document.querySelector("#diaryText");
    if (!input) return;
    input.setAttribute("dir", "auto");
    const placeholder={
      ja:"今日学んだこと、日本語の文、聞いた表現を書いてください。",
      en:"Write what you learned today and your new sentences.",
      tr:"Bugün ne öğrendin? Yeni cümlelerini buraya yaz.",
      ar:"ماذا تعلمت اليوم؟ اكتب كلمات وجُملاً وصعوباتك."
    };
    input.placeholder=placeholder[language()]||placeholder.ar;
  }

  updateLabels();
  enhanceBank();
  enhanceDiary();
  refreshDialogs();
  document.addEventListener("change", e => {
    if (e.target.id === "learnLang") setTimeout(() => {
      updateLabels();
      refreshDialogs();
    }, 50);
  });
});
