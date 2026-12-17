
(() => {
  "use strict";

  const $ = id => document.getElementById(id);
  const result = $("extrasResult");

  if (!result) return;

  function show(message) {
    result.hidden = false;
    result.innerHTML = message;
  }

  // لعبة عشوائية
  $("randomGameBtn")?.addEventListener("click", () => {
    const games = [...document.querySelectorAll("#hub .section-card")];

    if (!games.length) {
      show("مفيش ألعاب متاحة حاليًا، جربي تاني بعد تحميل الصفحة.");
      return;
    }

    const game = games[Math.floor(Math.random() * games.length)];
    show("🎲 اختيارنا ليكي: <b>" +
      game.querySelector("b")?.textContent +
      "</b><br>يلا نبدأ المغامرة!");

    setTimeout(() => game.click(), 900);
  });

  // تحدي اليوم
  const challenges = [
    "احكي موقف محرج حصل لك ومحدش يعرفه!",
    "مين أكتر شخص في القعدة بيضحك من غير سبب؟",
    "قول 3 حاجات بتحبها في الشخص اللي جنبك.",
    "احكي عن موقف ضحكت فيه ومقدرتش توقف.",
    "خلي المجموعة تختار لك لقب لمدة الجولة.",
    "قول اسم فيلم من غير ما تنطق اسمه وخليهم يخمنوا.",
    "مين أكتر واحد ممكن ينسى هو كان بيقول إيه؟"
  ];

  const today = new Date();
  const dayKey = today.getFullYear() * 10000 +
    (today.getMonth() + 1) * 100 + today.getDate();

  $("dailyChallengeBtn")?.addEventListener("click", () => {
    const index = dayKey % challenges.length;
    show("🎃 <b>تحدي اليوم</b><br><br>" + challenges[index]);
  });

  // صندوق المفاجآت
  const surprises = [
    "اختار لاعبًا وخليه يحكي سرًا مضحكًا عن نفسه!",
    "كل الموجودين يقولوا لك صفة مميزة فيك.",
    "اختار شخصًا ينافسك في تحدي سرعة.",
    "خلي المجموعة تختار لك تحديًا لطيفًا.",
    "احكي عن أجمل ذكرى عندك مع أصحابك.",
    "اختار لاعبًا واسأله سؤالًا من اختيارك."
  ];

  $("mysteryBoxBtn")?.addEventListener("click", () => {
    const surprise = surprises[Math.floor(Math.random() * surprises.length)];
    show("🎁 <b>مفاجأتك:</b><br><br>" + surprise);
  });

  // سجل الانتصارات
  $("winsBtn")?.addEventListener("click", () => {
    let wins = Number(localStorage.getItem("mf_home_wins") || 0);

    show(
      "🏆 <b>سجل انتصاراتك</b><br><br>" +
      "عدد الانتصارات المسجلة: <b>" + wins + "</b><br><br>" +
      '<button id="addHomeWin">+ سجّل فوز جديد</button>'
    );

    $("addHomeWin")?.addEventListener("click", () => {
      wins++;
      localStorage.setItem("mf_home_wins", wins);
      show("🏆 برافو! انتصاراتك بقت <b>" + wins + "</b>");
    });
  });

})();
