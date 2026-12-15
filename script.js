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
$("bigFeedback").textContent="تم تسجيل الإجابة. اضغط «إظهار الحل» للمراجعة؛ لا تُضاف نقطة إلا بعد التأكد من صحة الإجابة.";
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


/* ==========================================
   MYSTERY FILES — تحديات الأصدقاء 🎃
   إضافة مستقلة — لا تستبدل الأكواد القديمة
========================================== */
(() => {
"use strict";

if (window.__MF_FRIEND_CHALLENGES__) return;
window.__MF_FRIEND_CHALLENGES__ = true;

const games = [
 {
  id:"court", name:"⚖️ محكمة الصحاب", min:3,
  desc:"مين المتهم؟ ومين المحامي؟ ومين هيحكم؟ دافع عن نفسك قبل صدور الحكم!",
  how:"اختاروا متهم ومحامي وهيئة محلفين. اسمعوا الاتهام والدفاع وبعدها صوّتوا.",
  items:[
   "مين أكتر واحد ممكن ينسى عيد ميلاد صاحبه؟",
   "مين بيقول أنا جاي وهو لسه في البيت؟",
   "مين ممكن يضحك في وقت غلط؟",
   "مين أكتر واحد بيحب يعرف كل الأسرار؟",
   "مين بيغير رأيه كل خمس دقايق؟",
   "مين ممكن يضيع في مكان حافظه؟",
   "مين بيعمل نفسه فاهم وهو مش فاهم؟",
   "مين أكتر واحد بيحب الدراما؟",
   "مين ممكن ينسى هو داخل الأوضة ليه؟",
   "مين بيبدأ الحكاية من النص؟",
   "مين أكتر واحد بيتأخر؟",
   "مين صعب يعترف إنه غلطان؟",
   "مين بيضحك قبل ما يحكي النكتة؟",
   "مين ممكن يشتري حاجة مش محتاجها؟",
   "مين بيحب يكسب بأي طريقة؟",
   "مين بيقاطع الناس في الكلام؟",
   "مين ممكن ينسى اسمه من التوتر؟",
   "مين أكتر واحد عنده أعذار؟",
   "مين بيعمل نفسه مش سامع؟",
   "مين ممكن يحول أي موضوع لخناقة هزار؟"
  ]
 },
 {
  id:"defend", name:"🔥 دافع عن المستحيل", min:2,
  desc:"هتدافع عن رأي غريب جدًا، وممنوع تستسلم بسهولة!",
  how:"لاعب يسحب رأيًا عجيبًا ويدافع عنه، والباقي يسأل ويصوّت لأقوى دفاع.",
  items:[
   "الشاورما أحسن من البيتزا مهما حصل.",
   "النوم بعد الظهر أهم من الخروج.",
   "الأناناس لازم يتحط على كل الأكلات.",
   "المدرسة لازم تبدأ الساعة 12 ظهرًا.",
   "الشتاء أحسن من الصيف في كل حاجة.",
   "القطط أذكى من البشر.",
   "الأكل البارد ألذ من السخن.",
   "العيش أهم اختراع في التاريخ.",
   "الفسحة لازم تكون أطول من اليوم الدراسي.",
   "العيش من غير تليفون يوم كامل متعة.",
   "الفطار ينفع يكون عشاء.",
   "الأفلام القديمة أحسن من الجديدة.",
   "البيتزا بالفطار فكرة عبقرية.",
   "الواجبات لازم تتحل جماعيًا.",
   "اللون البنفسجي يصلح لكل حاجة.",
   "الرحلات أحلى من الأعياد.",
   "الصمت موهبة مش عيب.",
   "الكنبة أهم قطعة أثاث في البيت.",
   "الآيس كريم ينفع في الشتاء.",
   "الضحك أهم من الفوز."
  ]
 },
 {
  id:"bell", name:"⏰ جاوب قبل الجرس", min:2,
  desc:"أسئلة سريعة واختيارات، والوقت بيجري!",
  how:"كل لاعب يجاوب في دوره. الإجابة الصحيحة تكسب نقطة.",
  items:[
   ["ما عاصمة اليابان؟",["طوكيو","سيول","بكين"],0],
   ["كم ضلعًا للمثلث؟",["3","4","5"],0],
   ["ما الكوكب الأحمر؟",["المريخ","الزهرة","زحل"],0],
   ["كم يومًا في الأسبوع؟",["5","7","9"],1],
   ["ما أكبر محيط؟",["الهادئ","الأطلسي","الهندي"],0],
   ["ما ناتج 9 × 8؟",["72","81","64"],0],
   ["ما الحيوان المعروف بسفينة الصحراء؟",["الجمل","الحصان","الفيل"],0],
   ["كم دقيقة في الساعة؟",["60","100","30"],0],
   ["ما عاصمة إيطاليا؟",["روما","باريس","مدريد"],0],
   ["أي عضو نستخدمه للشم؟",["الأنف","الأذن","العين"],0],
   ["ما أكبر قارة؟",["آسيا","أفريقيا","أوروبا"],0],
   ["كم لونًا في قوس قزح؟",["7","5","9"],0],
   ["ما ناتج 12 + 15؟",["27","25","29"],0],
   ["أي حيوان يلقب بملك الغابة؟",["الأسد","النمر","الدب"],0],
   ["ما عاصمة مصر؟",["القاهرة","الإسكندرية","أسوان"],0],
   ["ما الغاز الذي نتنفسه؟",["الأكسجين","الهيليوم","الهيدروجين"],0],
   ["كم شهرًا في السنة؟",["12","10","11"],0],
   ["ما أقرب نجم للأرض؟",["الشمس","الشعرى","النسر"],0],
   ["ما ناتج 7 × 7؟",["49","42","56"],0],
   ["أي فصل يأتي بعد الشتاء؟",["الربيع","الخريف","الصيف"],0]
  ]
 },
 {
  id:"act", name:"🎭 التمثيل المستحيل", min:2,
  desc:"مثّل من غير كلام وخلي أصحابك يخمنوا!",
  how:"لاعب يشوف الكلمة سرًا ويمثلها، والباقي يحاول يخمن.",
  items:[
   "واحد بيحاول يصحى من النوم","مدرس نسي الدرس",
   "قطة خايفة من الخيار","شخص بيكلم نفسه",
   "واحد بيحاول يفتح برطمان","مذيع أخبار متوتر",
   "شخص بيدور على تليفونه وهو في إيده","طباخ نسي الأكل على النار",
   "واحد شاف فاتورة كبيرة","شخص بيحاول يمشي على الجليد",
   "حد بيصور فيديو ومش عارف يبدأ","واحد بيحاول يمنع نفسه من الضحك",
   "شخص بيسمع خبر مفاجئ","لاعب خسر آخر نقطة",
   "حد بيحاول يقلد روبوت","شخص بيغني من غير صوت",
   "واحد بيدور على النظارة وهي فوق رأسه","شخص بيحاول ينام وسط دوشة",
   "حد بيحاول يشرح حاجة بالإشارات","شخص شاف أكلة بيحبها"
  ]
 },
 {
  id:"war", name:"💥 حرب الأزرار", min:4,
  desc:"فريقين، سؤال واحد، وأسرع ضغطة تكسب!",
  how:"انقسموا فريقين. أول فريق يضغط زر الإجابة ياخد فرصته.",
  items:[
   ["اذكر 3 فواكه لونها أحمر",["تفاح وفراولة وكرز","موز وعنب وكمثرى"]],
   ["اذكر 3 دول تبدأ بحرف الميم",["مصر والمغرب وماليزيا","تونس ولبنان وقطر"]],
   ["اذكر 3 أشياء في المطبخ",["طبق وملعقة وكوب","قلم وحذاء وكتاب"]],
   ["اذكر 3 حيوانات تعيش في الماء",["دلفين وقرش وأخطبوط","أسد وجمل وحصان"]],
   ["اذكر 3 ألوان باردة",["أزرق وأخضر وبنفسجي","أحمر وبرتقالي وأصفر"]],
   ["اذكر 3 أشياء تطير",["طائرة وطائر وطائرة ورقية","سيارة ودراجة وقطار"]],
   ["اذكر 3 رياضات جماعية",["كرة قدم وسلة وطائرة","شطرنج وسباحة وجري"]],
   ["اذكر 3 أشياء لها مفاتيح",["باب وبيانو ولوحة مفاتيح","كوب وطبق ووسادة"]],
   ["اذكر 3 أكلات مصرية",["كشري وملوخية وفول","سوشي وتاكو وبرجر"]],
   ["اذكر 3 أشياء نستخدمها في المدرسة",["قلم وكتاب ومسطرة","مقلاة ومكنسة ومطرقة"]],
   ["اذكر 3 أشياء في السماء",["سحاب ونجوم وقمر","سمك وأشجار وسيارات"]],
   ["اذكر 3 وسائل مواصلات",["قطار وحافلة وطائرة","ثلاجة وغسالة وفرن"]],
   ["اذكر 3 حروف من غير نقاط",["ح ود ور","ب وت وث"]],
   ["اذكر 3 أشياء دائرية",["ساعة وطبق وعجلة","كتاب ومسطرة ومربع"]],
   ["اذكر 3 مهن",["طبيب ومهندس ومعلم","تفاح وموز وعنب"]]
  ]
 },
 {
  id:"case", name:"🕵️ ملف القضية", min:2,
  desc:"افتحوا الملف، افحصوا الأدلة، واكتشفوا صاحب اللغز!",
  how:"اقرأوا الأدلة واحدًا واحدًا، ناقشوا الاحتمالات ثم اختاروا الحل.",
  items:[
   {q:"اختفت آخر قطعة كعك من الثلاجة!", clues:["الباب لم يكن مقفولًا.","على الطاولة طبق فارغ.","شخص قال إنه لم يدخل المطبخ."], opts:["صاحب الطبق","عامل التوصيل","الجار"],a:0,why:"الطبق الفارغ هو الدليل الأقرب."},
   {q:"اختفى قلم المعلمة من المكتب!",clues:["النافذة مغلقة.","الحقيبة مفتوحة.","طالب قال إنه استعار قلمًا."],opts:["الطالب المستعير","المدير","الزائر"],a:0,why:"الطالب قال إنه استعار قلمًا."},
   {q:"من بدّل أسماء الهدايا؟",clues:["كل الهدايا سليمة.","بطاقة واحدة مكتوبة بخط مختلف.","شخص كان يجهز البطاقات."],opts:["مجهز البطاقات","ساعي البريد","الحارس"],a:0,why:"الخط المختلف يقود لمجهز البطاقات."},
   {q:"اختفى ريموت التلفزيون!",clues:["التلفزيون يعمل.","الوسادة مقلوبة.","آخر شخص جلس على الأريكة كان يبحث عن القنوات."],opts:["آخر شخص جلس","الطباخ","الضيف"],a:0,why:"آخر شخص استخدم الريموت."},
   {q:"من نقل الكتاب من الرف؟",clues:["الغبار يوضح مكانه.","سلم صغير بجوار الرف.","شخص كان يرتب الكتب."],opts:["من كان يرتب الكتب","الزائر","عامل النظافة"],a:0,why:"الشخص الذي كان يرتب الكتب."}
  ]
 },
 {
  id:"box", name:"🎁 الصندوق الغامض", min:2,
  desc:"اختار صندوقك... ممكن تلاقي لغز أو مفاجأة أو تحدي!",
  how:"اختار صندوقًا عشوائيًا وافتحه ونفّذ المطلوب أو حل اللغز.",
  items:[
   "قل 5 كلمات تبدأ بحرف س خلال 10 ثوانٍ.",
   "احكِ قصة مضحكة في 20 ثانية.",
   "اذكر 4 أشياء لونها أزرق.",
   "قل اسم 5 أفلام أو مسلسلات.",
   "كوّن جملة من الكلمات: قمر، كرسي، موزة.",
   "اذكر 5 دول في 10 ثوانٍ.",
   "قل 3 أشياء لا يمكن الاستغناء عنها في رحلة.",
   "اختر لاعبًا ليتحداك في سؤال سريع.",
   "صف أكلة من غير ما تقول اسمها.",
   "اذكر 4 أشياء تبدأ بحرف ب.",
   "قل جملة كاملة من غير حرف الميم.",
   "اختر لاعبًا يقلد صوت حيوان.",
   "اذكر 5 أشياء موجودة في الشارع.",
   "اختر لاعبًا وتنافسا في حجر ورقة مقص.",
   "احكِ موقفًا مضحكًا حصل لك."
  ]
 },
 {
  id:"escape", name:"🚪 غرفة الهروب", min:2,
  desc:"حلوا الألغاز بالترتيب عشان تفتحوا باب الهروب!",
  how:"حلوا كل لغز واكتبوا الإجابة الصحيحة للانتقال للغرفة التالية.",
  items:[
   ["شيء له أسنان ولا يعض؟","مشط"],
   ["ما العدد التالي: 2، 4، 8، 16؟","32"],
   ["شيء كلما أخذت منه كبر؟","حفرة"],
   ["له عين ولا يرى؟","إبرة"],
   ["ما العدد الناقص: 3، 6، 9، ؟","12"],
   ["شيء يكتب ولا يقرأ؟","قلم"],
   ["بيت بلا أبواب ولا نوافذ؟","بيضة"],
   ["ما نصف العدد 100؟","50"],
   ["شيء يسمع بلا أذن ويتكلم بلا لسان؟","صدى"],
   ["ما العدد التالي: 1، 1، 2، 3، 5؟","8"]
  ]
 },
 {
  id:"memory", name:"🧠 الذاكرة الحديدية", min:2,
  desc:"ركزوا كويس... شوفوا العناصر واحفظوها قبل ما تختفي!",
  how:"احفظوا العناصر، ثم جاوبوا عن سؤال يختبر ذاكرتكم.",
  items:[
   ["تفاحة، مفتاح، قمر، كتاب، ساعة","ما العنصر الثالث؟","قمر"],
   ["قلم، كرسي، وردة، كوب، هاتف","ما العنصر الأول؟","قلم"],
   ["سمكة، باب، شمس، حقيبة، كرة","ما العنصر الرابع؟","حقيبة"],
   ["نجمة، موزة، سيارة، كتاب، نظارة","ما العنصر الثاني؟","موزة"],
   ["ساعة، طائرة، وردة، مفتاح، طبق","ما العنصر الخامس؟","طبق"],
   ["قطة، شجرة، كوب، حذاء، قمر","ما العنصر الثالث؟","كوب"],
   ["مفتاح، كرة، قلم، شمس، كرسي","ما العنصر الرابع؟","شمس"],
   ["كتاب، تفاحة، باب، نجمة، هاتف","ما العنصر الأول؟","كتاب"],
   ["حقيبة، وردة، ساعة، سمكة، طائرة","ما العنصر الخامس؟","طائرة"],
   ["كرسي، قمر، موزة، نظارة، قلم","ما العنصر الثاني؟","قمر"]
  ]
 },
 {
  id:"forbidden", name:"🤐 الكلمة المحظورة", min:2,
  desc:"اشرح الكلمة لفريقك من غير ما تقول الكلمات الممنوعة!",
  how:"لاعب يشرح الكلمة، وفريقه يخمن. لو قال كلمة ممنوعة يخسر النقطة.",
  items:[
   ["مدرسة",["طالب","مدرس","فصل"]],
   ["مطار",["طائرة","سفر","شنطة"]],
   ["بيتزا",["جبنة","فرن","أكل"]],
   ["بحر",["مياه","سمك","شاطئ"]],
   ["موبايل",["اتصال","شاشة","تليفون"]],
   ["قهوة",["مشروب","بن","كافيين"]],
   ["كرة قدم",["ملعب","لاعب","جول"]],
   ["مكتبة",["كتاب","قراءة","رف"]],
   ["مطر",["مياه","شتاء","سحاب"]],
   ["سينما",["فيلم","شاشة","تذكرة"]],
   ["طبيب",["مستشفى","مريض","دواء"]],
   ["ساعة",["وقت","دقيقة","عقارب"]],
   ["مفتاح",["باب","قفل","فتح"]],
   ["ثلج",["بارد","شتاء","ماء"]],
   ["حديقة",["شجر","ورد","زرع"]]
  ]
 }
];

const style = document.createElement("style");
style.textContent = `
#mfChallengeLayer{position:fixed;inset:0;z-index:99999;overflow:auto;
background:radial-gradient(circle at 80% 10%,#54215f 0,transparent 35%),
linear-gradient(145deg,#090817,#17102c 55%,#30152f);color:#fff;
font-family:inherit;padding:18px;display:none}
#mfChallengeLayer *{box-sizing:border-box}
#mfChallengeLayer .mf-wrap{max-width:850px;margin:15px auto}
#mfChallengeLayer .mf-card{background:#ffffff12;border:1px solid #ffffff25;
border-radius:20px;padding:20px;margin:12px 0;backdrop-filter:blur(8px)}
#mfChallengeLayer h1,#mfChallengeLayer h2{text-align:center;color:#ffbf65}
#mfChallengeLayer .mf-sub{text-align:center;color:#eee0f5;line-height:1.9}
#mfChallengeLayer .mf-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}
#mfChallengeLayer button{font:inherit;cursor:pointer;border:0;border-radius:13px;
padding:13px 16px;background:linear-gradient(120deg,#9b4b91,#e58a42);color:white;
font-weight:bold;margin:5px;transition:.2s}
#mfChallengeLayer button:hover{transform:translateY(-3px);filter:brightness(1.15)}
#mfChallengeLayer .mf-game{min-height:95px;width:100%;font-size:17px}
#mfChallengeLayer input{width:100%;padding:13px;border-radius:10px;border:1px solid #aa83b7;
background:#fff;color:#222;font:inherit;margin:6px 0}
#mfChallengeLayer .mf-muted{color:#d7c7e0;font-size:14px}
#mfChallengeLayer .mf-option{display:block;width:100%;background:#342347;text-align:right}
#mfChallengeLayer .mf-option:focus{outline:2px solid #ffbf65}
#mfChallengeLayer .mf-main{background:linear-gradient(120deg,#e98b37,#b94f7e)}
#mfChallengeLayer .mf-top{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}
#mfChallengeLayer .mf-score{display:flex;gap:8px;flex-wrap:wrap}
#mfChallengeLayer .mf-score span{background:#ffffff18;padding:8px 12px;border-radius:10px}
#mfChallengeLayer .mf-pop{animation:mfPop .4s ease}
@keyframes mfPop{from{transform:scale(.94);opacity:.3}to{transform:scale(1);opacity:1}}
@media(max-width:550px){#mfChallengeLayer{padding:10px}#mfChallengeLayer .mf-card{padding:14px}}
`;
document.head.appendChild(style);

const layer=document.createElement("div");
layer.id="mfChallengeLayer";
document.body.appendChild(layer);

let current=null,players=[],scores={},turn=0,round=0,used={},teamScores=[0,0],memoryTimer=null;

const el=(tag,cls,txt)=>{
 const n=document.createElement(tag);
 if(cls)n.className=cls;
 if(txt!==undefined)n.textContent=txt;
 return n;
};
const btn=(txt,fn,cls="")=>{
 const b=el("button",cls,txt);b.onclick=fn;return b;
};
const shuffle=a=>[...a].sort(()=>Math.random()-.5);
const pick=(key)=>{
 const arr=current.items;
 used[key]??=[];
 let available=arr.map((_,i)=>i).filter(i=>!used[key].includes(i));
 if(!available.length){used[key]=[];available=arr.map((_,i)=>i);}
 const i=available[Math.floor(Math.random()*available.length)];
 used[key].push(i);return arr[i];
};
const show=content=>{
 layer.innerHTML="";
 const wrap=el("div","mf-wrap");
 wrap.append(content);layer.append(wrap);
};
const title=(txt)=>el("h2","",txt);
const card=()=>el("div","mf-card");
const back=()=>btn("↩ رجوع للقائمة",menu,"");
const scoreLine=()=>{
 const box=el("div","mf-score");
 players.forEach(p=>box.append(el("span","",`${p}: ${scores[p]||0} نقطة`)));
 return box;
};
function menu(){
 clearTimeout(memoryTimer);
 layer.style.display="block";
 const root=el("div","");
 root.append(el("h1","","🎃 تحديات الأصدقاء 🎃"));
 root.append(el("h2","","استمتعوا!"));
 root.append(el("p","mf-sub","الليلة مليانة ضحك وتحديات ومنافسة... مين هيكسب؟"));
 const g=el("div","mf-grid");
 games.forEach(game=>{
  const c=card();
  const b=btn(game.name,()=>intro(game.id),"mf-game");
  c.append(b,el("p","mf-muted",game.desc));
  g.append(c);
 });
 root.append(g,back());
 show(root);
}
function intro(id){
 current=games.find(g=>g.id===id);
 const c=card();
 c.append(el("h1","",current.name));
 c.append(el("p","mf-sub",current.desc));
 c.append(title("طريقة اللعب"));
 c.append(el("p","mf-sub",current.how));
 c.append(el("p","mf-sub",`عدد اللاعبين: ${current.min} لاعبين أو أكثر`));
 c.append(btn("ابدأ 🎃",setup,"mf-main"),back());
 show(c);
}
function setup(){
 const c=card();
 c.append(title("👥 اكتبوا أسماء اللاعبين"));
 c.append(el("p","mf-sub","ضيفوا أسماء المشاركين وبعدها اضغطوا تم."));
 const list=el("div","");
 const add=()=>{
  const row=el("div","");
  const input=el("input","");
  input.placeholder="اسم اللاعب";
  input.maxLength=20;
  row.append(input,btn("حذف",()=>row.remove()));
  list.append(row);
 };
 for(let i=0;i<Math.max(2,current.min);i++)add();
 c.append(list,btn("+ إضافة لاعب",add));
 c.append(btn("تم وابدأ اللعب",()=>{
  players=[...list.querySelectorAll("input")].map(x=>x.value.trim()).filter(Boolean);
  if(players.length<current.min){alert(`اللعبة تحتاج ${current.min} لاعبين على الأقل`);return;}
  if(new Set(players).size!==players.length){alert("اكتبوا أسماء مختلفة لكل لاعب");return;}
  scores={};players.forEach(p=>scores[p]=0);
  turn=0;round=0;used={};teamScores=[0,0];
  play();
 },"mf-main"),back());
 show(c);
}
function nextPlayer(){turn=(turn+1)%players.length;}
function nextRound(){round++;nextPlayer();play();}
function result(text,point=0){
 const c=card();
 c.append(title(text));
 if(point){scores[players[turn]]=(scores[players[turn]]||0)+point;}
 c.append(scoreLine());
 c.append(btn("الجولة التالية",nextRound,"mf-main"),back());
 show(c);
}
function play(){
 clearTimeout(memoryTimer);
 const c=card();
 c.append(el("div","mf-top",""));
 c.append(title(current.name));
 c.append(el("p","mf-sub",`دور اللاعب: ${players[turn]} | الجولة ${round+1}`));
 c.append(scoreLine());
 const item=pick(current.id);
 if(current.id==="bell")quiz(c,item);
 else if(current.id==="act")charades(c,item);
 else if(current.id==="escape")escapeGame(c,item);
 else if(current.id==="memory")memoryGame(c,item);
 else if(current.id==="forbidden")forbiddenGame(c,item);
 else if(current.id==="case")caseGame(c,item);
 else if(current.id==="war")warGame(c,item);
 else if(current.id==="court")courtGame(c,item);
 else if(current.id==="defend")defendGame(c,item);
 else if(current.id==="box")boxGame(c,item);
 show(c);
}
function quiz(c,item){
 c.append(title(item[0]));
 item[1].forEach((o,i)=>c.append(btn(o,()=>result(i===item[2]?"إجابة صحيحة! + نقطة":"إجابة غير صحيحة",i===item[2]?1:0),"mf-option")));
}
function charades(c,item){
 c.append(el("p","mf-sub","مرّروا الهاتف للممثل فقط، واضغطوا لإظهار الكلمة."));
 const reveal=btn("👀 إظهار كلمة التمثيل",()=>{
  c.append(title(item));
  reveal.disabled=true;
 });
 c.append(reveal);
 c.append(btn("خمنوا صح! + نقطة",()=>result("أحسنتم! نقطة للممثل وفريقه",1),"mf-main"));
 c.append(btn("تخطي الكلمة",nextRound));
}
function escapeGame(c,item){
 c.append(title(item[0]));
 const inp=el("input","");
 inp.placeholder="اكتبوا الحل هنا";
 c.append(inp,btn("افتح الباب",()=>{
  if(inp.value.trim().toLowerCase()===item[1].toLowerCase())result("🔓 الباب اتفتح! + نقطة",1);
  else {c.append(el("p","mf-sub","مش ده الحل... حاولوا تاني!"));}
 },"mf-main"));
}
function memoryGame(c,item){
 const parts=item[0].split("، ");
 c.append(el("p","mf-sub","احفظوا العناصر دي كويس... هتختفي بعد 6 ثوانٍ."));
 const display=title(parts.join("  •  "));
 c.append(display);
 const hide=btn("إخفاء العناصر",()=>{
  display.textContent="اختفت العناصر! جاوبوا:";
  c.append(el("p","mf-sub",item[1]));
  c.append(btn("إظهار الإجابة",()=>result("الإجابة: "+item[2],1)));
 });
 c.append(hide);
 memoryTimer=setTimeout(()=>{display.textContent="اختفت العناصر! افتكروا اللي شفتوه.";},6000);
}
function forbiddenGame(c,item){
 c.append(title("الكلمة المطلوبة: "+item[0]));
 c.append(el("p","mf-sub","ممنوع تقولوا الكلمات دي أثناء الشرح:"));
 c.append(title(item[1].join(" • ")));
 c.append(el("p","mf-sub","خلوا لاعب يشرح والباقي يخمن."));
 c.append(btn("الفريق خمن صح! + نقطة",()=>result("نجحتم في التحدي!",1),"mf-main"));
 c.append(btn("اتقالت كلمة ممنوعة",()=>result("الكلمة اتكشفت! الجولة انتهت")));
}
function caseGame(c,item){
 c.append(title(item.q));
 item.clues.forEach((cl,i)=>c.append(el("p","mf-sub",`الدليل ${i+1}: ${cl}`)));
 c.append(title("مين صاحب اللغز؟"));
 item.opts.forEach((o,i)=>c.append(btn(o,()=>result(i===item.a?"حل القضية صح! + نقطة":item.why,i===item.a?1:0),"mf-option")));
}
function warGame(c,item){
 c.append(title(item[0]));
 c.append(el("p","mf-sub","الفريق الأول يضغط لما يكون جاهز للإجابة."));
 c.append(btn("🔴 الفريق الأول",()=>{teamScores[0]++;result("نقطة للفريق الأول!");}));
 c.append(btn("🔵 الفريق الثاني",()=>{teamScores[1]++;result("نقطة للفريق الثاني!");}));
 c.append(el("p","mf-sub",`نتيجة الفريقين: ${teamScores[0]} - ${teamScores[1]}`));
}
function courtGame(c,item){
 c.append(title("الاتهام: "+item));
 c.append(el("p","mf-sub","اختاروا لاعبًا ليكون المتهم، وآخر محاميًا، والباقي هيئة المحلفين."));
 c.append(el("p","mf-sub","المتهم يدافع عن نفسه، والمحامي يقدم حجته، ثم تصويت."));
 players.forEach(p=>c.append(el("p","mf-muted",p)));
 c.append(btn("المتهم بريء! + نقطة",()=>result("صدر الحكم: براءة!",1),"mf-main"));
 c.append(btn("المتهم مدان",()=>result("صدر الحكم: إدانة!")));
}
function defendGame(c,item){
 c.append(title("الرأي المستحيل"));
 c.append(el("p","mf-sub",item));
 c.append(el("p","mf-sub","اللاعب الحالي عنده 30 ثانية يدافع عن الرأي. باقي اللاعبين يصوتوا لأقوى دفاع."));
 c.append(btn("أقنعنا! + نقطة",()=>result("دفاع مقنع! نقطة للمحامي",1),"mf-main"));
 c.append(btn("مش مقتنعين",()=>result("الدفاع لم يقنع هيئة التحكيم")));
}
function boxGame(c,item){
 const b=btn("🎁 افتح الصندوق",()=>{
  b.disabled=true;
  c.append(title(item));
  c.append(btn("تم التحدي! + نقطة",()=>result("ممتاز! كسبت نقطة",1),"mf-main"));
  c.append(btn("تحدي تاني",nextRound));
 });
 c.append(el("p","mf-sub","الصندوق مخبي لك مفاجأة... مستعد؟"),b);
}
function finish(){
 const sorted=[...players].sort((a,b)=>scores[b]-scores[a]);
 const c=card();
 c.append(title("🏆 النتيجة النهائية"));
 sorted.forEach((p,i)=>c.append(el("p","mf-sub",`${i+1}. ${p} — ${scores[p]} نقطة`)));
 c.append(btn("العبوا تاني",setup,"mf-main"),btn("قائمة التحديات",menu));
 show(c);
}

// زر مستقل في الصفحة الرئيسية
function addHomeButton(){
 const home=document.getElementById("home");
 if(!home||document.getElementById("mfChallengesHomeBtn"))return;
 const b=btn("🎃 تحديات الأصدقاء",menu,"mf-main");
 b.id="mfChallengesHomeBtn";
 b.style.cssText="display:block;width:100%;max-width:420px;margin:12px auto;padding:16px;font-size:19px;";
 const partyBtn=[...home.querySelectorAll("button")].find(x=>x.textContent.includes("سهرة الأصدقاء"));
 if(partyBtn)partyBtn.insertAdjacentElement("afterend",b);
 else home.appendChild(b);
}
addHomeButton();
new MutationObserver(addHomeButton).observe(document.body,{childList:true,subtree:true});

})();


