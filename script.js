
(() => {
"use strict";

/* =====================================================
   MYSTERY FILES — NEW GAME ENGINE
   Cases | Party Games | Game Challenges
   No Worlds / No Hotel
===================================================== */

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
  try {
    localStorage.setItem("mf_" + key, JSON.stringify(value));
  } catch (error) {
    console.warn("Save error:", error);
  }
};

let profile = read("profile", {name:"المحقق", gender:"girl"});
let coins = read("coins", 0);
let discoveries = read("found", []);
let completedCases = read("completedCases", []);
let unlocked = read("unlocked", {
  cases: [0, 1],
  friends: [0, 1],
  challenges: [0, 1, 2]
});

let selectedGender = "girl";
let activeModal = null;

const esc = value => String(value).replace(/[&<>"']/g, char => ({
  "&":"&amp;",
  "<":"&lt;",
  ">":"&gt;",
  '"':"&quot;",
  "'":"&#39;"
}[char]));

const random = array => array[Math.floor(Math.random() * array.length)];

const shuffle = array => [...array].sort(() => Math.random() - .5);

/* =====================================================
   DESIGN
===================================================== */

const style = document.createElement("style");

style.textContent = `
:root{
  --mf-gold:#d9b477;
  --mf-gold2:#9e7746;
  --mf-bg:#090c17;
  --mf-panel:#171b2b;
  --mf-panel2:#22283b;
}

body{
  background-color:var(--mf-bg);
}

.card{
  background:linear-gradient(145deg,#202438,#111522)!important;
  border:1px solid #806344!important;
  border-radius:17px!important;
  transition:.2s;
  overflow:hidden;
}

.card:hover{
  transform:translateY(-3px);
  border-color:#e0bd7b!important;
}

.card.locked{opacity:.78}

.card button,.primary{
  background:linear-gradient(135deg,#a67a49,#6d4934)!important;
  color:#fff!important;
  border:1px solid #e1bd7b!important;
  border-radius:11px!important;
  padding:11px 15px!important;
  cursor:pointer;
}

button{cursor:pointer}
button:disabled{opacity:.4;cursor:not-allowed}

#mfModal{
  position:fixed;
  inset:0;
  z-index:99999;
  background:#03050bea;
  display:flex;
  align-items:center;
  justify-content:center;
  padding:12px;
  overflow:auto;
}

#mfModal .mf-window{
  width:min(680px,100%);
  max-height:94vh;
  overflow:auto;
  background:linear-gradient(145deg,#20263a,#101522);
  color:#f5ead8;
  border:1px solid #c39b61;
  border-radius:20px;
  padding:20px;
  box-shadow:0 20px 90px #000;
}

#mfModal h2,#mfModal h3{color:#e5c184}

#mfModal button{
  background:#292f45;
  color:#f5d9a7;
  border:1px solid #92744e;
  border-radius:10px;
  padding:10px 13px;
  margin:4px;
}

#mfModal button.primary{
  background:linear-gradient(135deg,#a67a49,#6d4934)!important;
}

#mfModal input,#mfModal textarea,#mfModal select{
  width:100%;
  box-sizing:border-box;
  padding:12px;
  background:#0c1120;
  color:#fff;
  border:1px solid #8d704d;
  border-radius:10px;
  margin:7px 0;
}

.mf-panel{
  background:#111827;
  border:1px solid #66543f;
  border-radius:13px;
  padding:13px;
  margin:10px 0;
}

.mf-row{
  display:flex;
  gap:8px;
  flex-wrap:wrap;
}

.mf-row>*{flex:1}

.mf-clue{
  background:#252b40;
  border-right:3px solid #c49b61;
  padding:10px;
  border-radius:8px;
  margin:7px 0;
}

.mf-muted{
  color:#b4b5c0;
  font-size:13px;
}

.mf-good{
  color:#8de0a8;
  font-weight:bold;
}

.mf-bad{
  color:#ff9999;
  font-weight:bold;
}

.mf-question{
  font-size:19px;
  line-height:1.8;
  color:#f5d9a7;
  text-align:center;
  padding:15px;
}

.mf-answer{
  background:#171d2d;
  border:1px solid #a98759;
  padding:13px;
  border-radius:12px;
  margin:10px 0;
}

.mf-score{
  color:#e5c184;
  font-weight:bold;
  text-align:center;
  font-size:17px;
}

.mf-deck{
  background:linear-gradient(145deg,#090909,#292929);
  border:2px solid #d9b477;
  border-radius:16px;
  padding:24px 14px;
  text-align:center;
  min-height:125px;
  display:grid;
  place-items:center;
  box-shadow:inset 0 0 20px #d9b47722;
}

.mf-deck b{
  color:#e5c184;
  font-size:21px;
}

.mf-progress{
  height:8px;
  background:#090d18;
  border-radius:20px;
  overflow:hidden;
  margin:10px 0;
}

.mf-progress span{
  display:block;
  height:100%;
  background:#d2a76a;
}

@media(max-width:600px){
  #mfModal .mf-window{padding:14px}
}
`;

document.head.appendChild(style);

/* =====================================================
   SAVE AND UI
===================================================== */

function persist(){
  save("profile", profile);
  save("coins", coins);
  save("found", discoveries);
  save("completedCases", completedCases);
  save("unlocked", unlocked);

  ["coins","coins2","shopCoins","runCoins"].forEach(id=>{
    if($(id)) $(id).textContent = coins;
  });

  if($("discoveries")) $("discoveries").textContent = discoveries.length;
  if($("level")) $("level").textContent = 1 + Math.floor(discoveries.length / 5);
}

function show(id){
  ["welcome","hub","listing","shop","explore","party","challenges"].forEach(name=>{
    if($(name)) $(name).hidden = name !== id;
  });
}

function feedback(message, good=false){
  if(!$("feedback")) return;
  $("feedback").textContent = message;
  $("feedback").classList.toggle("good", good);
}

function reward(key, amount=10){
  if(discoveries.includes(key)) return false;
  discoveries.push(key);
  coins += amount;
  persist();
  return true;
}

function modal(title, html){
  const old = $("mfModal");
  if(old) old.remove();

  const el = document.createElement("div");
  el.id = "mfModal";

  el.innerHTML = `
    <div class="mf-window">
      <h2>${title}</h2>
      <div id="mfModalContent">${html}</div>
      <div style="text-align:center;margin-top:15px">
        <button id="mfModalClose">إغلاق ✕</button>
      </div>
    </div>
  `;

  document.body.appendChild(el);
  activeModal = el;

  $("mfModalClose").onclick = () => el.remove();

  el.addEventListener("click", event=>{
    if(event.target === el) el.remove();
  });

  return $("mfModalContent");
}

function addButton(parent, label, fn, cls=""){
  const button = document.createElement("button");
  button.textContent = label;
  if(cls) button.className = cls;
  button.onclick = fn;
  parent.appendChild(button);
  return button;
}

function addScore(points){
  coins += points;
  persist();
}

/* =====================================================
   CASES — 8 FILES
===================================================== */

