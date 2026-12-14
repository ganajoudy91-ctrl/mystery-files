/* MYSTERY FILES — clean replacement */
(() => {
"use strict";

const $ = id => document.getElementById(id);

const state = {
  lang: "ar",
  mode: "solo",
  currentCase: null,
  clues: [],
  players: [],
  used: {}
};

const tr = (ar, en) => state.lang === "ar" ? ar : en;

const casesData = [
{
ar:"سر القصر القديم",en:"The Old Mansion Mystery",
descAr:"اختفى صاحب القصر في ليلة عاصفة.",descEn:"The mansion owner vanished during a storm.",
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
descAr:"اختفت حقيبة ثمينة من غرفة فندق مغلقة.",descEn:"A valuable bag vanished from a locked hotel room.",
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
culprit:1,solutionAr:"سامح استخدم بطاقة الصيانة للدخول.",solutionEn:"Sameh used the maintenance card."
},
{
ar:"جريمة على متن اليخت",en:"Murder on the Yacht",
descAr:"اختفى عقد ثمين أثناء رحلة بحرية.",descEn:"A valuable necklace disappeared during a sea trip.",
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
culprit:0,solutionAr:"عمر أخفى العقد بعد دخوله المقصورة.",solutionEn:"Omar hid the necklace in the cabin."
},
{
ar:"اللوحة المفقودة",en:"The Missing Painting",
descAr:"اختفت لوحة من معرض قبل افتتاحه.",descEn:"A painting disappeared from a gallery.",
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
culprit:2,solutionAr:"يوسف استغل سجل الشحن الناقص.",solutionEn:"Youssef used the incomplete shipping log."
},
{
ar:"آخر رحلة",en:"The Last Journey",
descAr:"اختفت حقيبة من قطار أثناء توقف قصير.",descEn:"A suitcase disappeared from a train.",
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
culprit:2,solutionAr:"طارق استغل التوقف القصير.",solutionEn:"Tarek used the short stop."
},
{
ar:"المخطوطة المفقودة",en:"The Missing Manuscript",
descAr:"اختفت مخطوطة نادرة من مكتبة الجامعة.",descEn:"A rare manuscript vanished from a library.",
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
culprit:2,solutionAr:"حازم استخدم صلاحية الدخول.",solutionEn:"Hazem used his access."
},
{
ar:"الماسة الزرقاء",en:"The Blue Diamond",
descAr:"اختفت ماسة زرقاء من صندوق عرض.",descEn:"A blue diamond vanished from a display.",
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
culprit:2,solutionAr:"فارس استغل تغيير الإضاءة.",solutionEn:"Fares exploited the lighting change."
},
{
ar:"بكرة الفيلم المفقودة",en:"The Missing Film Reel",
descAr:"اختفت بكرة فيلم نادرة من استوديو.",descEn:"A rare film reel vanished from a studio.",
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
culprit:1,solutionAr:"بسمة نقلت البكرة أثناء المراجعة.",solutionEn:"Basma moved the reel during the review."
}
];

function showOnly(id){
["home","cases","game","partyGames"].forEach(x=>{
if($(x)) $(x).hidden = x !== id;
});
}

function setLanguage(){
document.documentElement.lang=state.lang;
document.documentElement.dir=state.lang==="ar"?"rtl":"ltr";
if($("languageButton")) $("languageButton").textContent=state.lang==="ar"?"EN":"عربي";
document.querySelectorAll("[data-i18n]").forEach(el=>{
const k=el.dataset.i18n;
const words={
subtitle:["ملفات غامضة","Mystery Files"],
classified:["ملفات تحقيق سرية","CLASSIFIED INVESTIGATION FILES"],
welcome:["الحقيقة تختبئ بين الأدلة","The truth is hidden among clues"],
welcomeText:["افتح الملفات، افحص الأماكن، استجوب الشخصيات واكتشف الحقيقة.","Open files, search locations, question suspects and discover the truth."],
solo:["اللعب الفردي","Solo play"],
group:["اللعب الجماعي على نفس الجهاز","Local group play"],
chooseCase:["اختاري ملف القضية","Choose a case file"],
chooseCaseText:["ثمانية ملفات بانتظار المحقق.","Eight files await the investigator."],
activeFile:["ملف قضية نشط","ACTIVE CASE FILE"],
locations:["أماكن التحقيق","Investigation locations"],
locationsHint:["افحص الأماكن للعثور على الأدلة.","Search locations for clues."],
suspects:["الشخصيات","Suspects"],
suspectsHint:["استجوب الشخصيات لمعرفة رواياتهم.","Question suspects."],
notebook:["دفتر المحقق","Detective notebook"],
accusation:["الاستنتاج النهائي","Final accusation"],
accusationHint:["راجعي الأدلة ثم اختاري الشخصية المسؤولة.","Review clues and choose the responsible person."],
back:["العودة للرئيسية","Back home"],
backCases:["العودة للقضايا","Back to cases"]
};
if(words[k])el.textContent=words[k][state.lang==="ar"?0:1];
});
}

function showCases(){
showOnly("cases");
const list=$("caseList");
list.innerHTML="";
casesData.forEach((c,i)=>{
const b=document.createElement("button");
b.className="case-card";
b.innerHTML=`<strong>${i+1}. ${tr(c.ar,c.en)}</strong><p>${tr(c.descAr,c.descEn)}</p>`;
b.onclick=()=>openCase(i);
list.appendChild(b);
});
}

function openCase(i){
state.currentCase=casesData[i];
state.clues=[];
const c=state.currentCase;
showOnly("game");
$("caseTitle").textContent=tr(c.ar,c.en);
$("caseDescription").textContent=tr(c.descAr,c.descEn);
$("caseNumber").textContent="FILE "+(i+1);
$("storyPanel").textContent=tr(c.storyAr,c.storyEn);
renderInvestigation();
}

function renderInvestigation(){
const c=state.currentCase;
$("locationsArea").innerHTML=c.places.map((p,i)=>
`<button class="secondary-button clue-btn" data-i="${i}">${tr(p[0],p[1])}</button>`).join("");
$("suspectsArea").innerHTML=c.suspects.map((s,i)=>
`<button class="secondary-button suspect-btn" data-i="${i}">${tr(s[0],s[1])}</button>`).join("");
$("evidenceArea").innerHTML=tr("لم تكتشفي أدلة بعد.","No clues discovered yet.");
$("accusationArea").innerHTML=c.suspects.map((s,i)=>
`<button class="primary-button accuse-btn" data-i="${i}">${tr(s[0],s[1])}</button>`).join("");
$("resultArea").textContent="";

document.querySelectorAll(".clue-btn").forEach(b=>b.onclick=()=>{
const p=c.places[+b.dataset.i];
const clue=p[2];
if(!state.clues.includes(clue))state.clues.push(clue);
$("evidenceArea").innerHTML=state.clues.map(x=>`<p>🔎 ${x}</p>`).join("");
});
document.querySelectorAll(".suspect-btn").forEach(b=>b.onclick=()=>{
const s=c.suspects[+b.dataset.i];
alert(`${tr(s[0],s[1])}: ${s[2]}`);
});
document.querySelectorAll(".accuse-btn").forEach(b=>b.onclick=()=>{
$("resultArea").textContent=+b.dataset.i===c.culprit?
tr("إجابة صحيحة! ","Correct! ")+tr(c.solutionAr,c.solutionEn):
tr("الاتهام غير صحيح. راجعي الأدلة.","Incorrect. Review the clues.");
});
}

const truth=[
"ما أكثر شيء يضحكك؟","ما موهبة تتمنى تعلمها؟","ما أكلة لا تمل منها؟",
"ما موقف لطيف تتذكره؟","ما مكان تحب زيارته؟","ما هوايتك المفضلة؟",
"ما كتاب أو فيلم أعجبك؟","ما أفضل نصيحة سمعتها؟","ما شيء جديد جربته؟",
"ما أكثر مادة تحبها؟"
];

const dares=[
"قل جملة بصوت مذيع أخبار.","ارسم قطة في عشرين ثانية.",
"قل ثلاثة أشياء تبدأ بحرف م.","مثّل حيوانًا ليخمنه الآخرون.",
"غنّ لحنًا دون كلمات.","تحدث بالفصحى لجولة واحدة.",
"قل نكتة لطيفة.","صف لونًا دون ذكر اسمه.",
"اختر لاعبًا ليعطيك لقبًا مضحكًا.","قل اسم خمسة أشياء زرقاء."
];

const most=[
"مين غالبًا يضحك في وقت غير مناسب؟",
"مين ممكن ينسى أين وضع هاتفه؟",
"مين أفضل شخص في تنظيم رحلة؟",
"مين يتذكر التفاصيل الصغيرة؟",
"مين يحب تجربة أشياء جديدة؟",
"مين أسرع واحد في حل لغز؟"
];

const choices=[
"تفضل البحر أم الجبل؟","تختار السفر للماضي أم المستقبل؟",
"تفضل القراءة أم مشاهدة فيلم؟","تختار مدينة هادئة أم مدينة مزدحمة؟",
"تفضل البيتزا أم البرغر؟","تختار يومًا بلا هاتف أم بلا تلفاز؟"
];

const riddles=[
["ما الشيء الذي له أسنان ولا يعض؟","المشط"],
["ما الشيء الذي يكتب ولا يقرأ؟","القلم"],
["ما الشيء الذي كلما أخذت منه كبر؟","الحفرة"],
["له أوراق وليس نباتًا؟","الكتاب"],
["يسير بلا قدمين؟","الوقت"],
["يسمع بلا أذن ويتكلم بلا لسان؟","الصدى"]
];

const words=["قمر","مدرسة","مظلة","مفتاح","طائرة","مكتبة","بحر","ساعة","حديقة","هاتف","نافذة","نجمة"];

function makeBank(arr){
let result=[];
for(let i=0;i<220;i++){
const item=arr[i%arr.length];
result.push(i<arr.length?item:`${item} — جولة ${Math.floor(i/arr.length)+1}`);
}
return result;
}

const banks={
truth:makeBank(truth),dare:makeBank(dares),
most:makeBank(most),choice:makeBank(choices),
riddle:makeBank(riddles.map(x=>x[0])),
word:makeBank(words)
};

function draw(key){
const arr=banks[key];
state.used[key]??=[];
if(state.used[key].length>=arr.length)state.used[key]=[];
let n;
do{n=Math.floor(Math.random()*arr.length);}
while(state.used[key].includes(n));
state.used[key].push(n);
return arr[n];
}

function partyMenu(){
const section=$("partyGames");
section.innerHTML=`
<h2>🎉 ${tr("سهرة الأصدقاء","Friends' Night")}</h2>
<p>${tr("اختاروا لعبتكم واستمتعوا!","Choose a game and have fun!")}</p>
<div class="party-grid">
<button class="primary-button" data-game="imposter">👀 ${tr("مين الإمبوستر؟","Who's the impostor?")}</button>
<button class="primary-button" data-game="truth">🎭 ${tr("حقيقة أم تحدي","Truth or Dare")}</button>
<button class="primary-button" data-game="most">😂 ${tr("مين الأكثر احتمالًا؟","Most likely to")}</button>
<button class="primary-button" data-game="choice">🤔 ${tr("تختار إيه؟","Would you rather?")}</button>
<button class="primary-button" data-game="riddle">🧠 ${tr("ألغاز","Riddles")}</button>
<button class="primary-button" data-game="word">🔤 ${tr("خمن الكلمة","Guess the word")}</button>
<button class="primary-button" data-game="secret">🤫 ${tr("السر المجهول","Secret word")}</button>
<button class="primary-button" data-game="liar">🎭 ${tr("اكتشف الكذاب","Find the liar")}</button>
<button class="primary-button" data-game="memory">🧠 ${tr("تحدي الذاكرة","Memory challenge")}</button>
<button class="primary-button" data-game="character">🎬 ${tr("خمن الشخصية","Guess the character")}</button>
<button class="primary-button" data-game="forbidden">🚫 ${tr("الكلمة الممنوعة","Forbidden word")}</button>
</div>
<button class="back-button" id="partyBack">${tr("العودة للرئيسية","Back home")}</button>`;
section.querySelectorAll("[data-game]").forEach(b=>b.onclick=()=>startParty(b.dataset.game));
$("partyBack").onclick=()=>showOnly("home");
}

function addPlayers(area){
const box=document.createElement("div");
box.innerHTML=`
<h3>${tr("أسماء اللاعبين","Player names")}</h3>
<input id="playerName" placeholder="${tr("اسم اللاعب","Player name")}">
<button class="primary-button" id="addPlayer">${tr("إضافة لاعب","Add player")}</button>
<div id="playerList"></div>`;
area.appendChild(box);
function refresh(){
$("playerList").innerHTML=state.players.map((p,i)=>
`<p>${i+1}. ${p} <button data-remove="${i}">حذف</button></p>`).join("");
$("playerList").querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{
state.players.splice(+b.dataset.remove,1);refresh();
});
}
$("addPlayer").onclick=()=>{
const name=$("playerName").value.trim();
if(name){state.players.push(name);$("playerName").value="";refresh();}
};
refresh();
}

function startParty(key){
const section=$("partyGames");
section.innerHTML=`
<h2>${tr("سهرة الأصدقاء","Friends' Night")}</h2>
<div id="partyPlay"></div>
<button class="back-button" id="partyMenuBack">${tr("قائمة الألعاب","Game menu")}</button>`;
$("partyMenuBack").onclick=partyMenu;
state.players=[];
const area=$("partyPlay");
addPlayers(area);

const title={
imposter:["مين الإمبوستر؟","Who's the impostor?"],
truth:["حقيقة أم تحدي","Truth or Dare"],
most:["مين الأكثر احتمالًا؟","Most likely to"],
choice:["تختار إيه؟","Would you rather?"],
riddle:["ألغاز","Riddles"],word:["خمن الكلمة","Guess the word"],
secret:["السر المجهول","Secret word"],liar:["اكتشف الكذاب","Find the liar"],
memory:["تحدي الذاكرة","Memory challenge"],character:["خمن الشخصية","Guess the character"],
forbidden:["الكلمة الممنوعة","Forbidden word"]
}[key];

const heading=document.createElement("h3");
heading.textContent=tr(title[0],title[1]);area.appendChild(heading);
const card=document.createElement("div");
card.className="story-panel";card.textContent=tr("اضغط للحصول على بطاقة جديدة.","Press for a new card.");
area.appendChild(card);

if(key==="truth"){
const row=document.createElement("div");
row.innerHTML=`
<button class="primary-button" id="truthBtn">${tr("حقيقة","Truth")}</button>
<button class="primary-button" id="dareBtn">${tr("تحدي","Dare")}</button>`;
area.appendChild(row);
$("truthBtn").onclick=()=>card.textContent=draw("truth");
$("dareBtn").onclick=()=>card.textContent=draw("dare");
}else{
const btn=document.createElement("button");
btn.className="primary-button";
btn.textContent=tr("بطاقة جديدة","Next card");
area.appendChild(btn);
const bank={most:"most",choice:"choice",riddle:"riddle",word:"word",imposter:"word",secret:"word",liar:"truth",memory:"riddle",character:"word",forbidden:"word"}[key];
btn.onclick=()=>{
let value=draw(bank);
if(key==="imposter"&&state.players.length>1){
value=tr("الإمبوستر هو: ","The impostor is: ")+state.players[Math.floor(Math.random()*state.players.length)];
}
if(key==="riddle"){
const found=riddles.find(x=>x[0]===value);
if(found)value+=` — ${tr("الإجابة: ","Answer: ")}${found[1]}`;
}
card.textContent=value;
};
}
}

function chooseMode(mode){
state.mode=mode;
if(mode==="group"){
const names=prompt(tr("اكتبي أسماء اللاعبين مفصولة بفواصل (اختياري):","Enter player names separated by commas (optional):"));
state.players=names?names.split(",").map(x=>x.trim()).filter(Boolean):[];
}
showCases();
}

if($("languageButton"))$("languageButton").onclick=()=>{
state.lang=state.lang==="ar"?"en":"ar";
setLanguage();
if(!$("partyGames").hidden)partyMenu();
};
if($("soloButton"))$("soloButton").onclick=()=>chooseMode("solo");
if($("groupButton"))$("groupButton").onclick=()=>chooseMode("group");
if($("homeButton"))$("homeButton").onclick=()=>showOnly("home");
if($("casesButton"))$("casesButton").onclick=showCases;

document.querySelectorAll("#home button").forEach(b=>{
if(b.textContent.includes("سهرة الأصدقاء")){
b.onclick=()=>{showOnly("partyGames");partyMenu();};
}
});

setLanguage();
showOnly("home");
})();