/* ==========================================
   MYSTERY FILES — 10 EXTRA FRIEND CHALLENGES
   نفس تصميم تحديات الأصدقاء 🎃
========================================== */
(() => {
"use strict";

if (window.__MF_EXTRA10_V1__) return;
window.__MF_EXTRA10_V1__ = true;

const layer = document.getElementById("mfChallengeLayer");
if (!layer) {
  console.warn("افتحي كود تحديات الأصدقاء الأساسي أولاً.");
  return;
}

const games = [
{
 id:"wheel", name:"🎡 عجلة الجنون",
 desc:"لفوا العجلة وشوفوا مين عليه التحدي الجاي!",
 how:"اضغطوا لف العجلة، وهي تختار لاعبًا وتحديًا عشوائيًا.",
 min:2,
 bank:[
 "قل 5 أسماء بلاد في 10 ثوانٍ.",
 "قلد مذيع أخبار لمدة 15 ثانية.",
 "احكي قصة قصيرة فيها كلمة موزة.",
 "اذكر 4 أكلات تبدأ بحرف الميم.",
 "غنّي لحنًا من غير كلمات وخليهم يخمنوا.",
 "صف فيلمًا من غير ما تقول اسمه.",
 "قول جملة صعبة 3 مرات بسرعة.",
 "اذكر 5 أشياء موجودة في المطبخ.",
 "قلد طريقة كلام شخصية كرتونية.",
 "احكي موقفًا مضحكًا في 20 ثانية.",
 "اذكر 4 حيوانات تبدأ بحرف السين.",
 "اتكلم لمدة 15 ثانية من غير حرف الألف.",
 "اعمل إعلانًا مضحكًا لقلم.",
 "اختر لاعبًا ينافسك في حجر ورقة مقص.",
 "اذكر 5 أشياء لونها أبيض."
]
},
{
 id:"liar", name:"🕵️ مين الكذاب؟",
 desc:"حقيقة ولا تأليف؟ اكتشفوا مين بيضحك عليكم!",
 how:"كل لاعب يقرأ جملة ويقول إنها حقيقة أو خيال. الباقي يصوتوا.",
 min:3,
 bank:[
 ["الأخطبوط عنده ثلاثة قلوب.","حقيقة"],
 ["الخفاش من الثدييات.","حقيقة"],
 ["النعامة تستطيع الطيران.","كذب"],
 ["العسل يمكن أن يظل صالحًا لفترة طويلة جدًا.","حقيقة"],
 ["الإنسان لديه 4 رئات.","كذب"],
 ["الدلافين من الثدييات.","حقيقة"],
 ["الزرافة لها رقبة قصيرة.","كذب"],
 ["القمر يضيء من نفسه.","كذب"],
 ["البطريق طائر لكنه لا يطير.","حقيقة"],
 ["الذهب معدن.","حقيقة"],
 ["الحوت من الأسماك.","كذب"],
 ["العنكبوت له 8 أرجل.","حقيقة"],
 ["الخفاش أعمى تمامًا.","كذب"],
 ["الموز ينمو على شجرة خشبية حقيقية.","كذب"],
 ["الشمس نجم.","حقيقة"]
]
},
{
 id:"bomb", name:"⏳ القنبلة الموقوتة",
 desc:"السرعة والتركيز! مرروا الدور قبل انتهاء العد التنازلي.",
 how:"كل لاعب يقول إجابة جديدة في الفئة، ثم يمرر الدور. لا تكرروا إجابة سابقة.",
 min:3,
 bank:[
 "اذكروا أسماء فواكه.",
 "اذكروا أسماء عواصم.",
 "اذكروا أكلات مصرية.",
 "اذكروا حيوانات.",
 "اذكروا أسماء أفلام.",
 "اذكروا ألوانًا.",
 "اذكروا أشياء في المدرسة.",
 "اذكروا مهنًا.",
 "اذكروا ماركات سيارات.",
 "اذكروا أسماء رياضات.",
 "اذكروا أشياء في البحر.",
 "اذكروا أدوات المطبخ.",
 "اذكروا أسماء دول عربية.",
 "اذكروا أشياء تبدأ بحرف الباء.",
 "اذكروا شخصيات كرتونية."
]
},
{
 id:"auction", name:"💰 مزاد الأصدقاء",
 desc:"معاك نقاط؟ راهن بيها على معلوماتك!",
 how:"اختاروا قيمة الرهان، جاوبوا عن السؤال، واكسبوا أو اخسروا النقاط.",
 min:2,
 bank:[
 ["ما عاصمة أستراليا؟","كانبرا"],
 ["كم ضلعًا للمربع؟","4"],
 ["ما أكبر كوكب في المجموعة الشمسية؟","المشتري"],
 ["ما عاصمة المغرب؟","الرباط"],
 ["كم عدد ألوان قوس قزح؟","7"],
 ["ما الحيوان الذي يلقب بسفينة الصحراء؟","الجمل"],
 ["ما ناتج 15 × 3؟","45"],
 ["ما أقرب كوكب للشمس؟","عطارد"],
 ["ما عاصمة تركيا؟","أنقرة"],
 ["كم دقيقة في ساعتين؟","120"],
 ["ما اسم صغير الأسد؟","شبل"],
 ["ما أكبر قارة؟","آسيا"],
 ["ما عاصمة الأردن؟","عمان"],
 ["كم عدد حروف اللغة العربية؟","28"],
 ["ما ناتج 144 ÷ 12؟","12"]
]
},
{
 id:"secret", name:"🎭 الشخصية السرية",
 desc:"خمن الشخصية من الأسئلة الذكية!",
 how:"لاعب يعرف الشخصية سرًا، والباقي يسألون أسئلة إجابتها نعم أو لا.",
 min:3,
 bank:[
 "سبايدرمان","باتمان","سندريلا","هاري بوتر","شرلوك هولمز",
 "ميكي ماوس","علاء الدين","سوبرمان","توم","جيري",
 "شريك","إلسا","مستر بين","شارلي شابلن","بينوكيو",
 "سيمبا","دورا","سبونج بوب","كابتن ماجد","سلاحف النينجا"
]
},
{
 id:"code", name:"🔐 فك الشفرة",
 desc:"الأرقام والكلمات مخبية السر... تقدروا تفكوها؟",
 how:"حلوا اللغز واكتبوا الإجابة. كل حل صحيح يفتح المرحلة التالية.",
 min:2,
 bank:[
 ["ما العدد التالي: 5، 10، 15، 20؟","25"],
 ["أنا عدد زوجي بين 10 و14؟","12"],
 ["ما العدد الناقص: 1، 4، 9، 16، ؟","25"],
 ["إذا كان اليوم الثلاثاء، فما اليوم بعد 3 أيام؟","الجمعة"],
 ["شيء له صفحات وليس شجرة؟","كتاب"],
 ["ما العدد الذي إذا ضربته في 2 أصبح 18؟","9"],
 ["ما الكلمة التي تقرأ من اليمين واليسار بنفس الشكل: توت؟","توت"],
 ["ما العدد التالي: 2، 3، 5، 8، 12؟","17"],
 ["كم ضلعًا لثلاثة مربعات منفصلة؟","12"],
 ["شيء له رقبة وليس له رأس؟","زجاجة"],
 ["ما العدد الناقص: 100، 50، 25، ؟","12.5"],
 ["ما ناتج 7 × 8 - 6؟","50"],
 ["شيء كلما زاد نقص؟","العمر"],
 ["ما العدد التالي: 1، 2، 4، 8، 16؟","32"],
 ["ما الشيء الذي نراه في الليل ثلاث مرات وفي النهار مرة؟","حرف اللام"]
]
},
{
 id:"quick", name:"⚡ اختار بسرعة",
 desc:"قرارك في ثواني! مفيش وقت للتفكير الطويل.",
 how:"كل لاعب يختار بين اختيارين ويشرح السبب في جملة واحدة.",
 min:2,
 bank:[
 ["تعيش من غير إنترنت أسبوع ولا من غير حلويات شهر؟",["من غير إنترنت","من غير حلويات"]],
 ["تسافر للماضي ولا المستقبل؟",["الماضي","المستقبل"]],
 ["تكون مشهورًا ولا غنيًا؟",["مشهور","غني"]],
 ["تقرأ الأفكار ولا تتكلم كل اللغات؟",["تقرأ الأفكار","كل اللغات"]],
 ["تعيش في مدينة هادئة ولا مدينة لا تنام؟",["هادئة","لا تنام"]],
 ["تختار رحلة بحر ولا رحلة جبل؟",["بحر","جبل"]],
 ["تكون سريع جدًا ولا ذاكرتك خارقة؟",["سريع","ذاكرة خارقة"]],
 ["تأكل أكلة واحدة أسبوعًا ولا تجرب أكلة جديدة كل يوم؟",["أكلة واحدة","أكلة جديدة"]],
 ["تعيش بلا تلفزيون ولا بلا ألعاب؟",["بلا تلفزيون","بلا ألعاب"]],
 ["تختار الشتاء ولا الصيف؟",["الشتاء","الصيف"]],
 ["تكون قائد فريق ولا صاحب الأفكار؟",["قائد","صاحب الأفكار"]],
 ["تفضل فيلم غموض ولا كوميديا؟",["غموض","كوميديا"]],
 ["تختار يومًا طويلًا ولا عطلة طويلة؟",["يوم طويل","عطلة طويلة"]],
 ["تكون ممتازًا في الطبخ ولا الرسم؟",["الطبخ","الرسم"]],
 ["تفضل مفاجأة كبيرة ولا هدايا صغيرة كثيرة؟",["مفاجأة","هدايا صغيرة"]]
]
},
{
 id:"hints", name:"💡 كلمة من 3 تلميحات",
 desc:"ثلاث فرص وثلاث تلميحات... مين هيعرف الكلمة؟",
 how:"اعرضوا التلميحات واحدًا بعد الآخر. كلما عرفتم أسرع حصلتم على نقاط أكثر.",
 min:2,
 bank:[
 ["شيء نستخدمه للكتابة","له سن","يمكن بريه","قلم"],
 ["مكان فيه كتب كثيرة","نذهب إليه للقراءة","فيه رفوف","مكتبة"],
 ["يظهر في السماء ليلًا","يتغير شكله","يعكس ضوء الشمس","القمر"],
 ["حيوان طويل الرقبة","يأكل أوراق الأشجار","يعيش في أفريقيا","زرافة"],
 ["شيء نستخدمه لمعرفة الوقت","قد يكون في اليد","له عقارب أحيانًا","ساعة"],
 ["وسيلة مواصلات","تسير على قضبان","لها عربات","قطار"],
 ["فاكهة صفراء","لها قشرة","يحبها القرود","موز"],
 ["مكان نشاهد فيه الأفلام","نشتري له تذكرة","فيه شاشة كبيرة","سينما"],
 ["شيء نستخدمه لفتح الباب","صغير غالبًا","يدخل في القفل","مفتاح"],
 ["حيوان بحري","ذكي جدًا","يتواصل بالأصوات","دلفين"],
 ["شيء بارد","يسقط في الشتاء ببعض البلاد","أبيض اللون","ثلج"],
 ["أداة في المطبخ","نستخدمها للتقطيع","لها نصل","سكين"],
 ["شيء يطير","له أجنحة","ينقل المسافرين","طائرة"],
 ["مكان فيه رمال","قد يكون واسعًا جدًا","تعيش فيه الجمال","صحراء"],
 ["شيء نستخدمه للتصوير","له عدسة","يحفظ اللحظات","كاميرا"]
]
},
{
 id:"duel", name:"🥊 تحدي المواجهة",
 desc:"لاعب ضد لاعب! مين أسرع وأذكى؟",
 how:"اختاروا لاعبين، كل واحد يجاوب السؤال. الإجابة الصحيحة تكسب نقطة.",
 min:2,
 bank:[
 ["ما عاصمة فرنسا؟","باريس"],
 ["كم عدد الكواكب؟","8"],
 ["ما ناتج 11 × 11؟","121"],
 ["ما أكبر حيوان على الأرض؟","الحوت الأزرق"],
 ["ما عاصمة السعودية؟","الرياض"],
 ["ما الغاز الذي تحتاجه النار للاشتعال؟","الأكسجين"],
 ["كم ضلعًا للخماسي؟","5"],
 ["ما أسرع حيوان بري؟","الفهد"],
 ["ما عاصمة اليابان؟","طوكيو"],
 ["ما ناتج 81 ÷ 9؟","9"],
 ["ما الكوكب المعروف بحلقاته؟","زحل"],
 ["ما أكبر عضو في جسم الإنسان؟","الجلد"],
 ["كم ثانية في الدقيقة؟","60"],
 ["ما عاصمة إسبانيا؟","مدريد"],
 ["ما الحيوان الذي يغير لونه؟","الحرباء"]
]
},
{
 id:"treasure", name:"🗝️ الكنز المفقود",
 desc:"اجمعوا المفاتيح وافتحوا الكنز في نهاية المغامرة!",
 how:"حلوا أربع مراحل. كل مرحلة تمنحكم مفتاحًا، ثم افتحوا صندوق الكنز.",
 min:2,
 bank:[
 ["لغز المفتاح الأول: شيء له عين واحدة ولا يرى؟","إبرة"],
 ["لغز المفتاح الثاني: ما العدد التالي 3، 6، 12، 24؟","48"],
 ["لغز المفتاح الثالث: شيء له أوراق وليس نباتًا؟","كتاب"],
 ["لغز المفتاح الرابع: ما ناتج 20 + 22؟","42"],
 ["لغز المفتاح الخامس: شيء يسمع بلا أذن ويتكلم بلا لسان؟","الصدى"],
 ["لغز المفتاح السادس: ما العدد الذي يأتي بعد 99؟","100"],
 ["لغز المفتاح السابع: شيء كلما أخذت منه كبر؟","حفرة"],
 ["لغز المفتاح الثامن: ما نصف 90؟","45"],
 ["لغز المفتاح التاسع: له أسنان ولا يعض؟","مشط"],
 ["لغز المفتاح العاشر: ما ناتج 6 × 9؟","54"]
]
}
];

let current=null, players=[], scores={}, turn=0, round=0, used={}, keys=0;
let timer=null, seconds=0, activePlayer=0, auctionBet=1;

const make=(tag,cls,text)=>{
 const x=document.createElement(tag);
 if(cls)x.className=cls;
 if(text!==undefined)x.textContent=text;
 return x;
};
const button=(text,fn,cls="")=>{
 const b=make("button",cls,text);
 b.type="button";b.onclick=fn;return b;
};
const card=()=>make("div","mf-card");
const heading=t=>make("h2","",t);
const para=t=>make("p","mf-sub",t);
const shuffle=a=>[...a].sort(()=>Math.random()-.5);
function pick(){
 let available=current.bank.map((_,i)=>i).filter(i=>!used[i]);
 if(!available.length){used={};available=current.bank.map((_,i)=>i);}
 const i=available[Math.floor(Math.random()*available.length)];
 used[i]=true;return current.bank[i];
}
function show(node){
 clearInterval(timer);
 layer.innerHTML="";
 const wrap=make("div","mf-wrap");
 wrap.append(node);layer.append(wrap);
 layer.style.display="block";
}
function backButton(){return button("↩ رجوع للتحديات",menu);}
function menu(){
 clearInterval(timer);
 const root=make("div","");
 root.append(heading("🎃 تحديات الأصدقاء 🎃"));
 root.append(para("اختاروا لعبتكم... واستعدوا للمنافسة!"));
 const grid=make("div","mf-grid");
 games.forEach(g=>{
  const c=card();
  c.append(button(g.name,()=>intro(g.id),"mf-game"));
  c.append(make("p","mf-muted",g.desc));
  grid.append(c);
 });
 root.append(grid,backButton());
 show(root);
}
function intro(id){
 current=games.find(g=>g.id===id);
 const c=card();
 c.append(heading(current.name),para(current.desc));
 c.append(heading("طريقة اللعب"));
 c.append(para(current.how));
 c.append(para("عدد اللاعبين: "+current.min+" لاعبين أو أكثر"));
 c.append(button("ابدأ 🎃",setup,"mf-main"),backButton());
 show(c);
}
function setup(){
 const c=card(), list=make("div","");
 c.append(heading("👥 أسماء اللاعبين"));
 c.append(para("اكتبوا أسماء المشاركين. كل لاعب له دوره ونقاطه."));
 function addRow(){
  const row=make("div","");
  const inp=make("input","");
  inp.placeholder="اسم اللاعب";inp.maxLength=20;
  inp.style.cssText="width:65%;padding:12px;border-radius:10px;margin:5px";
  row.append(inp,button("حذف",()=>row.remove()));
  list.append(row);
 }
 for(let i=0;i<Math.max(2,current.min);i++)addRow();
 c.append(list,button("+ إضافة لاعب",addRow));
 c.append(button("تم وابدأ اللعب",()=>{
  players=[...list.querySelectorAll("input")].map(x=>x.value.trim()).filter(Boolean);
  if(players.length<current.min){alert("اللعبة تحتاج "+current.min+" لاعبين على الأقل.");return;}
  if(new Set(players).size!==players.length){alert("اكتبوا أسماء مختلفة.");return;}
  scores={};players.forEach(p=>scores[p]=0);
  turn=0;round=0;used={};keys=0;play();
 },"mf-main"),backButton());
 show(c);
}
function scoreBox(){
 const box=make("div","mf-score");
 players.forEach(p=>box.append(make("span","",p+": "+scores[p]+" نقطة")));
 return box;
}
function addPoint(p,n=1){scores[p]=(scores[p]||0)+n;}
function next(){
 turn=(turn+1)%players.length;round++;play();
}
function finishRound(message,points=0){
 if(points)addPoint(players[turn],points);
 const c=card();
 c.append(heading(message),scoreBox());
 c.append(para("دور اللاعب التالي: "+players[(turn+1)%players.length]));
 c.append(button("الجولة التالية ➜",next,"mf-main"));
 c.append(button("النتيجة النهائية 🏆",final));
 c.append(backButton());
 show(c);
}
function final(){
 const c=card();
 c.append(heading("🏆 النتيجة النهائية"));
 [...players].sort((a,b)=>scores[b]-scores[a]).forEach((p,i)=>{
  c.append(para((i+1)+". "+p+" — "+scores[p]+" نقطة"));
 });
 c.append(button("العبوا من جديد",setup,"mf-main"),button("قائمة التحديات",menu));
 show(c);
}
function play(){
 const c=card();
 c.append(heading(current.name));
 c.append(para("دور اللاعب: "+players[turn]+" | الجولة "+(round+1)));
 c.append(scoreBox());
 const item=pick();
 switch(current.id){
  case "wheel":wheel(c,item);break;
  case "liar":liar(c,item);break;
  case "bomb":bomb(c,item);break;
  case "auction":auction(c,item);break;
  case "secret":secret(c,item);break;
  case "code":answer(c,item,"تم فك الشفرة!","الحل: ");break;
  case "quick":quick(c,item);break;
  case "hints":hints(c,item);break;
  case "duel":duel(c,item);break;
  case "treasure":treasure(c,item);break;
 }
 c.append(backButton());
 show(c);
}
function wheel(c,item){
 c.append(para("العجلة جاهزة..."));
 const display=heading("🎡 ؟");
 c.append(display);
 const spin=button("لف العجلة!",()=>{
  spin.disabled=true;
  let count=0;
  const names=shuffle(players);
  const t=setInterval(()=>{
   display.textContent="🎡 "+names[count%names.length];
   count++;
   if(count>16){
    clearInterval(t);
    const chosen=names[Math.floor(Math.random()*names.length)];
    display.textContent="🎉 التحدي على: "+chosen;
    c.append(para(item));
    c.append(button("تم تنفيذ التحدي + نقطة",()=>{
     addPoint(chosen,1);finishRound("أحسنتم! نقطة لـ "+chosen);
    },"mf-main"));
   }
  },120);
 });
 c.append(spin);
}
function liar(c,item){
 c.append(heading("هل المعلومة حقيقة أم كذب؟"));
 c.append(para(players[turn]+" يقول: "+item[0]));
 c.append(button("حقيقة",()=>voteLiar("حقيقة")));
 c.append(button("كذب",()=>voteLiar("كذب")));
 function voteLiar(ans){
  const correct=ans===item[1];
  finishRound(correct?"إجابة صحيحة!":"الإجابة الصحيحة: "+item[1],correct?1:0);
 }
}
function bomb(c,item){
 c.append(heading("⏳ "+item));
 c.append(para("كل لاعب يقول إجابة مختلفة خلال 5 ثوانٍ، ثم يمرر الدور."));
 const display=heading("5");
 c.append(display);
 let left=5;
 const start=button("ابدأ العد",()=>{
  start.disabled=true;
  timer=setInterval(()=>{
   left--;display.textContent=left;
   if(left<=0){
    clearInterval(timer);
    display.textContent="انتهى الوقت!";
    c.append(button("نجحت في الإجابة + نقطة",()=>finishRound("أحسنت!",1),"mf-main"));
    c.append(button("لم ألحق الإجابة",()=>finishRound("الجولة انتهت")));
   }
  },1000);
 });
 c.append(start);
}
function auction(c,item){
 c.append(heading("سؤال المزاد"));
 c.append(para(item[0]));
 c.append(para("رصيدك: "+(scores[players[turn]]||0)+" نقطة"));
 c.append(para("اختار قيمة الرهان:"));
 [1,2,3].forEach(n=>c.append(button(n+" نقطة",()=>{auctionBet=n;ask();})));
 function ask(){
  const inp=make("input","");
  inp.placeholder="اكتب الإجابة";
  c.append(inp,button("تأكيد الإجابة",()=>{
   const ok=inp.value.trim().toLowerCase()===item[1].toLowerCase();
   if(ok)addPoint(players[turn],auctionBet);
   else addPoint(players[turn],-Math.min(auctionBet,scores[players[turn]]));
   finishRound(ok?"كسبت المزاد! +"+auctionBet:"إجابة غير صحيحة. الحل: "+item[1]);
  },"mf-main"));
 }
}
function secret(c,item){
 c.append(heading("🎭 الشخصية السرية"));
 c.append(para("مرروا الجهاز للاعب "+players[turn]+" وحده ليشوف الشخصية."));
 const reveal=button("اكشف الشخصية سرًا",()=>{
  reveal.disabled=true;
  c.append(heading(item));
  c.append(para("خبّي الشاشة عن باقي اللاعبين، وبعدها جاوب عن أسئلتهم بنعم أو لا."));
  c.append(button("خمنوا صح! + نقطة",()=>finishRound("تم اكتشاف الشخصية!",1),"mf-main"));
  c.append(button("لم يعرفوا الشخصية",()=>finishRound("الشخصية كانت: "+item)));
 });
 c.append(reveal);
}
function answer(c,item,success,prefix=""){
 c.append(heading(item[0]));
 const inp=make("input","");
 inp.placeholder="اكتب الحل هنا";
 c.append(inp,button("تحقق من الإجابة",()=>{
  const ok=inp.value.trim().toLowerCase()===item[1].toLowerCase();
  finishRound(ok?success:prefix+item[1],ok?1:0);
 },"mf-main"));
}
function quick(c,item){
 c.append(heading(item[0]));
 c.append(para("اختار بسرعة، وبعدها اشرح السبب في جملة واحدة."));
 item[1].forEach(o=>c.append(button(o,()=>finishRound("اختيارك: "+o+" — + نقطة",1),"mf-option")));
}
function hints(c,item){
 c.append(heading("💡 خمن الكلمة"));
 let stage=0;
 const display=para("التلميح الأول: "+item[0]);
 c.append(display);
 c.append(button("التلميح التالي",()=>{
  stage++;
  if(stage===1)display.textContent="التلميح الثاني: "+item[1];
  if(stage===2)display.textContent="التلميح الثالث: "+item[2];
  if(stage>=3){
   display.textContent="الإجابة: "+item[3];
   c.append(button("عرفتها! + نقطة",()=>finishRound("إجابة صحيحة!",1),"mf-main"));
  }
 }));
 c.append(button("أظهر الإجابة",()=>{
  display.textContent="الإجابة: "+item[3];
  c.append(button("الجولة التالية",next,"mf-main"));
 }));
}
function duel(c,item){
 const opponent=players[(turn+1)%players.length];
 c.append(heading("المواجهة: "+players[turn]+" ضد "+opponent));
 c.append(para(item[0]));
 const inp=make("input","");
 inp.placeholder="إجابة "+players[turn];
 c.append(inp,button("تأكيد الإجابة",()=>{
  const first=inp.value.trim().toLowerCase()===item[1].toLowerCase();
  if(first)addPoint(players[turn],1);
  c.append(para(first?"إجابة صحيحة!":"الإجابة الصحيحة: "+item[1]));
  const inp2=make("input","");
  inp2.placeholder="إجابة "+opponent;
  c.append(inp2,button("تأكيد إجابة اللاعب الثاني",()=>{
   const second=inp2.value.trim().toLowerCase()===item[1].toLowerCase();
   if(second)addPoint(opponent,1);
   finishRound("انتهت المواجهة!",0);
  },"mf-main"));
 }));
}
function treasure(c,item){
 c.append(heading("🗝️ مرحلة "+(keys+1)+" من 4"));
 c.append(para(item[0]));
 const inp=make("input","");
 inp.placeholder="اكتب الحل";
 c.append(inp,button("استخدم المفتاح",()=>{
  const ok=inp.value.trim().toLowerCase()===item[1].toLowerCase();
  if(!ok){finishRound("حاولوا مرة أخرى! الحل: "+item[1]);return;}
  keys++;
  addPoint(players[turn],1);
  if(keys>=4){
   c.append(heading("🎉 فتحتم الكنز!"));
   c.append(para("جمعتم أربعة مفاتيح ونجحتم في المغامرة."));
   c.append(button("اعرضوا النتيجة",final,"mf-main"));
  }else{
   c.append(heading("🔑 حصلتم على مفتاح!"));
   c.append(button("المرحلة التالية",next,"mf-main"));
  }
 },"mf-main"));
}

// نضيف الألعاب العشرة إلى قائمة التحديات الموجودة
function inject(){
 const grid=layer.querySelector(".mf-grid");
 if(!grid || grid.dataset.extra10==="yes")return;
 grid.dataset.extra10="yes";
 games.forEach(g=>{
  const c=card();
  c.append(button(g.name,()=>intro(g.id),"mf-game"));
  c.append(make("p","mf-muted",g.desc));
  grid.append(c);
 });
}
new MutationObserver(inject).observe(layer,{childList:true,subtree:true});
inject();

})();