const casesData = [
{
ar:"سر القصر القديم",
en:"The Old Mansion",
descAr:"اختفى صاحب القصر في ليلة عاصفة.",
descEn:"The mansion owner vanished during a storm.",
story:"عُثر على المكتب مفتوحًا والنافذة غير محكمة. أربعة أشخاص كانوا داخل القصر.",
places:[
["المكتب","وجدتِ آثار طين قرب المكتب، وبصمة على درج المكتب."],
["المطبخ","كوب الشاي ما زال دافئًا، لكن صاحبه لم يعد."],
["الحديقة","آثار أقدام تتجه من الحديقة إلى باب المكتب."]
],
suspects:[
["أحمد","قال إنه كان في المكتبة، لكن حذاءه عليه طين."],
["ليلى","كانت تحضر الشاي وقت الحادث."],
["كريم","سمع صوتًا قرب المكتب."],
["منى","أكدت أن الساعة توقفت قبل العاصفة."]
],
culprit:0,
solution:"أحمد هو المسؤول؛ آثار الطين تربطه بالمكتب."
},
{
ar:"الغرفة رقم 13",
en:"Room 13",
descAr:"اختفت حقيبة ثمينة من غرفة فندق مغلقة.",
descEn:"A valuable bag vanished from a locked hotel room.",
story:"لم تُكسر الأقفال. راجعي سجل الدخول وبطاقة الصيانة.",
places:[
["الغرفة","بطاقة الدخول سُجلت مرتين في وقت متقارب."],
["الاستقبال","موظف الاستقبال غادر مكانه للحظات."],
["الممر","الكاميرا توقفت للحظات قبل الاختفاء."]
],
suspects:[
["نادية","قالت إنها لم تصعد للطابق."],
["سامح","كان يحمل بطاقة صيانة."],
["هالة","سمعت حركة قرب الغرفة."],
["فادي","ذكر أن الكاميرا تعطلت."]
],
culprit:1,
solution:"سامح استخدم بطاقة الصيانة للدخول."
},
{
ar:"جريمة على متن اليخت",
en:"The Yacht Mystery",
descAr:"اختفى عقد ثمين أثناء رحلة بحرية.",
descEn:"A valuable necklace disappeared aboard a yacht.",
story:"كان الجميع على متن اليخت، لكن رواياتهم متضاربة.",
places:[
["الصالة","وسادة المقعد تحركت مؤخرًا."],
["السطح","آثار ماء قرب الباب."],
["المقصورة","درج صغير تُرك مفتوحًا."]
],
suspects:[
["عمر","قال إنه ظل على السطح."],
["سلمى","كانت تلتقط الصور."],
["مازن","يعرف مكان المفتاح الاحتياطي."],
["ريم","سمعت صوت الدرج."]
],
culprit:0,
solution:"عمر أخفى العقد بعد دخوله المقصورة."
},
{
ar:"اللوحة المفقودة",
en:"The Missing Painting",
descAr:"اختفت لوحة من معرض قبل افتتاحه.",
descEn:"A painting disappeared from a gallery.",
story:"لا توجد آثار كسر، واللوحة كبيرة. افحصي المخزن وسجل الشحن.",
places:[
["قاعة العرض","مكان اللوحة خالٍ، لكن الأرض نظيفة بشكل غريب."],
["المخزن","وُجد غطاء حماية فارغ."],
["البوابة","سجل الشحن غير مكتمل."]
],
suspects:[
["رامي","قال إنه لم يدخل المخزن."],
["دينا","كانت مسؤولة عن التنظيف."],
["يوسف","راجع سجل الشحن."],
["مها","طلبت نقل بعض الإطارات."]
],
culprit:2,
solution:"يوسف استغل سجل الشحن الناقص."
},
{
ar:"آخر رحلة",
en:"The Last Journey",
descAr:"اختفت حقيبة من قطار أثناء توقف قصير.",
descEn:"A suitcase disappeared from a train.",
story:"ثلاثة ركاب قدموا روايات مختلفة. راجعي التذاكر والرصيف.",
places:[
["العربة","المقعد قرب الباب خالٍ."],
["الرصيف","عامل المحطة رأى حقيبة مشابهة."],
["مكتب التذاكر","وقت التذكرة لا يطابق الرواية."]
],
suspects:[
["مروان","قال إنه لم يغادر مقعده."],
["نهى","كانت تتحدث بالهاتف."],
["طارق","تذكر وقت التوقف بدقة."],
["سعيد","كان يساعد الركاب."]
],
culprit:2,
solution:"طارق استغل التوقف القصير."
},
{
ar:"المخطوطة المفقودة",
en:"The Missing Manuscript",
descAr:"اختفت مخطوطة نادرة من مكتبة الجامعة.",
descEn:"A rare manuscript vanished from a library.",
story:"باب الأرشيف لم يُكسر. هناك تصريح دخول غير معتاد.",
places:[
["الأرشيف","الغبار ممسوح من رف واحد."],
["قاعة القراءة","ورقة تحمل رقم الرف."],
["مكتب المدير","ختم الإذن غير واضح."]
],
suspects:[
["أمين","لم يقترب من الأرشيف."],
["ياسمين","كانت تبحث عن مرجع."],
["حازم","يملك صلاحية دخول الأرشيف."],
["نور","لاحظت توقيعًا غير مألوف."]
],
culprit:2,
solution:"حازم استخدم صلاحية الدخول."
},
{
ar:"الماسة الزرقاء",
en:"The Blue Diamond",
descAr:"اختفت ماسة زرقاء من صندوق عرض.",
descEn:"A blue diamond vanished from a display.",
story:"الصندوق سليم، لكن الإضاءة انقطعت. ابحثي عن سجل التحكم.",
places:[
["قاعة العرض","انعكاس غريب على الزجاج."],
["غرفة التحكم","تم تغيير إعداد الإضاءة."],
["الممر الخلفي","بطاقة دخول مجهولة."]
],
suspects:[
["باسم","لم يدخل غرفة التحكم."],
["مي","كانت تشرح المعروضات."],
["فارس","يعرف نظام الإضاءة."],
["داليا","لاحظت بطاقة على الأرض."]
],
culprit:2,
solution:"فارس استغل تغيير الإضاءة."
},
{
ar:"بكرة الفيلم المفقودة",
en:"The Missing Film Reel",
descAr:"اختفت بكرة فيلم نادرة من استوديو.",
descEn:"A rare film reel vanished from a studio.",
story:"باب الاستوديو كان مفتوحًا. آثار المراجعة تقود لغرفة المونتاج.",
places:[
["غرفة العرض","جهاز العرض دافئ."],
["غرفة المونتاج","قصاصة فيلم على المكتب."],
["المخزن","الصندوق فارغ."]
],
suspects:[
["شريف","قال إنه غادر مبكرًا."],
["بسمة","كانت تراجع النسخة الرقمية."],
["وليد","طلب استعارة معدات."],
["إياد","يعرف مكان الصندوق."]
],
culprit:1,
solution:"بسمة نقلت البكرة أثناء المراجعة."
}
];

/* =====================================================
   CASE ENGINE
===================================================== */

function startCase(index){
  const c = casesData[index];
  let collected = [];
  let selected = -1;

  const content = modal("📁 " + c.ar, `
    <p>${c.story}</p>

    <div class="mf-panel">
      <h3>🔎 أماكن التحقيق</h3>
      <div id="casePlaces"></div>
    </div>

    <div class="mf-panel">
      <h3>📓 دفتر الأدلة</h3>
      <div id="caseClues">لم تجمعي أدلة بعد.</div>
    </div>

    <div class="mf-panel">
      <h3>👤 استجواب المشتبه فيهم</h3>
      <div id="caseSuspects"></div>
    </div>

    <div class="mf-panel">
      <h3>⚖️ قرار المحقق</h3>
      <div id="caseResult">اجمعي دليلين على الأقل ثم اختاري المتهم.</div>
      <button id="caseAccuse" class="primary">تأكيد الاتهام</button>
    </div>
  `);

  const places = content.querySelector("#casePlaces");
  const clues = content.querySelector("#caseClues");
  const suspects = content.querySelector("#caseSuspects");
  const result = content.querySelector("#caseResult");

  c.places.forEach((place, i)=>{
    addButton(places, "🔍 " + place[0], ()=>{
      if(!collected.includes(i)) collected.push(i);

      clues.innerHTML = collected.map(n=>`
        <div class="mf-clue">${esc(c.places[n][1])}</div>
      `).join("");

      result.textContent = "تم تسجيل الدليل. تابعي التحقيق.";
    });
  });

  c.suspects.forEach((suspect, i)=>{
    addButton(suspects, "👤 " + suspect[0], ()=>{
      selected = i;
      result.innerHTML = `
        <b>${esc(suspect[0])}</b>
        <p>${esc(suspect[1])}</p>
        <small>تم تسجيل الإفادة.</small>
      `;
    });
  });

  content.querySelector("#caseAccuse").onclick = ()=>{
    if(collected.length < 2){
      result.textContent = "اجمعي دليلين على الأقل قبل الاتهام.";
      return;
    }

    if(selected < 0){
      result.textContent = "اختاري مشتبهًا به أولًا.";
      return;
    }

    if(selected === c.culprit){
      result.innerHTML = `
        <p class="mf-good">🎉 اتهام صحيح!</p>
        <p>${esc(c.solution)}</p>
      `;

      if(!completedCases.includes(index)){
        completedCases.push(index);
        coins += 50;
        reward("case-" + index, 0);
        persist();
      }
    }else{
      result.innerHTML = `
        <p class="mf-bad">الاتهام غير صحيح.</p>
        <p>راجعي الأدلة وأقوال المشتبه فيهم وحاولي مرة أخرى.</p>
      `;
    }
  };
}

/* =====================================================
   PARTY GAMES — EXISTING SECTION
===================================================== */

const friendsData = [
["مين الإمبوستر؟","🕵️","اكتشفوا اللاعب المختلف من الإجابات."],
["حقيقة أم تحدي","🎭","أسئلة وتحديات مرحة بين الأصدقاء."],
["مين الأكثر احتمالًا؟","😂","صوتوا على المواقف الطريفة."],
["اختار إيه؟","⚖️","اختيارات صعبة وسريعة."],
["خمن الكلمة","🧠","اشرح الكلمة دون قولها."],
["المحكمة","⚖️","قضية خيالية ودفاع وتصويت."],
["الزر الممنوع","🔴","اختاروا قرارًا وتجنبوا الاختيار الممنوع."],
["العميل السري","🗝️","مهمة سرية وعلى الباقي اكتشاف صاحبها."],
["تحدي الذاكرة","🧩","تذكر ترتيب الرموز."],
["الصورة الغامضة","🖼️","اكشفوا التلميحات وخمنوا الشيء."]
];