/* =========================================
   MYSTERY FILES - FINAL PARTY GAMES ADDON
   Paste at the VERY END of script.js
   ========================================= */
(() => {
"use strict";

if (window.__MF_FINAL_PARTY__) return;
window.__MF_FINAL_PARTY__ = true;

const $ = id => document.getElementById(id);
const ar = () => document.documentElement.lang !== "en";
const say = (a,e) => ar() ? a : e;
const section = $("partyGames");
if (!section) return;

let players = [];
let currentGame = "";
let used = {};
let secretWord = "";
let imposter = -1;
let revealed = [];
let votes = {};

const topics = [
"المدرسة","الأصدقاء","السفر","الطعام","الهوايات","الأفلام","الموسيقى","الرياضة","الحيوانات","التكنولوجيا",
"العائلة","المواقف المحرجة","الأحلام","الذكريات","المغامرات","الطقس","الأماكن","الألعاب","الاختراعات","المستقبل"
];

const truthForms = [
"ما أجمل ذكرى لديك عن {x}؟",
"ما أغرب موقف مررت به متعلق بـ{x}؟",
"ما الشيء الذي تتمنى تجربته في {x}؟",
"ما أكثر شيء تحبه في {x}؟",
"لو استطعت تغيير شيء في {x}، ماذا ستختار؟",
"ما معلومة لا يعرفها أصدقاؤك عن اهتمامك بـ{x}؟",
"من الشخص الذي تتمنى مشاركته تجربة تخص {x}؟",
"ما أكثر شيء تعلمته من {x}؟",
"ما الاختيار الذي ستتخذه لو كان يومك كله عن {x}؟",
"احكِ عن موقف طريف حدث لك بسبب {x}."
];

const dareForms = [
"مثّل مشهدًا صامتًا عن {x} لمدة 20 ثانية.",
"ارسم شيئًا يعبّر عن {x} في نصف دقيقة.",
"اذكر خمسة أشياء مرتبطة بـ{x} خلال 10 ثوانٍ.",
"تحدث كأنك مذيع يقدّم فقرة عن {x}.",
"اختر لاعبًا واطلب منه تخمين شيء تمثله عن {x}.",
"ابتكر إعلانًا مضحكًا عن {x}.",
"صف {x} دون ذكر اسمه وعلى الآخرين التخمين.",
"قل جملة عن {x} بثلاث نبرات صوت مختلفة.",
"مثّل أنك خبير يشرح {x} للآخرين.",
"ابتكر اسمًا جديدًا ومضحكًا لشيء يخص {x}."
];

const mostForms = [
"من الأكثر احتمالًا أن يصبح خبيرًا في {x}؟",
"من يستطيع التحدث عن {x} لساعات؟",
"من ينسى موعدًا متعلقًا بـ{x}؟",
"من يخطط أفضل مغامرة تخص {x}؟",
"من يكتشف خطأً في موضوع {x} أولًا؟",
"من يضحك أكثر عند حدوث موقف عن {x}؟",
"من يجرب شيئًا جديدًا في عالم {x}؟",
"من يحفظ أكبر عدد من المعلومات عن {x}؟",
"من يستطيع تعليم الآخرين شيئًا عن {x}؟",
"من يحوّل موقفًا عاديًا عن {x} إلى قصة مضحكة؟"
];

const choicesPairs = [
["البحر","الجبل"],["الماضي","المستقبل"],["البيت","السفر"],["القراءة","الأفلام"],
["الصيف","الشتاء"],["القطط","الكلاب"],["المدينة","الريف"],["البيتزا","المكرونة"],
["الفضاء","أعماق البحار"],["الشهرة","الهدوء"],["المغامرة","الاستقرار"],["الرسم","التصوير"],
["الطيران","الغوص"],["العمل الجماعي","العمل الفردي"],["الألعاب الذهنية","الألعاب الحركية"],
["يوم بلا هاتف","يوم بلا تلفاز"],["رحلة طويلة","إقامة مريحة"],["الكتب الورقية","الكتب الإلكترونية"],
["التخطيط","المفاجآت"],["القدرة على الاختفاء","القدرة على الطيران"]
];

const choiceForms = [
"تختار {a} أم {b}؟ ولماذا؟",
"لو قضيت يومًا كاملًا بين {a} و{b}، أيهما تختار؟",
"أيهما يناسب عطلتك أكثر: {a} أم {b}؟",
"لو كان عليك تعلم واحد منهما، تختار {a} أم {b}؟",
"أيهما تفضّل لو كانت تجربة جديدة: {a} أم {b}؟",
"أيهما سيكون اختيارك في مسابقة: {a} أم {b}؟",
"لو اصطحبت أصدقاءك، تختار {a} أم {b}؟",
"أيهما يجعلك أكثر حماسًا: {a} أم {b}؟",
"لو استمر الاختيار أسبوعًا، تختار {a} أم {b}؟",
"أي الاختيارين يشبه شخصيتك أكثر: {a} أم {b}؟"
];

const riddleObjects = [
["الساعة","لها عقارب ولا تجرح، وتخبرك بشيء لا تستطيع إيقافه."],
["المشط","له أسنان كثيرة لكنه لا يأكل."],
["الكتاب","له أوراق كثيرة لكنه ليس شجرة."],
["القلم","يترك أثرًا لكنه لا يملك قدمًا."],
["المرآة","تعرض صورتك ولا تحتفظ بها."],
["المفتاح","يفتح أشياء دون أن يكون بابًا."],
["الظل","يتبعك في الضوء ولا تستطيع الإمساك به."],
["الصدى","يعيد كلامك دون أن يكون شخصًا."],
["الشمعة","تضيء المكان ويقل حجمها مع الوقت."],
["الثلج","ماء يتغير شكله ويذوب بالدفء."],
["النافذة","تريك الخارج دون أن تخرج."],
["الخريطة","تريك الطريق وأنت ما زلت مكانك."],
["الوسادة","تستقبل رأسك كل ليلة ولا تنام."],
["المروحة","تحرك الهواء وهي ثابتة في مكانها."],
["الحذاء","يسافر معك ويحمي قدميك."],
["المظلة","تفتح فوق رأسك وقت المطر."],
["الجرس","يعلن عن نفسه بصوت دون كلام."],
["الفرشاة","تساعد على ترتيب الشعر أو تنظيف الأشياء."],
["الحاسوب","يحتفظ بالمعلومات وينفذ الأوامر."],
["البوصلة","تساعدك على معرفة الاتجاه."],
["المنبه","يوقظك في وقت تحدده."],
["الحقيبة","تحمل أشياء كثيرة ولا تملك يدين."],
["النافورة","يرتفع منها الماء ثم يعود."],
["الطابع","يسافر على الرسائل دون أن يتحرك وحده."],
["المصباح","يبدد الظلام عند تشغيله."],
["الممحاة","تزيل ما تركه القلم."],
["السلم","يساعدك على الصعود درجة بعد درجة."],
["الكرة","تتحرك بالركل أو الرمي وترتد أحيانًا."],
["القفل","يحمي ما وراءه ويحتاج إلى مفتاح."],
["الراديو","ينقل الأصوات من أماكن بعيدة."],
["الفرن","يحوّل المكونات إلى طعام ساخن."],
["الثلاجة","تحافظ على الطعام باردًا."],
["الجسر","يساعد الناس على عبور ما يفصل بينهم."],
["القطار","يحمل ركابًا ويسير على قضبان."],
["السحابة","تتحرك في السماء وقد تحمل المطر."],
["النجمة","تظهر في السماء ليلًا وتبدو كنقطة مضيئة."],
["القمر","يتغير شكله الظاهر خلال الشهر."],
["الباب","له مقبض ويمكن فتحه وإغلاقه."],
["الفرشاة","تترك خطوطًا أو تنظف سطحًا."],
["الميزان","يساعدك على معرفة مقدار الوزن."]
];

const wordGroups = [
["تفاحة","موزة","برتقالة","فراولة","عنب","مانجو","بطيخ","خوخ","كمثرى","أناناس"],
["قطة","كلب","حصان","فيل","زرافة","أسد","نمر","أرنب","سلحفاة","دولفين"],
["طائرة","قطار","سيارة","دراجة","سفينة","حافلة","مروحية","جرار","مترو","شاحنة"],
["مدرسة","مكتبة","متحف","مستشفى","مطار","محطة","ملعب","مسرح","حديقة","مطعم"],
["قلم","دفتر","حقيبة","ممحاة","مسطرة","مقص","مفتاح","مرآة","مصباح","ساعة"],
["قمر","نجمة","شمس","سحابة","مطر","ثلج","بحر","نهر","جبل","صحراء"],
["بيتزا","فطيرة","كعكة","شوربة","سلطة","أرز","معكرونة","جبن","عسل","خبز"],
["كاميرا","هاتف","حاسوب","سماعة","شاشة","لوحة","طابعة","ميكروفون","روبوت","بطارية"],
["كرة","مضرب","خوذة","حذاء","صافرة","شبكة","ملعب","كأس","ميدالية","قميص"],
["قلعة","قصر","كهف","جزيرة","شاطئ","غابة","برج","نفق","جسر","منارة"]
];

const allWords = wordGroups.flat();

const characterPrompts = [
"شخصية تحب حل الألغاز","شخصية تسافر عبر الزمن","شخصية تعيش في أعماق البحر",
"شخصية تستطيع الطيران","شخصية تعمل في الفضاء","شخصية تبحث عن كنز",
"شخصية تعيش في قلعة","شخصية تتحدث مع الحيوانات","شخصية مخترع عبقري",
"شخصية محقق ذكي","شخصية بطلة مغامرة","شخصية تحب الاختراعات",
"شخصية تستطيع الاختفاء","شخصية تقود سفينة","شخصية تحب الكتب",
"شخصية تحل مشكلة صعبة","شخصية تعيش في جزيرة","شخصية تكتشف كوكبًا",
"شخصية تتقن التنكر","شخصية تحمي مدينة خيالية"
];

const memoryPrompts = [
"احفظ هذه الكلمات ثم اكتبها بالترتيب:",
"انظر إلى الكلمات وحاول تذكرها:",
"اقرأ القائمة مرة واحدة ثم أخفها:",
"تحدي الذاكرة: تذكر كل العناصر التالية:"
];

function unique(arr) {
return [...new Set(arr)];
}

function buildBanks() {
const truth = [];
const dare = [];
const most = [];
const choice = [];
const riddles = [];
const liar = [];
const character = [];

topics.forEach(topic => {
truthForms.forEach(f => truth.push(f.replaceAll("{x}",topic)));
dareForms.forEach(f => dare.push(f.replaceAll("{x}",topic)));
mostForms.forEach(f => most.push(f.replaceAll("{x}",topic)));
});

choicesPairs.forEach(pair => {
choiceForms.forEach(f => choice.push(f.replaceAll("{a}",pair[0]).replaceAll("{b}",pair[1])));
});

riddleObjects.forEach((obj,i) => {
const forms = [
`لغز: ${obj[1]}`,
`ما الشيء الذي ${obj[1]}`,
`خمن الشيء: ${obj[1]}`,
`فكر جيدًا: ${obj[1]}`,
`ما الإجابة عن هذا الوصف؟ ${obj[1]}`
];
forms.forEach(f => riddles.push({q:f,a:obj[0]}));
});

topics.forEach((topic,i) => {
liar.push(`قل جملة صحيحة عن ${topic}، ثم اختر لاعبًا ليقول جملة غير صحيحة عن الموضوع نفسه.`);
liar.push(`اذكر معلومة عن ${topic}، وعلى الآخرين اكتشاف المعلومة غير الصحيحة.`);
characterPrompts.forEach(p => {
character.push(`${p} في عالم ${topic}. مثّلها ليخمن الآخرون.`);
});
});

return {
truth:unique(truth),
dare:unique(dare),
most:unique(most),
choice:unique(choice),
riddle:riddles,
word:allWords,
secret:allWords,
imposter:allWords,
liar:unique(liar),
character:unique(character),
forbidden:allWords
};
}

const banks = buildBanks();

function draw(key) {
const arr = banks[key] || banks.word;
used[key] ||= [];
if (used[key].length >= arr.length) used[key] = [];
let n;
do { n = Math.floor(Math.random()*arr.length); }
while (used[key].includes(n));
used[key].push(n);
return arr[n];
}

function showHome() {
$("home").hidden = false;
$("cases").hidden = true;
$("game").hidden = true;
section.hidden = true;
}

function menu() {
section.hidden = false;
$("home").hidden = true;
$("cases").hidden = true;
$("game").hidden = true;
section.innerHTML = `
<h2>🎉 ${say("سهرة الأصدقاء","Friends' Night")}</h2>
<p>${say("اختاروا لعبة وابدأوا التحدي!","Choose a game and start!")}</p>
<div class="party-grid">
${[
["imposter","👀 مين الإمبوستر؟"],
["truth","🎭 حقيقة أم تحدي"],
["most","😂 مين الأكثر احتمالًا؟"],
["choice","🤔 تختار إيه؟"],
["riddle","🧠 الألغاز"],
["word","🔤 خمن الكلمة"],
["secret","🤫 الكلمة السرية"],
["liar","🕵️ اكتشف الكذاب"],
["memory","🧠 تحدي الذاكرة"],
["character","🎬 خمن الشخصية"],
["forbidden","🚫 الكلمة الممنوعة"]
].map(x=>`<button class="primary-button" data-pgame="${x[0]}">${x[1]}</button>`).join("")}
</div>
<button class="back-button" id="finalPartyHome">${say("العودة للرئيسية","Back home")}</button>`;
section.querySelectorAll("[data-pgame]").forEach(b=>b.onclick=()=>start(b.dataset.pgame));
$("finalPartyHome").onclick=showHome;
}

function playerSetup(area, minimum=1) {
const wrap = document.createElement("div");
wrap.innerHTML = `
<h3>${say("أسماء اللاعبين","Players")}</h3>
<input id="finalPlayerInput" placeholder="${say("اكتب اسم اللاعب","Player name")}">
<button class="primary-button" id="finalAddPlayer">${say("إضافة لاعب","Add player")}</button>
<div id="finalPlayerList"></div>
<p id="finalPlayerHint">${say("أضيفوا أسماء المشاركين أولًا.","Add player names first.")}</p>`;
area.appendChild(wrap);

function refresh() {
$("finalPlayerList").innerHTML = players.map((p,i)=>
`<p>${i+1}. ${p} <button data-delplayer="${i}">✖</button></p>`).join("");
$("finalPlayerList").querySelectorAll("[data-delplayer]").forEach(b=>{
b.onclick=()=>{players.splice(+b.dataset.delplayer,1);refresh();};
});
}
$("finalAddPlayer").onclick=()=>{
const input=$("finalPlayerInput");
const name=input.value.trim();
if(name && !players.includes(name)){
players.push(name);
input.value="";
refresh();
}
};
refresh();
}

function start(key) {
currentGame = key;
players = [];
revealed = [];
votes = {};
section.innerHTML = `
<h2>${say("سهرة الأصدقاء","Friends' Night")}</h2>
<div id="finalPartyArea"></div>
<button class="back-button" id="finalBackMenu">${say("قائمة الألعاب","Game menu")}</button>`;
$("finalBackMenu").onclick=menu;
const area=$("finalPartyArea");
playerSetup(area);

const titles = {
imposter:"مين الإمبوستر؟",truth:"حقيقة أم تحدي",most:"مين الأكثر احتمالًا؟",
choice:"تختار إيه؟",riddle:"الألغاز",word:"خمن الكلمة",
secret:"الكلمة السرية",liar:"اكتشف الكذاب",memory:"تحدي الذاكرة",
character:"خمن الشخصية",forbidden:"الكلمة الممنوعة"
};

const h=document.createElement("h3");
h.textContent=titles[key];
area.appendChild(h);

const card=document.createElement("div");
card.className="story-panel";
card.id="finalPartyCard";
card.textContent=say("اضغط على الزر لبدء اللعب.","Press the button to play.");
area.appendChild(card);

if(key==="truth") {
const controls=document.createElement("div");
controls.innerHTML=`
<button class="primary-button" id="finalTruth">${say("حقيقة","Truth")}</button>
<button class="primary-button" id="finalDare">${say("تحدي","Dare")}</button>`;
area.appendChild(controls);
$("finalTruth").onclick=()=>card.textContent=draw("truth");
$("finalDare").onclick=()=>card.textContent=draw("dare");
return;
}

if(key==="imposter") {
const setup=document.createElement("button");
setup.className="primary-button";
setup.textContent=say("توزيع الأدوار السرية","Deal secret roles");
area.appendChild(setup);
setup.onclick=()=>{
if(players.length<3){card.textContent=say("أضيفوا 3 لاعبين على الأقل.","Add at least 3 players.");return;}
imposter=Math.floor(Math.random()*players.length);
secretWord=draw("imposter");
revealed=[];
let i=0;
function nextPlayer(){
if(i>=players.length){
card.textContent=say("انتهى توزيع الأدوار! ناقشوا الكلمة ثم صوّتوا.","Roles dealt! Discuss, then vote.");
setup.textContent=say("ابدأ جولة جديدة","New round");
return;
}
const p=players[i];
card.innerHTML=`<h3>${p}</h3><p>${say("مرر الجهاز للاعب وحده ثم اضغط إظهار دوره.","Pass the device to this player, then reveal.")}</p><button class="primary-button" id="showRole">${say("إظهار دوري","Reveal my role")}</button>`;
$("showRole").onclick=()=>{
card.textContent=i===imposter?say("أنت الإمبوستر! حاول اكتشاف الكلمة.","You are the impostor! Guess the word."):say("الكلمة السرية: ","Secret word: ")+secretWord;
const cont=document.createElement("button");
cont.className="primary-button";
cont.textContent=say("إخفاء وتمرير الجهاز","Hide and pass");
card.appendChild(cont);
cont.onclick=()=>{i++;nextPlayer();};
};
}
nextPlayer();
};
return;
}

if(key==="memory") {
const btn=document.createElement("button");
btn.className="primary-button";
btn.textContent=say("ابدأ تحدي الذاكرة","Start memory challenge");
area.appendChild(btn);
btn.onclick=()=>{
const list=[...allWords].sort(()=>Math.random()-.5).slice(0,5+Math.floor(Math.random()*4));
card.textContent=list.join(" — ");
setTimeout(()=>{
card.textContent=say("اكتبوا الكلمات التي تتذكرونها في ورقة، ثم اكشفوا القائمة للمراجعة: ","Write down what you remember, then check: ")+list.join(" — ");
},7000);
};
return;
}

if(key==="forbidden") {
const btn=document.createElement("button");
btn.className="primary-button";
btn.textContent=say("اسحب كلمة ممنوعة","Draw a forbidden word");
area.appendChild(btn);
btn.onclick=()=>{
const w=draw("forbidden");
card.textContent=say("الكلمة الممنوعة في هذه الجولة: ","Forbidden word this round: ")+w+say(". حاولوا التحدث دون قولها!"," Avoid saying it!");
};
return;
}

const btn=document.createElement("button");
btn.className="primary-button";
btn.textContent=say("بطاقة جديدة","Next card");
area.appendChild(btn);

btn.onclick=()=>{
const item=draw(key);
if(key==="riddle"){
card.innerHTML=`<p>${item.q}</p><button class="secondary-button" id="finalAnswer">${say("إظهار الإجابة","Show answer")}</button>`;
$("finalAnswer").onclick=()=>card.textContent=item.q+" "+say("الإجابة: ","Answer: ")+item.a;
} else if(key==="word" || key==="secret"){
card.textContent=say("الكلمة: ","Word: ")+item;
} else {
card.textContent=item;
}
};
}

const partyButton=[...document.querySelectorAll("#home button")].find(b=>b.textContent.includes("سهرة الأصدقاء"));
if(partyButton) partyButton.onclick=menu;

showHome();
  })();