/* ==================================================
   MYSTERY FILES — THE WEB + ESCAPE WORLDS
   إضافة مستقلة — الصقيها في آخر script.js
================================================== */
(() => {
"use strict";

if (window.__MF_WEB_ESCAPE_V1__) return;
window.__MF_WEB_ESCAPE_V1__ = true;

const $ = id => document.getElementById(id);
const make = (tag, cls, txt) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt !== undefined) e.textContent = txt;
  return e;
};
const button = (txt, fn, cls = "") => {
  const b = make("button", cls, txt);
  b.type = "button";
  b.onclick = fn;
  return b;
};
const shuffle = arr => [...arr].sort(() => Math.random() - .5);

const style = make("style");
style.textContent = `
#mfNewLayer {
 position:fixed; inset:0; z-index:100001; overflow:auto;
 display:none; padding:16px;
 color:#fff; font-family:inherit;
 background:
 radial-gradient(circle at 80% 10%,#63316f 0,transparent 34%),
 radial-gradient(circle at 10% 90%,#713d20 0,transparent 30%),
 linear-gradient(145deg,#090817,#17102c 58%,#24132b);
}
#mfNewLayer * {box-sizing:border-box}
#mfNewLayer .nw-wrap {max-width:900px;margin:12px auto}
#mfNewLayer .nw-card {
 background:#ffffff12;border:1px solid #ffffff28;
 border-radius:20px;padding:20px;margin:13px 0;
 box-shadow:0 12px 35px #0004;
}
#mfNewLayer h1,#mfNewLayer h2,#mfNewLayer h3 {
 color:#ffc36e;text-align:center;
}
#mfNewLayer .nw-desc {
 text-align:center;line-height:1.9;color:#eee0f5;
}
#mfNewLayer .nw-grid {
 display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));
 gap:12px;
}
#mfNewLayer button {
 font:inherit;cursor:pointer;border:1px solid #ffffff20;
 border-radius:13px;padding:13px 16px;margin:5px;
 color:white;font-weight:bold;
 background:linear-gradient(120deg,#914a91,#d77b3e);
}
#mfNewLayer button:disabled {opacity:.45;cursor:not-allowed}
#mfNewLayer button.nw-dark {background:#342449}
#mfNewLayer input,#mfNewLayer select {
 width:100%;padding:13px;border-radius:11px;
 border:1px solid #b68ac0;background:#fff;color:#21172b;
 font:inherit;margin:6px 0;
}
#mfNewLayer .nw-object {
 display:block;width:100%;text-align:right;
 background:#352447;margin:9px 0;
}
#mfNewLayer .nw-clue {
 background:#ffffff16;border:1px solid #ffc36e66;
 border-radius:12px;padding:12px;margin:8px 0;line-height:1.8;
}
#mfNewLayer .nw-muted {color:#d6c7df;font-size:14px}
#mfNewLayer .nw-top {
 display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;
}
#mfNewLayer .nw-success {color:#9ff0bc}
#mfNewLayer .nw-lock {opacity:.55}
@media(max-width:550px) {
 #mfNewLayer{padding:9px}
 #mfNewLayer .nw-card{padding:13px}
}
`;
document.head.appendChild(style);

