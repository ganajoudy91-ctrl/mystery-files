
(() => {
"use strict";

if (window.__MF_HALLOWEEN__) return;
window.__MF_HALLOWEEN__ = true;

const games = [
 ["مين الكداب؟","🎭","كل اللاعبين يعرفوا نفس الكلمة ما عدا لاعب واحد."],
 ["محكمة العيلة","⚖️","اتهام مضحك ودفاع لمدة 30 ثانية ثم تصويت."],
 ["صوت بالسر","🤫","تصويت سري واكتشاف النتيجة في النهاية."],
 ["العميل السري","🕵️","لاعب يحصل على مهمة سرية ويحاول تنفيذها."],
 ["الممنوعات","🚫","اشرح الكلمة من غير ما تقول الكلمات الممنوعة."],
 ["قنبلة الكلام","💣","قول كلمة من الفئة قبل انتهاء المؤقت الافتراضي."],
 ["إجابة غلط بس","🤪","جاوب إجابة غلط بسرعة قبل انتهاء الوقت."],
 ["كروت الفزعة والغدر","🃏","اسحب كارت وشوف المفاجأة."],
 ["مين اتكشف؟","👀","مهمة سرية ولازم تكتشفوا صاحبها."],
 ["عجلة الورطة","🎡","اختار لاعب والعجلة تحدد التحدي."],
 ["الصندوق الأسود","📦","افتح الصندوق واكتشف المفاجأة."],
 ["المواجهة الأخيرة","🏆","منافسة بين فريقين واجمعوا النقاط."]
];

const words = ["فرح شعبي","عزومة أول يوم رمضان","مصيف العيلة","فرح ابن خالتك","طابور العيش","ماتش الأهلي والزمالك","عربية فول","شبشب مفقود"];
const missions = ["خلي لاعب يقول كلمة (بصراحة)","اقنع حد يغير مكانه","خلي لاعب يضحك من غير ما تحكيله نكتة","اطلب من لاعب يغني مقطع","خلي حد يسألك: بتعمل إيه؟"];
const cards = ["ضاعف نقاطك ×2","اعكس اتجاه اللعب","اللاعب التالي يفوّت دوره","اختار لاعب يخسر نقطة","احصل على فرصة إضافية","احمِ نفسك من العقوبة"];
const surprises = ["احكي موقف محرج مضحك","قلّد مذيع أخبار","اتكلم بالفصحى لمدة جولة","اختار لاعب يغني","قول 3 حاجات لونها أحمر"];

const style = document.createElement("style");
style.textContent = `
#mfHalloweenBtn{width:100%;padding:17px;margin-top:12px;border:1px solid #a64bff;border-radius:15px;background:linear-gradient(135deg,#21102e,#090b16);color:#fff;font-size:17px;font-weight:bold;cursor:pointer}
#mfHalloweenBtn span{display:block;font-size:27px;margin-bottom:5px}
#mfHalloweenLayer{position:fixed;inset:0;z-index:99999;background:radial-gradient(circle at top,#382044,#090812 65%);color:#fff;overflow:auto;padding:18px;direction:rtl;font-family:Arial,sans-serif}
#mfHalloweenLayer *{box-sizing:border-box}
#mfHalloweenLayer .mf-wrap{max-width:850px;margin:auto}
#mfHalloweenLayer .mf-top{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
#mfHalloweenLayer h2{color:#ff9b35;text-shadow:0 0 14px #a64bff}
#mfHalloweenLayer button{cursor:pointer}
#mfHalloweenLayer .mf-close,#mfHalloweenLayer .mf-back{background:#25152e;color:white;border:1px solid #a64bff;border-radius:10px;padding:10px 15px}
#mfHalloweenLayer .mf-names,#mfHalloweenLayer .mf-card{background:#171321;border:1px solid #684080;border-radius:16px;padding:15px;margin:14px 0}
#mfHalloweenLayer textarea{width:100%;min-height:65px;background:#090812;color:white;border:1px solid #684080;border-radius:10px;padding:10px}
#mfHalloweenLayer .mf-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-top:15px}
#mfHalloweenLayer .mf-game{background:linear-gradient(145deg,#25152e,#10101a);border:1px solid #71458a;border-radius:15px;padding:15px;color:white;text-align:right;min-height:125px}
#mfHalloweenLayer .mf-game b{display:block;color:#ffb45e;font-size:17px;margin:6px 0}
#mfHalloweenLayer .mf-game span{font-size:26px}
#mfHalloweenLayer .mf-action{background:#8c38b8;color:white;border:0;border-radius:10px;padding:12px 17px;margin:6px 3px;font-weight:bold}
#mfHalloweenLayer .mf-result{font-size:19px;line-height:1.9;color:#ffd18e;white-space:pre-wrap;margin-top:15px}
#mfHalloweenLayer .mf-muted{color:#c6b9cc;font-size:13px}
`;
document.head.appendChild(style);

function start() {
 const sections = document.querySelector("#hub .sections");
 if (!sections || document.getElementById("mfHalloweenBtn")) return;
 const btn = document.createElement("button");
 btn.id = "mfHalloweenBtn";
 btn.innerHTML = "<span>🎃</span>ألعاب الهالوين الجديدة<small style='display:block;margin-top:5px'>خداع • ضحك • تحديات • مفاجآت</small>";
 sections.appendChild(btn);
 btn.addEventListener("click", openHome);
}

function getLayer() {
 let layer = document.getElementById("mfHalloweenLayer");
 if (!layer) {
  layer = document.createElement("div");
  layer.id = "mfHalloweenLayer";
  document.body.appendChild(layer);
 }
 return layer;
}

function players() {
 const value = document.getElementById("mfPlayerNames")?.value || "";
 return value.split(/[,،\n]/).map(x=>x.trim()).filter(Boolean);
}

function openHome() {
 const layer = getLayer();
 layer.innerHTML = `
 <div class="mf-wrap">
  <div class="mf-top"><h2>🎃 عالم ألعاب الهالوين</h2><button class="mf-close" id="mfExit">✕ خروج</button></div>
  <div class="mf-names">
   <b>👥 أسماء اللاعبين</b>
   <p class="mf-muted">اكتبي الأسماء وافصلي بينهم بفاصلة أو كل اسم في سطر.</p>
   <textarea id="mfPlayerNames" placeholder="مثلاً: Jana، مريم، أحمد، يوسف"></textarea>
  </div>
  <div class="mf-grid">
   ${games.map((g,i)=>`<button class="mf-game" data-game="${i}"><span>${g[1]}</span><b>${g[0]}</b><small>${g[2]}</small></button>`).join("")}
  </div>
 </div>`;
 layer.querySelector("#mfExit").onclick=()=>layer.remove();
 layer.querySelectorAll("[data-game]").forEach(b=>b.onclick=()=>openGame(+b.dataset.game));
}

function openGame(index) {
 const layer=getLayer(), g=games[index], names=players();
 const list=names.length?names:["اللاعب الأول","اللاعب الثاني","اللاعب الثالث"];
 let html="";

 if(index===0 || index===8) {
  const word=words[Math.floor(Math.random()*words.length)];
  const odd=Math.floor(Math.random()*list.length);
  html=`<p>مرروا الموبايل لكل لاعب لوحده واضغطوا على اسمه لعرض دوره.</p>
  ${list.map((n,i)=>`<button class="mf-action" data-role="${i}">${n}</button>`).join("")}
  <div class="mf-result" id="mfRoleResult"></div>
  <button class="mf-action" id="mfNew">جولة جديدة</button>`;
  layer.innerHTML=frame(g,html);
  layer.querySelectorAll("[data-role]").forEach(b=>b.onclick=()=>{
   const i=+b.dataset.role;
   layer.querySelector("#mfRoleResult").textContent=
    list[i]+": "+(i===odd?"إنت برا السالفة! 🤫":"الكلمة السرية: "+word);
  });
  layer.querySelector("#mfNew").onclick=()=>openGame(index);
  return;
 }

 if(index===1) {
  html=`<p>اختاروا لاعبًا للمحاكمة، ثم امنحوه 30 ثانية للدفاع عن نفسه.</p>
  <button class="mf-action" id="mfAccuse">اسحب اتهامًا مضحكًا</button>
  <div class="mf-result" id="mfResult"></div>
  <button class="mf-action" id="mfTimer">ابدأ 30 ثانية</button>
  <div class="mf-result" id="mfClock"></div>
  <button class="mf-action" id="mfInnocent">براءة 👨‍⚖️</button><button class="mf-action" id="mfGuilty">حكم مضحك 😂</button>`;
 } else if(index===2) {
  html=`<p>اكتبوا سؤالًا مثل: مين أكتر واحد بيتأخر؟ ثم كل لاعب يصوّت سرًا.</p>
  <input id="mfQuestion" placeholder="اكتبوا سؤال التصويت هنا" style="width:100%;padding:12px;border-radius:9px">
  <button class="mf-action" id="mfVote">ابدأ التصويت السري</button><div class="mf-result" id="mfResult"></div>`;
 } else if(index===3) {
  html=`<p>مرروا الموبايل، وكل لاعب يضغط على اسمه ليعرف هل لديه مهمة سرية.</p>
  ${list.map((n,i)=>`<button class="mf-action" data-agent="${i}">${n}</button>`).join("")}
  <div class="mf-result" id="mfResult"></div>`;
 } else if(index===4) {
  const forbidden=["أكل","فلوس","عيلة","مدرسة","موبايل"];
  html=`<p>اشرحوا الكلمة لفريقكم من غير الكلمات الممنوعة.</p>
  <div class="mf-result">الكلمة: ${words[Math.floor(Math.random()*words.length)]}<br>ممنوع تقولوا: ${forbidden.join(" • ")}</div>
  <button class="mf-action" id="mfTimer">ابدأ 45 ثانية</button><div class="mf-result" id="mfClock"></div>`;
 } else if(index===5 || index===6) {
  html=`<p>${index===5?"قولوا كلمات من نفس الفئة بسرعة قبل انتهاء الوقت!":"جاوبوا إجابة غلط فقط قبل انتهاء الثلاث ثواني!"}</p>
  <div class="mf-result">${index===5?"الفئة: أكلات مصرية 🍲":"السؤال: ما لون الموز؟ 🍌"}</div>
  <button class="mf-action" id="mfTimer">${index===5?"ابدأ الجولة":"ابدأ التحدي"}</button><div class="mf-result" id="mfClock"></div>`;
 } else if(index===7) {
  html=`<p>اختاروا لاعبًا واسحبوا كارتًا.</p><button class="mf-action" id="mfDraw">اسحب كارت 🃏</button><div class="mf-result" id="mfResult"></div>`;
 } else if(index===9) {
  html=`<p>العجلة هتختار لاعبًا وتحديًا عشوائيًا.</p><button class="mf-action" id="mfSpin">لف العجلة 🎡</button><div class="mf-result" id="mfResult"></div>`;
 } else if(index===10) {
  html=`<p>افتحوا الصندوق الأسود واكتشفوا المفاجأة.</p><button class="mf-action" id="mfBox">افتح الصندوق 📦</button><div class="mf-result" id="mfResult"></div>`;
 } else {
  html=`<p>قسموا نفسكم فريقين، وكل إجابة صحيحة بنقطة.</p><button class="mf-action" id="mfA">نقطة للفريق الأول</button><button class="mf-action" id="mfB">نقطة للفريق الثاني</button><div class="mf-result" id="mfResult">الفريق الأول: 0 | الفريق الثاني: 0</div>`;
 }
 layer.innerHTML=frame(g,html);
 const result=layer.querySelector("#mfResult");
 const clock=layer.querySelector("#mfClock");

 const show=(s)=>{if(result)result.textContent=s;};
 const random=a=>a[Math.floor(Math.random()*a.length)];

 layer.querySelector("#mfAccuse")?.addEventListener("click",()=>show(random(list)+" متهم بأنه بياكل آخر حتة في التلاجة وينكر!"));
 layer.querySelector("#mfInnocent")?.addEventListener("click",()=>show("الحكم: براءة! 👨‍⚖️"));
 layer.querySelector("#mfGuilty")?.addEventListener("click",()=>show("الحكم: يغني أغنية بصوت مذيع أخبار! 😂"));
 layer.querySelector("#mfVote")?.addEventListener("click",()=>{
  const q=layer.querySelector("#mfQuestion").value.trim()||"مين أكتر واحد؟";
  show("السؤال: "+q+"\nمرروا الموبايل وصوّتوا شفهيًا، ثم أعلنوا النتيجة معًا.");
 });
 layer.querySelectorAll("[data-agent]").forEach(b=>b.onclick=()=>show(list[+b.dataset.agent]+": مهمتك السرية هي: "+random(missions)));
 layer.querySelector("#mfDraw")?.addEventListener("click",()=>show(random(cards)));
 layer.querySelector("#mfSpin")?.addEventListener("click",()=>show("الاختيار: "+random(list)+"\nالتحدي: "+random(surprises)));
 layer.querySelector("#mfBox")?.addEventListener("click",()=>show(random(surprises)));

 let scoreA=0,scoreB=0;
 layer.querySelector("#mfA")?.addEventListener("click",()=>{scoreA++;show(`الفريق الأول: ${scoreA} | الفريق الثاني: ${scoreB}`);});
 layer.querySelector("#mfB")?.addEventListener("click",()=>{scoreB++;show(`الفريق الأول: ${scoreA} | الفريق الثاني: ${scoreB}`);});

 layer.querySelector("#mfTimer")?.addEventListener("click",()=>{
  let t=index===4?45:index===6?3:30;
  if(index===5)t=10+Math.floor(Math.random()*26);
  const end=Date.now()+t*1000;
  const tick=()=>{
   const left=Math.max(0,Math.ceil((end-Date.now())/1000));
   if(clock)clock.textContent=left?`⏳ ${left} ثانية`:(index===5?"💥 انتهى الوقت!":"⏰ انتهى الوقت!");
   if(left)setTimeout(tick,200);
  };
  tick();
 });
}

function frame(g,html) {
 return `<div class="mf-wrap"><div class="mf-top"><h2>${g[1]} ${g[0]}</h2><button class="mf-back" id="mfBack">رجوع للألعاب</button></div><div class="mf-card">${html}</div><p class="mf-muted">🎃 استمتعوا باللعب، وخلي الموبايل يلف بينكم!</p></div>`;
}

document.addEventListener("click",e=>{
 if(e.target.id==="mfBack")openHome();
});

if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);
else start();

})();