const banks = {
truth:[
"ما أكثر شيء تتمنى تعلمه؟",
"ما أفضل مغامرة تتمنى تجربتها؟",
"ما موهبة تتمنى امتلاكها؟",
"ما أكثر شيء يضحكك؟",
"ما مكان تتمنى زيارته؟",
"ما موقف لطيف لن تنساه؟",
"ما شيء جديد اكتشفته مؤخرًا؟",
"ما أفضل نصيحة سمعتها؟"
],

dare:[
"ارسم قطة خلال 20 ثانية.",
"قل ثلاثة أشياء تبدأ بحرف الميم.",
"مثّل حيوانًا ليخمنه الآخرون.",
"تحدث بالفصحى لجولة واحدة.",
"صف لونًا دون ذكر اسمه.",
"قل جملة بصوت مذيع أخبار.",
"اذكر خمسة أشياء زرقاء.",
"ابتكر إعلانًا مضحكًا عن قلم."
],

most:[
"مين غالبًا يضحك في وقت غير مناسب؟",
"مين أفضل واحد في حل الألغاز؟",
"مين ممكن ينسى أين وضع هاتفه؟",
"مين يخطط أفضل رحلة؟",
"مين يتذكر التفاصيل الصغيرة؟",
"مين يحب تجربة أشياء جديدة؟"
],

choice:[
"تعيش في قلعة قديمة أم على جزيرة غامضة؟",
"تسافر للماضي أم إلى المستقبل؟",
"تكتشف مدينة مخفية أم مكتبة سرية؟",
"تعيش يومًا بلا هاتف أم بلا تلفاز؟",
"تختار البحر أم الجبل؟",
"تفضل المغامرة أم حل الألغاز؟"
],

words:[
"مكتبة","منارة","مظلة","طائرة","مرآة","مفتاح",
"حديقة","قمر","متحف","سفينة","نافذة","ساعة",
"جزيرة","كاميرا","مصباح","بوصلة","قلعة","منجم"
],

riddles:[
["ما الشيء الذي له أسنان ولا يعض؟","المشط"],
["ما الشيء الذي يكتب ولا يقرأ؟","القلم"],
["ما الشيء الذي كلما أخذت منه كبر؟","الحفرة"],
["له أوراق وليس نباتًا؟","الكتاب"],
["يسير بلا قدمين؟","الوقت"],
["يسمع بلا أذن ويتكلم بلا لسان؟","الصدى"],
["ما الشيء الذي يعرض صورتك؟","المرآة"],
["ما الشيء الذي له عقارب ولا يلدغ؟","الساعة"]
],

court:[
"هل الأفضل أن تعرف الحقيقة دائمًا أم تحتفظ ببعض المفاجآت؟",
"هل يجب أن يسامح الصديق دائمًا؟",
"هل التخطيط أهم من الشجاعة؟",
"هل يمكن أن تكون النية الطيبة سببًا في قرار خاطئ؟"
],

pictures:[
["له عقارب ولا يلدغ","الساعة"],
["تراه في الليل ويختفي نهارًا","القمر"],
["يفتح الأبواب ولا يمشي","المفتاح"],
["له أوراق كثيرة وليس شجرة","الكتاب"],
["يعكس صورتك ولا يتكلم","المرآة"],
["يضيء ويصغر مع الوقت","الشمعة"]
]
};

/* =====================================================
   PARTY GAME ENGINE
===================================================== */

function startFriend(index){
  const game = friendsData[index];

  let players = [];
  let round = 0;

  const content = modal("🎉 " + game[0], `
    <p>${game[2]}</p>

    <div class="mf-panel">
      <h3>👥 أسماء المشاركين</h3>
      <div class="mf-row">
        <input id="friendName" placeholder="اسم اللاعب">
        <button id="addFriend" class="primary">إضافة</button>
      </div>
      <div id="friendPlayers"></div>
    </div>

    <div class="mf-panel">
      <h3 id="friendTurn">أضيفوا أسماء اللاعبين</h3>
      <div id="friendQuestion">أضيفوا لاعبين اثنين على الأقل.</div>
      <div id="friendActions"></div>
    </div>

    <button id="nextFriend" class="primary">ابدأ / الجولة التالية</button>
  `);

  const playerList = content.querySelector("#friendPlayers");
  const turn = content.querySelector("#friendTurn");
  const question = content.querySelector("#friendQuestion");
  const actions = content.querySelector("#friendActions");
  const input = content.querySelector("#friendName");

  function refreshPlayers(){
    playerList.innerHTML = players.map((p,i)=>`
      <div class="mf-clue">
        ${i+1}. ${esc(p)}
        <button data-remove="${i}">حذف</button>
      </div>
    `).join("");

    playerList.querySelectorAll("[data-remove]").forEach(button=>{
      button.onclick = ()=>{
        players.splice(Number(button.dataset.remove),1);
        refreshPlayers();
      };
    });
  }

  content.querySelector("#addFriend").onclick = ()=>{
    const name = input.value.trim();

    if(!name) return;
    if(players.includes(name)) return alert("الاسم مضاف بالفعل.");

    players.push(name);
    input.value = "";
    refreshPlayers();
  };

  function vote(options, callback){
    let voter = 0;
    const results = {};

    function render(){
      actions.innerHTML = "";

      if(voter >= players.length){
        const counts = {};

        Object.values(results).forEach(value=>{
          counts[value] = (counts[value] || 0) + 1;
        });

        const winner = Object.entries(counts).sort((a,b)=>b[1]-a[1])[0]?.[0];

        question.textContent = "انتهى التصويت! الاختيار الأكثر: " + winner;
        callback?.(winner, results);
        return;
      }

      question.textContent = "دور " + players[voter] + " للتصويت. مرروا الجهاز.";

      options.forEach(option=>{
        addButton(actions, option, ()=>{
          results[players[voter]] = option;
          voter++;
          render();
        });
      });
    }

    render();
  }

  function nextRound(){
    if(players.length < 2){
      question.textContent = "أضيفوا لاعبين اثنين على الأقل.";
      return;
    }

    round++;
    actions.innerHTML = "";

    const player = players[(round-1) % players.length];

    turn.textContent = "الجولة " + round + " — " + player;

    if(index === 0){
      if(players.length < 3){
        question.textContent = "الإمبوستر يحتاج إلى 3 لاعبين على الأقل.";
        return;
      }

      const secret = random(banks.words);
      const imposter = Math.floor(Math.random()*players.length);
      let i = 0;

      function reveal(){
        actions.innerHTML = "";

        if(i >= players.length){
          question.textContent = "انتهى توزيع الأدوار. صفوا الكلمة ثم صوّتوا.";
          addButton(actions,"🗳️ ابدأ التصويت",()=>{
            vote(players,(winner)=>{
              question.textContent = winner === players[imposter]
                ? "🎉 اكتشفتم الإمبوستر! الكلمة كانت: " + secret
                : "الإمبوستر كان: " + players[imposter] + " — الكلمة: " + secret;
            });
          });
          return;
        }

        question.textContent = "مرروا الجهاز إلى " + players[i] + " وحده.";

        addButton(actions,"اكشف دوري",()=>{
          question.textContent = i === imposter
            ? "🕵️ أنت الإمبوستر! حاول اكتشاف الكلمة."
            : "الكلمة السرية: " + secret;

          actions.innerHTML = "";

          addButton(actions,"إخفاء الدور واللاعب التالي",()=>{
            i++;
            reveal();
          });
        });
      }

      reveal();
      return;
    }

    if(index === 1){
      question.textContent = "اختاروا حقيقة أو تحدي لـ " + player;

      addButton(actions,"حقيقة",()=>{
        question.textContent = "حقيقة لـ " + player + ": " + random(banks.truth);
      });

      addButton(actions,"تحدي",()=>{
        question.textContent = "تحدي لـ " + player + ": " + random(banks.dare);
      });

      return;
    }

    if(index === 2){
      question.textContent = random(banks.most);
      vote(players,(winner)=>{
        question.textContent += " — الفائز بالتصويت: " + winner;
      });
      return;
    }

    if(index === 3){
      question.textContent = random(banks.choice);

      addButton(actions,"الاختيار الأول",()=>{
        question.textContent += " — تم تسجيل الاختيار الأول.";
      });

      addButton(actions,"الاختيار الثاني",()=>{
        question.textContent += " — تم تسجيل الاختيار الثاني.";
      });

      return;
    }

    if(index === 4){
      const word = random(banks.words);
      question.textContent = "اشرحوا الكلمة دون قولها: " + word;
      addButton(actions,"كلمة جديدة",nextRound);
      return;
    }

    if(index === 5){
      question.textContent = "⚖️ " + random(banks.court);

      addButton(actions,"أؤيد",()=>{
        question.textContent = "تم تسجيل التأييد. ناقشوا الأسباب.";
      });

      addButton(actions,"أعارض",()=>{
        question.textContent = "تم تسجيل المعارضة. ناقشوا الأسباب.";
      });

      return;
    }

    if(index === 6){
      const forbidden = random(["الأحمر","الأزرق"]);

      question.textContent = "اختاروا لونًا، لكن أحد اللونين ممنوع!";

      ["الأحمر","الأزرق"].forEach(color=>{
        addButton(actions,color,()=>{
          question.textContent = color === forbidden
            ? "هذا هو الاختيار الممنوع! خسرت الجولة."
            : "اختيار صحيح! نجحتم في الجولة.";
        });
      });

      return;
    }

    if(index === 7){
      const agent = Math.floor(Math.random()*players.length);
      let i = 0;

      function revealAgent(){
        actions.innerHTML = "";

        if(i >= players.length){
          question.textContent = "انتهى توزيع الأدوار. اسألوا بعضكم لاكتشاف العميل.";
          addButton(actions,"ابدأ التصويت",()=>{
            vote(players,winner=>{
              question.textContent = winner === players[agent]
                ? "🎉 اكتشفتم العميل السري!"
                : "العميل السري كان: " + players[agent];
            });
          });
          return;
        }

        question.textContent = "مرروا الجهاز إلى " + players[i] + " وحده.";

        addButton(actions,"اكشف المهمة",()=>{
          question.textContent = i === agent
            ? "أنت العميل السري. حاول ألا تُكتشف."
            : "أنت لاعب عادي. اكتشف العميل السري.";

          actions.innerHTML = "";

          addButton(actions,"إخفاء الدور",()=>{
            i++;
            revealAgent();
          });
        });
      }

      revealAgent();
      return;
    }

    if(index === 8){
      const sequence = Array.from({length:5},()=>random(["⭐","🔑","🌙","🎃","🗝️","🕯️"]));

      question.textContent = "احفظوا الترتيب: " + sequence.join(" ");

      let seconds = 5;

      const timer = setInterval(()=>{
        if(!document.getElementById("mfModal")){
          clearInterval(timer);
          return;
        }

        seconds--;

        if(seconds <= 0){
          clearInterval(timer);
          question.textContent = "اكتبوا الرموز بالترتيب.";

          actions.innerHTML = `
            <input id="memoryAnswer" placeholder="اكتبوا الرموز">
          `;

          addButton(actions,"تحقق",()=>{
            const answer = content.querySelector("#memoryAnswer").value.replace(/\s/g,"");
            const correct = sequence.join("");

            question.textContent = answer === correct
              ? "🎉 ممتاز! الترتيب صحيح."
              : "الترتيب الصحيح: " + correct;
          });
        }else{
          question.textContent = "احفظوا الترتيب... " + seconds;
        }
      },1000);

      return;
    }

    if(index === 9){
      const item = random(banks.pictures);
      let stage = 0;

      question.textContent = "اكشفوا التلميحات وخمنوا الإجابة.";

      addButton(actions,"كشف تلميح",()=>{
        stage++;

        if(stage === 1){
          question.textContent = item[0];
        }else if(stage === 2){
          question.textContent = "فكروا في شيء مألوف تستخدمونه.";
        }else{
          actions.innerHTML = `
            <input id="pictureAnswer" placeholder="اكتبوا التخمين">
          `;

          addButton(actions,"تحقق",()=>{
            const answer = content.querySelector("#pictureAnswer").value.trim();

            question.textContent = answer === item[1]
              ? "🎉 إجابة صحيحة: " + item[1]
              : "الإجابة الصحيحة: " + item[1];
          });
        }
      });

      return;
    }
  }

  content.querySelector("#nextFriend").onclick = nextRound;
}