const layer = make("div");
layer.id = "mfNewLayer";
document.body.appendChild(layer);

function show(node) {
  layer.innerHTML = "";
  const wrap = make("div","nw-wrap");
  wrap.append(node);
  layer.append(wrap);
  layer.style.display = "block";
}
function hide() {
  layer.style.display = "none";
}
function card() { return make("div","nw-card"); }
function heading(t) { return make("h2","",t); }
function desc(t) { return make("p","nw-desc",t); }
function back(fn) { return button("↩ رجوع",fn,"nw-dark"); }

/* =========================================
   1 — شبكة الأكاذيب THE WEB
========================================= */

const webRoles = [
 {
  name:"🕵️ المحقق",
  info:"وجدت في سجل المكتب أن ياسر كان آخر شخص دخل غرفة المستندات."
 },
 {
  name:"👁️ الشاهد",
  info:"سمعت صوت درج يُغلق بعد انتهاء الاجتماع، ولم يكن الجميع قد غادروا."
 },
 {
  name:"🔎 محلل الأدلة",
  info:"على غلاف المستند أثر حبر أزرق، وياسر كان يستخدم قلمًا أزرق في الاجتماع."
 },
 {
  name:"⏳ حارس الوقت",
  info:"ساعة القاعة متأخرة 10 دقائق عن ساعة سجل الدخول. لا تعتمدوا على الوقت الظاهر وحده."
 },
 {
  name:"🎭 صاحب الرواية المتغيرة",
  info:"مهمتك السرية: حاول التشكيك في دليل واحد أثناء النقاش، لكن لا تكشف بطاقتك. أنت لا تعرف الحقيقة كاملة."
 }
];

const webClues = [
 "سجل الدخول يثبت أن ياسر دخل غرفة المستندات.",
 "غلاف الملف عليه أثر حبر أزرق.",
 "سلمى قالت إنها غادرت قبل نهاية الاجتماع.",
 "فادي أكد أن المستند كان موجودًا بعد بداية الاجتماع.",
 "ساعة القاعة متأخرة 10 دقائق عن سجل الدخول.",
 "لا يوجد دليل يثبت أن نور دخلت غرفة المستندات."
];

function openWeb() {
  hide();
  const old = $("mfChallengeLayer");
  if (old) old.style.display = "none";

  const root = card();
  root.append(
    heading("🕸️ شبكة الأكاذيب"),
    desc("اجمعوا أجزاء الحقيقة. كل لاعب يعرف شيئًا مختلفًا، لكن لا أحد يملك القصة كاملة.")
  );
  root.append(
    desc("القضية: اختفى مستند مهم بعد الاجتماع الأخير. أربعة أشخاص لديهم روايات مختلفة.")
  );

  const mode = make("select");
  mode.innerHTML = `
    <option value="group">اللعب الجماعي — نفس الجهاز</option>
    <option value="solo">اللعب الفردي</option>
  `;
  root.append(make("h3","","اختاروا طريقة اللعب"),mode);

  const names = make("div");
  const nameInputs = [];
  const count = make("select");
  [3,4,5].forEach(n => {
    const op = make("option","",""+n+" لاعبين");
    op.value = n;
    count.append(op);
  });
  root.append(make("h3","","عدد اللاعبين"),count);

  function drawNames() {
    names.innerHTML = "";
    nameInputs.length = 0;
    if (mode.value === "solo") {
      names.append(desc("ستكون أنت المحقق، وستظهر لك الأدلة والشخصيات."));
      return;
    }
    for (let i=0;i<Number(count.value);i++) {
      const input = make("input");
      input.placeholder = "اسم اللاعب "+(i+1);
      input.maxLength = 20;
      names.append(input);
      nameInputs.push(input);
    }
  }
  mode.onchange = drawNames;
  count.onchange = drawNames;
  root.append(names);
  drawNames();

  root.append(button("ابدأ القضية 🗂️",() => {
    const players = mode.value === "solo"
      ? ["المحقق"]
      : nameInputs.map(x=>x.value.trim()).filter(Boolean);

    if (mode.value === "group" &&
        (players.length !== Number(count.value) || new Set(players).size !== players.length)) {
      alert("اكتبوا أسماء مختلفة لكل اللاعبين.");
      return;
    }
    dealWeb(players,mode.value);
  },""));
  root.append(back(() => {
    hide();
    const old = $("mfChallengeLayer");
    if (old) {
      old.style.display = "block";
      const b = $("mfChallengesHomeBtn");
      if (b) b.click();
    }
  }));
  show(root);
}

