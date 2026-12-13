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