/* =====================================================
   NEW SECTION — 21 GAME CHALLENGES
===================================================== */

const challengeGames = [
["تحدي المليون","💰","15 سؤالًا وأربع اختيارات وسلّم جوائز افتراضي."],
["أسرع إجابة","⚡","جاوبوا بسرعة واجمعوا النقاط."],
["فك اللغز","🔎","اقرأ الأدلة وحاول حل اللغز."],
["اختبر ذكاءك","🧠","أسئلة منطق وأرقام وأنماط."],
["عجلة الحظ والتحدي","🎡","اختاروا تحديًا عشوائيًا."],
["من سيربح التحدي؟","🏆","منافسة بين اللاعبين على عدة جولات."],
["الغرفة المغلقة","🔐","حلوا لغز الغرفة واكتشفوا طريقة الخروج."],
["المحقق العبقري","🕵️","حللوا أقوال الشهود واكتشفوا التناقض."],
["خطوة واحدة","♟️","اختاروا القرار الصحيح للوصول إلى الهدف."],
["الشفرة المفقودة","🔢","اكتشفوا الرقم أو الرمز المفقود."],
["عارف أنت مين؟","👥","أسئلة عن المجموعة وتوقعات الأصدقاء."],
["مين أنا؟","🎭","خمن الشخصية من التلميحات."],
["ممنوع الكلام","🤫","مثّلوا الكلمة دون كلام."],
["جاوب قبل الكل","⏱️","أسئلة سريعة ونقاط للإجابة الصحيحة."],
["ارسم وخمّن","✏️","ارسموا كلمة ودعوا الآخرين يخمنون."],
["مين الكدّاب؟","🧐","اكتشفوا صاحب الإجابة المختلفة."],
["توقّع الترتيب","🥇","رتبوا الاختيارات حسب توقعاتكم."],
["ممنوع تقول الكلمة","🚫","اشرحوا الكلمة دون الكلمات الممنوعة."],
["كروت الحقيقة","🃏","بطاقات أسئلة ممتعة."],
["كروت التحدي","✨","بطاقات تحديات خفيفة ومسلية."],
["كروت العقاب","🎴","بطاقات عقوبات مرحة وآمنة."]
];

const challengeQuestions = [
{
q:"ما العدد التالي في السلسلة: 2، 4، 8، 16، ؟",
a:["18","24","32","36"],
correct:2,
why:"كل عدد يساوي العدد السابق مضروبًا في 2."
},
{
q:"أي كلمة لا تنتمي للمجموعة؟",
a:["تفاحة","موز","جزر","برتقال"],
correct:2,
why:"الجزر من الخضروات، والباقي فواكه."
},
{
q:"إذا كان اليوم الاثنين، فما اليوم بعد 10 أيام؟",
a:["الأربعاء","الخميس","الجمعة","السبت"],
correct:1,
why:"بعد 7 أيام نعود إلى الاثنين، وبعد 3 أيام يكون الخميس."
},
{
q:"ما العدد الذي إذا ضربته في نفسه كان الناتج 81؟",
a:["7","8","9","10"],
correct:2,
why:"9 × 9 = 81."
},
{
q:"شيء له مفاتيح ولا يفتح الأبواب، ما هو؟",
a:["البيانو","الساعة","المرآة","القلم"],
correct:0,
why:"البيانو يحتوي على مفاتيح موسيقية."
},
{
q:"ما عكس كلمة نادر؟",
a:["قليل","شائع","بعيد","غامض"],
correct:1,
why:"الشائع هو الشيء المنتشر وغير النادر."
},
{
q:"إذا كان معك 5 تفاحات وأخذت 2، فكم تفاحة أصبحت معك؟",
a:["2","3","5","7"],
correct:0,
why:"أنت أخذت تفاحتين، إذن أصبحت معك تفاحتان."
},
{
q:"أي رقم يكمل النمط: 1، 4، 9، 16، ؟",
a:["20","24","25","36"],
correct:2,
why:"هذه مربعات الأعداد: 1²، 2²، 3²، 4²، ثم 5²."
},
{
q:"ما الشيء الذي نراه في كلمة الليل ثلاث مرات وفي كلمة النهار مرة؟",
a:["حرف اللام","حرف النون","حرف الراء","حرف الألف"],
correct:0,
why:"حرف اللام موجود ثلاث مرات في كلمة الليل."
},
{
q:"كم ضلعًا للمسدس؟",
a:["4","5","6","8"],
correct:2,
why:"المسدس شكل هندسي له ستة أضلاع."
},
{
q:"ما الكوكب المعروف بالكوكب الأحمر؟",
a:["الزهرة","المريخ","زحل","عطارد"],
correct:1,
why:"يظهر المريخ بلون أحمر بسبب أكاسيد الحديد على سطحه."
},
{
q:"أي شهر يأتي بعد سبتمبر؟",
a:["أغسطس","أكتوبر","نوفمبر","ديسمبر"],
correct:1,
why:"أكتوبر هو الشهر العاشر ويأتي بعد سبتمبر."
},
{
q:"إذا كانت الساعة 3:00، فما الزاوية بين العقربين؟",
a:["45 درجة","60 درجة","90 درجة","180 درجة"],
correct:2,
why:"عقرب الدقائق عند 12 وعقرب الساعات عند 3، والزاوية 90 درجة."
},
{
q:"ما العدد الأولي من بين الاختيارات؟",
a:["9","15","17","21"],
correct:2,
why:"17 لا يقبل القسمة إلا على 1 وعلى نفسه."
},
{
q:"ما أكبر محيطات العالم؟",
a:["الأطلسي","الهندي","الهادئ","المتجمد الشمالي"],
correct:2,
why:"المحيط الهادئ هو أكبر محيطات الأرض."
}
];