function dealWeb(players,mode) {
  const roles = shuffle(webRoles.slice(0,players.length));
  let index = 0;
  const root = card();
  root.append(heading("🎴 توزيع الأدوار السرية"));
  root.append(desc("كل لاعب يشوف بطاقته وحده، وبعدها يخفيها ويمرر الجهاز للي بعده."));
  const reveal = button("إظهار البطاقة");
  root.append(reveal);
  reveal.onclick = () => {
    root.innerHTML = "";
    const role = roles[index];
    root.append(
      heading(players[index]),
      heading(role.name),
      desc(role.info),
      desc("احتفظ بمعلومتك لنفسك حتى يبدأ النقاش.")
    );
    root.append(button(index === players.length-1 ? "انتهى التوزيع — ابدأ النقاش" : "إخفاء وتمرير الجهاز",() => {
      index++;
      if (index >= players.length) discussion();
      else dealNext();
    }));
  };

  function dealNext() {
    root.innerHTML = "";
    root.append(
      heading("🎴 دور اللاعب التالي"),
      desc("مرروا الجهاز إلى "+players[index]+" فقط."),
      button("إظهار البطاقة",() => reveal.click())
    );
    show(root);
  }
  function discussion() {
    const board = card();
    board.append(
      heading("📂 لوحة التحقيق"),
      desc("ناقشوا المعلومات التي حصلتم عليها، ثم راجعوا الأدلة العامة.")
    );
    webClues.forEach((clue,i) => {
      const line = make("div","nw-clue");
      line.textContent = "الدليل "+(i+1)+": "+clue;
      board.append(line);
    });
    board.append(
      make("h3","","الشخصيات محل التحقيق"),
      desc("ياسر — سلمى — فادي — نور"),
      desc("خذوا وقتكم في النقاش، ثم صوّتوا على الشخص الذي نقل المستند.")
    );
    board.append(button("انتقلوا للتصويت",() => voteWeb(players)));
    show(board);
  }
  show(root);
}

function voteWeb(players) {
  const root = card();
  root.append(
    heading("🗳️ التصويت النهائي"),
    desc("كل لاعب يختار اسمًا، ثم اكشفوا النتيجة.")
  );
  const votes = [];
  players.forEach(p => {
    const row = make("div","nw-clue");
    row.append(make("strong","",p));
    const select = make("select");
    ["ياسر","سلمى","فادي","نور"].forEach(name => {
      const op = make("option","",name);
      op.value = name;
      select.append(op);
    });
    row.append(select);
    votes.push(select);
    root.append(row);
  });
  root.append(button("اكشفوا الحقيقة 🔍",() => {
    const tally = {};
    votes.forEach(v => tally[v.value] = (tally[v.value]||0)+1);
    const max = Math.max(...Object.values(tally));
    const winners = Object.keys(tally).filter(k=>tally[k]===max);
    const result = card();
    result.append(heading("📜 نتيجة التحقيق"));
    if (winners.length > 1) {
      result.append(desc("التصويت متعادل بين: "+winners.join(" و ")));
    } else if (winners[0] === "ياسر") {
      result.append(desc("🎉 أحسنتم! وصلتم إلى الشخص الصحيح."));
    } else {
      result.append(desc("لم تصلوا للحل هذه المرة. راجعوا الأدلة."));
    }
    result.append(
      make("div","nw-clue","الحقيقة: ياسر نقل المستند. سجل الدخول وأثر الحبر الأزرق يربطانه بالمستند."),
      button("العبوا قضية جديدة",openWeb),
      back(() => openWeb())
    );
    show(result);
  }));
  root.append(back(openWeb));
  show(root);
}

/* =========================================
   2 — عالم الهروب
========================================= */

const worlds = [
 {
  name:"🏰 القصر المسكون",
  desc:"قصر قديم هادئ، وفيه سر مفتاح الغرفة العلوية.",
  rooms:[
   {
    name:"المكتبة القديمة",
    intro:"باب المكتبة مغلق. افحصوا الأشياء الموجودة حولكم.",
    spots:[
     ["🕰️ الساعة","على الساعة رقم 7 مضاء بوضوح."],
     ["📖 الكتاب","ملاحظة داخل الكتاب تقول: موعد اللقاء كان الساعة السابعة."]
    ],
    question:"في أي ساعة كان موعد اللقاء؟",
    answer:["7","٧","السابعة"],
    hint:"راجعوا الملاحظة الموجودة داخل الكتاب."
   },
   {
    name:"المطبخ",
    intro:"وجدتم وصفة صغيرة، لكن عدد الأكواب مفقود.",
    spots:[
     ["🥛 الأكواب","ثلاثة أكواب موضوعة على الطاولة."],
     ["📜 الوصفة","الملاحظة تقول: نحتاج ثلاثة أكواب لإكمال الوصفة."]
    ],
    question:"كم كوبًا تحتاج الوصفة؟",
    answer:["3","٣","ثلاثة"],
    hint:"عدد الأكواب ظاهر على الطاولة."
   },
   {
    name:"الغرفة العلوية",
    intro:"الصندوق الأخير يحتاج رقمًا من ثلاثة أرقام.",
    spots:[
     ["🗝️ المفتاح","على المفتاح رقم 3."],
     ["🖼️ اللوحة","خلف اللوحة رقم 1."],
     ["📦 الصندوق","على الصندوق رقم 4."]
    ],
    question:"اكتب الأرقام بالترتيب: المفتاح، اللوحة، الصندوق.",
    answer:["314"],
    hint:"اجمع الأرقام التي وجدتموها بالترتيب المطلوب."
   }
  ]
 },
 {
  name:"🖼️ سر المتحف",
  desc:"معروضات غامضة ورموز مخفية في قاعات المتحف.",
  rooms:[
   {
    name:"قاعة التماثيل",
    intro:"ثلاثة تماثيل تحمل أرقامًا صغيرة.",
    spots:[
     ["🗿 التمثال الأول","على القاعدة الرقم 1."],
     ["🗿 التمثال الثاني","على القاعدة الرقم 2."],
     ["🗿 التمثال الثالث","على القاعدة الرقم 3."]
    ],
    question:"كم عدد التماثيل؟",
    answer:["3","٣","ثلاثة"],
    hint:"عدّوا التماثيل الثلاثة."
   },
   {
    name:"غرفة التخزين",
    intro:"صناديق التخزين ليست متشابهة.",
    spots:[
     ["📦 الصندوق الأول","عليه نجمة واحدة."],
     ["📦 الصندوق الثاني","عليه نجمتان."],
     ["📦 الصندوق الثالث","عليه نجمة واحدة."]
    ],
    question:"كم نجمة توجد على الصناديق كلها؟",
    answer:["4","٤","أربعة"],
    hint:"نجمة + نجمتان + نجمة."
   },
   {
    name:"غرفة التحكم",
    intro:"لوحة التحكم تحتاج الرمز الذي وجدتموه.",
    spots:[
     ["🔴 الزر الأحمر","تحته الرقم 2."],
     ["🟡 الزر الأصفر","تحته الرقم 5."],
     ["🔵 الزر الأزرق","تحته الرقم 8."]
    ],
    question:"اكتبوا الأرقام بالترتيب: الأحمر ثم الأصفر ثم الأزرق.",
    answer:["258"],
    hint:"رتّبوا أرقام الأزرار حسب ألوانها."
   }
  ]
 },
 {
  name:"🧪 المختبر السري",
  desc:"تجارب علمية وأوراق ملاحظات تقودكم إلى الرمز.",
  rooms:[
   {
    name:"قاعة التجارب",
    intro:"راجعوا نتائج التجربة قبل تشغيل الجهاز.",
    spots:[
     ["🧫 العينة الأولى","النتيجة رقم 2."],
     ["🧫 العينة الثانية","النتيجة رقم 4."],
     ["🧫 العينة الثالثة","النتيجة رقم 6."]
    ],
    question:"ما نتيجة العينة الثالثة؟",
    answer:["6","٦","ستة"],
    hint:"ابحثوا عن العينة الثالثة."
   },
   {
    name:"مكتب الباحث",
    intro:"دفتر الباحث يحتوي على رقم مهم.",
    spots:[
     ["📓 الدفتر","مجموع 20 و22 مكتوب في الصفحة الأخيرة."],
     ["🖊️ القلم","على القلم علامة صغيرة على شكل نجمة."]
    ],
    question:"ما ناتج 20 + 22؟",
    answer:["42","٤٢","اثنان وأربعون"],
    hint:"اجمعوا العددين الموجودين في الدفتر."
   },
   {
    name:"غرفة الأجهزة",
    intro:"ثلاث شاشات تعرض أرقامًا مختلفة.",
    spots:[
     ["🖥️ الشاشة الأولى","الرقم 7."],
     ["🖥️ الشاشة الثانية","الرقم 3."],
     ["🖥️ الشاشة الثالثة","الرقم 1."]
    ],
    question:"اكتبوا أرقام الشاشات بالترتيب.",
    answer:["731"],
    hint:"استخدموا ترتيب الشاشات من الأولى إلى الثالثة."
   }
  ]
 },
 {
  name:"🏛️ المعبد المفقود",
  desc:"معبد قديم مليء بالرموز والأبواب السرية.",
  rooms:[
   {
    name:"قاعة الرموز",
    intro:"الرموز على الجدار تخفي عددًا.",
    spots:[
     ["☀️ رمز الشمس","تحته نقطة واحدة."],
     ["🌙 رمز القمر","تحته نقطتان."],
     ["⭐ رمز النجمة","تحته ثلاث نقاط."]
    ],
    question:"كم نقطة تحت رمز النجمة؟",
    answer:["3","٣","ثلاثة"],
    hint:"انظروا إلى رمز النجمة."
   },
   {
    name:"ممر النقوش",
    intro:"نقش قديم يطلب ترتيب ثلاثة رموز.",
    spots:[
     ["☀️ الشمس","النقش يقول: الشمس أولًا."],
     ["🌙 القمر","النقش يقول: القمر ثانيًا."],
     ["⭐ النجمة","النقش يقول: النجمة ثالثًا."]
    ],
    question:"ما الرمز الذي يأتي ثانيًا؟",
    answer:["القمر","🌙"],
    hint:"اقرؤوا النقوش الثلاثة."
   },
   {
    name:"باب الكنز",
    intro:"آخر باب يحتاج الرمز النهائي.",
    spots:[
     ["🔑 المفتاح","الرقم 4."],
     ["📜 الورقة","الرقم 1."],
     ["💎 الحجر","الرقم 9."]
    ],
    question:"اكتبوا الأرقام بالترتيب: المفتاح، الورقة، الحجر.",
    answer:["419"],
    hint:"رتّبوا الأرقام حسب أسماء الأشياء."
   }
  ]
 }
];

let unlocked = 2;
let solved = [];
let escapePlayers = [];
let escapeMode = "solo";
let currentWorld = 0;
let currentRoom = 0;
let found = [];
let turn = 0;

function openEscape() {
  hide();
  const old = $("mfChallengeLayer");
  if (old) old.style.display = "none";
  const root = card();
  root.append(
    heading("🚪 عالم الهروب"),
    desc("أربع مغامرات، وكل عالم فيه غرف وأدلة وأقفال. افتحوا الأسرار واحدة وراء الأخرى.")
  );
  const mode = make("select");
  mode.innerHTML = `
    <option value="solo">اللعب الفردي</option>
    <option value="group">اللعب الجماعي — نفس الجهاز</option>
  `;
  root.append(make("h3","","طريقة اللعب"),mode);
  const names = make("div");
  root.append(names);
  function drawInputs() {
    names.innerHTML = "";
    if (mode.value === "group") {
      for (let i=0;i<2;i++) {
        const inp = make("input");
        inp.placeholder = "اسم اللاعب "+(i+1);
        names.append(inp);
      }
      names.append(button("+ إضافة لاعب",() => {
        const inp = make("input");
        inp.placeholder = "اسم لاعب إضافي";
        names.insertBefore(inp,names.lastChild);
      }));
    }
  }
  mode.onchange = drawInputs;
  root.append(button("ادخلوا المغامرة",() => {
    escapeMode = mode.value;
    escapePlayers = escapeMode === "group"
      ? [...names.querySelectorAll("input")].map(x=>x.value.trim()).filter(Boolean)
      : ["المحقق"];
    if (escapeMode === "group" && escapePlayers.length < 2) {
      alert("اكتبوا اسم لاعبين على الأقل.");
      return;
    }
    turn = 0;
    worldMenu();
  }));
  root.append(back(() => {
    hide();
    const home = $("home");
    if (home) home.hidden = false;
  }));
  show(root);
}

function worldMenu() {
  const root = card();
  root.append(
    heading("🗺️ اختاروا عالم الهروب"),
    desc("العالمان الأول والثاني مفتوحان. حلّوا العالم الثاني لفتح المختبر، ثم حلّوا المختبر لفتح المعبد.")
  );
  const grid = make("div","nw-grid");
  worlds.forEach((w,i) => {
    const c = card();
    const isOpen = i < unlocked || solved.includes(i);
    c.classList.toggle("nw-lock",!isOpen);
    c.append(
      heading(w.name),
      desc(w.desc),
      desc(solved.includes(i) ? "✅ تم حل هذا العالم" : isOpen ? "🔓 مفتوح" : "🔒 مغلق")
    );
    c.append(button(isOpen ? "ادخل العالم" : "مغلق 🔒",() => {
      if (!isOpen) return;
      currentWorld = i;
      currentRoom = 0;
      roomScreen();
    }));
    grid.append(c);
  });
  root.append(grid,back(() => {
    hide();
    if ($("home")) $("home").hidden = false;
  }));
  show(root);
}

function roomScreen() {
  const world = worlds[currentWorld];
  const room = world.rooms[currentRoom];
  found = [];
  const root = card();
  root.append(
    heading(world.name),
    desc("الغرفة "+(currentRoom+1)+" من "+world.rooms.length),
    heading("🚪 "+room.name),
    desc(room.intro)
  );
  const turnInfo = desc(
    escapeMode === "group"
      ? "دور اللاعب: "+escapePlayers[turn]
      : "أنت المحقق المسؤول عن فتح الغرفة."
  );
  root.append(turnInfo);

  const clueBox = make("div");
  const spotsBox = make("div");
  room.spots.forEach((spot,i) => {
    const b = button(spot[0],() => {
      if (found.includes(i)) return;
      found.push(i);
      const clue = make("div","nw-clue","🔎 "+spot[1]);
      clueBox.append(clue);
      b.disabled = true;
      if (escapeMode === "group") {
        turn = (turn+1) % escapePlayers.length;
        turnInfo.textContent = "دور اللاعب: "+escapePlayers[turn];
      }
      if (found.length === room.spots.length) {
        solveBox.disabled = false;
        solveBox.textContent = "كل الأدلة اتجمعت — افتحوا القفل";
      }
    },"nw-object");
    spotsBox.append(b);
  });
  root.append(
    make("h3","","افحصوا الأشياء"),
    spotsBox,
    make("h3","","دفتر الأدلة"),
    clueBox
  );

  const solveBox = button("اجمعوا الأدلة أولًا",() => {}, "");
  solveBox.disabled = true;
  root.append(
    heading("🔐 القفل"),
    desc(room.question)
  );
  const answer = make("input");
  answer.placeholder = "اكتبوا الرمز أو الإجابة";
  root.append(answer,solveBox);

  solveBox.onclick = () => {
    const value = answer.value.trim().toLowerCase();
    const ok = room.answer.some(a=>a.toLowerCase()===value);
    if (!ok) {
      feedback.textContent = "❌ الرمز غير صحيح. راجعوا الأدلة أو استخدموا التلميح.";
      return;
    }
    feedback.textContent = "🔓 ممتاز! تم فتح الغرفة.";
    solveBox.disabled = true;
    answer.disabled = true;
    const next = button(
      currentRoom === world.rooms.length-1 ? "إنهاء العالم 🏆" : "الغرفة التالية ➜",
      () => {
        if (currentRoom < world.rooms.length-1) {
          currentRoom++;
          roomScreen();
        } else {
          finishWorld();
        }
      }
    );
    root.append(next);
  };

  const feedback = make("p","nw-desc");
  root.append(feedback);
  root.append(button("💡 تلميح",() => {
    feedback.textContent = "تلميح: "+room.hint;
  },"nw-dark"));
  root.append(back(worldMenu));
  show(root);
}

