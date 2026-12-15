
(() => {
"use strict";

/* =====================================
   MYSTERY FILES — COMPLETE GAME SCRIPT
===================================== */

const $ = id => document.getElementById(id);
const read = (key, fallback) => {
  try {
    const value = JSON.parse(localStorage.getItem("mf_" + key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
};
const save = (key, value) => {
  try { localStorage.setItem("mf_" + key, JSON.stringify(value)); }
  catch (e) { console.warn("Save error", e); }
};

let profile = read("profile", null);
let coins = read("coins", 0);
let unlocked = read("unlocked", {
  cases: [0, 1],
  worlds: [0, 1],
  friends: [0, 1]
});
let discoveries = read("found", []);
let bag = read("bag", []);
let lang = "ar";
let selectedGender = "girl";
let currentWorld = 0;
let roomIndex = 0;
let direction = 0;
let visited = [];
let worldFound = [];
let currentGame = null;
let gameRound = 0;

const say = (ar, en) => lang === "ar" ? ar : en;
const directions = ["شمال", "شرق", "جنوب", "غرب"];

/* =====================================
   CASE FILES
===================================== */

const casesData = [
{
ar:"سر القصر القديم", en:"The Old Mansion Mystery",
descAr:"اختفى صاحب القصر في ليلة عاصفة.",
descEn:"The mansion owner vanished during a storm.",
storyAr:"عُثر على المكتب مفتوحًا والنافذة غير محكمة.",
storyEn:"The study was open and a window was loose.",
places:[
["المكتب","The study","وجدت آثار طين قرب المكتب."],
["المطبخ","The kitchen","كوب الشاي ما زال دافئًا."],
["الحديقة","The garden","آثار أقدام تتجه إلى الداخل."]
],
suspects:[
["أحمد","Ahmed","قال إنه كان في المكتبة، لكن حذاءه عليه طين."],
["ليلى","Laila","كانت تحضر الشاي وقت الحادث."],
["كريم","Karim","سمع صوتًا قرب المكتب."],
["منى","Mona","أكدت أن الساعة توقفت قبل العاصفة."]
],
culprit:0,
solutionAr:"أحمد هو المسؤول؛ آثار الطين تربطه بالمكتب.",
solutionEn:"Ahmed is responsible; the mud links him to the study."
},
{
ar:"الغرفة رقم 13",en:"Room 13",
descAr:"اختفت حقيبة ثمينة من غرفة فندق مغلقة.",
descEn:"A valuable bag vanished from a locked hotel room.",
storyAr:"لم تُكسر الأقفال. راجع سجل الدخول.",
storyEn:"No lock was broken. Check the entry log.",
places:[
["الغرفة","The room","بطاقة الدخول سُجلت مرتين."],
["الاستقبال","Reception","موظف الاستقبال غادر مكانه."],
["الممر","Corridor","الكاميرا توقفت للحظات."]
],
suspects:[
["نادية","Nadia","قالت إنها لم تصعد للطابق."],
["سامح","Sameh","كان يحمل بطاقة صيانة."],
["هالة","Hala","سمعت حركة قرب الغرفة."],
["فادي","Fady","ذكر أن الكاميرا تعطلت."]
],
culprit:1,
solutionAr:"سامح استخدم بطاقة الصيانة للدخول.",
solutionEn:"Sameh used the maintenance card."
},
{
ar:"جريمة على متن اليخت",en:"Murder on the Yacht",
descAr:"اختفى عقد ثمين أثناء رحلة بحرية.",
descEn:"A valuable necklace disappeared during a sea trip.",
storyAr:"كان الجميع على متن اليخت، لكن رواياتهم متضاربة.",
storyEn:"Everyone was aboard, but their accounts conflict.",
places:[
["الصالة","Lounge","وسادة المقعد تحركت مؤخرًا."],
["السطح","Deck","آثار ماء قرب الباب."],
["المقصورة","Cabin","درج صغير تُرك مفتوحًا."]
],
suspects:[
["عمر","Omar","قال إنه ظل على السطح."],
["سلمى","Salma","كانت تلتقط الصور."],
["مازن","Mazen","يعرف مكان المفتاح الاحتياطي."],
["ريم","Reem","سمعت صوت الدرج."]
],
culprit:0,
solutionAr:"عمر أخفى العقد بعد دخوله المقصورة.",
solutionEn:"Omar hid the necklace in the cabin."
},
{
ar:"اللوحة المفقودة",en:"The Missing Painting",
descAr:"اختفت لوحة من معرض قبل افتتاحه.",
descEn:"A painting disappeared from a gallery.",
storyAr:"لا توجد آثار كسر، واللوحة كبيرة.",
storyEn:"There is no forced entry, and the painting is large.",
places:[
["قاعة العرض","Gallery","مكان اللوحة خالٍ."],
["المخزن","Storage","وُجد غطاء حماية فارغ."],
["البوابة","Gate","سجل الشحن غير مكتمل."]
],
suspects:[
["رامي","Ramy","قال إنه لم يدخل المخزن."],
["دينا","Dina","كانت مسؤولة عن التنظيف."],
["يوسف","Youssef","راجع سجل الشحن."],
["مها","Maha","طلبت نقل بعض الإطارات."]
],
culprit:2,
solutionAr:"يوسف استغل سجل الشحن الناقص.",
solutionEn:"Youssef used the incomplete shipping log."
},
{
ar:"آخر رحلة",en:"The Last Journey",
descAr:"اختفت حقيبة من قطار أثناء توقف قصير.",
descEn:"A suitcase disappeared from a train.",
storyAr:"ثلاثة ركاب قدموا روايات مختلفة.",
storyEn:"Three passengers gave different accounts.",
places:[
["العربة","Carriage","المقعد قرب الباب خالٍ."],
["الرصيف","Platform","عامل المحطة رأى حقيبة مشابهة."],
["مكتب التذاكر","Ticket office","وقت التذكرة لا يطابق الرواية."]
],
suspects:[
["مروان","Marwan","قال إنه لم يغادر مقعده."],
["نهى","Noha","كانت تتحدث بالهاتف."],
["طارق","Tarek","تذكر وقت التوقف بدقة."],
["سعيد","Saeed","كان يساعد الركاب."]
],
culprit:2,
solutionAr:"طارق استغل التوقف القصير.",
solutionEn:"Tarek used the short stop."
},
{
ar:"المخطوطة المفقودة",en:"The Missing Manuscript",
descAr:"اختفت مخطوطة نادرة من مكتبة الجامعة.",
descEn:"A rare manuscript vanished from a library.",
storyAr:"باب الأرشيف لم يُكسر.",
storyEn:"The archive door was intact.",
places:[
["الأرشيف","Archive","الغبار ممسوح من رف واحد."],
["قاعة القراءة","Reading room","ورقة تحمل رقم الرف."],
["مكتب المدير","Director's office","ختم الإذن غير واضح."]
],
suspects:[
["أمين","Amin","لم يقترب من الأرشيف."],
["ياسمين","Yasmin","كانت تبحث عن مرجع."],
["حازم","Hazem","يملك صلاحية دخول الأرشيف."],
["نور","Nour","لاحظت توقيعًا غير مألوف."]
],
culprit:2,
solutionAr:"حازم استخدم صلاحية الدخول.",
solutionEn:"Hazem used his access."
},
{
ar:"الماسة الزرقاء",en:"The Blue Diamond",
descAr:"اختفت ماسة زرقاء من صندوق عرض.",
descEn:"A blue diamond vanished from a display.",
storyAr:"الصندوق سليم، لكن الإضاءة انقطعت.",
storyEn:"The case was intact, but the lights went out.",
places:[
["قاعة العرض","Exhibition hall","انعكاس غريب على الزجاج."],
["غرفة التحكم","Control room","تم تغيير إعداد الإضاءة."],
["الممر الخلفي","Back corridor","بطاقة دخول مجهولة."]
],
suspects:[
["باسم","Bassem","لم يدخل غرفة التحكم."],
["مي","Mai","كانت تشرح المعروضات."],
["فارس","Fares","يعرف نظام الإضاءة."],
["داليا","Dalia","لاحظت بطاقة على الأرض."]
],
culprit:2,
solutionAr:"فارس استغل تغيير الإضاءة.",
solutionEn:"Fares exploited the lighting change."
},
{
ar:"بكرة الفيلم المفقودة",en:"The Missing Film Reel",
descAr:"اختفت بكرة فيلم نادرة من استوديو.",
descEn:"A rare film reel vanished from a studio.",
storyAr:"باب الاستوديو كان مفتوحًا.",
storyEn:"The studio door was open.",
places:[
["غرفة العرض","Projection room","جهاز العرض دافئ."],
["غرفة المونتاج","Editing room","قصاصة فيلم على المكتب."],
["المخزن","Storage","الصندوق فارغ."]
],
suspects:[
["شريف","Sherif","قال إنه غادر مبكرًا."],
["بسمة","Basma","كانت تراجع النسخة الرقمية."],
["وليد","Walid","طلب استعارة معدات."],
["إياد","Eyad","يعرف مكان الصندوق."]
],
culprit:1,
solutionAr:"بسمة نقلت البكرة أثناء المراجعة.",
solutionEn:"Basma moved the reel during the review."
}
];

/* =====================================
   30 ADVENTURE WORLDS
===================================== */

const worlds = [
["الفندق 404","🏨","فندق لا يظهر على أي خريطة.","الردهة","الممر الشرقي","الغرفة 404","المفتاح النحاسي","0404"],
["المستشفى المهجور","🏥","مصعد يعمل وحده في منتصف الليل.","الاستقبال","غرفة السجلات","الطابق السفلي","بطاقة المستشفى","1313"],
["المحطة الأخيرة","🚉","قطار يصل بلا ركاب.","الرصيف","غرفة التذاكر","عربة القطار","تذكرة قديمة","2210"],
["الغابة المتحركة","🌲","الممرات تتغير بعد كل التفاتة.","مدخل الغابة","كوخ الحارس","الممر الحجري","بوصلة قديمة","0831"],
["القبو","🚪","باب قديم يخفي سر العائلة.","السلم","المخزن","الغرفة المخفية","مفتاح صدئ","1972"],
["مدينة الملاهي الملعونة","🎡","الألعاب تعمل وحدها بعد الإغلاق.","البوابة","غرفة التحكم","بيت المرايا","ذراع التشغيل","0606"],
["المكتبة المحرمة","📚","كتاب يغير مكانه كل مرة.","قاعة الكتب","الأرشيف","الغرفة السرية","كتاب أسود","3142"],
["المخبأ الأخير","🛖","إشارة غامضة تصدر من الداخل.","المدخل","غرفة الاتصالات","الممر السفلي","جهاز إرسال","9090"],
["المنارة","🗼","ضوء يظهر من البحر بلا سفينة.","الشاطئ","السلم الحلزوني","غرفة الضوء","عدسة المنارة","1717"],
["الممر اللانهائي","🕯️","كل باب يعيدك إلى مكان مختلف.","الممر الأول","الأبواب الثلاثة","النهاية","مرآة صغيرة","4044"],
["المقبرة المنسية","🪦","نقوش قديمة تخفي لغزًا.","البوابة","الممر الحجري","الضريح","قطعة نقش","2525"],
["القصر الغارق","🏰","أسرار تختبئ خلف الزجاج المائي.","القاعة","الممر الأزرق","الغرفة الملكية","مفتاح فضي","7771"],
["السفينة المهجورة","🚢","سجل القبطان اختفى من مكانه.","السطح","غرفة القيادة","المقصورة","دفتر القبطان","1212"],
["المدرسة المغلقة","🏫","الفصل الأخير لم ينتهِ.","الساحة","الفصل القديم","المعمل","مفتاح الخزانة","2008"],
["المتحف الليلي","🖼️","لوحة تتغير عندما لا تنظر إليها.","المدخل","قاعة اللوحات","المخزن","عدسة مكبرة","1919"],
["البيت ذو النوافذ","🏚️","كل نافذة تعرض مشهدًا مختلفًا.","الصالة","غرفة الصور","العلية","صورة قديمة","3333"],
["نفق الظلال","🚇","علامات غريبة على الجدران.","بوابة النفق","المحطة المهجورة","النهاية","مصباح يدوي","5151"],
["الفندق الثلجي","❄️","المفتاح الوحيد قرب المدفأة.","الاستقبال","الممر البارد","غرفة المدفأة","مفتاح المدفأة","0808"],
["القرية الصامتة","🏘️","لا أحد يجيب على النداء.","الساحة","المنزل القديم","برج الساعة","جرس صغير","1414"],
["المختبر السري","🧪","الطاقة انقطعت عن المختبر.","غرفة الأجهزة","المعمل","غرفة الطاقة","بطارية","6262"],
["البرج الأسود","🗼","كل طابق يحمل رمزًا مختلفًا.","المدخل","الطابق الأوسط","القمة","رمز البرج","9091"],
["المسرح المهجور","🎭","تصفيق يأتي من خلف الستار.","المقاعد","الكواليس","غرفة الملابس","قناع المسرح","1818"],
["المنجم العميق","⛏️","طرقات غريبة من آخر النفق.","المدخل","الممر الصخري","غرفة التعدين","خريطة المنجم","2727"],
["الحديقة الزجاجية","🌿","رموز نباتية تخفي المخرج.","البوابة","البيت الزجاجي","الممر الأخضر","بذرة نادرة","4545"],
["الملجأ القديم","🔦","خريطة مخبأة داخل الجدار.","المدخل","غرفة المؤن","غرفة الخرائط","خريطة قديمة","1110"],
["المصعد الغامض","🛗","كل طابق له لغز مختلف.","الطابق الأرضي","الطابق الثالث","الطابق الأخير","بطاقة المصعد","3030"],
["المرصد","🔭","النجوم ترسم طريقًا سريًا.","المدخل","غرفة التلسكوب","القبة","خريطة النجوم","2121"],
["البيت المقلوب","🪞","كل شيء في مكان غير متوقع.","الصالة","الغرفة المقلوبة","العلية","مفتاح معكوس","7878"],
["جزيرة الضباب","🏝️","منارة صغيرة وسط الضباب.","الشاطئ","الغابة","المنارة","بوصلة الجزيرة","5656"],
["الغرفة الأخيرة","🔐","آخر ملف ينتظر الحل.","البوابة","غرفة الألغاز","الغرفة الأخيرة","الختم الأخير","9999"]
];

/* =====================================
   HOTEL 404 — INTERACTIVE MAP
===================================== */

const hotelRooms = [
{
name:"الردهة الرئيسية",
art:"🏨",
hint:"ساعة قديمة تدق رغم أن عقاربها متوقفة. افحصي المكان.",
exits:{0:1},
spots:[
{
label:"🕰️ الساعة القديمة",
desc:"العقارب متوقفة عند 4:04. خلف الساعة ورقة تحمل الرقم 0404.",
key:"clock",
item:"ورقة الرقم 0404",
reward:10
},
{
label:"🧳 الحقيبة",
desc:"حقيبة مقفولة. يبدو أنها تحتاج إلى مفتاح صغير.",
key:"suitcase",
need:"المفتاح النحاسي",
locked:"الحقيبة تحتاج إلى المفتاح النحاسي.",
item:"دفتر النزلاء",
reward:10
},
{
label:"🚪 باب الفندق",
desc:"الباب الرئيسي موصد. هناك طريق آخر عبر الممر.",
key:"mainDoor"
}
]
},
{
name:"الممر الشرقي",
art:"🚪",
hint:"ثلاثة أبواب في الممر. أحدها يصدر ضوءًا خافتًا.",
exits:{2:0,1:2,3:3},
spots:[
{
label:"🖼️ اللوحة القديمة",
desc:"خلف اللوحة مفتاح نحاسي صغير.",
key:"painting",
item:"المفتاح النحاسي",
reward:15
},
{
label:"🗄️ الخزانة",
desc:"قصاصة مكتوب عليها: لا تثق بالساعة.",
key:"cabinet",
item:"قصاصة غامضة",
reward:10
},
{
label:"🚪 باب الغرفة 404",
desc:"الباب يحتاج إلى المفتاح النحاسي.",
key:"roomDoor",
need:"المفتاح النحاسي",
locked:"الباب لا يفتح دون المفتاح النحاسي.",
go:2
}
]
},
{
name:"الغرفة 404",
art:"🛏️",
hint:"وصلتِ إلى الغرفة. هناك شيء غير طبيعي قرب السرير.",
exits:{3:1,1:3,0:4},
spots:[
{
label:"🛏️ السرير",
desc:"تحت الوسادة رسالة: لا تثق بالساعة.",
key:"bed",
item:"رسالة تحت الوسادة",
reward:10
},
{
label:"🪞 المرآة",
desc:"انعكاسك يتأخر ثانية واحدة. يظهر رقم محفور: 13.",
key:"mirror",
item:"رقم المرآة 13",
reward:10
},
{
label:"🔐 الصندوق المقفول",
desc:"الصندوق يحتاج إلى رمز من أربعة أرقام.",
key:"box",
puzzle:true,
question:"أدخلي الرمز الذي وجدتيه خلف الساعة:",
answer:"0404",
success:"انفتح الصندوق! وجدتِ مفتاح القبو.",
item:"مفتاح القبو",
reward:25
}
]
},
{
name:"الحمام الجانبي",
art:"🛁",
hint:"الماء يقطر رغم أن الصنابير مغلقة.",
exits:{3:2,2:1},
spots:[
{
label:"🚰 الصنبور",
desc:"تحت الصنبور ورقة صغيرة عليها كلمة: الطابق السفلي.",
key:"tap",
item:"ورقة الطابق السفلي",
reward:10
},
{
label:"🪞 المرآة المشروخة",
desc:"هناك كتابة لا تظهر إلا عند الاقتراب: 13.",
key:"bathMirror",
item:"ملاحظة رقم 13",
reward:10
}
]
},
{
name:"السلم إلى القبو",
art:"🕯️",
hint:"السلم مظلم. باب القبو يحتاج إلى مفتاح.",
exits:{2:2},
spots:[
{
label:"🚪 باب القبو",
desc:"الباب مغلق. استخدمي مفتاح القبو.",
key:"basementDoor",
need:"مفتاح القبو",
locked:"لم تجدي مفتاح القبو بعد.",
go:5
},
{
label:"🕯️ الشمعة",
desc:"على الشمعة نقش صغير: 404.",
key:"candle",
item:"نقش الشمعة",
reward:10
}
]
},
{
name:"القبو السري",
art:"🗝️",
hint:"وصلتِ إلى القبو. السجل القديم يكشف سر الفندق.",
exits:{2:4},
spots:[
{
label:"📕 سجل الفندق",
desc:"السجل يوضح أن الغرفة 404 لم تُحجز منذ سنوات طويلة.",
key:"ledger",
item:"سجل الفندق القديم",
reward:40
},
{
label:"🗝️ الصندوق الأخير",
desc:"وجدتِ ختم الفندق. اكتملت مغامرة الفندق 404!",
key:"final",
item:"ختم الفندق",
reward:50
}
]
}
];

/* =====================================
   GENERAL UI
===================================== */

function persist() {
  save("coins", coins);
  save("unlocked", unlocked);
  save("found", discoveries);
  save("bag", bag);

  $("coins").textContent = coins;
  $("coins2").textContent = coins;
  $("shopCoins").textContent = coins;
  $("discoveries").textContent = discoveries.length;
  $("level").textContent = 1 + Math.floor(discoveries.length / 5);
  if ($("runCoins")) $("runCoins").textContent = coins;
}

function show(id) {
  ["welcome","hub","listing","shop","explore","party"].forEach(name => {
    if ($(name)) $(name).hidden = name !== id;
  });
}

function feedback(message, good=false) {
  const box = $("feedback");
  if (!box) return;
  box.textContent = message;
  box.classList.toggle("good", good);
}

function reward(key, amount=10) {
  if (discoveries.includes(key)) return false;
  discoveries.push(key);
  coins += amount;
  persist();
  return true;
}

function openModal(title, content) {
  let old = $("mfModal");
  if (old) old.remove();

  const modal = document.createElement("div");
  modal.id = "mfModal";
  modal.style.cssText = `
    position:fixed;inset:0;z-index:1000;
    background:#050711eF;display:flex;
    align-items:center;justify-content:center;
    padding:18px;overflow:auto;
  `;

  modal.innerHTML = `
    <div style="
      width:min(540px,100%);max-height:90vh;overflow:auto;
      background:#171b2b;border:1px solid #c69a5d;
      border-radius:20px;padding:22px;color:#fff;
      box-shadow:0 20px 70px #000;
    ">
      <h2 style="color:#e8bd70;margin-top:0">${title}</h2>
      <div id="mfModalContent">${content}</div>
      <button id="mfModalClose" style="
        margin-top:18px;background:#8e4654;color:white;
        border:1px solid #e8bd70;padding:10px 20px;
        border-radius:10px;cursor:pointer
      ">إغلاق</button>
    </div>
  `;
  document.body.appendChild(modal);
  $("mfModalClose").onclick = () => modal.remove();
  return $("mfModalContent");
}

/* =====================================
   PROFILE AND HOME
===================================== */

document.querySelectorAll(".avatar").forEach(button => {
  button.onclick = () => {
    selectedGender = button.dataset.gender;
    document.querySelectorAll(".avatar").forEach(item => {
      item.classList.toggle("selected", item === button);
    });
  };
});

$("enter").onclick = () => {
  const name = $("playerName").value.trim();
  if (!name) {
    $("playerName").focus();
    $("playerName").placeholder = "اكتبي اسم المحققة أولًا";
    return;
  }

  profile = {name, gender:selectedGender};
  save("profile", profile);
  $("playerLabel").textContent = name;
  show("hub");
};

if (profile) {
  $("playerName").value = profile.name;
  selectedGender = profile.gender || "girl";
  $("playerLabel").textContent = profile.name;
  document.querySelectorAll(".avatar").forEach(item => {
    item.classList.toggle("selected", item.dataset.gender === selectedGender);
  });
  show("hub");
} else {
  document.querySelector('[data-gender="girl"]').classList.add("selected");
  show("welcome");
}

$("profileBtn").onclick = () => {
  openModal("ملف المحقق", `
    <p>الاسم: ${profile?.name || "المحقق"}</p>
    <p>الشخصية: ${profile?.gender === "boy" ? "المحقق" : "المحققة"}</p>
    <p>الكوينز: ${coins}</p>
    <p>الاكتشافات: ${discoveries.length}</p>
    <button id="editProfile" class="primary">تغيير الاسم</button>
  `);
  $("editProfile").onclick = () => {
    const name = prompt("اكتبي الاسم الجديد:", profile?.name || "");
    if (name && name.trim()) {
      profile.name = name.trim();
      save("profile", profile);
      $("playerLabel").textContent = profile.name;
      $("profileBtn").click();
    }
  };
};

$("shopBtn").onclick = () => {
  persist();
  show("shop");
};

/* =====================================
   LISTING AND UNLOCK SYSTEM
===================================== */

function listing(type) {
  const arr = type === "cases" ? casesData :
              type === "worlds" ? worlds : friendsData;

  const titles = {
    cases:"القضايا البوليسية",
    worlds:"عوالم الرعب والمغامرة",
    friends:"تحديات الأصدقاء"
  };

  $("listTitle").textContent = titles[type];
  $("listDesc").textContent =
    "ابدئي اللعب، واجمعي الكوينز لفتح الملفات والعوالم التالية.";
  $("cards").innerHTML = "";

  arr.forEach((item, index) => {
    const isCase = type === "cases";
    const name = isCase ? item.ar : item[0];
    const desc = isCase ? item.descAr : item[2];
    const emoji = isCase ? "📁" : item[1];
    const isOpen = unlocked[type].includes(index);
    const price = 30 + index * 5;

    const card = document.createElement("article");
    card.className = "card" + (isOpen ? "" : " locked");
    card.innerHTML = `
      <span class="emoji">${emoji}</span>
      <b>${name}</b>
      <small>${desc}</small>
      <button>${isOpen ? "ابدأ اللعب ←" : "🔒 افتح بـ " + price + " 🪙"}</button>
    `;

    card.querySelector("button").onclick = () => {
      if (!isOpen) {
        if (coins < price) {
          alert("تحتاجين " + (price - coins) + " كوينز إضافية.");
          return;
        }
        coins -= price;
        unlocked[type].push(index);
        persist();
        listing(type);
        return;
      }

      if (type === "worlds") startExplore(index);
      if (type === "cases") startCase(index);
      if (type === "friends") startFriend(index);
    };

    $("cards").appendChild(card);
  });

  show("listing");
}

document.querySelectorAll(".section-card").forEach(button => {
  button.onclick = () => {
    const type = button.dataset.section;
    if (type === "friends") {
      show("party");
      renderFriends();
    } else {
      listing(type);
    }
  };
});

document.querySelectorAll("[data-back]").forEach(button => {
  button.onclick = () => show("hub");
});

/* =====================================
   HOTEL AND WORLD EXPLORATION
===================================== */

function startExplore(index) {
  currentWorld = index;
  roomIndex = 0;
  direction = 0;
  visited = [0];
  worldFound = [];
  bag = read("bag", []);
  $("worldName").textContent = worlds[index][0];
  show("explore");
  drawRoom();
}

function getCurrentRooms() {
  if (currentWorld === 0) return hotelRooms;

  const world = worlds[currentWorld];
  return [
    {
      name:world[3],
      art:world[1],
      hint:world[2],
      exits:{0:1},
      spots:[
        {
          label:"🔍 تفتيش المكان",
          desc:"وجدتِ علامة غريبة تشير إلى " + world[4] + ".",
          key:"first",
          item:world[6],
          reward:15
        },
        {
          label:"🚪 الباب التالي",
          desc:"الباب يقود إلى " + world[4] + ".",
          key:"door1",
          go:1
        }
      ]
    },
    {
      name:world[4],
      art:"🔦",
      hint:"هناك لغز صغير في هذه الغرفة. ابحثي عن الرمز.",
      exits:{2:0,0:2},
      spots:[
        {
          label:"📜 الورقة الغامضة",
          desc:"وجدتِ الرمز: " + world[7],
          key:"paper",
          item:"رمز " + world[7],
          reward:15
        },
        {
          label:"🔐 صندوق الألغاز",
          desc:"الصندوق يحتاج إلى الرمز الصحيح.",
          key:"puzzle",
          puzzle:true,
          question:"أدخلي الرمز الذي وجدتيه:",
          answer:world[7],
          success:"فتح الصندوق! اكتشفتِ سر هذا العالم.",
          item:"دليل " + world[0],
          reward:30
        },
        {
          label:"🚪 الباب الأخير",
          desc:"الباب يقود إلى " + world[5] + ".",
          key:"door2",
          go:2
        }
      ]
    },
    {
      name:world[5],
      art:world[1],
      hint:"وصلتِ إلى آخر منطقة في هذا العالم.",
      exits:{2:1},
      spots:[
        {
          label:"🏆 الدليل الأخير",
          desc:"اكتشفتِ " + world[6] + ". اكتملت الجولة!",
          key:"final",
          item:"شارة " + world[0],
          reward:40
        }
      ]
    }
  ];
}

function drawRoom() {
  const rooms = getCurrentRooms();
  const room = rooms[roomIndex];

  $("roomName").textContent = room.name;
  $("sceneTitle").textContent = worlds[currentWorld][0] + " — " + room.name;
  $("sceneArt").textContent = room.art;
  $("sceneHint").textContent = room.hint;
  $("hotspots").innerHTML = "";

  room.spots.forEach((spot, index) => {
    const button = document.createElement("button");
    button.textContent = spot.label;
    button.onclick = () => interact(spot);
    $("hotspots").appendChild(button);
  });

  if (!visited.includes(roomIndex)) visited.push(roomIndex);

  $("runCoins").textContent = coins;
  feedback("أنتِ الآن في: " + room.name + ". اختاري شيئًا لتفتيشه.");
}

function moveForward() {
  const rooms = getCurrentRooms();
  const room = rooms[roomIndex];
  const destination = room.exits[direction];

  if (destination === undefined) {
    feedback("لا يوجد ممر في هذا الاتجاه. التفتي يمينًا أو يسارًا.");
    return;
  }

  if (currentWorld === 0 && destination === 2 &&
      !bag.includes("المفتاح النحاسي")) {
    feedback("باب الغرفة 404 مغلق. ابحثي عن المفتاح النحاسي خلف اللوحة.");
    return;
  }

  if (currentWorld === 0 && destination === 5 &&
      !bag.includes("مفتاح القبو")) {
    feedback("باب القبو مغلق. ابحثي عن مفتاح القبو في الصندوق.");
    return;
  }

  roomIndex = destination;
  drawRoom();
}

function turnLeft() {
  direction = (direction + 3) % 4;
  feedback("اتجهتِ ناحية " + directions[direction] + ". اضغطي تقدم للتحرك.");
}

function turnRight() {
  direction = (direction + 1) % 4;
  feedback("اتجهتِ ناحية " + directions[direction] + ". اضغطي تقدم للتحرك.");
}

function interact(spot) {
  const uniqueKey = "world-" + currentWorld + "-room-" +
                    roomIndex + "-" + spot.key;

  if (spot.need && !bag.includes(spot.need)) {
    feedback(spot.locked || "هذا الشيء مغلق. ابحثي عن الأداة المناسبة.");
    return;
  }

  if (spot.go !== undefined) {
    if (spot.need && !bag.includes(spot.need)) {
      feedback(spot.locked);
      return;
    }
    roomIndex = spot.go;
    drawRoom();
    return;
  }

  if (spot.puzzle) {
    const answer = prompt(spot.question);
    if (!answer) return;

    if (answer.trim() !== spot.answer) {
      feedback("الرمز غير صحيح. افحصي الأدلة مرة أخرى.");
      return;
    }

    feedback(spot.success, true);
  } else {
    feedback(spot.desc, true);
  }

  if (spot.item && !bag.includes(spot.item)) {
    bag.push(spot.item);
    save("bag", bag);
    feedback((spot.success || spot.desc) + " حصلتِ على: " + spot.item, true);
  }

  if (reward(uniqueKey, spot.reward || 10)) {
    persist();
    $("runCoins").textContent = coins;
  } else if (!spot.item) {
    feedback("هذا الاكتشاف مسجل بالفعل. ابحثي عن شيء آخر.");
  }

  if (spot.key === "final") {
    feedback("🎉 اكتمل هذا العالم! حصلتِ على مكافأة الاكتشاف.", true);
  }
}

$("forward").onclick = moveForward;
$("left").onclick = turnLeft;
$("right").onclick = turnRight;

$("inspect").onclick = () => {
  const room = getCurrentRooms()[roomIndex];
  feedback("تفتيش دقيق: " + room.hint +
    " الأشياء الموجودة: " + room.spots.map(x => x.label).join(" — "));
};

$("mapBtn").onclick = () => {
  const rooms = getCurrentRooms();
  const content = openModal("🗺️ خريطة العالم", `
    <p>المكان الحالي: ${rooms[roomIndex].name}</p>
    <div id="mapRooms"></div>
  `);

  rooms.forEach((room, index) => {
    const button = document.createElement("button");
    button.textContent = (visited.includes(index) ? "📍 " : "🔒 ") + room.name;
    button.style.cssText =
      "display:block;width:100%;margin:8px 0;padding:12px;background:#252a3b;color:#f6d7a0;border:1px solid #9c7548;border-radius:10px;cursor:pointer";
    button.disabled = !visited.includes(index);
    button.onclick = () => {
      roomIndex = index;
      $("mfModal").remove();
      drawRoom();
    };
    content.appendChild(button);
  });
};

$("inventoryBtn").onclick = () => {
  openModal("🎒 حقيبة المحقق", `
    <p>الأدوات والأشياء التي عثرتِ عليها:</p>
    <div>${bag.length ? bag.map(item => `<p>🔹 ${item}</p>`).join("") : "الحقيبة فارغة حتى الآن."}</div>
    <hr>
    <p>عدد الاكتشافات: ${discoveries.length}</p>
  `);
};

$("exitExplore").onclick = () => listing("worlds");

/* =====================================
   INVESTIGATION CASES
===================================== */

function startCase(index) {
  const c = casesData[index];
  let collected = [];
  let selected = null;

  const content = openModal("📁 " + c.ar, `
    <p>${c.storyAr}</p>
    <h3>أماكن التحقيق</h3>
    <div id="casePlaces"></div>
    <h3>دفتر الأدلة</h3>
    <div id="caseClues">لم تجمعي أدلة بعد.</div>
    <h3>المشتبه بهم</h3>
    <div id="caseSuspects"></div>
    <p id="caseResult"></p>
  `);

  c.places.forEach((place, i) => {
    const button = document.createElement("button");
    button.textContent = "🔍 " + place[0];
    button.style.cssText =
      "display:block;width:100%;margin:6px 0;padding:10px;background:#252a3b;color:#f6d7a0;border:1px solid #8e704c;border-radius:9px";
    button.onclick = () => {
      if (!collected.includes(i)) collected.push(i);
      $("caseClues").innerHTML = collected.map(n =>
        "<p>🔎 " + c.places[n][2] + "</p>"
      ).join("");
    };
    content.querySelector("#casePlaces").appendChild(button);
  });

  c.suspects.forEach((suspect, i) => {
    const button = document.createElement("button");
    button.textContent = "👤 " + suspect[0];
    button.style.cssText =
      "display:block;width:100%;margin:6px 0;padding:10px;background:#252a3b;color:#f6d7a0;border:1px solid #8e704c;border-radius:9px";
    button.onclick = () => {
      selected = i;
      $("caseResult").textContent = suspect[2];
      const accuse = document.createElement("button");
      accuse.textContent = "اتهام هذه الشخصية";
      accuse.className = "primary";
      accuse.style.marginTop = "10px";
      accuse.onclick = () => {
        if (collected.length < 2) {
          $("caseResult").textContent = "اجمعي دليلين على الأقل قبل الاتهام.";
          return;
        }
        if (selected === c.culprit) {
          $("caseResult").textContent = "🎉 حل صحيح! " + c.solutionAr;
          if (reward("case-" + index, 50)) persist();
        } else {
          $("caseResult").textContent = "الاستنتاج غير صحيح. راجعي الأدلة وحاولي مرة أخرى.";
        }
      };
      $("caseResult").appendChild(document.createElement("br"));
      $("caseResult").appendChild(accuse);
    };
    content.querySelector("#caseSuspects").appendChild(button);
  });
}

/* =====================================
   FRIENDS CHALLENGES
===================================== */

const friendsData = [
["مين الإمبوستر؟","🕵️","اكتشفوا اللاعب المختلف من الإجابات."],
["حقيقة أم تحدي","🎭","أسئلة وتحديات مرحة بين الأصدقاء."],
["مين الأكثر احتمالًا؟","😂","صوتوا على المواقف الطريفة."],
["اختار إيه؟","⚖️","اختيارات صعبة وسريعة."],
["خمن الكلمة","🧠","اشرح الكلمة من غير ما تقولها."],
["المحكمة","⚖️","دافع عن اختيارك في موقف خيالي."],
["الزر الممنوع","🔴","اتخذ القرار الصحيح في الوقت المحدد."],
["العميل السري","🗝️","اكتشف صاحب المهمة السرية."],
["تحدي الذاكرة","🧩","تذكر ترتيب الرموز."],
["الصورة الغامضة","🖼️","اكتشف الشيء من تفاصيله."]
];

const questionBanks = {
truth:[
"ما أكثر شيء تتمنى تعلمه؟",
"ما أفضل مغامرة تتمنى تجربتها؟",
"ما موهبة تتمنى امتلاكها؟",
"ما أكثر شيء يضحكك؟",
"ما مكان تتمنى زيارته؟",
"ما موقف لطيف لن تنساه؟",
"ما أكثر مادة تحبها؟",
"ما شيء جديد اكتشفته مؤخرًا؟",
"ما كتاب أو فيلم أعجبك؟",
"ما أفضل نصيحة سمعتها؟"
],
dare:[
"ارسم قطة خلال 20 ثانية.",
"قل ثلاثة أشياء تبدأ بحرف الميم.",
"مثّل حيوانًا ليخمنه الآخرون.",
"تحدث بالفصحى لجولة واحدة.",
"صف لونًا دون ذكر اسمه.",
"اختر لاعبًا ليخمن الشيء الذي تمثله.",
"قل جملة بصوت مذيع أخبار.",
"اذكر خمسة أشياء زرقاء.",
"ارسم نجمة وعيناك مغمضتان.",
"ابتكر إعلانًا مضحكًا عن قلم."
],
most:[
"مين غالبًا يضحك في وقت غير مناسب؟",
"مين أفضل واحد في حل الألغاز؟",
"مين ممكن ينسى أين وضع هاتفه؟",
"مين يخطط أفضل رحلة؟",
"مين يتذكر التفاصيل الصغيرة؟",
"مين يحب تجربة أشياء جديدة؟",
"مين يحفظ أسماء الأفلام؟",
"مين يكتشف المفاجآت أولًا؟",
"مين يحول موقفًا عاديًا إلى قصة؟",
"مين أسرع واحد في الإجابة؟"
],
choice:[
"تعيش في قلعة قديمة أم على جزيرة غامضة؟",
"تسافر للماضي أم إلى المستقبل؟",
"تكتشف مدينة مخفية أم مكتبة سرية؟",
"تعيش يومًا بلا هاتف أم بلا تلفاز؟",
"تختار البحر أم الجبل؟",
"تفضل المغامرة أم حل الألغاز؟",
"تختار السفر بالقطار أم بالطائرة؟",
"تكتشف كوكبًا جديدًا أم جزيرة مجهولة؟",
"تعيش في بيت ذكي أم منزل وسط الغابة؟",
"تختار امتلاك ذاكرة قوية أم سرعة تعلم؟"
],
riddle:[
["ما الشيء الذي له أسنان ولا يعض؟","المشط"],
["ما الشيء الذي يكتب ولا يقرأ؟","القلم"],
["ما الشيء الذي كلما أخذت منه كبر؟","الحفرة"],
["له أوراق وليس نباتًا؟","الكتاب"],
["يسير بلا قدمين؟","الوقت"],
["يسمع بلا أذن ويتكلم بلا لسان؟","الصدى"],
["ما الشيء الذي يعرض صورتك ولا يحتفظ بها؟","المرآة"],
["ما الشيء الذي يفتح الأبواب ولا يمشي؟","المفتاح"],
["ما الشيء الذي يضيء ويصغر مع الوقت؟","الشمعة"],
["ما الشيء الذي له عقارب ولا يلدغ؟","الساعة"]
],
words:[
"مكتبة","منارة","مظلة","طائرة","مرآة","مفتاح",
"حديقة","قمر","متحف","سفينة","نافذة","ساعة",
"جزيرة","كاميرا","مصباح","بوصلة","قلعة","منجم"
]
};

function renderFriends() {
  $("partyCards").innerHTML = "";

  friendsData.forEach((game, index) => {
    const isOpen = unlocked.friends.includes(index);
    const card = document.createElement("article");
    card.className = "card" + (isOpen ? "" : " locked");
    card.innerHTML = `
      <span class="emoji">${game[1]}</span>
      <b>${game[0]}</b>
      <small>${game[2]}</small>
      <button>${isOpen ? "ابدأ التحدي" : "🔒 افتح بـ " + (30 + index * 5) + " 🪙"}</button>
    `;

    card.querySelector("button").onclick = () => {
      if (!isOpen) {
        const cost = 30 + index * 5;
        if (coins < cost) return alert("كوينز غير كافية.");
        coins -= cost;
        unlocked.friends.push(index);
        persist();
        renderFriends();
        return;
      }
      startFriend(index);
    };

    $("partyCards").appendChild(card);
  });
}

function randomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function startFriend(index) {
  const game = friendsData[index];
  let players = [];
  let round = 0;

  const content = openModal("🎃 " + game[0], `
    <p>${game[2]}</p>
    <h3>أسماء المشاركين</h3>
    <input id="friendName" placeholder="اسم اللاعب">
    <button id="addFriend" class="primary">إضافة لاعب</button>
    <div id="friendPlayers"></div>
    <hr>
    <div id="friendQuestion">ابدؤوا بإضافة أسماء المشاركين.</div>
    <button id="nextFriend" class="primary">بطاقة جديدة</button>
  `);

  const refreshPlayers = () => {
    $("friendPlayers").innerHTML = players.map((name, i) =>
      `<p>${i + 1}. ${name}</p>`
    ).join("");
  };

  $("addFriend").onclick = () => {
    const name = $("friendName").value.trim();
    if (name && !players.includes(name)) {
      players.push(name);
      $("friendName").value = "";
      refreshPlayers();
    }
  };

  $("nextFriend").onclick = () => {
    if (players.length < 2) {
      $("friendQuestion").textContent = "أضيفوا لاعبين اثنين على الأقل.";
      return;
    }

    let question = "";

    if (index === 0) {
      if (players.length < 3) {
        $("friendQuestion").textContent = "لعبة الإمبوستر تحتاج 3 لاعبين على الأقل.";
        return;
      }
      const secret = randomItem(questionBanks.words);
      const imposter = Math.floor(Math.random() * players.length);
      const player = players[round % players.length];
      question = player + " — مرروا الجهاز له وحده ثم اكشفوا دوره.";
      $("friendQuestion").innerHTML = `
        <p>${question}</p>
        <button id="revealRole" class="primary">إظهار الدور</button>
      `;
      $("revealRole").onclick = () => {
        $("friendQuestion").textContent =
          round % players.length === imposter
          ? "أنت الإمبوستر! حاول معرفة الكلمة من إجابات الآخرين."
          : "الكلمة السرية: " + secret;
      };
      round++;
      return;
    }

    if (index === 1) {
      question = randomItem(questionBanks.truth) + " أو تحدي: " +
                 randomItem(questionBanks.dare);
    } else if (index === 2) {
      question = randomItem(questionBanks.most);
    } else if (index === 3) {
      question = randomItem(questionBanks.choice);
    } else if (index === 4) {
      const item = randomItem(questionBanks.words);
      question = "اشرحوا الكلمة دون قولها: " + item;
    } else if (index === 5) {
      question = "المحكمة: هل الأفضل أن تعرف الحقيقة دائمًا أم تحتفظ ببعض المفاجآت؟ دافعوا عن اختياركم.";
    } else if (index === 6) {
      question = "الزر الممنوع: اختاروا قرارًا بين (الباب الأحمر) و(الباب الأزرق)، وفسروا اختياركم.";
    } else if (index === 7) {
      question = "العميل السري: اختاروا لاعبًا سرًا ليكون صاحب المهمة، وعلى الآخرين اكتشافه.";
    } else if (index === 8) {
      const sequence = Array.from({length:5}, () => randomItem(["⭐","🔑","🌙","🎃","🗝️","🕯️"]));
      question = "احفظوا الترتيب لمدة 7 ثوانٍ: " + sequence.join(" ");
      $("friendQuestion").textContent = question;
      const seq = question;
      setTimeout(() => {
        if ($("friendQuestion")) {
          $("friendQuestion").textContent = "اكتبوا الترتيب الذي تتذكرونه ثم راجعوا الإجابة: " + seq;
        }
      }, 7000);
      round++;
      return;
    } else {
      question = "لغز الصورة: تخيلوا شيئًا له عقارب ولا يلدغ. ما هو؟";
    }

    $("friendQuestion").textContent = question;
    round++;
  };
}

/* =====================================
   LANGUAGE BUTTON
===================================== */

$("lang").onclick = () => {
  lang = lang === "ar" ? "en" : "ar";
  $("lang").textContent = lang === "ar" ? "EN" : "AR";
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  alert(lang === "en"
    ? "English mode selected. Some story text remains in Arabic."
    : "تم الرجوع للعربية.");
};

/* =====================================
   START
===================================== */

persist();

})();


/* ===== HOTEL 404 VISUAL UPGRADE ===== */
const hotelVisualStyle = document.createElement("style");
hotelVisualStyle.textContent = `
#scene{
  position:relative;min-height:430px;overflow:hidden;
  border:1px solid #a98759;border-radius:18px;
  background:linear-gradient(180deg,#17172a 0%,#29243a 65%,#100f1b 100%);
  perspective:900px;
}
#scene::before{
  content:"";position:absolute;inset:0 8% 20%;
  background:
   linear-gradient(90deg,#090a16,#29243b 48%,#090a16);
  clip-path:polygon(25% 0,75% 0,100% 100%,0 100%);
  border:2px solid #65513d;
}
#scene::after{
  content:"";position:absolute;bottom:0;left:0;right:0;height:23%;
  background:repeating-linear-gradient(90deg,#292233 0 90px,#171522 92px 94px);
  border-top:4px solid #6f5945;
}
.mf-room-light{
  position:absolute;top:8%;left:35%;width:30%;height:45%;
  background:radial-gradient(ellipse,#b49a6540,transparent 70%);
  pointer-events:none;
}
.mf-door{
  position:absolute;bottom:20%;width:18%;height:48%;
  background:linear-gradient(90deg,#211622,#68432e,#241827);
  border:4px solid #9b774d;border-radius:7px 7px 0 0;
  box-shadow:inset 0 0 15px #000,0 0 20px #000;
  cursor:pointer;z-index:2;
}
.mf-door::after{
  content:"";position:absolute;right:15%;top:50%;
  width:8px;height:8px;border-radius:50%;background:#e9bd6e;
}
.mf-window{
  position:absolute;top:19%;left:12%;width:19%;height:30%;
  background:linear-gradient(135deg,#172b40,#52647a,#101827);
  border:7px solid #49352e;box-shadow:0 0 20px #6b9ac533;
}
.mf-window::after{
  content:"";position:absolute;left:48%;top:0;bottom:0;width:4px;background:#8c7357;
}
.mf-furniture{
  position:absolute;bottom:20%;z-index:3;
  border:2px solid #a98759;border-radius:8px;
  background:linear-gradient(135deg,#57402f,#211a20);
  box-shadow:0 12px 18px #0009;cursor:pointer;
}
.mf-furniture:hover,.mf-door:hover{
  filter:brightness(1.4);
  box-shadow:0 0 22px #d6ae6b77;
}
.mf-bed{right:12%;width:34%;height:20%}
.mf-table{left:13%;width:22%;height:15%}
.mf-picture{
  position:absolute;top:22%;right:38%;width:16%;height:19%;
  border:6px solid #9b774d;background:#292b37;
  color:#e8c98d;display:grid;place-items:center;
  font-size:28px;z-index:2;cursor:pointer;
}
.mf-scene-label{
  position:absolute;z-index:4;bottom:4%;left:0;right:0;
  text-align:center;color:#e7c58c;font-size:13px;
}
#hotspots{position:relative;z-index:8}
#hotspots button{
  background:#171a2b;color:#f2d5a0;border:1px solid #b18a58;
  border-radius:10px;padding:11px;margin:5px;
  cursor:pointer;
}
#hotspots button:active{transform:scale(.96)}
`;
document.head.appendChild(hotelVisualStyle);

function drawRoom(){
  const rooms=getCurrentRooms();
  const room=rooms[roomIndex];
  $("roomName").textContent=room.name;
  $("sceneTitle").textContent=worlds[currentWorld][0]+" — "+room.name;
  $("sceneHint").textContent=room.hint;
  $("hotspots").innerHTML="";

  const scene=$("scene");
  let visual=scene.querySelector(".mf-visual");
  if(visual) visual.remove();

  visual=document.createElement("div");
  visual.className="mf-visual";
  visual.style.cssText="position:absolute;inset:0;z-index:1;";

  const doorPositions=[
    {left:"41%"},
    {left:"72%"},
    {left:"10%"}
  ];
  const door=doorPositions[roomIndex%3];

  visual.innerHTML=`
    <div class="mf-room-light"></div>
    <div class="mf-window"></div>
    <div class="mf-door" style="${Object.entries(door).map(([k,v])=>k+":"+v).join(";")}"></div>
    <div class="mf-furniture mf-bed"></div>
    <div class="mf-furniture mf-table"></div>
    <div class="mf-picture">✦</div>
    <div class="mf-scene-label">${room.name}</div>
  `;
  scene.insertBefore(visual,$("hotspots"));

  const picture=visual.querySelector(".mf-picture");
  picture.onclick=()=>{
    const spot=room.spots.find(s=>s.key==="painting"||s.key==="mirror");
    if(spot) interact(spot);
    else feedback("إطار قديم عليه علامة غريبة. ابحثي عن شيء آخر.");
  };

  const furniture=visual.querySelectorAll(".mf-furniture");
  furniture[0].onclick=()=>{
    const spot=room.spots.find(s=>s.key==="bed"||s.key==="suitcase");
    if(spot) interact(spot);
    else feedback("فتشتِ قطعة الأثاث، لكن لم تجدي شيئًا واضحًا.");
  };
  furniture[1].onclick=()=>{
    const spot=room.spots.find(s=>s.key==="cabinet"||s.key==="clock");
    if(spot) interact(spot);
    else feedback("لا يوجد شيء ظاهر على الطاولة.");
  };

  room.spots.forEach(spot=>{
    const button=document.createElement("button");
    button.textContent=spot.label;
    button.onclick=()=>interact(spot);
    $("hotspots").appendChild(button);
  });

  if(!visited.includes(roomIndex))visited.push(roomIndex);
  $("runCoins").textContent=coins;
  feedback("استكشفي الأثاث والأبواب، واضغطي على الأشياء للبحث عن الأدلة.");
}