const riddles = [
["ما الشيء الذي له أسنان ولا يعض؟","المشط","لأن أسنانه تستخدم لترتيب الشعر."],
["ما الشيء الذي يكتب ولا يقرأ؟","القلم","القلم يترك الكتابة لكنه لا يقرأها."],
["ما الشيء الذي كلما أخذت منه كبر؟","الحفرة","كلما أزلت منها ترابًا زاد حجمها."],
["له أوراق وليس نباتًا؟","الكتاب","أوراق الكتاب صفحات وليست أوراق شجر."],
["يسير بلا قدمين؟","الوقت","الوقت يمر باستمرار دون أقدام."]
];

const truthCards = [
"ما أكثر شيء تتمنى أن تتعلمه؟",
"ما أفضل ذكرى مضحكة عندك؟",
"ما المكان الذي تحلم بزيارته؟",
"ما المهارة التي تتمنى إتقانها؟",
"ما أكثر شيء يجعلك تضحك؟",
"ما أفضل قرار اتخذته مؤخرًا؟"
];

const dareCards = [
"مثّل مشهدًا صامتًا لمدة 20 ثانية.",
"قل جملة كأنك مذيع نشرة أخبار.",
"ارسم بيتًا وعينيك مغلقتان.",
"اذكر خمسة أشياء تبدأ بحرف الميم.",
"تحدث بالفصحى حتى الجولة التالية.",
"قل جملة صعبة بسرعة ثلاث مرات."
];

const punishmentCards = [
"قل لغزًا وعلى الجميع حله.",
"غنِّ لحنًا من تأليفك دون كلمات.",
"تحدث كأنك روبوت لجولة واحدة.",
"ارسم نجمة في عشر ثوانٍ.",
"احكِ موقفًا مضحكًا.",
"اختر لاعبًا ليطرح عليك سؤالًا خفيفًا."
];

/* =====================================================
   CHALLENGE SECTION UI
===================================================== */

function renderChallenges(){
  show("challenges");

  let container = $("challengeCards");

  if(!container){
    container = document.createElement("div");
    container.id = "challengeCards";

    const parent = $("hub") || document.body;
    parent.appendChild(container);
  }

  container.innerHTML = "";

  challengeGames.forEach((game,index)=>{
    const card = document.createElement("article");
    card.className = "card";
    card.style.cssText = "padding:16px;margin:10px;";

    card.innerHTML = `
      <div style="font-size:30px">${game[1]}</div>
      <h3>${esc(game[0])}</h3>
      <p>${esc(game[2])}</p>
      <button class="primary">ابدأ اللعبة ←</button>
    `;

    card.querySelector("button").onclick = ()=>startChallenge(index);

    container.appendChild(card);
  });
}

/* =====================================================
   ANSWER FEEDBACK
===================================================== */

function answerFeedback(parent, correct, explanation, rightAnswer){
  const box = document.createElement("div");
  box.className = "mf-answer";

  if(correct){
    box.innerHTML = `
      <div class="mf-good">✅ إجابة صحيحة! أحسنت.</div>
      <p>${esc(explanation)}</p>
    `;
  }else{
    box.innerHTML = `
      <div class="mf-bad">❌ إجابة غير صحيحة.</div>
      <p>الإجابة الصحيحة: <b>${esc(rightAnswer)}</b></p>
      <p>السبب: ${esc(explanation)}</p>
    `;
  }

  parent.appendChild(box);
}

/* =====================================================
   CHALLENGE QUESTION GAME
===================================================== */

function startQuiz(title, questions, timed=false){
  let index = 0;
  let score = 0;
  let finished = false;

  const content = modal("🧠 " + title, `
    <div class="mf-score" id="quizScore">النقاط: 0</div>
    <div class="mf-progress"><span id="quizProgress" style="width:0%"></span></div>
    <div id="quizQuestion"></div>
    <div id="quizAnswers"></div>
    <div id="quizFeedback"></div>
    <button id="quizNext" class="primary" hidden>السؤال التالي</button>
  `);

  const questionBox = content.querySelector("#quizQuestion");
  const answersBox = content.querySelector("#quizAnswers");
  const feedbackBox = content.querySelector("#quizFeedback");
  const nextButton = content.querySelector("#quizNext");

  function render(){
    if(index >= questions.length){
      finished = true;

      questionBox.innerHTML = `
        <h2>🏆 انتهى التحدي!</h2>
        <p>نتيجتك: ${score} من ${questions.length}</p>
        <p>${score === questions.length ? "ممتاز! كل الإجابات صحيحة." : "أحسنت! يمكنك المحاولة مرة أخرى."}</p>
      `;

      answersBox.innerHTML = "";
      feedbackBox.innerHTML = "";

      if(score > 0) addScore(score * 5);

      nextButton.hidden = true;
      return;
    }

    const q = questions[index];

    questionBox.innerHTML = `
      <div class="mf-muted">السؤال ${index+1} من ${questions.length}</div>
      <div class="mf-question">${esc(q.q)}</div>
    `;

    answersBox.innerHTML = "";
    feedbackBox.innerHTML = "";
    nextButton.hidden = true;

    content.querySelector("#quizProgress").style.width =
      (index / questions.length * 100) + "%";

    q.a.forEach((answer,i)=>{
      addButton(answersBox,answer,()=>{
        if(finished || answersBox.dataset.done === "yes") return;

        answersBox.dataset.done = "yes";

        const correct = i === q.correct;

        if(correct) score++;

        content.querySelector("#quizScore").textContent = "النقاط: " + score;

        answerFeedback(
          feedbackBox,
          correct,
          q.why,
          q.a[q.correct]
        );

        nextButton.hidden = false;
      },"mf-choice");
    });

    answersBox.dataset.done = "no";
  }

  nextButton.onclick = ()=>{
    index++;
    render();
  };

  render();
}

/* =====================================================
   CHALLENGE GAMES
===================================================== */

function startChallenge(index){
  if(index === 0){
    startMillion();
    return;
  }

  if(index === 1 || index === 5 || index === 13){
    startQuiz(challengeGames[index][0],shuffle(challengeQuestions).slice(0,10));
    return;
  }

  if(index === 2){
    startRiddleGame();
    return;
  }

  if(index === 3){
    startQuiz("اختبر ذكاءك",shuffle(challengeQuestions).slice(0,8));
    return;
  }

  if(index === 4){
    startWheel();
    return;
  }

  if(index === 6){
    startLockedRoom();
    return;
  }

  if(index === 7){
    startDetectiveChallenge();
    return;
  }

  if(index === 8){
    startStrategy();
    return;
  }

  if(index === 9){
    startCodePuzzle();
    return;
  }

  if(index === 10){
    startKnowYou();
    return;
  }

  if(index === 11){
    startWhoAmI();
    return;
  }

  if(index === 12){
    startCharades();
    return;
  }

  if(index === 14){
    startDrawGuess();
    return;
  }

  if(index === 15){
    startLiar();
    return;
  }

  if(index === 16){
    startRanking();
    return;
  }

  if(index === 17){
    startForbiddenWord();
    return;
  }

  if(index >= 18){
    startCardDeck(index);
  }
}

/* =====================================================
   1 — MILLION CHALLENGE
===================================================== */

function startMillion(){
  const questions = shuffle(challengeQuestions).slice(0,15);
  let index = 0;
  let score = 0;
  let usedFifty = false;
  let usedHint = false;

  const prizes = [
    "100","200","300","500","1,000",
    "2,000","4,000","8,000","16,000","32,000",
    "64,000","125,000","250,000","500,000","1,000,000"
  ];

  const content = modal("💰 تحدي المليون", `
    <div class="mf-panel">
      <div id="millionPrize" class="mf-score">الجائزة: 100</div>
      <div id="millionQuestion"></div>
      <div id="millionAnswers"></div>
      <div id="millionFeedback"></div>
      <div class="mf-row">
        <button id="fifty">حذف إجابتين</button>
        <button id="hint">تلميح</button>
      </div>
      <button id="millionNext" class="primary" hidden>التالي</button>
    </div>
  `);

  const qBox = content.querySelector("#millionQuestion");
  const aBox = content.querySelector("#millionAnswers");
  const fBox = content.querySelector("#millionFeedback");
  const next = content.querySelector("#millionNext");

  function render(){
    if(index >= questions.length){
      finish();
      return;
    }

    const q = questions[index];

    content.querySelector("#millionPrize").textContent =
      "الجائزة الافتراضية: " + prizes[index];

    qBox.innerHTML = `
      <p>السؤال ${index+1} من 15</p>
      <div class="mf-question">${esc(q.q)}</div>
    `;

    aBox.innerHTML = "";
    fBox.innerHTML = "";
    next.hidden = true;

    q.a.forEach((answer,i)=>{
      addButton(aBox,answer,()=>{
        if(aBox.dataset.done === "yes") return;
        aBox.dataset.done = "yes";

        const correct = i === q.correct;

        if(correct) score++;

        answerFeedback(fBox,correct,q.why,q.a[q.correct]);
        next.hidden = false;
      });
    });

    aBox.dataset.done = "no";
  }

  content.querySelector("#fifty").onclick = ()=>{
    if(usedFifty) return;
    usedFifty = true;

    const q = questions[index];
    const wrong = shuffle(q.a.map((_,i)=>i).filter(i=>i!==q.correct)).slice(0,2);

    [...aBox.children].forEach((button,i)=>{
      if(wrong.includes(i)) button.disabled = true;
    });

    content.querySelector("#fifty").disabled = true;
  };

  content.querySelector("#hint").onclick = ()=>{
    if(usedHint) return;
    usedHint = true;

    fBox.innerHTML = "<p class='mf-muted'>تلميح: فكري في السؤال بهدوء واستبعدي الاختيارات غير المنطقية.</p>";
    content.querySelector("#hint").disabled = true;
  };

  next.onclick = ()=>{
    index++;
    render();
  };

  function finish(){
    qBox.innerHTML = `
      <h2>🏆 انتهى تحدي المليون!</h2>
      <p>إجابات صحيحة: ${score} من 15</p>
      <p>الجائزة الافتراضية: ${prizes[Math.max(0,score-1)]}</p>
    `;

    aBox.innerHTML = "";
    fBox.innerHTML = "";
    next.hidden = true;

    addScore(score * 10);
  }

  render();
}