function finishWorld() {
  if (!solved.includes(currentWorld)) solved.push(currentWorld);
  if (currentWorld === 1) unlocked = Math.max(unlocked,3);
  if (currentWorld === 2) unlocked = Math.max(unlocked,4);

  const root = card();
  root.append(
    heading("🎉 تم حل العالم!"),
    desc("فتحتوا كل غرف "+worlds[currentWorld].name+" وجمعتوا الأدلة المطلوبة.")
  );
  if (currentWorld === 1) {
    root.append(desc("✨ تم فتح المختبر السري!"));
  }
  if (currentWorld === 2) {
    root.append(desc("✨ تم فتح المعبد المفقود!"));
  }
  if (currentWorld === 3) {
    root.append(desc("🏆 أنهيتم عوالم الهروب الأربعة!"));
  }
  root.append(
    button("اختاروا عالمًا آخر",worldMenu),
    button("العودة للرئيسية",() => {
      hide();
      if ($("home")) $("home").hidden = false;
    })
  );
  show(root);
}

/* =========================================
   أزرار الدخول والربط بالقائمة الموجودة
========================================= */

function addEscapeHomeButton() {
  const home = $("home");
  if (!home || $("mfEscapeHomeButton")) return;

  const b = button("🚪 عالم الهروب",openEscape);
  b.id = "mfEscapeHomeButton";
  b.style.cssText =
    "display:block;width:100%;max-width:420px;margin:12px auto;padding:16px;font-size:19px";

  const challengeButton = $("mfChallengesHomeBtn");
  const partyButton = [...home.querySelectorAll("button")]
    .find(x=>x.textContent.includes("سهرة الأصدقاء"));

  if (challengeButton) challengeButton.insertAdjacentElement("afterend",b);
  else if (partyButton) partyButton.insertAdjacentElement("afterend",b);
  else home.append(b);
}

function addWebChallengeButton() {
  const old = $("mfChallengeLayer");
  if (!old) return;
  const grid = old.querySelector(".mf-grid");
  if (!grid || grid.querySelector("[data-mf-web]")) return;

  const c = make("div","mf-card");
  c.append(
    button("🕸️ شبكة الأكاذيب",openWeb,"mf-game"),
    make("p","mf-muted","أدوار سرية، أدلة متضاربة، نقاش وتصويت.")
  );
  c.querySelector("button").dataset.mfWeb = "yes";
  grid.append(c);
}

addEscapeHomeButton();
addWebChallengeButton();

new MutationObserver(() => {
  addEscapeHomeButton();
  addWebChallengeButton();
}).observe(document.body,{childList:true,subtree:true});

})();




