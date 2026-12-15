
(() => {
"use strict";

/* =====================================================
   MYSTERY FILES — ADVANCED GAME ENGINE
   Arabic / English | Cases | Adventures | Party Games
===================================================== */

const $ = id => document.getElementById(id);

const read = (key, fallback) => {
  try {
    const v = JSON.parse(localStorage.getItem("mf_" + key));
    return v ?? fallback;
  } catch {
    return fallback;
  }
};

const save = (key, value) => {
  try {
    localStorage.setItem("mf_" + key, JSON.stringify(value));
  } catch (e) {
    console.warn("Save error", e);
  }
};

let profile = read("profile", null);
let coins = read("coins", 0);
let discoveries = read("found", []);
let bag = read("bag", []);
let unlocked = read("unlocked", {
  cases: [0, 1],
  worlds: [0, 1],
  friends: [0, 1]
});
let completedCases = read("completedCases", []);
let completedWorlds = read("completedWorlds", []);

let lang = "ar";
let selectedGender = "girl";
let currentWorld = 0;
let roomIndex = 0;
let visited = [];
let currentGame = null;
let activeCase = null;

const say = (ar, en) => lang === "ar" ? ar : en;
const esc = s => String(s).replace(/[&<>"']/g, c => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;",
  '"':"&quot;", "'":"&#39;"
}[c]));

const directions = ["شمال", "شرق", "جنوب", "غرب"];

/* =====================================================
   STYLE UPGRADE
===================================================== */

const style = document.createElement("style");
style.textContent = `
:root{
  --mf-gold:#d9b477;
  --mf-gold2:#9e7746;
  --mf-bg:#090c17;
  --mf-panel:#171b2b;
  --mf-panel2:#22283b;
  --mf-red:#873e50;
}
body{background-color:var(--mf-bg)}
.card{
  background:linear-gradient(145deg,#202438,#111522)!important;
  border:1px solid #806344!important;
  border-radius:17px!important;
  transition:.2s;
  overflow:hidden;
}
.card:hover{transform:translateY(-3px);border-color:#e0bd7b!important}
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
  position:fixed;inset:0;z-index:99999;
  background:#03050bea;display:flex;
  align-items:center;justify-content:center;
  padding:12px;overflow:auto;
}
#mfModal .mf-window{
  width:min(650px,100%);max-height:94vh;overflow:auto;
  background:linear-gradient(145deg,#20263a,#101522);
  color:#f5ead8;border:1px solid #c39b61;
  border-radius:20px;padding:20px;
  box-shadow:0 20px 90px #000;
}
#mfModal h2,#mfModal h3{color:#e5c184}
#mfModal button{
  background:#292f45;color:#f5d9a7;
  border:1px solid #92744e;border-radius:10px;
  padding:10px 13px;margin:4px;cursor:pointer;
}
#mfModal button.primary{
  background:linear-gradient(135deg,#a67a49,#6d4934)!important;
}
#mfModal input,#mfModal textarea,#mfModal select{
  width:100%;box-sizing:border-box;padding:12px;
  background:#0c1120;color:#fff;border:1px solid #8d704d;
  border-radius:10px;margin:7px 0;
}
.mf-row{display:flex;gap:8px;flex-wrap:wrap}
.mf-row>*{flex:1}
.mf-panel{
  background:#111827;border:1px solid #66543f;
  border-radius:13px;padding:13px;margin:10px 0;
}
.mf-gold{color:#e5c184}
.mf-muted{color:#b4b5c0;font-size:13px}
.mf-scene{
  position:relative;min-height:390px;overflow:hidden;
  border:1px solid #b18b59;border-radius:18px;
  background:linear-gradient(180deg,#10182a,#343044 70%,#0b0c14);
  isolation:isolate;
}
.mf-scene:before{
  content:"";position:absolute;inset:0 12% 18%;
  background:linear-gradient(90deg,#090d18,#28263a 50%,#090d18);
  clip-path:polygon(20% 0,80% 0,100% 100%,0 100%);
  border:2px solid #68513b;z-index:-1;
}
.mf-scene:after{
  content:"";position:absolute;bottom:0;left:0;right:0;height:20%;
  background:repeating-linear-gradient(90deg,#292333 0 70px,#171522 72px 75px);
  border-top:3px solid #806344;z-index:-1;
}
.mf-scene .mf-light{
  position:absolute;top:5%;left:30%;width:40%;height:55%;
  background:radial-gradient(ellipse,#e1bd7b38,transparent 70%);
  pointer-events:none;
}
.mf-scene .mf-window{
  position:absolute;top:16%;left:12%;width:20%;height:29%;
  border:7px solid #594333;
  background:linear-gradient(135deg,#15243a,#6c7e8e,#10182a);
  box-shadow:0 0 20px #9fc6e033;
}
.mf-scene .mf-door{
  position:absolute;bottom:19%;left:41%;width:19%;height:49%;
  background:linear-gradient(90deg,#1a1420,#684630,#211725);
  border:4px solid #98734c;border-radius:7px 7px 0 0;
  box-shadow:inset 0 0 18px #000,0 0 18px #000;
}
.mf-scene .mf-door:after{
  content:"";position:absolute;right:13%;top:50%;
  width:8px;height:8px;border-radius:50%;background:#e6bd78;
}
.mf-object{
  position:absolute;z-index:3;cursor:pointer;
  border:2px solid #9c7a52;border-radius:10px;
  background:linear-gradient(145deg,#59432f,#201a24);
  box-shadow:0 10px 20px #0009;color:#f4d6a0;
  display:grid;place-items:center;
  font-size:27px;transition:.2s;
}
.mf-object:hover{filter:brightness(1.5);transform:scale(1.06)}
.mf-object.bed{right:8%;bottom:20%;width:34%;height:19%}
.mf-object.table{left:12%;bottom:20%;width:22%;height:15%}
.mf-object.picture{right:37%;top:22%;width:15%;height:19%}
.mf-object.box{left:42%;bottom:20%;width:17%;height:15%}
.mf-scene-label{
  position:absolute;bottom:3%;left:0;right:0;
  text-align:center;color:#e6c68f;font-size:13px;z-index:4;
}
#hotspots{position:relative;z-index:5}
#hotspots button{
  background:#171c2c;color:#f4d6a0;
  border:1px solid #a98759;border-radius:10px;
  padding:10px;margin:5px;
}
.mf-clue{
  background:#252b40;border-left:3px solid #c49b61;
  padding:10px;border-radius:8px;margin:7px 0;
}
.mf-progress{
  height:8px;background:#090d18;border-radius:20px;overflow:hidden;
}
.mf-progress span{
  display:block;height:100%;background:#d2a76a;
}
.mf-choice{
  display:block;width:100%;text-align:right;margin:7px 0;
}
.mf-hidden{display:none!important}
@media(max-width:600px){
  .mf-scene{min-height:310px}
  #mfModal .mf-window{padding:14px}
}
`;
document.head.appendChild(style);

/* =====================================================
   SAVE / UI HELPERS
===================================================== */

function persist(){
  save("profile",profile);
  save("coins",coins);
  save("found",discoveries);
  save("bag",bag);
  save("unlocked",unlocked);
  save("completedCases",completedCases);
  save("completedWorlds",completedWorlds);

  ["coins","coins2","shopCoins","runCoins"].forEach(id=>{
    if($(id)) $(id).textContent=coins;
  });
  if($("discoveries")) $("discoveries").textContent=discoveries.length;
  if($("level")) $("level").textContent=1+Math.floor(discoveries.length/5);
}

function show(id){
  ["welcome","hub","listing","shop","explore","party"].forEach(name=>{
    if($(name)) $(name).hidden=name!==id;
  });
}

function feedback(message,good=false){
  if(!$("feedback")) return;
  $("feedback").textContent=message;
  $("feedback").classList.toggle("good",good);
}

function reward(key,amount=10){
  if(discoveries.includes(key)) return false;
  discoveries.push(key);
  coins+=amount;
  persist();
  return true;
}

function modal(title,html){
  const old=$("mfModal");
  if(old) old.remove();

  const el=document.createElement("div");
  el.id="mfModal";
  el.innerHTML=`
    <div class="mf-window">
      <h2>${title}</h2>
      <div id="mfModalContent">${html}</div>
      <div style="text-align:center;margin-top:15px">
        <button id="mfModalClose">إغلاق ✕</button>
      </div>
    </div>`;
  document.body.appendChild(el);
  $("mfModalClose").onclick=()=>el.remove();
  el.addEventListener("click",e=>{
    if(e.target===el) el.remove();
  });
  return $("mfModalContent");
}

function addButton(parent,label,fn,cls=""){
  const b=document.createElement("button");
  b.textContent=label;
  if(cls) b.className=cls;
  b.onclick=fn;
  parent.appendChild(b);
  return b;
}

function shuffle(arr){
  return [...arr].sort(()=>Math.random()-.5);
}
function random(arr){
  return arr[Math.floor(Math.random()*arr.length)];
}

/* =====================================================
   CASE DATA — 8 FILES
===================================================== */

const casesData=[
{
ar:"سر القصر القديم",en:"The Old Mansion",
descAr:"اختفى صاحب القصر في ليلة عاصفة.",descEn:"The mansion owner vanished during a storm.",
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
ar:"الغرفة رقم 13",en:"Room 13",
descAr:"اختفت حقيبة ثمينة من غرفة فندق مغلقة.",descEn:"A valuable bag vanished from a locked hotel room.",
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
culprit:1,solution:"سامح استخدم بطاقة الصيانة للدخول."
},
{
ar:"جريمة على متن اليخت",en:"The Yacht Mystery",
descAr:"اختفى عقد ثمين أثناء رحلة بحرية.",descEn:"A valuable necklace disappeared aboard a yacht.",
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
culprit:0,solution:"عمر أخفى العقد بعد دخوله المقصورة."
},
{
ar:"اللوحة المفقودة",en:"The Missing Painting",
descAr:"اختفت لوحة من معرض قبل افتتاحه.",descEn:"A painting disappeared from a gallery.",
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
culprit:2,solution:"يوسف استغل سجل الشحن الناقص."
},
{
ar:"آخر رحلة",en:"The Last Journey",
descAr:"اختفت حقيبة من قطار أثناء توقف قصير.",descEn:"A suitcase disappeared from a train.",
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
culprit:2,solution:"طارق استغل التوقف القصير."
},
{
ar:"المخطوطة المفقودة",en:"The Missing Manuscript",
descAr:"اختفت مخطوطة نادرة من مكتبة الجامعة.",descEn:"A rare manuscript vanished from a library.",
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
culprit:2,solution:"حازم استخدم صلاحية الدخول."
},
{
ar:"الماسة الزرقاء",en:"The Blue Diamond",
descAr:"اختفت ماسة زرقاء من صندوق عرض.",descEn:"A blue diamond vanished from a display.",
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
culprit:2,solution:"فارس استغل تغيير الإضاءة."
},
{
ar:"بكرة الفيلم المفقودة",en:"The Missing Film Reel",
descAr:"اختفت بكرة فيلم نادرة من استوديو.",descEn:"A rare film reel vanished from a studio.",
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
culprit:1,solution:"بسمة نقلت البكرة أثناء المراجعة."
}
];

/* =====================================================
   30 WORLDS
===================================================== */

const worlds=[
["الفندق 404","🏨","فندق لا يظهر على أي خريطة.","الردهة الرئيسية","الممر الشرقي","الغرفة 404","المفتاح النحاسي","0404"],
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

/* =====================================================
   HOTEL 404 — SIX CONNECTED ROOMS
===================================================== */

const hotelRooms=[
{
name:"الردهة الرئيسية",art:"🏨",
hint:"ساعة الفندق متوقفة عند 4:04. افحصي الردهة.",
spots:[
{label:"🕰️ الساعة القديمة",key:"clock",desc:"خلف الساعة ورقة تحمل الرقم 0404.",item:"ورقة الرقم 0404",reward:10},
{label:"🧳 الحقيبة",key:"suitcase",desc:"حقيبة النزلاء مقفولة بمفتاح صغير.",need:"المفتاح النحاسي",item:"دفتر النزلاء",reward:10},
{label:"🪑 مكتب الاستقبال",key:"desk",desc:"وجدتِ سجلًا ممزقًا وصفحة عليها رقم 13.",item:"صفحة السجل",reward:10}
],
next:"الممر الشرقي"
},
{
name:"الممر الشرقي",art:"🚪",
hint:"ثلاثة أبواب. هناك لوحة تبدو مختلفة عن باقي الجدار.",
spots:[
{label:"🖼️ اللوحة القديمة",key:"painting",desc:"خلف اللوحة مفتاح نحاسي صغير.",item:"المفتاح النحاسي",reward:15},
{label:"🗄️ الخزانة",key:"cabinet",desc:"قصاصة مكتوب عليها: لا تثق بالساعة.",item:"قصاصة غامضة",reward:10},
{label:"🚪 باب الغرفة 404",key:"roomdoor",desc:"الباب يؤدي إلى الغرفة 404.",need:"المفتاح النحاسي",go:2}
],
next:"الغرفة 404"
},
{
name:"الغرفة 404",art:"🛏️",
hint:"الغرفة هادئة بشكل غريب. افحصي السرير والمرآة والصندوق.",
spots:[
{label:"🛏️ السرير",key:"bed",desc:"تحت الوسادة رسالة: ابحثي عن الرقم خلف الساعة.",item:"رسالة تحت الوسادة",reward:10},
{label:"🪞 المرآة",key:"mirror",desc:"رقم محفور على طرف المرآة: 13.",item:"رقم المرآة 13",reward:10},
{label:"🔐 الصندوق",key:"box",desc:"الصندوق يحتاج إلى الرمز الذي وجدتيه.",puzzle:"0404",question:"أدخلي الرمز المكون من أربعة أرقام:",success:"انفتح الصندوق! وجدتِ مفتاح القبو.",item:"مفتاح القبو",reward:25,once:true}
],
next:"الحمام الجانبي"
},
{
name:"الحمام الجانبي",art:"🛁",
hint:"الماء يقطر رغم أن الصنابير مغلقة.",
spots:[
{label:"🚰 الصنبور",key:"tap",desc:"ورقة صغيرة عليها: الطابق السفلي.",item:"ورقة الطابق السفلي",reward:10},
{label:"🪞 المرآة المشروخة",key:"crackedmirror",desc:"كتابة مخفية: 13.",item:"ملاحظة رقم 13",reward:10}
],
next:"السلم إلى القبو"
},
{
name:"السلم إلى القبو",art:"🕯️",
hint:"باب القبو يحتاج إلى مفتاح. افحصي الشمعة.",
spots:[
{label:"🕯️ الشمعة",key:"candle",desc:"على الشمعة نقش صغير: 404.",item:"نقش الشمعة",reward:10},
{label:"🚪 باب القبو",key:"basement",desc:"الباب يفتح بمفتاح القبو.",need:"مفتاح القبو",go:5}
],
next:"القبو السري"
},
{
name:"القبو السري",art:"🗝️",
hint:"وصلتِ إلى القبو. السجل القديم يكشف سر الفندق.",
spots:[
{label:"📕 سجل الفندق",key:"ledger",desc:"السجل يكشف أن الغرفة 404 لم تُحجز منذ سنوات.",item:"سجل الفندق القديم",reward:40},
{label:"🗝️ الصندوق الأخير",key:"final",desc:"وجدتِ ختم الفندق. اكتملت المغامرة!",item:"ختم الفندق",reward:50,final:true}
],
next:null
}
];

/* =====================================================
   WORLD ROOM GENERATOR — VARIED THEMES & PUZZLES
===================================================== */

const worldIcons=["🔦","🗝️","📜","🕯️","🪞","📦"];
const roomBackgrounds=[
"linear-gradient(180deg,#111a2b,#353044 70%,#0b0c14)",
"linear-gradient(180deg,#17202a,#343b43 70%,#10141a)",
"linear-gradient(180deg,#14252b,#34434a 70%,#0b1215)",
"linear-gradient(180deg,#1e1b2b,#4a3b36 70%,#0e0d15)",
"linear-gradient(180deg,#101c2b,#2d4050 70%,#080d18)",
"linear-gradient(180deg,#21182a,#49303d 70%,#100c16)"
];

function makeWorldRooms(index){
  const w=worlds[index];
  const symbol=worldIcons[index%worldIcons.length];
  const roomNames=[w[3],w[4],w[5]];
  const keyName=w[6];
  const code=w[7];

  return roomNames.map((name,r)=>({
    name,
    art:r===0?w[1]:r===1?"🔦":r===2?"🔐":w[1],
    hint:r===0?w[2]:
      r===1?"وجدتِ آثارًا غريبة. ابحثي عن الورقة أو الرمز.":
      "هذه آخر منطقة. استخدمي ما جمعتيه لحل اللغز النهائي.",
    spots:r===0?[
      {label:"🔍 تفتيش المكان",key:"search",desc:"وجدتِ أثرًا غريبًا يقود إلى المنطقة التالية.",item:"أثر "+w[0],reward:12},
      {label:"📦 صندوق قديم",key:"chest",desc:"داخل الصندوق ورقة تحمل بداية الرمز.",item:"ورقة "+w[0],reward:10}
    ]:r===1?[
      {label:symbol+" فحص الأثر",key:"clue",desc:"وجدتِ الرمز: "+code,item:"رمز "+code,reward:15},
      {label:"🔐 صندوق الرمز",key:"puzzle",desc:"الصندوق يحتاج إلى الرمز الذي وجدتيه.",puzzle:code,question:"أدخلي الرمز الموجود في الدليل:",success:"صحيح! انفتح الصندوق وظهر المفتاح.",item:keyName,reward:25},
      {label:"🚪 الباب التالي",key:"door",desc:"الباب يقود إلى المنطقة الأخيرة.",need:keyName,go:2}
    ]:[
      {label:"🏆 الدليل الأخير",key:"final",desc:"اكتشفتِ سر "+w[0]+". اكتملت المغامرة!",item:"شارة "+w[0],reward:40,final:true},
      {label:"📜 فحص الجدار",key:"wall",desc:"وجدتِ نقشًا يؤكد القصة.",item:"نقش "+w[0],reward:10}
    ]
  }));
}

function roomsForCurrent(){
  return currentWorld===0?hotelRooms:makeWorldRooms(currentWorld);
}

/* =====================================================
   EXPLORATION ENGINE
===================================================== */

function startExplore(index){
  currentWorld=index;
  roomIndex=0;
  visited=[0];
  $("worldName").textContent=worlds[index][0];
  show("explore");
  drawRoom();
}

function drawRoom(){
  const rooms=roomsForCurrent();
  const room=rooms[roomIndex];
  if(!room) return;

  if($("roomName")) $("roomName").textContent=room.name;
  if($("sceneTitle")) $("sceneTitle").textContent=worlds[currentWorld][0]+" — "+room.name;
  if($("sceneHint")) $("sceneHint").textContent=room.hint;
  if($("sceneArt")) $("sceneArt").textContent=room.art;
  if($("runCoins")) $("runCoins").textContent=coins;

  const scene=$("scene");
  if(scene){
    scene.classList.add("mf-scene");
    scene.style.background=roomBackgrounds[currentWorld%roomBackgrounds.length];
    scene.querySelectorAll(".mf-visual").forEach(x=>x.remove());

    const visual=document.createElement("div");
    visual.className="mf-visual";
    visual.style.cssText="position:absolute;inset:0;z-index:1;pointer-events:none";
    visual.innerHTML=`
      <div class="mf-light"></div>
      <div class="mf-window"></div>
      <div class="mf-door"></div>
      <div class="mf-object picture">🖼️</div>
      <div class="mf-object bed">🛏️</div>
      <div class="mf-object table">🗄️</div>
      <div class="mf-scene-label">${esc(room.name)}</div>
    `;
    scene.insertBefore(visual,scene.firstChild);

    visual.querySelectorAll(".mf-object").forEach(obj=>{
      obj.style.pointerEvents="auto";
      obj.onclick=()=>{
        const spot=room.spots.find(s=>
          s.key==="painting"||s.key==="bed"||s.key==="cabinet"||s.key==="clock"
        ) || room.spots[0];
        if(spot) interact(spot);
      };
    });
  }

  const list=$("hotspots");
  if(list){
    list.innerHTML="";
    room.spots.forEach(spot=>{
      const b=document.createElement("button");
      b.textContent=spot.label;
      b.onclick=()=>interact(spot);
      list.appendChild(b);
    });
  }

  if(!visited.includes(roomIndex)) visited.push(roomIndex);
  feedback("أنتِ الآن في: "+room.name+" — اضغطي على الأشياء لفحصها.");
}

function moveRoom(step){
  const rooms=roomsForCurrent();
  const target=roomIndex+step;

  if(target<0 || target>=rooms.length){
    feedback("لا يوجد ممر آخر في هذا الاتجاه.");
    return;
  }

  if(step>0){
    const previous=rooms[roomIndex];
    const required=previous.spots.find(s=>s.go===target && s.need);
    if(required && !bag.includes(required.need)){
      feedback("الباب مغلق. تحتاجين إلى: "+required.need);
      return;
    }

    if(currentWorld===0 && target===2 && !bag.includes("المفتاح النحاسي")){
      feedback("الغرفة 404 مغلقة. ابحثي عن المفتاح خلف اللوحة.");
      return;
    }
    if(currentWorld===0 && target===5 && !bag.includes("مفتاح القبو")){
      feedback("باب القبو مغلق. افتحي الصندوق في الغرفة 404 أولًا.");
      return;
    }
    if(currentWorld!==0 && target===2 && !bag.includes(worlds[currentWorld][6])){
      feedback("الباب الأخير مغلق. ابحثي عن المفتاح في المنطقة الوسطى.");
      return;
    }
  }

  roomIndex=target;
  drawRoom();
}

function interact(spot){
  const unique="world-"+currentWorld+"-room-"+roomIndex+"-"+spot.key;

  if(spot.need && !bag.includes(spot.need)){
    feedback("مغلق! تحتاجين إلى: "+spot.need);
    return;
  }

  if(spot.go!==undefined){
    if(spot.need && !bag.includes(spot.need)){
      feedback("تحتاجين إلى "+spot.need);
      return;
    }
    roomIndex=spot.go;
    if(!visited.includes(roomIndex)) visited.push(roomIndex);
    drawRoom();
    return;
  }

  if(spot.puzzle){
    const answer=prompt(spot.question);
    if(answer===null) return;
    if(answer.trim()!==spot.puzzle){
      feedback("الرمز غير صحيح. راجعي الأدلة.");
      return;
    }
    feedback(spot.success,true);
  }else{
    feedback(spot.desc,true);
  }

  if(spot.item && !bag.includes(spot.item)){
    bag.push(spot.item);
    save("bag",bag);
  }

  if(reward(unique,spot.reward||10)){
    persist();
  }else{
    feedback("هذا الاكتشاف مسجل بالفعل. ابحثي عن شيء جديد.");
  }

  if(spot.final){
    if(!completedWorlds.includes(currentWorld)){
      completedWorlds.push(currentWorld);
      coins+=50;
      persist();
    }
    feedback("🎉 اكتملت مغامرة "+worlds[currentWorld][0]+"! مكافأة إضافية 50 عملة.",true);
  }
}

function inspectRoom(){
  const room=roomsForCurrent()[roomIndex];
  feedback("تفتيش دقيق: "+room.hint+" الموجود هنا: "+room.spots.map(s=>s.label).join(" — "));
}

/* Navigation buttons */
if($("forward")) $("forward").onclick=()=>moveRoom(1);
if($("left")) $("left").onclick=()=>moveRoom(-1);
if($("right")) $("right").onclick=()=>{
  const room=roomsForCurrent()[roomIndex];
  const found=room.spots.find(s=>s.go!==undefined);
  if(found) interact(found);
  else feedback("لا يوجد باب جانبي مفتوح هنا.");
};
if($("inspect")) $("inspect").onclick=inspectRoom;

if($("mapBtn")) $("mapBtn").onclick=()=>{
  const rooms=roomsForCurrent();
  const content=modal("🗺️ خريطة الاستكشاف",`
    <p>الموقع الحالي: <b>${esc(rooms[roomIndex].name)}</b></p>
    <div id="mfMapList"></div>
  `);
  const list=content.querySelector("#mfMapList");
  rooms.forEach((r,i)=>{
    addButton(list,(visited.includes(i)?"📍 ":"🔒 ")+r.name,()=>{
      if(!visited.includes(i)) return;
      roomIndex=i;
      $("mfModal").remove();
      drawRoom();
    });
  });
};

if($("inventoryBtn")) $("inventoryBtn").onclick=()=>{
  modal("🎒 حقيبة المحقق",`
    <p>الأغراض التي جمعتيها:</p>
    ${bag.length?bag.map(x=>`<div class="mf-clue">🔹 ${esc(x)}</div>`).join(""):"الحقيبة فارغة."}
    <hr><p>عدد الاكتشافات: ${discoveries.length}</p>
  `);
};

if($("exitExplore")) $("exitExplore").onclick=()=>listing("worlds");

/* =====================================================
   CASE INVESTIGATION ENGINE
===================================================== */

function startCase(index){
  const c=casesData[index];
  let collected=[];
  let selected=-1;
  let solved=completedCases.includes(index);

  const content=modal("📁 "+c.ar,`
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
      <div id="caseResult">${solved?"تم حل القضية من قبل. يمكنك مراجعة الأدلة.":"اجمعي دليلين على الأقل ثم اختاري المتهم."}</div>
      <button id="caseAccuse" class="primary">تأكيد الاتهام</button>
    </div>
  `);

  const places=content.querySelector("#casePlaces");
  const clues=content.querySelector("#caseClues");
  const suspects=content.querySelector("#caseSuspects");
  const result=content.querySelector("#caseResult");

  c.places.forEach((p,i)=>{
    addButton(places,"🔍 "+p[0],()=>{
      if(!collected.includes(i)) collected.push(i);
      clues.innerHTML=collected.map(n=>`
        <div class="mf-clue">🔎 ${esc(c.places[n][1])}</div>
      `).join("");
      result.textContent="تم تسجيل الدليل. تابعي التحقيق.";
    });
  });

  c.suspects.forEach((s,i)=>{
    addButton(suspects,"👤 "+s[0],()=>{
      selected=i;
      result.innerHTML=`<b>${esc(s[0])}</b><p>${esc(s[1])}</p><p class="mf-muted">تم تسجيل إفادة المشتبه به.</p>`;
    });
  });

  content.querySelector("#caseAccuse").onclick=()=>{
    if(collected.length<2){
      result.textContent="اجمعي دليلين على الأقل قبل الاتهام.";
      return;
    }
    if(selected<0){
      result.textContent="اختاري مشتبهًا به أولًا.";
      return;
    }
    if(selected===c.culprit){
      result.innerHTML="🎉 <b>اتهام صحيح!</b><p>"+esc(c.solution)+"</p>";
      if(!completedCases.includes(index)){
        completedCases.push(index);
        coins+=50;
        reward("case-"+index,0);
        persist();
      }
    }else{
      result.textContent="الاتهام غير صحيح. راجعي الأدلة وأقوال المشتبه فيهم.";
    }
  };
}

/* =====================================================
   LISTING / UNLOCKS
===================================================== */

const friendsData=[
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

function listing(type){
   show("listing");
  const arr=type==="cases"?casesData:type==="worlds"?worlds:friendsData;
  const titles={
    cases:"القضايا البوليسية",
    worlds:"عوالم الرعب والمغامرة",
    friends:"تحديات الأصدقاء"
  };

  if($("listTitle")) $("listTitle").textContent=titles[type];
  if($("listDesc")) $("listDesc").textContent="ابدئي اللعب واجمعي العملات لفتح المزيد من الملفات.";
  if(!$("cards")) return;

  $("cards").innerHTML="";
  arr.forEach((item,index)=>{
    const isCase=type==="cases";
    const name=isCase?item.ar:item[0];
    const desc=isCase?item.descAr:item[2];
    const emoji=isCase?"📁":item[1];
    const open=unlocked[type].includes(index);
    const price=30+index*5;

    const card=document.createElement("article");
    card.className="card"+(open?"":" locked");
    card.innerHTML=`
      <span class="emoji">${emoji}</span>
      <b>${esc(name)}</b>
      <small>${esc(desc)}</small>
      <button>${open?"ابدأ اللعب ←":"🔒 افتح بـ "+price+" 🪙"}</button>
      ${type==="cases"&&completedCases.includes(index)?"<small>✅ تم حل القضية</small>":""}
      ${type==="worlds"&&completedWorlds.includes(index)?"<small>🏆 اكتمل العالم</small>":""}
    `;

    card.querySelector("button").onclick=()=>{
      if(!open){
        if(coins<price){
          alert("تحتاجين "+(price-coins)+" عملة إضافية.");
          return;
        }
        coins-=price;
        unlocked[type].push(index);
        persist();
        listing(type);
        return;
      }
      if(type==="cases") startCase(index);
      if(type==="worlds") startExplore(index);
      if(type==="friends") startFriend(index);
    };
    $("cards").appendChild(card);
  });
}

/* =====================================================
   FRIENDS — GAME CONTENT
===================================================== */

const banks={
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
"مين يحب تجربة أشياء جديدة؟",
"مين يكتشف المفاجآت أولًا؟"
],
choice:[
"تعيش في قلعة قديمة أم على جزيرة غامضة؟",
"تسافر للماضي أم إلى المستقبل؟",
"تكتشف مدينة مخفية أم مكتبة سرية؟",
"تعيش يومًا بلا هاتف أم بلا تلفاز؟",
"تختار البحر أم الجبل؟",
"تفضل المغامرة أم حل الألغاز؟",
"تكتشف كوكبًا جديدًا أم جزيرة مجهولة؟"
],
words:["مكتبة","منارة","مظلة","طائرة","مرآة","مفتاح","حديقة","قمر","متحف","سفينة","نافذة","ساعة","جزيرة","كاميرا","مصباح","بوصلة","قلعة","منجم"],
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
   FRIENDS GAME ENGINE
===================================================== */

function startFriend(index){
  const game=friendsData[index];
  let players=[];
  let round=0;
  let currentPlayer=0;
  let votes={};
  let secretWord="";
  let imposter=-1;
  let secretAgent=-1;
  let memorySequence=[];
  let memoryTimer=null;
  let currentPrompt=null;

  const content=modal("🎃 "+game[0],`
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
      <h3 id="friendTurn">ابدؤوا بإضافة الأسماء</h3>
      <div id="friendQuestion">أضيفوا لاعبين اثنين على الأقل.</div>
      <div id="friendActions"></div>
    </div>
    <button id="nextFriend" class="primary">ابدأ / الجولة التالية</button>
  `);

  const playerList=content.querySelector("#friendPlayers");
  const turn=content.querySelector("#friendTurn");
  const question=content.querySelector("#friendQuestion");
  const actions=content.querySelector("#friendActions");
  const add=content.querySelector("#addFriend");
  const input=content.querySelector("#friendName");
  const next=content.querySelector("#nextFriend");

  function refreshPlayers(){
    playerList.innerHTML=players.map((p,i)=>`
      <div class="mf-clue">${i+1}. ${esc(p)}
        <button data-remove="${i}">حذف</button>
      </div>
    `).join("");
    playerList.querySelectorAll("[data-remove]").forEach(b=>{
      b.onclick=()=>{
        players.splice(Number(b.dataset.remove),1);
        refreshPlayers();
      };
    });
  }

  add.onclick=()=>{
    const name=input.value.trim();
    if(!name) return;
    if(players.includes(name)){
      alert("هذا الاسم مضاف بالفعل.");
      return;
    }
    players.push(name);
    input.value="";
    refreshPlayers();
  };

  function needPlayers(n=2){
    if(players.length<n){
      question.textContent="أضيفوا "+n+" لاعبين على الأقل.";
      return false;
    }
    return true;
  }

  function showVote(options,onFinish){
    actions.innerHTML="<p>اختاروا إجابتكم:</p>";
    const chosen={};
    let voter=0;
    function renderVoter(){
      if(voter>=players.length){
        const counts={};
        Object.values(chosen).forEach(x=>counts[x]=(counts[x]||0)+1);
        const sorted=Object.entries(counts).sort((a,b)=>b[1]-a[1]);
        const winner=sorted[0]?.[0];
        question.textContent="انتهى التصويت! الاختيار الأكثر: "+winner;
        actions.innerHTML="";
        onFinish?.(winner,chosen);
        return;
      }
      question.textContent="دور "+players[voter]+" للتصويت. مرروا الجهاز.";
      options.forEach(option=>{
        addButton(actions,option,()=>{
          chosen[players[voter]]=option;
          voter++;
          renderVoter();
        });
      });
    }
    renderVoter();
  }

  function nextRound(){
    if(!needPlayers(index===0||index===7?3:2)) return;
    round++;
    actions.innerHTML="";
    currentPlayer=(round-1)%players.length;
    turn.textContent="الجولة "+round;

    if(index===0){
      secretWord=random(banks.words);
      imposter=Math.floor(Math.random()*players.length);
      let revealIndex=0;

      question.textContent="لعبة الإمبوستر: مرروا الجهاز لكل لاعب بالترتيب، ولا يشاهد الدور إلا صاحبه.";
      function revealNext(){
        if(revealIndex>=players.length){
          question.textContent="انتهى توزيع الأدوار. ابدأوا وصف الكلمة دون قولها، ثم صوّتوا.";
          actions.innerHTML="";
          addButton(actions,"🗳️ ابدأ التصويت",()=>{
            showVote(players,(winner)=>{
              const impostName=players[imposter];
              question.textContent=winner===impostName
                ?"🎉 اكتشفتم الإمبوستر: "+impostName+"! الكلمة كانت: "+secretWord
                :"لم تكتشفوا الإمبوستر. كان: "+impostName+" والكلمة: "+secretWord;
            });
          });
          return;
        }
        const player=players[revealIndex];
        question.textContent="مرروا الجهاز إلى "+player+" وحده.";
        actions.innerHTML="";
        addButton(actions,"اكشف دوري",()=>{
          question.textContent=revealIndex===imposter
            ?"🕵️ أنت الإمبوستر! حاول اكتشاف الكلمة."
            :"الكلمة السرية: "+secretWord;
          actions.innerHTML="";
          addButton(actions,"إخفاء الدور واللاعب التالي",()=>{
            revealIndex++;
            revealNext();
          });
        });
      }
      revealNext();
      return;
    }

    if(index===1){
      const player=players[currentPlayer];
      const type=Math.random()<.5?"حقيقة":"تحدي";
      currentPrompt=type==="حقيقة"?random(banks.truth):random(banks.dare);
      question.textContent="دور "+player+" — اختاروا بطاقة.";
      addButton(actions,"حقيقة",()=>{
        currentPrompt=random(banks.truth);
        question.textContent="حقيقة لـ "+player+": "+currentPrompt;
      });
      addButton(actions,"تحدي",()=>{
        currentPrompt=random(banks.dare);
        question.textContent="تحدي لـ "+player+": "+currentPrompt;
      });
      return;
    }

    if(index===2){
      question.textContent=random(banks.most);
      showVote(players,(winner,ballots)=>{
        question.textContent="السؤال: "+question.textContent+" — الفائز بالتصويت: "+winner;
      });
      return;
    }

    if(index===3){
      question.textContent=random(banks.choice);
      addButton(actions,"اختيار أول",()=>question.textContent+=" — تم اختيار الأول.");
      addButton(actions,"اختيار ثانٍ",()=>question.textContent+=" — تم اختيار الثاني.");
      return;
    }

    if(index===4){
      const word=random(banks.words);
      question.textContent="الكلمة: "+word+" — اشرحها دون ذكرها!";
      addButton(actions,"كلمة جديدة",()=>nextRound());
      return;
    }

    if(index===5){
      const scenario=random(banks.court);
      question.textContent="⚖️ القضية: "+scenario;
      addButton(actions,"أؤيد",()=>question.textContent="تم تسجيل صوت التأييد. ناقشوا الأسباب.");
      addButton(actions,"أعارض",()=>question.textContent="تم تسجيل صوت المعارضة. ناقشوا الأسباب.");
      addButton(actions,"تصويت المحكمة",()=>showVote(["أؤيد","أعارض"],(winner)=>question.textContent="حكم المحكمة: "+winner));
      return;
    }

    if(index===6){
      const forbidden=Math.random()<.5?"الأحمر":"الأزرق";
      question.textContent="🔴 الزر الممنوع! اختاروا لونًا، لكن أحد اللونين ممنوع. اضغطوا لكشف النتيجة.";
      addButton(actions,"الباب الأحمر",()=>question.textContent=forbidden==="الأحمر"?"تم اختيار الزر الممنوع! خسرت الجولة.":"نجوتم! الاختيار صحيح.");
      addButton(actions,"الباب الأزرق",()=>question.textContent=forbidden==="الأزرق"?"تم اختيار الزر الممنوع! خسرت الجولة.":"نجوتم! الاختيار صحيح.");
      return;
    }

    if(index===7){
      secretAgent=Math.floor(Math.random()*players.length);
      let i=0;
      function revealAgent(){
        if(i>=players.length){
          question.textContent="تم توزيع الأدوار. اسألوا بعضكم أسئلة لاكتشاف العميل.";
          actions.innerHTML="";
          addButton(actions,"ابدأ التصويت",()=>showVote(players,(winner)=>{
            question.textContent=winner===players[secretAgent]
              ?"🎉 اكتشفتم العميل السري!"
              :"لم تكتشفوا العميل. كان: "+players[secretAgent];
          }));
          return;
        }
        const name=players[i];
        question.textContent="مرروا الجهاز إلى "+name+" وحده.";
        actions.innerHTML="";
        addButton(actions,"اكشف المهمة",()=>{
          question.textContent=i===secretAgent
            ?"أنت العميل السري. مهمتك: اجمع معلومات دون أن تُكتشف."
            :"أنت لاعب عادي. اكتشف العميل السري.";
          actions.innerHTML="";
          addButton(actions,"إخفاء الدور",()=>{i++;revealAgent();});
        });
      }
      revealAgent();
      return;
    }

    if(index===8){
      memorySequence=Array.from({length:5},()=>random(["⭐","🔑","🌙","🎃","🗝️","🕯️","👁️"]));
      question.textContent="احفظوا الترتيب لمدة 5 ثوانٍ: "+memorySequence.join(" ");
      actions.innerHTML="";
      let count=5;
      const interval=setInterval(()=>{
        if(!$("mfModal")){clearInterval(interval);return;}
        count--;
        if(count<=0){
          clearInterval(interval);
          question.textContent="اكتبوا الرموز بالترتيب الذي تتذكرونه.";
          actions.innerHTML=`
            <input id="memoryAnswer" placeholder="اكتبي الرموز بالترتيب">
          `;
          addButton(actions,"تحقق",()=>{
            const answer=content.querySelector("#memoryAnswer").value.replace(/\s/g,"");
            const expected=memorySequence.join("");
            question.textContent=answer===expected
              ?"🎉 ممتاز! الترتيب صحيح."
              :"الترتيب الصحيح كان: "+expected;
          });
        }else{
          question.textContent="احفظوا الرموز... "+count;
        }
      },1000);
      return;
    }

    if(index===9){
      const item=random(banks.pictures);
      let stage=0;
      const clues=["التلميح الأول: "+item[0],"التلميح الثاني: فكروا في شيء تستخدمونه كثيرًا.","التلميح الأخير: الإجابة شيء مألوف."];
      question.textContent="الصورة الغامضة مخفية. اكشفوا التلميحات بالتدريج.";
      addButton(actions,"كشف تلميح",()=>{
        question.textContent=clues[Math.min(stage,2)];
        stage++;
        if(stage>2){
          actions.innerHTML="";
          const answer=document.createElement("input");
          answer.placeholder="اكتبوا تخمينكم";
          actions.appendChild(answer);
          addButton(actions,"تحقق",()=>{
            question.textContent=answer.value.trim()===item[1]
              ?"🎉 إجابة صحيحة: "+item[1]
              :"حاولوا مرة أخرى. تلميح: "+item[0];
          });
        }
      });
      return;
    }
  }

  next.onclick=nextRound;
}

/* =====================================================
   HOME / PROFILE / SHOP
===================================================== */

function enterGame(){
  const input=$("playerName");
  const name=input?.value.trim();
  if(!name){
    if(input){
      input.focus();
      input.placeholder="اكتبي اسم المحققة أولًا";
    }
    return;
  }
  profile={name,gender:selectedGender};
  save("profile",profile);
  if($("playerLabel")) $("playerLabel").textContent=name;
  show("hub");
}

document.querySelectorAll(".avatar").forEach(button=>{
  button.onclick=()=>{
    selectedGender=button.dataset.gender||"girl";
    document.querySelectorAll(".avatar").forEach(item=>{
      item.classList.toggle("selected",item===button);
    });
  };
});

if($("enter")) $("enter").onclick=enterGame;

if(profile){
  selectedGender=profile.gender||"girl";
  if($("playerName")) $("playerName").value=profile.name||"";
  if($("playerLabel")) $("playerLabel").textContent=profile.name||"";
  document.querySelectorAll(".avatar").forEach(item=>{
    item.classList.toggle("selected",item.dataset.gender===selectedGender);
  });
  show("hub");
}else{
  show("welcome");
}

if($("profileBtn")) $("profileBtn").onclick=()=>{
  const content=modal("🕵️ ملف المحقق",`
    <div class="mf-panel">
      <p>الاسم: <b>${esc(profile?.name||"المحقق")}</b></p>
      <p>الشخصية: ${profile?.gender==="boy"?"المحقق":"المحققة"}</p>
      <p>العملات: 🪙 ${coins}</p>
      <p>الاكتشافات: ${discoveries.length}</p>
      <p>القضايا المحلولة: ${completedCases.length}/8</p>
      <p>العوالم المكتملة: ${completedWorlds.length}/30</p>
    </div>
    <input id="newProfileName" placeholder="اسم جديد">
    <button id="saveProfileName" class="primary">حفظ الاسم</button>
  `);
  content.querySelector("#saveProfileName").onclick=()=>{
    const name=content.querySelector("#newProfileName").value.trim();
    if(!name) return;
    profile.name=name;
    save("profile",profile);
    if($("playerLabel")) $("playerLabel").textContent=name;
    $("mfModal").remove();
  };
};

if($("shopBtn")) $("shopBtn").onclick=()=>{
  if($("shopCoins")) $("shopCoins").textContent=coins;
  show("shop");
};

document.querySelectorAll(".section-card").forEach(button=>{
  button.onclick=()=>{
    const type=button.dataset.section;
    if(type==="friends"){
      show("party");
      renderFriends();
    }else{
      listing(type);
    }
  };
});

document.querySelectorAll("[data-back]").forEach(button=>{
  button.onclick=()=>show("hub");
});

/* =====================================================
   FRIENDS LIST
===================================================== */

function renderFriends(){
  if(!$("partyCards")) return;
  $("partyCards").innerHTML="";
  friendsData.forEach((game,index)=>{
    const open=unlocked.friends.includes(index);
    const price=30+index*5;
    const card=document.createElement("article");
    card.className="card"+(open?"":" locked");
    card.innerHTML=`
      <span class="emoji">${game[1]}</span>
      <b>${esc(game[0])}</b>
      <small>${esc(game[2])}</small>
      <button>${open?"ابدأ التحدي":"🔒 افتح بـ "+price+" 🪙"}</button>
    `;
    card.querySelector("button").onclick=()=>{
      if(!open){
        if(coins<price) return alert("كوينز غير كافية.");
        coins-=price;
        unlocked.friends.push(index);
        persist();
        renderFriends();
      }else{
        startFriend(index);
      }
    };
    $("partyCards").appendChild(card);
  });
}

/* =====================================================
   LANGUAGE SWITCH
===================================================== */

if($("lang")) $("lang").onclick=()=>{
  lang=lang==="ar"?"en":"ar";
  $("lang").textContent=lang==="ar"?"EN":"AR";
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  alert(lang==="en"
    ?"English mode selected. Some story content remains in Arabic."
    :"تم الرجوع للعربية.");
};

/* =====================================================
   STARTUP
===================================================== */

persist();

if($("coins")) $("coins").textContent=coins;
if($("coins2")) $("coins2").textContent=coins;

console.log("MYSTERY FILES game engine loaded.");

})();