/* =====================================================
   2 — RIDDLES
===================================================== */

function startRiddleGame(){
  let index = 0;
  let score = 0;
  const questions = shuffle(riddles);

  const content = modal("🔎 فك اللغز", `
    <div id="riddleQuestion" class="mf-question"></div>
    <input id="riddleAnswer" placeholder="اكتب إجابتك هنا">
    <button id="riddleSubmit" class="primary">حط إجابتك</button>
    <div id="riddleFeedback"></div>
    <button id="riddleNext" hidden>اللغز التالي</button>
  `);

  function render(){
    if(index >= questions.length){
      content.innerHTML = `
        <h2>اكتمل التحدي!</h2>
        <p>نتيجتك: ${score} من ${questions.length}</p>
      `;
      addScore(score * 5);
      return;
    }

    content.querySelector("#riddleQuestion").textContent = questions[index][0];
    content.querySelector("#riddleAnswer").value = "";
    content.querySelector("#riddleFeedback").innerHTML = "";
    content.querySelector("#riddleNext").hidden = true;
    content.querySelector("#riddleSubmit").disabled = false;
  }

  content.querySelector("#riddleSubmit").onclick = ()=>{
    const answer = content.querySelector("#riddleAnswer").value.trim();
    if(!answer) return;

    const q = questions[index];
    const correct = answer.replace(/\s/g,"") === q[1].replace(/\s/g,"");

    if(correct) score++;

    answerFeedback(
      content.querySelector("#riddleFeedback"),
      correct,
      q[2],
      q[1]
    );

    content.querySelector("#riddleSubmit").disabled = true;
    content.querySelector("#riddleNext").hidden = false;
  };

  content.querySelector("#riddleNext").onclick = ()=>{
    index++;
    render();
  };

  render();
}

/* =====================================================
   3 — WHEEL
===================================================== */

function startWheel(){
  const choices = [
    ["🧠 سؤال ذكاء",()=>startQuiz("تحدي الذكاء",shuffle(challengeQuestions).slice(0,5))],
    ["🔎 لغز",()=>startRiddleGame()],
    ["⚡ سرعة",()=>startQuiz("أسرع إجابة",shuffle(challengeQuestions).slice(0,5))],
    ["🎭 تمثيل",()=>startCharades()],
    ["🃏 بطاقة مفاجأة",()=>startCardDeck(19)]
  ];

  const content = modal("🎡 عجلة الحظ والتحدي", `
    <div class="mf-deck">
      <b id="wheelText">مستعدين؟</b>
    </div>
    <button id="spinWheel" class="primary">لف العجلة</button>
  `);

  content.querySelector("#spinWheel").onclick = ()=>{
    const choice = random(choices);
    content.querySelector("#wheelText").textContent = choice[0];
    addButton(content,"ابدأ التحدي",()=>{
      $("mfModal")?.remove();
      choice[1]();
    },"primary");
  };
}

/* =====================================================
   4 — LOCKED ROOM
===================================================== */

function startLockedRoom(){
  const puzzles = [
    ["وجدت ورقة عليها: 2، 4، 6، 8، ؟","10","الأعداد تزيد بمقدار 2."],
    ["على الباب ثلاث خانات: 1، 3، 5، ؟","7","النمط يزيد بمقدار 2."],
    ["ما العدد الذي يكمل: 5، 10، 20، 40، ؟","80","كل عدد يساوي السابق مضروبًا في 2."]
  ];

  let index = 0;

  const content = modal("🔐 الغرفة المغلقة", `
    <p>أمامك ثلاثة ألغاز. حليها بالترتيب لفتح باب الغرفة.</p>
    <div id="roomPuzzle" class="mf-question"></div>
    <input id="roomAnswer" placeholder="اكتب الرمز أو الإجابة">
    <button id="roomSubmit" class="primary">افتح القفل</button>
    <div id="roomFeedback"></div>
  `);

  function render(){
    if(index >= puzzles.length){
      content.querySelector("#roomPuzzle").textContent = "🎉 فتح الباب! نجحتِ في الهروب من الغرفة.";
      content.querySelector("#roomAnswer").hidden = true;
      content.querySelector("#roomSubmit").hidden = true;
      addScore(30);
      return;
    }

    content.querySelector("#roomPuzzle").textContent =
      "القفل " + (index+1) + ": " + puzzles[index][0];

    content.querySelector("#roomAnswer").value = "";
    content.querySelector("#roomFeedback").innerHTML = "";
  }

  content.querySelector("#roomSubmit").onclick = ()=>{
    const answer = content.querySelector("#roomAnswer").value.trim();
    if(!answer) return;

    const q = puzzles[index];
    const correct = answer === q[1];

    answerFeedback(
      content.querySelector("#roomFeedback"),
      correct,
      q[2],
      q[1]
    );

    if(correct){
      index++;
      setTimeout(()=>{
        if($("mfModal")) render();
      },1000);
    }
  };

  render();
}

/* =====================================================
   5 — DETECTIVE CHALLENGE
===================================================== */

function startDetectiveChallenge(){
  const content = modal("🕵️ المحقق العبقري", `
    <p>ثلاثة أشخاص قدموا أقوالًا مختلفة. اختاري من يخالف الدليل.</p>
    <div class="mf-panel">
      <p>الدليل: المفتاح كان داخل الدرج طوال الوقت.</p>
      <p>الشاهد الأول: لم ألمس الدرج.</p>
      <p>الشاهد الثاني: رأيت المفتاح قبل إغلاق الدرج.</p>
      <p>الشاهد الثالث: لم يكن الدرج مفتوحًا عندما وصلت.</p>
    </div>
    <div id="detectiveChoices"></div>
    <div id="detectiveFeedback"></div>
  `);

  const choices = content.querySelector("#detectiveChoices");

  ["الشاهد الأول","الشاهد الثاني","الشاهد الثالث"].forEach((name,i)=>{
    addButton(choices,name,()=>{
      const correct = i === 1;

      answerFeedback(
        content.querySelector("#detectiveFeedback"),
        correct,
        "الشاهد الثاني يقول إنه رأى المفتاح قبل إغلاق الدرج، وهذا لا يتعارض مع وجوده داخله. هذا اللغز يحتاج إلى الانتباه لصياغة الأقوال.",
        "الشاهد الثاني"
      );

      if(correct) addScore(10);
    });
  });
}

/* =====================================================
   6 — ONE MOVE STRATEGY
===================================================== */

function startStrategy(){
  const content = modal("♟️ خطوة واحدة", `
    <p class="mf-question">أمامك طريقان للوصول إلى الهدف. الطريق الأول قصير لكنه مغلق، والثاني أطول لكنه مفتوح. ماذا تختارين؟</p>
    <div id="strategyChoices"></div>
    <div id="strategyFeedback"></div>
  `);

  addButton(content.querySelector("#strategyChoices"),"الطريق القصير المغلق",()=>{
    content.querySelector("#strategyFeedback").innerHTML =
      "<p class='mf-bad'>الطريق مغلق. القرار لم يوصلك للهدف.</p><p>راجعي المعطيات واختاري من جديد.</p>";
  });

  addButton(content.querySelector("#strategyChoices"),"الطريق الأطول المفتوح",()=>{
    content.querySelector("#strategyFeedback").innerHTML =
      "<p class='mf-good'>✅ اختيار صحيح!</p><p>التخطيط الجيد يراعي إمكانية الوصول، وليس طول الطريق فقط.</p>";
    addScore(10);
  });
}

/* =====================================================
   7 — MISSING CODE
===================================================== */