/* =========================================================
   MYSTERY FILES — MINI WORLDS / 20 FRIEND CHALLENGES
   Independent add-on. Preserves the existing game systems.
========================================================= */
(() => {
"use strict";
if (window.__MF_MINIWORLDS_20__) return;
window.__MF_MINIWORLDS_20__ = true;

const style = document.createElement("style");
style.textContent = `
#mfMiniWorlds{position:fixed;inset:0;z-index:100002;display:none;overflow:auto;padding:24px 15px;color:#f6f0e5;font-family:Arial,sans-serif;background:radial-gradient(ellipse at 50% 0%,#28344b 0%,transparent 50%),linear-gradient(135deg,#050912,#101a2a 55%,#080d17)}
#mfMiniWorlds:before{content:"";position:fixed;inset:0;pointer-events:none;opacity:.15;background-image:linear-gradient(90deg,transparent 49.8%,#b68b4c 50%,transparent 50.2%),linear-gradient(transparent 49.8%,#b68b4c 50%,transparent 50.2%);background-size:72px 72px;mask-image:linear-gradient(to bottom,black,transparent 80%)}
#mfMiniWorlds *{box-sizing:border-box}#mfMiniWorlds .mw-wrap{max-width:1120px;margin:auto;position:relative}
#mfMiniWorlds .mw-top{display:flex;justify-content:space-between;align-items:center;gap:15px;border-bottom:1px solid #a7834c55;padding-bottom:18px;margin-bottom:20px}
#mfMiniWorlds h2,#mfMiniWorlds h3{color:#f0ce8d;margin:7px 0}#mfMiniWorlds .mw-kicker,#mfMiniWorlds .mw-eyebrow,#mfMiniWorlds .mw-world-no{font-size:10px;letter-spacing:2px;color:#bd9b66;font-weight:800}
#mfMiniWorlds .mw-sub{color:#b8c3d4;line-height:1.8;margin:6px 0}#mfMiniWorlds button{cursor:pointer;border:1px solid #d4ae70;border-radius:11px;padding:12px 17px;background:linear-gradient(135deg,#f0d39b,#a97c3d);color:#17120b;font-weight:800;margin:5px;font-size:14px;transition:.2s}#mfMiniWorlds button:hover{transform:translateY(-2px);filter:brightness(1.08)}#mfMiniWorlds button.mw-ghost{background:#17243a;color:#f5efe3;border-color:#65748b}#mfMiniWorlds button:disabled{opacity:.45;cursor:not-allowed;transform:none}
#mfMiniWorlds .mw-panel{max-width:790px;margin:20px auto;padding:23px;border:1px solid #806642;border-radius:20px;background:linear-gradient(145deg,#152237ed,#0c1422f2);box-shadow:0 18px 55px #0009;position:relative;overflow:hidden}#mfMiniWorlds .mw-panel:after{content:"";position:absolute;width:230px;height:230px;border:1px solid #c59a5a22;border-radius:50%;right:-120px;top:-130px;box-shadow:0 0 0 18px #c59a5a09,0 0 0 38px #c59a5a06;pointer-events:none}#mfMiniWorlds .mw-panel-head{position:relative;z-index:1}
#mfMiniWorlds .mw-add-row{display:flex;gap:7px;flex-wrap:wrap;margin:16px 0}#mfMiniWorlds input{width:min(100%,350px);padding:13px;border-radius:10px;border:1px solid #8b754e;background:#091321;color:#fff}#mfMiniWorlds .mw-player-list{min-height:30px}#mfMiniWorlds .mw-player{display:inline-flex;align-items:center;gap:9px;padding:8px 10px;margin:4px;border-radius:10px;background:#24344b;color:#f8e7c1;border:1px solid #53627a}#mfMiniWorlds .mw-player b{color:#eacb8e}#mfMiniWorlds .mw-remove{margin:0!important;padding:1px 7px!important;background:#4a2630!important;color:white!important;border:0!important}#mfMiniWorlds .mw-hint{font-size:12px;color:#aebbd0;margin-top:12px}
#mfMiniWorlds .mw-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:15px;margin:20px 0 45px}#mfMiniWorlds .mw-card{position:relative;overflow:hidden;border:1px solid #74603f;border-radius:17px;background:linear-gradient(145deg,#1b2b43,#101827);box-shadow:0 12px 28px #0007;transition:.25s}#mfMiniWorlds .mw-card:hover{transform:translateY(-5px);border-color:#e8c27c;box-shadow:0 17px 35px #0009}#mfMiniWorlds .mw-card-art{height:100px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;background:radial-gradient(circle at 50% 60%,#b18a4a55,transparent 45%),linear-gradient(135deg,#111d30,#26344b)}#mfMiniWorlds .mw-card-art span{font-size:43px;filter:drop-shadow(0 5px 12px #0009);z-index:1}#mfMiniWorlds .mw-card-art i{position:absolute;width:140px;height:140px;border:1px solid #d3ae7133;border-radius:50%;animation:mwOrbit 14s linear infinite}#mfMiniWorlds .mw-card-art i:nth-child(2){width:95px;height:95px;animation-direction:reverse}#mfMiniWorlds .mw-card-art i:nth-child(3){width:190px;height:190px}#mfMiniWorlds .mw-card-body{padding:14px}#mfMiniWorlds .mw-card h3{font-size:17px}#mfMiniWorlds .mw-card p{font-size:12px;line-height:1.7;color:#bac5d5;min-height:42px}#mfMiniWorlds .mw-start{width:100%;display:flex;justify-content:space-between;align-items:center;margin:9px 0 0}
#mfMiniWorlds .mw-brief{display:flex;gap:16px;align-items:center;padding:20px;margin:18px 0;border-radius:15px;background:#0b1422;border:1px solid #52617a}#mfMiniWorlds .mw-brief-icon{font-size:44px;min-width:65px;text-align:center}#mfMiniWorlds .mw-brief p{color:#c4cfdd;line-height:1.8;margin:5px 0}#mfMiniWorlds .mw-rules{display:flex;gap:9px;flex-wrap:wrap;margin:15px 0 22px}#mfMiniWorlds .mw-rules span{background:#24344b;border:1px solid #56657b;border-radius:30px;padding:8px 12px;font-size:12px;color:#e9d5b0}
#mfMiniWorlds .mw-secret-stage{display:grid;place-items:center;padding:18px 0}#mfMiniWorlds .mw-stamp{font-size:10px;letter-spacing:4px;color:#d6a66a;border:1px solid #a87948;padding:6px 14px;transform:rotate(-5deg);margin-bottom:10px}#mfMiniWorlds .mw-secret-card{width:min(100%,430px);min-height:230px;border:1px solid #b18a4e;border-radius:18px;background:radial-gradient(circle at 50% 0%,#35445c,#101a2a 70%);box-shadow:0 15px 40px #0009;text-align:center;padding:25px}#mfMiniWorlds .mw-secret-symbol{font-size:30px;color:#d9b777}#mfMiniWorlds .mw-secret-word{font-size:24px;font-weight:900;color:#f2cf91;margin:18px 0;min-height:32px}
#mfMiniWorlds .mw-turn-card{padding:20px;border-radius:16px;background:#0a1422;border:1px solid #58677e;margin:18px 0}#mfMiniWorlds .mw-turn-number{font-size:36px;color:#e8c783;font-weight:900}#mfMiniWorlds .mw-clue-log{display:flex;flex-direction:column;gap:6px;margin-top:12px;color:#c6d0df;font-size:13px}#mfMiniWorlds .mw-clue-log span{padding:7px 10px;background:#1b2a40;border-radius:8px}#mfMiniWorlds .mw-vote-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}
#mfMiniWorlds .mw-mission-strip{display:flex;justify-content:space-between;color:#e5c17e;font-size:12px;font-weight:800;letter-spacing:1px;margin:15px 0}#mfMiniWorlds .mw-progress{height:7px;background:#29364a;border-radius:9px;overflow:hidden;margin:12px 0 20px}#mfMiniWorlds .mw-progress i{display:block;height:100%;background:linear-gradient(90deg,#a77b3c,#f0d39b);transition:width .3s}#mfMiniWorlds .mw-question-scene{display:flex;gap:15px;align-items:center;padding:18px;border-radius:15px;background:linear-gradient(110deg,#1c2b42,#111a29);border:1px solid #6a583e;margin-bottom:15px}#mfMiniWorlds .mw-question-icon{font-size:40px;min-width:55px;text-align:center}#mfMiniWorlds .mw-question-text h3{font-size:19px;line-height:1.7;color:#fff}#mfMiniWorlds .mw-options{display:grid;gap:9px}#mfMiniWorlds .mw-options button{width:100%;text-align:right;margin:0;background:#1a2a40;color:#f6f0e5;border-color:#5b6b82}#mfMiniWorlds .mw-options button.mw-correct{border-color:#77c79c;background:#173c36}#mfMiniWorlds .mw-options button.mw-wrong{border-color:#d77b7b;background:#48252d}#mfMiniWorlds .mw-feedback{min-height:28px;color:#f0ce8d;font-weight:800;margin-top:14px}#mfMiniWorlds .mw-why{color:#b8c5d5;line-height:1.7;font-size:13px}#mfMiniWorlds .mw-turn-label{color:#aebbd0;font-size:12px;margin:12px 0}
#mfMiniWorlds .mw-reveal{text-align:center;padding:20px;border:1px solid #826741;border-radius:16px;background:radial-gradient(circle,#273850,#0d1727)}#mfMiniWorlds .mw-reveal-icon{font-size:42px}#mfMiniWorlds .mw-reveal h2{font-size:30px}#mfMiniWorlds .mw-word-reveal{margin-top:12px;color:#e9cf9c}#mfMiniWorlds .mw-score-list{display:grid;gap:7px;margin:15px 0}#mfMiniWorlds .mw-score-list div{display:flex;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:9px;background:#1a2a40;color:#e8edf4}#mfMiniWorlds .mw-podium{display:flex;justify-content:center;gap:9px;flex-wrap:wrap;margin:20px 0}#mfMiniWorlds .mw-podium-item{display:flex;flex-direction:column;align-items:center;gap:7px;min-width:110px;padding:15px 10px;border:1px solid #7d6744;border-radius:12px;background:#1b2b42}#mfMiniWorlds .mw-podium-item span{font-size:26px}#mfMiniWorlds .mw-podium-item strong{color:#e8c783;font-size:12px}
@keyframes mwOrbit{to{transform:rotate(360deg)}}@media(max-width:600px){#mfMiniWorlds{padding:13px 9px}#mfMiniWorlds .mw-top{align-items:flex-start}#mfMiniWorlds .mw-panel{padding:15px}#mfMiniWorlds .mw-question-scene{align-items:flex-start;padding:13px}#mfMiniWorlds .mw-question-text h3{font-size:16px}#mfMiniWorlds .mw-brief{padding:13px}}
`;
document.head.appendChild(style);

const games = [
["🕵️ العميل السري","اكتشفوا مين العميل من تناقض إجاباته","logic",[
{q:"كل الموجودين قالوا إنهم كانوا في المكتبة. مين إجابته تثير الشك؟",o:["قال إنه قرأ كتابًا","قال إنه سمع جرس المدرسة داخل المكتبة","قال إنه رأى رفوف الكتب"],a:1,why:"جرس المدرسة لا يُسمع عادة داخل المكتبة في هذا الموقف."},
{q:"العميل يعرف معلومة لم تُعلن. ما أقوى استنتاج؟",o:["كان قريبًا من مصدر المعلومة","هو أذكى لاعب","لا يمكن أن يكون عميلًا"],a:0,why:"امتلاك معلومة سرية قد يدل على وصوله لمصدرها."},
{q:"شخص غيّر روايته مرتين. ما التصرف الأذكى؟",o:["اتهامه فورًا","سؤاله عن سبب التغيير ومقارنة التفاصيل","تجاهل كلامه"],a:1,why:"نقارن التفاصيل قبل إصدار الحكم."}
]],
["🔴 الزر الممنوع","اختاروا القرار الصح وسط إغراءات","choice",[
{q:"ظهر زر أحمر مكتوب عليه «لا تضغط». ما القرار الذي يمنحكم معلومة؟",o:["الضغط فورًا","قراءة التعليمات حوله أولًا","إغلاق اللعبة"],a:1,why:"التفاصيل المحيطة قد تكشف القاعدة."},
{q:"الزر يضيء كلما اقتربتم من الإجابة. ماذا تفعلون؟",o:["تضغطون عشوائيًا","تسجلون متى يضيء وتبحثون عن النمط","تضغطون عشر مرات"],a:1,why:"ملاحظة النمط أفضل من العشوائية."},
{q:"ظهر تحذير جديد بعد اختياركم. ما الخطوة التالية؟",o:["تراجعوا القرار السابق","تجاهلوا التحذير","ابدأوا من الصفر فورًا"],a:0,why:"راجعوا أثر الاختيار قبل الاستمرار."}
]],
["🚀 عملية مستحيلة","حلوا خطة المهمة بالترتيب","sequence",[
{q:"رتبوا المهمة: جمع المعلومات، وضع الخطة، التنفيذ، مراجعة النتيجة.",o:["معلومات ← خطة ← تنفيذ ← مراجعة","تنفيذ ← معلومات ← مراجعة ← خطة","خطة ← مراجعة ← معلومات ← تنفيذ"],a:0,why:"ابدأوا بالمعلومات ثم خططوا ونفذوا وراجعوا."},
{q:"قبل بدء أي مهمة جماعية، ما أول شيء؟",o:["توزيع الأدوار","اختيار الفائز","إعلان النهاية"],a:0,why:"توزيع الأدوار يوضح مسؤولية كل شخص."},
{q:"اكتشفتم أن الخطة لا تعمل. ماذا تفعلون؟",o:["تكررونها كما هي","توقفون وتراجعون السبب","تخفون النتيجة"],a:1,why:"التعديل بناءً على المعلومة هو الحل."}
]],
["🪞 العالم المقلوب","اكتشفوا الشيء المختلف","odd",[
{q:"أي كلمة لا تنتمي للمجموعة؟",o:["مرآة","نافذة","موزة"],a:2,why:"الأوليان أشياء قد تعكس أو تمرر الرؤية."},
{q:"أي عنصر يكسر النمط: شمال، شرق، جنوب، كرسي؟",o:["شمال","شرق","كرسي"],a:2,why:"كرسي ليس اتجاهًا."},
{q:"اختاروا المختلف: دقيقة، ساعة، يوم، متر.",o:["دقيقة","يوم","متر"],a:2,why:"متر وحدة طول وليس زمن."}
]],
["⚖️ محكمة الأصدقاء","احكموا بناءً على الأدلة لا التخمين","verdict",[
{q:"وجدنا كتابًا مفتوحًا على مكتب، ولا يوجد دليل آخر. هل يكفي لاتهام صاحبه؟",o:["نعم بالتأكيد","لا، نحتاج أدلة إضافية","نعم إذا كان الكتاب قديمًا"],a:1,why:"وجود الكتاب وحده لا يثبت شيئًا."},
{q:"شاهدان يختلفان في لون الحقيبة. ما الأفضل؟",o:["اختيار الشاهد الأعلى صوتًا","البحث عن دليل مستقل","اتهام الاثنين"],a:1,why:"الدليل المستقل يساعد على التحقق."},
{q:"دليل واحد يدعم احتمالين. ما الحكم؟",o:["نختار الأسرع","نطلب معلومات أخرى","نعلن أن الجميع مذنب"],a:1,why:"الدليل غير الحاسم يحتاج استكمالًا."}
]],
["🌌 بوابة العوالم","اختاروا البوابة التي تطابق اللغز","logic",[
{q:"بوابة تفتح فقط مع رقم زوجي. أي رقم تختارون؟",o:["13","24","31"],a:1,why:"24 عدد زوجي."},
{q:"بوابة تفتح بكلمة من 4 حروف وتعني عكس ليل.",o:["نهار","قمر","نجمة"],a:0,why:"نهار هو عكس ليل."},
{q:"البوابة تتبع النمط 2، 4، 8، 16... التالي؟",o:["18","24","32"],a:2,why:"كل رقم يساوي ضعف السابق."}
]],
["🏨 الفندق 404","حلوا ألغاز الفندق الغريب","riddle",[
{q:"غرفة رقمها 404، وكل الأرقام حولها تزيد 2. ما الرقم التالي؟",o:["405","406","408"],a:1,why:"النمط يزيد بمقدار 2."},
{q:"رسالة تقول: «أنا أفتح الأبواب ولا أملك يدًا». ما أنا؟",o:["المفتاح","النافذة","الساعة"],a:0,why:"المفتاح يفتح الباب."},
{q:"المصعد توقف عند 3 ثم 6 ثم 9. أين يتوقف بعد ذلك؟",o:["10","11","12"],a:2,why:"النمط يزيد 3 كل مرة."}
]],
["🌪️ الفوضى الجماعية","اتفقوا على قرار واحد في وقت محدود","team",[
{q:"لديكم 3 أدلة ووقت قصير. ما الأفضل؟",o:["كل شخص يراجع دليلًا ثم تتناقشون","شخص واحد يقرر دون سماعكم","تتجاهلون الأدلة"],a:0,why:"تقسيم المراجعة ثم جمع النتائج أسرع وأدق."},
{q:"فريقكم منقسم بالتساوي. كيف تحسمون؟",o:["نسمع أقوى حجة ثم نصوت","نختار عشوائيًا دائمًا","نوقف اللعبة"],a:0,why:"الحجة ثم التصويت قرار منظم."},
{q:"لاعب لم يتكلم طوال الجولة. ماذا تفعلون؟",o:["تستبعدونه","تطلبون رأيه قبل القرار","تقررون عنه"],a:1,why:"كل لاعب قد يلاحظ تفصيلة مختلفة."}
]],
["🎭 تبديل الهويات","طابقوا الوصف مع الشخصية","match",[
{q:"الشخصية التي تجمع الأدلة وتدوّنها هي...",o:["المحقق","الممثل","المذيع"],a:0,why:"المحقق يجمع الأدلة."},
{q:"الشخص الذي يراجع التوقيتات هو...",o:["مراقب الوقت","مصمم الأزياء","الضيف"],a:0,why:"مراقب الوقت يتابع التسلسل الزمني."},
{q:"الشخص الذي يعرض خلاصة الفريق هو...",o:["المتحدث","الحارس","الرسام"],a:0,why:"المتحدث يقدم الخلاصة."}
]],
["🛒 سوق المجانين","اختاروا الصفقة الأذكى","choice",[
{q:"معكم 10 عملات. أي عرض يعطيكم أكبر قيمة؟",o:["قطعة بـ8","قطعتان بـ9","قطعة بـ10"],a:1,why:"قطعتان مقابل 9 أفضل من قطعة واحدة."},
{q:"ثلاثة عروض: 5 نقاط مقابل 5، 8 مقابل 8، 6 مقابل 3. الأفضل؟",o:["الأول","الثاني","الثالث"],a:2,why:"العرض الثالث يعطي نقطتين لكل عملة."},
{q:"السعر انخفض لكن الجودة غير معروفة. ما القرار؟",o:["الشراء فورًا","مقارنة المواصفات أولًا","شراء كل شيء"],a:1,why:"السعر وحده لا يكفي."}
]],
["🛗 المصعد الغامض","استنتجوا الطابق التالي","sequence",[
{q:"المصعد: 1، 3، 5، 7... التالي؟",o:["8","9","10"],a:1,why:"الأعداد الفردية تزيد 2."},
{q:"بدأتم في الطابق 12 ونزلتم 4 طوابق. أين أنتم؟",o:["6","8","9"],a:1,why:"12 ناقص 4 يساوي 8."},
{q:"يصعد المصعد طابقين كل مرة من 2. بعد 3 مرات؟",o:["6","8","10"],a:1,why:"2 ثم 4 ثم 6 ثم 8."}
]],
["🔦 شبكة الليزر","اعثروا على المسار المنطقي","logic",[
{q:"الممر الآمن هو الذي لا يمر عبر المربع الأحمر. أي مسار تختارون؟",o:["أحمر ثم أزرق","أزرق ثم أخضر","أحمر ثم أخضر"],a:1,why:"المسار الأزرق ثم الأخضر يتجنب الأحمر."},
{q:"إشارة الضوء: أخضر، أخضر، أحمر، أخضر، أخضر... ما التالي؟",o:["أخضر","أحمر","أصفر"],a:1,why:"يتكرر نمط أخضر، أخضر، أحمر."},
{q:"ثلاثة أبواب: الأول عليه نجمة، الثاني قمر، الثالث شمس. الرسالة تقول افتح رمز الليل. أي باب؟",o:["النجمة","القمر","الشمس"],a:1,why:"القمر رمز الليل."}
]],
["🏭 مصنع العجائب","اكتشفوا قاعدة التصنيع","pattern",[
{q:"الآلة تحول 2 إلى 4 و3 إلى 6. ماذا تحول 5؟",o:["7","10","15"],a:1,why:"الآلة تضاعف الرقم."},
{q:"كل شكل يضيف ضلعين: مثلث، خماسي، سباعي... التالي؟",o:["ثماني","تساعي","عشاري"],a:1,why:"يزيد عدد الأضلاع 2."},
{q:"الآلة تحول أحمر إلى أزرق، وأزرق إلى أخضر. ماذا يصبح الأخضر؟",o:["أحمر","أصفر","أزرق"],a:0,why:"النمط دوري: أحمر، أزرق، أخضر."}
]],
["🚢 آخر سفينة","اختاروا القرار الذي ينقذ المهمة","verdict",[
{q:"السفينة تحمل مؤنًا تكفي 4 أيام والرحلة 3 أيام. هل تكفي؟",o:["نعم مع هامش يوم","لا أبدًا","تكفي أسبوعًا"],a:0,why:"هناك يوم إضافي من المؤن."},
{q:"الخريطة والبوصلـة تختلفان. ما أول خطوة؟",o:["التحقق من الاتجاهات والمعالم","رمي الخريطة","اختيار اتجاه عشوائي"],a:0,why:"قارنوا المعالم قبل القرار."},
{q:"وصلت رسالة استغاثة غير واضحة. ماذا تفعلون؟",o:["تطلبون توضيح الموقع","تتجاهلونها","تخمنون المكان"],a:0,why:"الموقع الواضح ضروري للمساعدة."}
]],
["⚡ اضغط بسرعة","جاوبوا قبل انتهاء العد","quick",[
{q:"اختاروا الحيوان الذي يطير:",o:["نسر","حصان","سمكة"],a:0,why:"النسر طائر."},
{q:"أيها أكبر؟",o:["كيلومتر","متر","سنتيمتر"],a:0,why:"الكيلومتر أكبر من المتر والسنتيمتر."},
{q:"أي شهر يأتي بعد مارس؟",o:["فبراير","أبريل","مايو"],a:1,why:"أبريل يأتي بعد مارس."}
]],
["🧬 تطور الشخصية","اختاروا المهارة المناسبة للموقف","scenario",[
{q:"الفريق لا يتفق. أي مهارة تحتاجون؟",o:["الاستماع والتفاوض","الصراخ","تجاهل الجميع"],a:0,why:"الاستماع والتفاوض يساعدان على الاتفاق."},
{q:"لغز صعب ولا تعرفون بدايته. ما المهارة المفيدة؟",o:["تقسيم المشكلة","الاستسلام","تغيير الموضوع"],a:0,why:"تقسيم المشكلة يجعلها أسهل."},
{q:"اكتشفتم خطأ في إجابتكم. ما التصرف الأفضل؟",o:["تصحيحه والتعلم منه","إخفاؤه","لوم الفريق"],a:0,why:"تصحيح الخطأ جزء من التقدم."}
]],
["📡 البث المباشر","حللوا الخبر قبل نشره","media",[
{q:"خبر بلا مصدر أو تاريخ. ما التصرف؟",o:["نشره فورًا","التحقق من مصدر موثوق","إضافة تفاصيل من الخيال"],a:1,why:"يجب التحقق قبل مشاركة الخبر."},
{q:"صورتان متشابهتان لكن تاريخاهما مختلفان. ماذا تراجعون؟",o:["تاريخ ومصدر كل صورة","عدد التعليقات","لون الإطار"],a:0,why:"التاريخ والمصدر يساعدان على معرفة السياق."},
{q:"عنوان مثير ومحتوى لا يدعمه. ما الوصف الأدق؟",o:["عنوان مضلل","حقيقة مؤكدة","إعلان رسمي"],a:0,why:"العنوان لا يعكس ما يثبته المحتوى."}
]],
["🏝️ جزيرة الأصدقاء","خططوا لعبور الجزيرة","team",[
{q:"معكم خريطة وبوصلة ومصباح. ما الذي تستخدمونه أولًا لتحديد الاتجاه؟",o:["البوصلة","المصباح","الحقيبة"],a:0,why:"البوصلة تحدد الاتجاه."},
{q:"وجدتم جدولًا للمياه. ما القرار الأذكى؟",o:["توزيعها بعدل وفق الحاجة","استخدامها كلها الآن","إخفاؤها"],a:0,why:"التوزيع المنظم يحافظ على الموارد."},
{q:"الفريق وصل إلى مفترق طرق. ماذا تفعلون؟",o:["تقارنون العلامات بالخريطة","تتفرقون دون اتفاق","تختارون عشوائيًا"],a:0,why:"مقارنة العلامات تقلل التخمين."}
]],
["🖼️ الصورة المستحيلة","لاحظوا التناقض في الوصف","odd",[
{q:"غرفة فيها شمس ساطعة، ومصباح مضاء، وستائر مغلقة. ما التفصيلة التي تحتاج تفسيرًا؟",o:["وجود المصباح رغم الشمس","وجود ستائر","وجود غرفة"],a:0,why:"قد يكون المصباح مضاء بلا حاجة واضحة، ويحتاج سياقًا."},
{q:"رجل يقول إنه لم يخرج، لكن حذاءه مبلل بعد يوم جاف. ما السؤال؟",o:["من أين جاء الماء؟","ما لون الحذاء؟","كم عمره؟"],a:0,why:"مصدر الماء هو التناقض المهم."},
{q:"ساعة حائط تشير إلى 8، وكل الساعات الأخرى تشير إلى 10. ما أول احتمال تفحصونه؟",o:["الساعة متوقفة أو غير مضبوطة","الوقت تغير","الحائط مائل"],a:0,why:"تحققوا من ضبط الساعة."}
]],
["👑 الزعيم الأخير","اختبار نهائي يجمع التفكير والتعاون","final",[
{q:"لغز: شيء له مفاتيح كثيرة ولا يفتح بابًا. ما هو؟",o:["البيانو","الخريطة","الكتاب"],a:0,why:"البيانو له مفاتيح موسيقية."},
{q:"إذا كان اليوم الثلاثاء، فما اليوم بعد 10 أيام؟",o:["الجمعة","السبت","الأحد"],a:1,why:"بعد 7 أيام الثلاثاء، وبعد 3 أيام السبت."},
{q:"لديك 3 صناديق وعليها ملصقات خاطئة كلها. ما أفضل بداية؟",o:["فحص صندوق واحد وفق قاعدة الملصقات","فتحها كلها عشوائيًا","تبديل الملصقات"],a:0,why:"ابدأوا باختبار منظم ثم استنتجوا الباقي."}
]]
];

const $ = id => document.getElementById(id);
const layer = document.createElement("div");
layer.id = "mfMiniWorlds";
layer.innerHTML = `<div class="mw-wrap"><header class="mw-top"><div><div class="mw-kicker">MYSTERY FILES // FRIENDS DIVISION</div><h2>🎃 عالم تحديات الأصدقاء</h2><p class="mw-sub">20 عالمًا مختلفًا — اختاروا عالمكم وابدأوا المغامرة.</p></div><button class="mw-ghost" id="mwClose">✕ خروج</button></header><main id="mwContent"></main></div>`;
document.body.appendChild(layer);

let players=[], scores={}, active=null, round=0, order=0, timer=null, timeLeft=0, secret=null, clues=[], votes={}, phase="menu", roundQuestions=[];
const content=$("mwContent");
const shuffle=a=>[...a].sort(()=>Math.random()-.5);
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function stopTimer(){if(timer){clearInterval(timer);timer=null;}}
function btn(label,fn,ghost=false){const b=document.createElement('button');b.type='button';b.textContent=label;b.className=ghost?'mw-ghost':'';b.onclick=fn;return b;}
function panel(title,sub=''){const p=document.createElement('section');p.className='mw-panel';p.innerHTML=`<div class="mw-panel-head"><span class="mw-eyebrow">CASE ${String((active??0)+1).padStart(2,'0')} / WORLD</span><h2>${title}</h2>${sub?`<p class="mw-sub">${sub}</p>`:''}</div>`;content.append(p);return p;}
function scene(i){layer.dataset.world=String(i);}
function open(){layer.style.display='block';if($("home"))$("home").hidden=true;menu();}
function close(){stopTimer();layer.style.display='none';if($("home"))$("home").hidden=false;}
function renderPlayers(target){target.innerHTML=players.map((p,i)=>`<span class="mw-player">${safe(p)} <b>⭐ ${scores[p]||0}</b> <button class="mw-remove" data-del="${i}" aria-label="حذف">×</button></span>`).join('');target.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{players.splice(+b.dataset.del,1);renderPlayers(target);});}
function menu(){stopTimer();phase='menu';scene(0);content.innerHTML='';
 const setup=document.createElement('section');setup.className='mw-panel mw-setup';setup.innerHTML=`<div class="mw-panel-head"><span class="mw-eyebrow">BEFORE THE GAME</span><h2>👥 جهزوا فريقكم</h2><p class="mw-sub">أضيفوا أسماء المشاركين. ممكن تلعبوا فردي أو تمرروا الجهاز بينكم.</p></div><div class="mw-add-row"><input id="mwName" maxlength="18" placeholder="اكتب اسم اللاعب"><button id="mwAdd">＋ إضافة لاعب</button></div><div id="mwPlayers" class="mw-player-list"></div><div class="mw-hint">💡 العميل السري يحتاج 3 لاعبين على الأقل. باقي العوالم يمكن لعبها فرديًا.</div>`;
 content.append(setup);const list=setup.querySelector('#mwPlayers');renderPlayers(list);
 setup.querySelector('#mwAdd').onclick=()=>{const input=setup.querySelector('#mwName'),n=input.value.trim();if(n&&!players.includes(n)){players.push(n);scores[n]=scores[n]||0;input.value='';renderPlayers(list);}};
 setup.querySelector('#mwName').addEventListener('keydown',e=>{if(e.key==='Enter')setup.querySelector('#mwAdd').click();});
 const grid=document.createElement('div');grid.className='mw-grid';games.forEach((g,i)=>{const c=document.createElement('article');c.className='mw-card';c.dataset.world=i;c.innerHTML=`<div class="mw-card-art"><span>${g[0].split(' ')[0]}</span><i></i><i></i><i></i></div><div class="mw-card-body"><span class="mw-world-no">WORLD ${String(i+1).padStart(2,'0')}</span><h3>${safe(g[0])}</h3><p>${safe(g[1])}</p><button class="mw-start">ادخل العالم <span>←</span></button></div>`;c.querySelector('button').onclick=()=>start(i);grid.append(c);});content.append(grid);
}
function intro(i){active=i;scene(i);content.innerHTML='';const g=games[i];const p=panel(g[0],g[1]);p.classList.add('mw-intro');p.innerHTML+=`<div class="mw-brief"><div class="mw-brief-icon">${g[0].split(' ')[0]}</div><div><b>مهمتكم</b><p>${safe(introText(i))}</p></div></div><div class="mw-rules"><span>🎮 ${i===0?'أدوار سرية وتصويت':i===14?'تحدي سرعة':'جولات وتحديات'}</span><span>⭐ نقاط ومنافسة</span><span>📱 جهاز واحد</span></div>`;
 p.append(btn('ابدأ المهمة الآن 🚀',()=>i===0?startAgent():beginQuiz(),false));p.append(btn('رجوع للعوالم',menu,true));}
function introText(i){return ["كل لاعب يأخذ بطاقة سرية. واحد منكم هو العميل، والباقي يحاولون اكتشافه من الكلام والتصويت.","الزر الأحمر مغري… لكن بعض الاختيارات تخسّركم نقاطًا. اختاروا بحذر.","المهمة لها مراحل. رتبوا القرارات صح واجمعوا نقاط الفريق.","القواعد هنا معكوسة؛ ركزوا قبل ما تختاروا.","اسمعوا الأدلة ثم أصدروا الحكم. التخمين وحده لا يكفي.","بوابات متعددة، وكل واحدة لها شرط. اختاروا المفتاح الصحيح.","فندق غريب مليان ألغاز. افتحوا الغرف واحدة وراء الثانية.","اتفقوا بسرعة على قرار واحد قبل انتهاء الوقت.","كل لاعب له هوية ومهمة مختلفة. اكتشفوا مين يناسب كل وصف.","معكم ميزانية محدودة. اختاروا الصفقة الأذكى.","المصعد يتحرك بنمط غامض. توقعوا المحطة التالية.","اعثروا على الطريق الآمن وسط شبكة الأضواء.","اكتشفوا قاعدة المصنع واصنعوا الناتج الصحيح.","إدارة موارد وقرارات جماعية حتى تصل السفينة.","جولات سريعة؛ جاوبوا قبل انتهاء العد التنازلي.","اختاروا المهارة المناسبة لكل موقف واجمعوا نقاط الخبرة.","لا تصدقوا كل خبر. افحصوا المصدر والدليل.","خططوا لعبور الجزيرة وتعاونوا في توزيع الموارد.","كل وصف فيه تفصيلة غير منطقية. التقطوا التناقض.","اختبار الزعيم الأخير يجمع التفكير والسرعة والتعاون."][i]||"أكملوا التحديات واجمعوا أعلى نتيجة.";}
function start(i){if(i===0&&players.length<3){intro(i);const warn=document.createElement('p');warn.className='mw-feedback';warn.textContent='أضيفوا 3 لاعبين على الأقل لتوزيع الأدوار السرية.';content.querySelector('.mw-panel').append(warn);return;}intro(i);}
function startAgent(){stopTimer();phase='agent-roles';secret={agent:Math.floor(Math.random()*players.length),word:shuffle(['المنارة','الساعة الرملية','المتحف','المظلة','القطار القديم','الحديقة السرية','المفتاح الذهبي','الكوكب الأحمر','الفندق','آلة التصوير'])[0]};clues=[];votes={};order=0;content.innerHTML='';const p=panel('🕵️ توزيع البطاقات السرية','مرروا الجهاز لكل لاعب بالترتيب. لا تسمحوا لغير صاحب الدور برؤية البطاقة.');p.innerHTML+=`<div class="mw-secret-stage"><div class="mw-stamp">TOP SECRET</div><div class="mw-secret-card"><div class="mw-secret-symbol">▣</div><h3 id="mwRoleTitle">${safe(players[0])}، دورك الآن</h3><p id="mwRoleText">اضغط لعرض بطاقتك السرية.</p><div id="mwSecretWord" class="mw-secret-word"></div></div></div>`;
 const reveal=btn('اعرض بطاقتي 👁',()=>{const isAgent=order===secret.agent;p.querySelector('#mwRoleText').textContent=isAgent?'أنت العميل السري. حاول تندمج من غير ما تكشف نفسك.':'أنت من فريق المحققين. الكلمة السرية هي:';p.querySelector('#mwSecretWord').textContent=isAgent?'🕶️ العميل السري':`🔐 ${secret.word}`;reveal.disabled=true;next.hidden=false;});p.append(reveal);const next=btn('إخفاء البطاقة وتسليم الجهاز ➜',()=>{order++;if(order>=players.length)agentClues();else{p.querySelector('#mwRoleTitle').textContent=`${safe(players[order])}، دورك الآن`;p.querySelector('#mwRoleText').textContent='تأكد أن الشاشة لا يراها أحد، ثم اعرض بطاقتك.';p.querySelector('#mwSecretWord').textContent='';reveal.disabled=false;next.hidden=true;}});next.hidden=true;p.append(next);}
function agentClues(){phase='agent-clues';order=0;content.innerHTML='';const p=panel('💬 جولة التلميحات','كل لاعب يقول تلميحًا قصيرًا عن الكلمة دون ذكرها صراحة. العميل يحاول مجاراة الباقين.');p.innerHTML+=`<div class="mw-turn-card"><div class="mw-turn-number" id="mwTurnNum">01</div><h3 id="mwCluePlayer"></h3><p class="mw-sub">اكتبوا التلميح أو قولوه بصوت عالٍ، ثم اضغطوا تسجيل.</p><input id="mwClueInput" maxlength="55" placeholder="اكتب التلميح (اختياري)"><div id="mwClueLog" class="mw-clue-log"></div></div>`;
 const go=btn('تسجيل التلميح التالي ➜',()=>{const val=p.querySelector('#mwClueInput').value.trim();clues.push({player:players[order],text:val||'قال تلميحه شفهيًا'});order++;p.querySelector('#mwClueInput').value='';if(order>=players.length)agentVote();else update();});p.append(go);function update(){p.querySelector('#mwTurnNum').textContent=String(order+1).padStart(2,'0');p.querySelector('#mwCluePlayer').textContent=`دور ${players[order]}`;p.querySelector('#mwClueLog').innerHTML=clues.map(c=>`<span>${safe(c.player)}: ${safe(c.text)}</span>`).join('');}update();}
function agentVote(){phase='agent-vote';order=0;votes={};content.innerHTML='';const p=panel('🗳️ التصويت النهائي','ناقشوا التلميحات ثم كل لاعب يختار من يعتقد أنه العميل.');p.innerHTML+=`<div class="mw-turn-card"><h3 id="mwVoter"></h3><div id="mwVoteChoices" class="mw-vote-grid"></div><p id="mwVoteCount" class="mw-sub"></p></div>`;function draw(){p.querySelector('#mwVoter').textContent=`تصويت ${players[order]}`;const box=p.querySelector('#mwVoteChoices');box.innerHTML='';players.filter(x=>x!==players[order]).forEach(n=>box.append(btn(n,()=>{votes[players[order]]=n;order++;if(order>=players.length)agentReveal();else draw();},true)));p.querySelector('#mwVoteCount').textContent=`صوّت ${order} من ${players.length}`;}draw();}
function agentReveal(){phase='agent-result';const counts={};Object.values(votes).forEach(v=>counts[v]=(counts[v]||0)+1);const max=Math.max(...Object.values(counts));const winners=Object.keys(counts).filter(k=>counts[k]===max);const caught=winners.length===1&&winners[0]===players[secret.agent];if(caught){players.forEach(n=>{if(n!==players[secret.agent])scores[n]=(scores[n]||0)+2;});}else scores[players[secret.agent]]=(scores[players[secret.agent]]||0)+3;content.innerHTML='';const p=panel(caught?'🎉 تم كشف العميل!':'🕶️ العميل أفلت منكم!',caught?'المحققون نجحوا في كشف الهوية.':'العميل خدع الفريق وحصل على الجولة.');p.innerHTML+=`<div class="mw-reveal"><div class="mw-reveal-icon">${caught?'🔎':'🕶️'}</div><h2>${safe(players[secret.agent])}</h2><p>كان هو العميل السري</p><div class="mw-word-reveal">الكلمة السرية: <b>${safe(secret.word)}</b></div></div><h3>نتيجة التصويت</h3><div class="mw-score-list">${players.map(n=>`<div><span>${safe(n)}</span><b>${Object.values(votes).filter(v=>v===n).length} صوت</b><strong>⭐ ${scores[n]||0}</strong></div>`).join('')}</div>`;p.append(btn('العبوا جولة جديدة 🔁',startAgent));p.append(btn('رجوع للعوالم',menu,true));}
function beginQuiz(){stopTimer();phase='quiz';round=0;order=0;const g=games[active];roundQuestions=shuffle(g[3]);drawQuestion();}
function drawQuestion(){stopTimer();const g=games[active],q=roundQuestions[round];content.innerHTML='';const p=panel(g[0],g[1]);p.innerHTML+=`<div class="mw-mission-strip"><span>ROUND ${round+1} / ${roundQuestions.length}</span><span id="mwClock">⏱ 15</span></div><div class="mw-progress"><i id="mwBar" style="width:${round/roundQuestions.length*100}%"></i></div><div class="mw-question-scene"><div class="mw-question-icon">${['🔍','🔐','🧩','🪞','⚖️','🌌','🏨','🌪️','🎭','🛒','🛗','🔦','🏭','🚢','⚡','🧬','📡','🏝️','🖼️','👑'][active]}</div><div class="mw-question-text"><span class="mw-eyebrow">التحدي الحالي</span><h3>${safe(q.q)}</h3></div></div><div id="mwOptions" class="mw-options"></div><div id="mwFeedback" class="mw-feedback"></div><div id="mwWhy" class="mw-why"></div><div class="mw-turn-label" id="mwTurn"></div>`;
 const opts=p.querySelector('#mwOptions');const orderPlayers=players.length?players:["المحقق"];
 function choose(k){if(phase!=='quiz')return;stopTimer();phase='answered';const good=k===q.a,who=orderPlayers[order%orderPlayers.length];if(good)scores[who]=(scores[who]||0)+1;const fb=p.querySelector('#mwFeedback');fb.textContent=good?`✓ إجابة صحيحة يا ${who}! +1 نقطة`:`ليست الإجابة الصحيحة. الإجابة: ${q.o[q.a]}`;p.querySelector('#mwWhy').textContent=q.why;[...opts.querySelectorAll('button')].forEach((b,j)=>{b.disabled=true;b.classList.toggle('mw-correct',j===q.a);b.classList.toggle('mw-wrong',j===k&&!good);});order++;const next=btn(round===roundQuestions.length-1?'عرض النتيجة 🏆':'التحدي التالي ➜',()=>{round++;if(round>=roundQuestions.length)finish();else drawQuestion();});opts.append(next);}
 q.o.forEach((v,k)=>opts.append(btn(v,()=>choose(k),true)));const who=orderPlayers[order%orderPlayers.length];p.querySelector('#mwTurn').textContent=`${players.length?`دور اللاعب: ${who}`:'وضع اللعب الفردي'} • ⭐ ${scores[who]||0} نقطة`;
 timeLeft=active===14?8:15;const clock=p.querySelector('#mwClock');timer=setInterval(()=>{timeLeft--;clock.textContent=`⏱ ${timeLeft}`;if(timeLeft<=0){stopTimer();if(phase==='quiz'){p.querySelector('#mwFeedback').textContent='⏰ انتهى الوقت!';choose(-1);}}},1000);
 p.append(btn('إنهاء الجولة والعودة',menu,true));}
function finish(){stopTimer();phase='result';content.innerHTML='';const g=games[active],p=panel('🏆 انتهى العالم',`أكملتم ${g[0]} — شوفوا ترتيب النقاط.`);const sorted=Object.entries(scores).sort((a,b)=>b[1]-a[1]);p.innerHTML+=`<div class="mw-podium">${sorted.slice(0,3).map((x,i)=>`<div class="mw-podium-item rank-${i+1}"><span>${['🥇','🥈','🥉'][i]}</span><b>${safe(x[0])}</b><strong>${x[1]} نقطة</strong></div>`).join('')||'<p>أحسنتم! أكملتم التحديات.</p>'}</div><div class="mw-score-list">${sorted.map(([n,v])=>`<div><span>${safe(n)}</span><strong>⭐ ${v}</strong></div>`).join('')}</div>`;p.append(btn('إعادة العالم 🔁',()=>intro(active)));p.append(btn('عالم آخر',menu,true));}
$("mwClose").onclick=close;
function addHomeButton(){const home=$("home");if(!home||$("mfMiniWorldsHomeBtn"))return;const b=btn('🎃 تحديات الأصدقاء — 20 عالم',open);b.id='mfMiniWorldsHomeBtn';b.className='mw-home-entry';const anchor=home.querySelector('#mfChallengesHomeBtn')||[...home.querySelectorAll('button')].find(x=>x.textContent.includes('تحديات الأصدقاء'));if(anchor)anchor.insertAdjacentElement('afterend',b);else home.append(b);}
addHomeButton();new MutationObserver(addHomeButton).observe(document.body,{childList:true,subtree:true});

})();