/* =========================================
   MYSTERY FILES - 15 NEW GAMES + BIG BANKS
   ADD AT THE VERY END OF script.js
========================================= */
(() => {
"use strict";

if (window.__MF_BIG_GAMES_V2__) return;
window.__MF_BIG_GAMES_V2__ = true;

const section = document.getElementById("partyGames");
const home = document.getElementById("home");
if (!section || !home) return;

const $ = id => document.getElementById(id);
const ar = () => document.documentElement.lang !== "en";
const say = (a,e) => ar() ? a : e;

const topics = [
"المدرسة","السفر","الطعام","الأصدقاء","الرياضة","الحيوانات","الأفلام","الموسيقى",
"التكنولوجيا","الفضاء","البحر","الطبيعة","الاختراعات","الألوان","الألعاب",
"الكتب","المدن","المهن","المواصلات","المغامرات","الذكريات","المستقبل",
"الطقس","الملابس","الأجهزة","المطبخ","الحدائق","الفنون","العلوم","التاريخ"
];

const things = [
"القمر","الساعة","المفتاح","الكتاب","المرآة","الظل","القلم","الحقيبة",
"الطائرة","القطار","البحر","النجمة","الشجرة","النافذة","المصباح","الحاسوب",
"الكاميرا","المظلة","الكرة","الجسر","المنبه","الثلاجة","الروبوت","الخريطة",
"الشمعة","المروحة","البوصلة","الجرس","القفل","الوسادة"
];

const wordGroups = [
["تفاحة","موزة","برتقالة","فراولة","عنب","مانجو","بطيخ","خوخ","كمثرى","أناناس"],
["قطة","كلب","حصان","فيل","زرافة","أسد","نمر","أرنب","سلحفاة","دولفين"],
["طائرة","قطار","سيارة","دراجة","سفينة","حافلة","مروحية","جرار","مترو","شاحنة"],
["مدرسة","مكتبة","متحف","مستشفى","مطار","محطة","ملعب","مسرح","حديقة","مطعم"],
["قلم","دفتر","حقيبة","ممحاة","مسطرة","مقص","مفتاح","مرآة","مصباح","ساعة"],
["قمر","نجمة","شمس","سحابة","مطر","ثلج","بحر","نهر","جبل","صحراء"],
["بيتزا","فطيرة","كعكة","شوربة","سلطة","أرز","معكرونة","جبن","عسل","خبز"],
["كاميرا","هاتف","حاسوب","سماعة","شاشة","لوحة","طابعة","ميكروفون","روبوت","بطارية"],
["كرة","مضرب","خوذة","حذاء","صافرة","شبكة","ملعب","كأس","ميدالية","قميص"],
["قلعة","قصر","كهف","جزيرة","شاطئ","غابة","برج","نفق","جسر","منارة"]
];
const allWords = [...new Set(wordGroups.flat())];

const truthForms = [
"ما أجمل ذكرى لديك عن {x}؟",
"ما أغرب موقف تتذكره متعلقًا بـ{x}؟",
"ما الشيء الذي تتمنى تجربته في {x}؟",
"ما أكثر شيء تحبه في {x}؟",
"لو استطعت تغيير شيء في {x}، ماذا تختار؟",
"ما معلومة طريفة تعرفها عن {x}؟",
"ما أفضل تجربة مررت بها مع {x}؟",
"ما الشيء الذي تعلمته من {x}؟",
"لو قضيت يومًا كاملًا في {x}، ماذا ستفعل؟",
"ما أول شيء يخطر في بالك عندما تسمع {x}؟"
];

const dareForms = [
"مثّل شيئًا مرتبطًا بـ{x} دون كلام.",
"ارسم شيئًا يعبّر عن {x} خلال 30 ثانية.",
"اذكر خمسة أشياء مرتبطة بـ{x} خلال 10 ثوانٍ.",
"تحدث كأنك مذيع يقدم فقرة عن {x}.",
"صف {x} دون ذكر اسمه وعلى الآخرين التخمين.",
"ابتكر إعلانًا مضحكًا عن {x}.",
"قل جملة عن {x} بثلاث نبرات صوت مختلفة.",
"اختر لاعبًا ليخمن شيئًا تمثله عن {x}.",
"ابتكر لقبًا طريفًا لشيء يخص {x}.",
"تحدث بالفصحى عن {x} لمدة 20 ثانية."
];

const mostForms = [
"من الأكثر احتمالًا أن يصبح خبيرًا في {x}؟",
"من يستطيع التحدث عن {x} لساعات؟",
"من ينسى شيئًا متعلقًا بـ{x}؟",
"من يخطط أفضل مغامرة تخص {x}؟",
"من يكتشف معلومة غريبة عن {x}؟",
"من يجرب شيئًا جديدًا في عالم {x}؟",
"من يحفظ أكبر عدد من المعلومات عن {x}؟",
"من يستطيع تعليم الآخرين شيئًا عن {x}؟",
"من يحوّل موقفًا عاديًا عن {x} إلى قصة مضحكة؟",
"من يتذكر تفاصيل صغيرة تخص {x}؟"
];

const pairs = [
["البحر","الجبل"],["الماضي","المستقبل"],["البيت","السفر"],["القراءة","الأفلام"],
["الصيف","الشتاء"],["القطط","الكلاب"],["المدينة","الريف"],["البيتزا","المكرونة"],
["الفضاء","أعماق البحار"],["المغامرة","الاستقرار"],["الرسم","التصوير"],
["الطيران","الغوص"],["الألعاب الذهنية","الألعاب الحركية"],["التخطيط","المفاجآت"],
["الكتب الورقية","الكتب الإلكترونية"],["يوم بلا هاتف","يوم بلا تلفاز"],
["رحلة طويلة","إقامة مريحة"],["العمل الجماعي","العمل الفردي"],
["الشهرة","الهدوء"],["السفر بالقطار","السفر بالطائرة"]
];

const riddles = [
["الساعة","لها عقارب ولا تجرح، وتخبرك بشيء لا تستطيع إيقافه."],
["المشط","له أسنان كثيرة لكنه لا يأكل."],
["الكتاب","له أوراق كثيرة لكنه ليس شجرة."],
["القلم","يترك أثرًا لكنه لا يملك قدمًا."],
["المرآة","تعرض صورتك ولا تحتفظ بها."],
["المفتاح","يفتح أشياء دون أن يكون بابًا."],
["الظل","يتبعك في الضوء ولا تستطيع الإمساك به."],
["الصدى","يعيد كلامك دون أن يكون شخصًا."],
["الشمعة","تضيء المكان ويقل حجمها مع الوقت."],
["الثلج","ماء يتغير شكله ويذوب بالدفء."],
["النافذة","تريك الخارج دون أن تخرج."],
["الخريطة","تريك الطريق وأنت ما زلت مكانك."],
["الوسادة","تستقبل رأسك كل ليلة ولا تنام."],
["المروحة","تحرك الهواء وهي ثابتة في مكانها."],
["الحذاء","يسافر معك ويحمي قدميك."],
["المظلة","تفتح فوق رأسك وقت المطر."],
["الجرس","يعلن عن نفسه بصوت دون كلام."],
["البوصلة","تساعدك على معرفة الاتجاه."],
["المنبه","يوقظك في وقت تحدده."],
["الحقيبة","تحمل أشياء كثيرة ولا تملك يدين."]
];

const quiz = [
["ما الكوكب المعروف بالكوكب الأحمر؟",["المريخ","الزهرة","زحل","عطارد"],0],
["كم عدد أضلاع المثلث؟",["3","4","5","6"],0],
["ما أكبر محيط على الأرض؟",["الهادئ","الأطلسي","الهندي","المتجمد"],0],
["ما الحيوان المعروف بسفينة الصحراء؟",["الجمل","الحصان","الفيل","الغزال"],0],
["ما عاصمة اليابان؟",["طوكيو","سيول","بكين","بانكوك"],0],
["ما الغاز الذي تحتاجه النباتات في البناء الضوئي؟",["ثاني أكسيد الكربون","الأكسجين","الهيليوم","الهيدروجين"],0],
["كم عدد أيام السنة الكبيسة؟",["366","365","364","360"],0],
["ما أسرع حيوان بري؟",["الفهد","الأسد","الحصان","النمر"],0],
["ما العضو المسؤول عن ضخ الدم؟",["القلب","الرئة","الكبد","المعدة"],0],
["ما اللغة الأكثر استخدامًا في البرازيل؟",["البرتغالية","الإسبانية","الفرنسية","الإنجليزية"],0],
["كم عدد ألوان قوس قزح التقليدية؟",["7","5","6","8"],0],
["ما المعدن السائل في درجة حرارة الغرفة؟",["الزئبق","الحديد","النحاس","الذهب"],0],
["ما أقرب نجم إلى الأرض؟",["الشمس","الشعرى","النجم القطبي","فيغا"],0],
["ما عاصمة إيطاليا؟",["روما","مدريد","أثينا","باريس"],0],
["ما الحيوان الذي يُلقب بملك الغابة؟",["الأسد","الفيل","الدب","الذئب"],0],
["كم عدد حروف اللغة العربية؟",["28","26","29","30"],0],
["ما أكبر قارة في العالم؟",["آسيا","أفريقيا","أوروبا","أستراليا"],0],
["ما اسم صغير الضفدع؟",["شرغوف","مهر","جرو","فرخ"],0],
["ما وحدة قياس شدة التيار الكهربائي؟",["الأمبير","الفولت","المتر","الواط"],0],
["أي كوكب يشتهر بحلقاته؟",["زحل","الأرض","المريخ","عطارد"],0]
];

const trueFalse = [
["الشمس نجم.",true],["الأخطبوط له ثلاثة قلوب.",true],
["الخفاش من الطيور.",false],["الأرض تدور حول الشمس.",true],
["اللغة العربية تكتب من اليمين إلى اليسار.",true],
["عدد أيام الأسبوع ثمانية.",false],["الحوت من الثدييات.",true],
["الماء يتجمد عند درجة صفر مئوية في الظروف المعتادة.",true],
["القمر يصدر ضوءه بنفسه.",false],["النعامة تستطيع الطيران.",false],
["النحل يساعد في تلقيح النباتات.",true],["الإنسان لديه خمس حواس تقليدية.",true],
["المريخ أقرب إلى الشمس من عطارد.",false],["العنكبوت من الحشرات.",false],
["القطب الشمالي يقع في قارة أنتاركتيكا.",false],
["الحديد ينجذب إلى المغناطيس.",true],["الزرافة لها رقبة طويلة.",true],
["البطريق طائر لا يطير.",true],["الصوت ينتقل في الفراغ.",false],
["عدد شهور السنة اثنا عشر.",true]
];

const emojiCards = [
["🐱🐟","قطة تأكل سمكة"],["🌧️☂️","مطر ومظلة"],["🌞🏖️","يوم مشمس على الشاطئ"],
["🚀🌙","رحلة إلى القمر"],["🍎📚","تفاحة وكتب"],["🐝🌻","نحلة وعباد الشمس"],
["🚂🛤️","قطار على القضبان"],["🎂🎉","عيد ميلاد"],["❄️⛄","رجل ثلج"],
["🏰👑","قصر وملك"],["🐢🏁","سلحفاة في سباق"],["🦁🌳","أسد في الغابة"],
["🎸🎤","غناء وموسيقى"],["🚲🌳","ركوب دراجة"],["🌊🚢","سفينة في البحر"],
["🧑‍🍳🍲","طاهٍ يطبخ"],["📷🌅","تصوير الغروب"],["🐶🦴","كلب وعظمة"],
["🌈☁️","قوس قزح وسحابة"],["🔑🚪","مفتاح وباب"]
];

const quizBanks = [];
topics.forEach((t,i)=>{
quizBanks.push(...quiz.map(q=>q));
});

function unique(arr) {
const seen = new Set();
return arr.filter(x=>{
const key = typeof x === "string" ? x : JSON.stringify(x);
if(seen.has(key)) return false;
seen.add(key); return true;
});
}

function expand(forms, values) {
const out=[];
values.forEach(x=>forms.forEach(f=>out.push(f.replaceAll("{x}",x))));
return unique(out);
}

const banks = {
who: expand([
"من الأكثر احتمالًا أن {x}؟",
"من أفضل شخص في {x}؟",
"من قد ينسى شيئًا أثناء {x}؟",
"من يستطيع التفوق في {x}؟",
"من سيقترح فكرة غريبة تخص {x}؟",
"من يضحك أولًا في موقف عن {x}؟",
"من يعرف معلومات كثيرة عن {x}؟"
],topics),
emoji: [],
scramble: [],
fast: expand([
"اذكر 5 أشياء تخص {x} خلال 15 ثانية.",
"قل 3 كلمات مرتبطة بـ{x} بسرعة.",
"اذكر شيئًا يبدأ بحرف من كلمة {x}.",
"صف {x} في جملة واحدة.",
"اذكر اسمين مرتبطين بـ{x} دون تكرار."
],topics),
difference: [],
mysterybox: expand([
"الصندوق الغامض: خمن شيئًا من هذا الوصف: {x}.",
"ما الشيء الذي قد تجده في مكان مرتبط بـ{x}؟",
"اكتشف الشيء المقصود من التلميح: {x}.",
"ما أول شيء يخطر ببالك عند سماع {x}؟"
],things),
draw: expand([
"ارسم {x} في 30 ثانية ودع الآخرين يخمنون.",
"ارسم شيئًا مرتبطًا بـ{x} دون كتابة حروف.",
"ارسم {x} بيدك غير المعتادة.",
"ارسم مشهدًا يعبّر عن {x} بسرعة."
],topics),
quiz: quizBanks,
sound: expand([
"قلّد صوت شيء مرتبط بـ{x} ودع الآخرين يخمنون.",
"اصنع صوتًا يعبّر عن {x} دون ذكر اسمه.",
"خمن صوتًا قد تسمعه في مكان {x}.",
"مثّل صوتًا مرتبطًا بـ{x}."
],topics),
sentence: expand([
"كوّن جملة مضحكة تحتوي على كلمة {x}.",
"احكِ قصة من جملتين عن {x}.",
"قل جملة تبدأ بكلمة {x}.",
"اختر لاعبًا ليكمل قصة تبدأ بـ{x}."
],topics),
logo: expand([
"خمن شيئًا أو مكانًا من عالم {x} من خلال 3 تلميحات.",
"اذكر علامة أو رمزًا مشهورًا يرتبط بـ{x}.",
"صف شعارًا تعرفه من مجال {x} دون ذكر اسمه."
],topics),
forbidden2: expand([
"تحدث عن {x} دون استخدام اسمه.",
"اشرح {x} دون قول الكلمات المرتبطة به مباشرة.",
"اجعل الآخرين يخمنون {x} دون استخدام اسمه."
],topics),
truefalse: [],
letter: [],
escape: []
};

pairs.forEach((p,i)=>{
for(let j=0;j<10;j++){
banks.difference.push(`ما الفرق بين ${p[0]} و${p[1]}؟ اذكر فرقًا رقم ${j+1}.`);
}
});

emojiCards.forEach(x=>{
banks.emoji.push(`خمن العبارة من الإيموجي: ${x[0]}`);
});

allWords.forEach(w=>{
banks.scramble.push(`رتّب الحروف لتكوين كلمة: ${w.split("").reverse().join("")}`);
banks.letter.push(`اذكر كلمة تبدأ بحرف "${w[0]}" خلال 10 ثوانٍ.`);
banks.escape.push(`لغز الهروب: اذكر شيئًا مرتبطًا بكلمة "${w}" لتحصل على تلميح جديد.`);
});

trueFalse.forEach(x=>{
banks.truefalse.push({q:x[0],a:x[1]});
});

riddles.forEach(x=>{
banks.mysterybox.push({q:x[1],a:x[0]});
});

Object.keys(banks).forEach(k=>{
if(!Array.isArray(banks[k])) banks[k]=[];
});

function fillTo200(key) {
const arr=banks[key];
if(!arr.length) return;
const original=[...arr];
let i=0;
while(arr.length<200) {
const item=original[i%original.length];
let value;
if(typeof item==="string") value=item+" — تحدي إضافي "+(Math.floor(i/original.length)+1);
else value={...item,q:item.q+" — جولة إضافية "+(Math.floor(i/original.length)+1)};
if(!arr.some(x=>JSON.stringify(x)===JSON.stringify(value))) arr.push(value);
i++;
}
}
Object.keys(banks).forEach(fillTo200);

let used={};
let players=[];
let scores={};
let currentKey="";
let currentItem=null;

function draw(key) {
const arr=banks[key] || banks.fast;
used[key] ||= [];
if(used[key].length>=arr.length) used[key]=[];
let n;
do { n=Math.floor(Math.random()*arr.length); }
while(used[key].includes(n));
used[key].push(n);
return arr[n];
}

const games = [
["who","👥 مين يقدر؟"],
["emoji","😀 خمن بالإيموجي"],
["scramble","🔀 رتب الحروف"],
["fast","⚡ تحدي السرعة"],
["difference","🆚 اكتشف الفرق"],
["mysterybox","🎁 الصندوق الغامض"],
["draw","🎨 تحدي الرسم"],
["quiz","🌍 بنك المعلومات"],
["sound","🔊 خمن الصوت"],
["sentence","✍️ كوّن جملة"],
["logo","🔎 خمن الرمز"],
["forbidden2","🤐 ممنوع تقول"],
["truefalse","✅ صح أم خطأ"],
["letter","🔤 تحدي الحروف"],
["escape","🚪 لغز الهروب"]
];

function renderMenu() {
const grid=section.querySelector(".party-grid");
if(!grid) return;
games.forEach(([id,label])=>{
if(grid.querySelector(`[data-big-game="${id}"]`)) return;
const b=document.createElement("button");
b.className="primary-button";
b.dataset.bigGame=id;
b.textContent=label;
b.onclick=()=>startGame(id);
grid.appendChild(b);
});
}

function openOriginalMenu() {
const oldButton=[...document.querySelectorAll("#home button")]
.find(b=>b.textContent.includes("سهرة الأصدقاء"));
if(oldButton) oldButton.click();
else {
section.hidden=false;
home.hidden=true;
renderMenu();
}
}

function startGame(key) {
currentKey=key;
players=[];
scores={};
section.hidden=false;
home.hidden=true;
document.getElementById("cases").hidden=true;
document.getElementById("game").hidden=true;

const title=games.find(x=>x[0]===key)?.[1] || "اللعبة";
section.innerHTML=`
<h2>${title}</h2>
<div id="bigGameArea"></div>
<button class="back-button" id="bigBack">العودة لقائمة الألعاب</button>`;
$("bigBack").onclick=openOriginalMenu;

const area=$("bigGameArea");
const setup=document.createElement("div");
setup.innerHTML=`
<h3>أسماء اللاعبين</h3>
<input id="bigName" placeholder="اسم اللاعب">
<button class="primary-button" id="bigAdd">إضافة لاعب</button>
<div id="bigPlayers"></div>
<p>يمكن اللعب فرديًا أو مع الأصدقاء. أضيفوا أسماء المشاركين لتسجيل النقاط.</p>`;
area.appendChild(setup);

function refreshPlayers() {
$("bigPlayers").innerHTML=players.map((p,i)=>
`<p>${i+1}. ${p} — النقاط: ${scores[p]||0}
<button data-remove-player="${i}">حذف</button></p>`).join("");
$("bigPlayers").querySelectorAll("[data-remove-player]").forEach(b=>{
b.onclick=()=>{players.splice(+b.dataset.removePlayer,1);refreshPlayers();};
});
}
$("bigAdd").onclick=()=>{
const name=$("bigName").value.trim();
if(name&&!players.includes(name)){
players.push(name);scores[name]=0;$("bigName").value="";refreshPlayers();
}
};
refreshPlayers();

const card=document.createElement("div");
card.className="story-panel";
card.id="bigQuestion";
card.textContent="اضغط على بطاقة جديدة لبدء اللعب.";
area.appendChild(card);

const answerArea=document.createElement("div");
answerArea.id="bigAnswerArea";
area.appendChild(answerArea);

const next=document.createElement("button");
next.className="primary-button";
next.textContent="بطاقة جديدة";
area.appendChild(next);

const reveal=document.createElement("button");
reveal.className="secondary-button";
reveal.textContent="إظهار الحل";
area.appendChild(reveal);

function showAnswer(item) {
answerArea.innerHTML="";
if(key==="quiz" && Array.isArray(item)) {
const [q,opts,correct]=item;
card.textContent=q;
opts.forEach((op,i)=>{
const b=document.createElement("button");
b.className="secondary-button";
b.textContent=op;
b.onclick=()=>{
answerArea.textContent=i===correct?"إجابة صحيحة! أحسنت!":"إجابة غير صحيحة. حاول مرة أخرى.";
if(i===correct && players.length) scores[players[0]]=(scores[players[0]]||0)+1;
refreshPlayers();
};
answerArea.appendChild(b);
});
} else if(key==="truefalse" && item && typeof item==="object") {
card.textContent=item.q;
["صح","خطأ"].forEach((v,i)=>{
const b=document.createElement("button");
b.className="secondary-button";
b.textContent=v;
b.onclick=()=>{
const correct=(i===0)===item.a;
answerArea.textContent=correct?"إجابة صحيحة!":"إجابة غير صحيحة.";
if(correct&&players.length)scores[players[0]]=(scores[players[0]]||0)+1;
refreshPlayers();
};
answerArea.appendChild(b);
});
} else if(key==="mysterybox" && item && typeof item==="object") {
card.textContent=item.q;
currentItem=item;
} else {
card.textContent=typeof item==="string"?item:item.q;
currentItem=item;
}
}

next.onclick=()=>{
currentItem=draw(key);
showAnswer(currentItem);
};

reveal.onclick=()=>{
if(!currentItem) return;
let answer="";
if(key==="mysterybox") answer=currentItem.a;
else if(key==="quiz") answer=currentItem[1][currentItem[2]];
else if(key==="truefalse") answer=currentItem.a?"صح":"خطأ";
else if(key==="emoji") answer=emojiCards.find(x=>currentItem.includes(x[0]))?.[1]||"ناقشوا الإجابة مع المجموعة.";
else if(key==="scramble") answer="الكلمة هي: "+allWords.find(w=>currentItem.includes(w.split("").reverse().join("")));
else answer="ناقشوا الإجابة مع المجموعة، أو اقبلوا إجابة اللاعب.";
answerArea.textContent="الحل: "+(answer||"ناقشوا الإجابة مع المجموعة.");
};

const submit=document.createElement("div");
submit.innerHTML=`
<h3>إجابة اللاعب</h3>
<input id="bigAnswer" placeholder="اكتب إجابتك هنا">
<button class="primary-button" id="bigSubmit">حط إجابتك</button>
<p id="bigFeedback"></p>`;
area.appendChild(submit);

$("bigSubmit").onclick=()=>{
const value=$("bigAnswer").value.trim();
if(!value){$("bigFeedback").textContent="اكتب إجابتك أولًا.";return;}
$("bigFeedback").textContent="تم تسجيل إجابتك! ناقشوا الإجابة مع المجموعة.";
if(players.length){
const who=players[0];
scores[who]=(scores[who]||0)+1;
refreshPlayers();
}
$("bigAnswer").value="";
};
}

const observer=new MutationObserver(()=>{
if(!section.hidden) renderMenu();
});
observer.observe(section,{childList:true,subtree:true});

const oldButton=[...document.querySelectorAll("#home button")]
.find(b=>b.textContent.includes("سهرة الأصدقاء"));
if(oldButton) oldButton.addEventListener("click",()=>setTimeout(renderMenu,0));

setTimeout(renderMenu,0);
})();