function startCodePuzzle(){
  const puzzles = [
    ["الرمز: 3، 6، 9، 12، ؟","15","نضيف 3 في كل مرة."],
    ["الرمز: 1، 2، 4، 8، ؟","16","نضاعف الرقم في كل مرة."],
    ["الرمز: 20، 18، 16، 14، ؟","12","نطرح 2 في كل مرة."]
  ];

  let index = 0;

  const content = modal("🔢 الشفرة المفقودة", `
    <div id="codeQuestion" class="mf-question"></div>
    <input id="codeAnswer" placeholder="اكتب الرقم المفقود">
    <button id="codeSubmit" class="primary">تحقق</button>
    <div id="codeFeedback"></div>
    <button id="codeNext" hidden>التالي</button>
  `);

  function render(){
    content.querySelector("#codeQuestion").textContent = puzzles[index][0];
    content.querySelector("#codeAnswer").value = "";
    content.querySelector("#codeFeedback").innerHTML = "";
    content.querySelector("#codeSubmit").disabled = false;
    content.querySelector("#codeNext").hidden = true;
  }

  content.querySelector("#codeSubmit").onclick = ()=>{
    const answer = content.querySelector("#codeAnswer").value.trim();
    const q = puzzles[index];
    const correct = answer === q[1];

    answerFeedback(content.querySelector("#codeFeedback"),correct,q[2],q[1]);

    if(correct) addScore(10);

    content.querySelector("#codeSubmit").disabled = true;
    content.querySelector("#codeNext").hidden = false;
  };

  content.querySelector("#codeNext").onclick = ()=>{
    index++;

    if(index >= puzzles.length){
      content.innerHTML = "<h2>🎉 انتهى تحدي الشفرة!</h2>";
      return;
    }

    render();
  };

  render();
}

/* =====================================================
   8 — KNOW YOUR FRIENDS
===================================================== */

function startKnowYou(){
  let players = [];

  const content = modal("👥 عارف أنت مين؟", `
    <p>أضيفوا أسماء المشاركين، ثم اختاروا سؤالًا عن المجموعة.</p>
    <input id="knowName" placeholder="اسم اللاعب">
    <button id="knowAdd">إضافة لاعب</button>
    <div id="knowPlayers"></div>
    <div id="knowQuestion"></div>
    <button id="knowStart" class="primary">ابدأ الأسئلة</button>
  `);

  const list = content.querySelector("#knowPlayers");

  content.querySelector("#knowAdd").onclick = ()=>{
    const name = content.querySelector("#knowName").value.trim();
    if(!name || players.includes(name)) return;

    players.push(name);
    content.querySelector("#knowName").value = "";
    list.innerHTML = players.map(p=>`<div class="mf-clue">${esc(p)}</div>`).join("");
  };

  content.querySelector("#knowStart").onclick = ()=>{
    if(players.length < 2){
      content.querySelector("#knowQuestion").textContent = "أضيفوا لاعبين اثنين على الأقل.";
      return;
    }

    const questions = [
      "من أكثر شخص يحب حل الألغاز؟",
      "من أكثر شخص يحب السفر؟",
      "من أكثر شخص يتذكر التفاصيل؟",
      "من أكثر شخص يحب المفاجآت؟"
    ];

    content.querySelector("#knowQuestion").innerHTML = `
      <div class="mf-question">${random(questions)}</div>
      <p>كل لاعب يختار الشخص الذي يراه مناسبًا، ثم ناقشوا الإجابات.</p>
      ${players.map(p=>`<div class="mf-clue">${esc(p)}</div>`).join("")}
    `;
  };
}

/* =====================================================
   9 — WHO AM I
===================================================== */

function startWhoAmI(){
  const people = [
    ["عالم الفضاء","شخص يدرس النجوم والكواكب."],
    ["طباخ","شخص يحضر الطعام."],
    ["رسام","شخص يستخدم الألوان والفرشاة."],
    ["طيار","شخص يقود الطائرة."],
    ["مخترع","شخص يصنع أفكارًا وأشياء جديدة."]
  ];

  const chosen = random(people);

  const content = modal("🎭 مين أنا؟", `
    <p>خمن الشخصية من التلميحات.</p>
    <div class="mf-panel">
      <p>التلميح الأول: ${esc(chosen[1])}</p>
    </div>
    <input id="whoAnswer" placeholder="اكتب تخمينك">
    <button id="whoSubmit" class="primary">حط إجابتك</button>
    <div id="whoFeedback"></div>
  `);

  content.querySelector("#whoSubmit").onclick = ()=>{
    const answer = content.querySelector("#whoAnswer").value.trim();
    const correct = answer === chosen[0];

    answerFeedback(
      content.querySelector("#whoFeedback"),
      correct,
      "هذا هو الوصف الذي تم اختياره لهذه الشخصية.",
      chosen[0]
    );

    if(correct) addScore(10);
  };
}

/* =====================================================
   10 — CHARADES
===================================================== */

function startCharades(){
  const words = [
    "قطة","طائرة","طبيب","سباحة","مطر","ساعة",
    "طباخ","لاعب كرة","فراشة","سيارة","روبوت"
  ];

  const word = random(words);

  const content = modal("🤫 ممنوع الكلام", `
    <div class="mf-deck">
      <b>مثّل الكلمة دون كلام</b>
    </div>
    <button id="showCharade" class="primary">اكشف الكلمة للاعب</button>
    <div id="charadeWord"></div>
  `);

  content.querySelector("#showCharade").onclick = ()=>{
    content.querySelector("#charadeWord").innerHTML =
      `<h2 class="mf-good">${esc(word)}</h2><p>لا تنطق الكلمة أثناء التمثيل!</p>`;
  };
}

/* =====================================================
   11 — DRAW AND GUESS
===================================================== */

function startDrawGuess(){
  const words = ["بيت","شمس","قطة","شجرة","سيارة","قمر","طائرة","كتاب"];

  const content = modal("✏️ ارسم وخمّن", `
    <p>اختاروا لاعبًا للرسم، ثم مرروا الجهاز ليكشف الكلمة له وحده.</p>
    <button id="drawReveal" class="primary">اكشف الكلمة</button>
    <div id="drawWord"></div>
    <div class="mf-panel">
      <canvas id="drawCanvas" width="500" height="300"
        style="width:100%;background:#fff;border-radius:10px;touch-action:none"></canvas>
      <button id="clearDrawing">مسح الرسم</button>
    </div>
  `);

  const word = random(words);

  content.querySelector("#drawReveal").onclick = ()=>{
    content.querySelector("#drawWord").textContent = "ارسم: " + word;
  };

  const canvas = content.querySelector("#drawCanvas");
  const ctx = canvas.getContext("2d");
  let drawing = false;

  function position(event){
    const rect = canvas.getBoundingClientRect();
    return {
      x:(event.clientX-rect.left)*canvas.width/rect.width,
      y:(event.clientY-rect.top)*canvas.height/rect.height
    };
  }

  canvas.addEventListener("pointerdown",event=>{
    drawing = true;
    const p = position(event);
    ctx.beginPath();
    ctx.moveTo(p.x,p.y);
    canvas.setPointerCapture(event.pointerId);
  });

  canvas.addEventListener("pointermove",event=>{
    if(!drawing) return;
    const p = position(event);
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#111";
    ctx.lineTo(p.x,p.y);
    ctx.stroke();
  });

  canvas.addEventListener("pointerup",()=>drawing=false);
  canvas.addEventListener("pointercancel",()=>drawing=false);

  content.querySelector("#clearDrawing").onclick = ()=>{
    ctx.clearRect(0,0,canvas.width,canvas.height);
  };
}

/* =====================================================
   12 — WHO IS LYING
===================================================== */

function startLiar(){
  const content = modal("🧐 مين الكدّاب؟", `
    <p>اختاروا سؤالًا. كل لاعب يكتب إجابته بعيدًا عن الآخرين.</p>
    <div class="mf-question">ما الشيء الذي تتمنى أن تتعلمه؟</div>
    <input id="liarName" placeholder="اسم اللاعب">
    <input id="liarAnswer" placeholder="إجابة اللاعب">
    <button id="liarAdd">تسجيل الإجابة</button>
    <div id="liarList"></div>
  `);

  let answers = [];

  content.querySelector("#liarAdd").onclick = ()=>{
    const name = content.querySelector("#liarName").value.trim();
    const answer = content.querySelector("#liarAnswer").value.trim();

    if(!name || !answer) return;

    answers.push({name,answer});

    content.querySelector("#liarList").innerHTML =
      answers.map(item=>`<div class="mf-clue">${esc(item.name)}: تم تسجيل الإجابة سرًا.</div>`).join("");

    content.querySelector("#liarName").value = "";
    content.querySelector("#liarAnswer").value = "";
  };

  addButton(content,"كشف الإجابات",()=>{
    const result = content.querySelector("#liarList");
    result.innerHTML = answers.map(item=>`
      <div class="mf-clue">${esc(item.name)}: ${esc(item.answer)}</div>
    `).join("");
  });
}

/* =====================================================
   13 — RANKING
===================================================== */

function startRanking(){
  const content = modal("🥇 توقّع الترتيب", `
    <p>رتبوا هذه الأشياء من المفضل إلى الأقل تفضيلًا:</p>
    <div class="mf-panel">
      <p>البحر — الجبل — المدينة — الريف</p>
    </div>
    <input id="rankAnswer" placeholder="اكتب ترتيبك مفصولًا بفواصل">
    <button id="rankSubmit" class="primary">اعتماد الترتيب</button>
    <div id="rankFeedback"></div>
  `);

  content.querySelector("#rankSubmit").onclick = ()=>{
    const answer = content.querySelector("#rankAnswer").value.trim();

    if(!answer) return;

    content.querySelector("#rankFeedback").innerHTML = `
      <p class="mf-good">تم تسجيل ترتيبك!</p>
      <p>قارنوا اختياراتكم مع بقية اللاعبين وتناقشوا في أسباب الاختلاف.</p>
    `;

    addScore(5);
  };
}

/* =====================================================
   14 — FORBIDDEN WORD
===================================================== */

function startForbiddenWord(){
  const cards = [
    ["شمس","نهار، ضوء، سماء"],
    ["بحر","ماء، سمك، شاطئ"],
    ["مدرسة","طلاب، معلم، فصل"],
    ["كتاب","قراءة، صفحات، مكتبة"],
    ["ساعة","وقت، عقارب، دقيقة"]
  ];

  const card = random(cards);

  const content = modal("🚫 ممنوع تقول الكلمة", `
    <div class="mf-deck">
      <b>${esc(card[0])}</b>
    </div>
    <p>الكلمات الممنوعة:</p>
    <div class="mf-question">${esc(card[1])}</div>
    <p>اشرح الكلمة دون استخدام أي كلمة من الكلمات الممنوعة.</p>
    <button id="newForbidden" class="primary">بطاقة جديدة</button>
  `);

  content.querySelector("#newForbidden").onclick = ()=>{
    $("mfModal")?.remove();
    startForbiddenWord();
  };
}

/* =====================================================
   15 — CARD DECKS
===================================================== */

function startCardDeck(index){
  const isTruth = index === 18;
  const isDare = index === 19;

  const title = isTruth ? "كروت الحقيقة" :
    isDare ? "كروت التحدي" : "كروت العقاب";

  const deck = isTruth ? truthCards :
    isDare ? dareCards : punishmentCards;

  let cards = shuffle(deck);
  let drawn = 0;

  const content = modal("🃏 " + title, `
    <div class="mf-deck" id="cardDeck">
      <b> MYSTERY FILES </b>
      <p>BLACK & GOLD</p>
      <small>اسحب بطاقة</small>
    </div>
    <div id="drawnCard" class="mf-question">اضغط على اسحب بطاقة لبدء اللعب.</div>
    <button id="drawCard" class="primary">اسحب بطاقة</button>
    <button id="shuffleDeck">اخلط البطاقات من جديد</button>
  `);

  content.querySelector("#drawCard").onclick = ()=>{
    if(drawn >= cards.length){
      content.querySelector("#drawnCard").textContent =
        "انتهت البطاقات! اخلطوا المجموعة لبدء جولة جديدة.";
      return;
    }

    content.querySelector("#drawnCard").innerHTML = `
      <div class="mf-panel">
        <small>البطاقة ${drawn+1} من ${cards.length}</small>
        <h3>${esc(cards[drawn])}</h3>
      </div>
    `;

    drawn++;
  };

  content.querySelector("#shuffleDeck").onclick = ()=>{
    cards = shuffle(deck);
    drawn = 0;
    content.querySelector("#drawnCard").textContent = "تم خلط البطاقات. اسحبوا بطاقة جديدة.";
  };
}

/* =====================================================
   LISTING
===================================================== */

function listing(type){
  show("listing");

  const arr = type === "cases" ? casesData : friendsData;

  const titles = {
    cases:"القضايا البوليسية",
    friends:"سهرة الألعاب"
  };

  if($("listTitle")) $("listTitle").textContent = titles[type];
  if($("listDesc")) $("listDesc").textContent = "اختاري اللعبة وابدئي التحدي.";
  if(!$("cards")) return;

  $("cards").innerHTML = "";

  arr.forEach((item,index)=>{
    const isCase = type === "cases";
    const name = isCase ? item.ar : item[0];
    const desc = isCase ? item.descAr : item[2];
    const emoji = isCase ? "📁" : item[1];

    const card = document.createElement("article");
    card.className = "card";
    card.style.padding = "15px";

    card.innerHTML = `
      <span class="emoji">${emoji}</span>
      <b>${esc(name)}</b>
      <small>${esc(desc)}</small>
      <button>ابدأ اللعب ←</button>
      ${isCase && completedCases.includes(index) ? "<small>✅ تم حل القضية</small>" : ""}
    `;

    card.querySelector("button").onclick = ()=>{
      if(type === "cases") startCase(index);
      if(type === "friends") startFriend(index);
    };

    $("cards").appendChild(card);
  });
}

/* =====================================================
   HUB NAVIGATION
===================================================== */

function addChallengeNavigation(){
  const hub = $("hub");
  if(!hub) return;

  if(!$("mfChallengeButton")){
    const button = document.createElement("button");
    button.id = "mfChallengeButton";
    button.className = "primary";
    button.textContent = "🎯 تحديات الألعاب";
    button.style.cssText = "display:block;width:100%;margin:12px 0;padding:15px";
    button.onclick = renderChallenges;
    hub.appendChild(button);
  }

  document.querySelectorAll('[data-section="worlds"]').forEach(button=>{
    button.remove();
  });

  document.querySelectorAll('[data-section="challenges"]').forEach(button=>{
    button.onclick = renderChallenges;
  });
}

document.querySelectorAll(".section-card").forEach(button=>{
  button.onclick = ()=>{
    const type = button.dataset.section;

    if(type === "friends"){
      show("party");
      renderFriends();
    }else if(type === "cases"){
      listing("cases");
    }else if(type === "challenges"){
      renderChallenges();
    }
  };
});

/* =====================================================
   PARTY LIST
===================================================== */

function renderFriends(){
  show("party");

  if(!$("partyCards")) return;

  $("partyCards").innerHTML = "";

  friendsData.forEach((game,index)=>{
    const card = document.createElement("article");
    card.className = "card";
    card.style.padding = "15px";

    card.innerHTML = `
      <span class="emoji">${game[1]}</span>
      <b>${esc(game[0])}</b>
      <small>${esc(game[2])}</small>
      <button>ابدأ التحدي</button>
    `;

    card.querySelector("button").onclick = ()=>startFriend(index);

    $("partyCards").appendChild(card);
  });
}

/* =====================================================
   PROFILE / HOME
===================================================== */

function enterGame(){
  const input = $("playerName");
  const name = input?.value.trim();

  if(!name){
    if(input){
      input.focus();
      input.placeholder = "اكتبي اسم المحققة أولًا";
    }
    return;
  }

  profile = {name,gender:selectedGender};
  save("profile",profile);

  if($("playerLabel")) $("playerLabel").textContent = name;

  show("hub");
  addChallengeNavigation();
}

document.querySelectorAll(".avatar").forEach(button=>{
  button.onclick = ()=>{
    selectedGender = button.dataset.gender || "girl";

    document.querySelectorAll(".avatar").forEach(item=>{
      item.classList.toggle("selected",item === button);
    });
  };
});

if($("enter")) $("enter").onclick = enterGame;

if(profile){
  selectedGender = profile.gender || "girl";

  if($("playerName")) $("playerName").value = profile.name || "";
  if($("playerLabel")) $("playerLabel").textContent = profile.name || "";

  show("hub");
  addChallengeNavigation();
}else{
  show("welcome");
}

if($("profileBtn")){
  $("profileBtn").onclick = ()=>{
    const content = modal("🕵️ ملف المحقق", `
      <div class="mf-panel">
        <p>الاسم: <b>${esc(profile?.name || "المحقق")}</b></p>
        <p>العملات: 🪙 ${coins}</p>
        <p>الاكتشافات: ${discoveries.length}</p>
        <p>القضايا المحلولة: ${completedCases.length}/8</p>
      </div>
      <input id="newProfileName" placeholder="اسم جديد">
      <button id="saveProfileName" class="primary">حفظ الاسم</button>
    `);

    content.querySelector("#saveProfileName").onclick = ()=>{
      const name = content.querySelector("#newProfileName").value.trim();
      if(!name) return;

      profile.name = name;
      save("profile",profile);

      if($("playerLabel")) $("playerLabel").textContent = name;

      $("mfModal")?.remove();
    };
  };
}

if($("shopBtn")){
  $("shopBtn").onclick = ()=>{
    if($("shopCoins")) $("shopCoins").textContent = coins;
    show("shop");
  };
}

document.querySelectorAll("[data-back]").forEach(button=>{
  button.onclick = ()=>show("hub");
});

if($("lang")){
  $("lang").onclick = ()=>{
    alert("سيتم تطوير الترجمة الإنجليزية الكاملة في تحديث مستقل.");
  };
}

/* =====================================================
   BACK BUTTONS
===================================================== */

document.querySelectorAll("[data-back]").forEach(button=>{
  button.onclick = ()=>show("hub");
});

/* =====================================================
   STARTUP
===================================================== */

persist();
addChallengeNavigation();

if($("coins")) $("coins").textContent = coins;
if($("coins2")) $("coins2").textContent = coins;

console.log("MYSTERY FILES — new engine loaded.");
})();
