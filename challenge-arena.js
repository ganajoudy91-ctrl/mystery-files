
(() => {
"use strict";

if (window.__MF_ARENA__) return;
window.__MF_ARENA__ = true;

const games = [
  ["مثّلها وخمّنها","🎬","مثّل فيلم أو مسلسل أو مسرحية من غير كلام."],
  ["اعرف الأغنية","🎵","اعرف اسم الأغنية أو المطرب من التلميح."],
  ["كمّل المثل","🗣️","كمّل المثل الشعبي."],
  ["خمن الشخصية","🧩","خمن الشخصية من التلميحات."],
  ["ارسم وخمّن","✏️","ارسم الكلمة وفريقك يخمّن."],
  ["أسرع إجابة","⚡","جاوب أسرع من الفريق المنافس."],
  ["اشرح من غير ما تقول","🤐","اشرح الكلمة من غير الكلمات الممنوعة."],
  ["قلّد المشهور","🎭","قلّد شخصية أو مذيعًا أو ممثلًا."],
  ["خمن الشيء","🔍","اعرف الشيء من الوصف."],
  ["المسابقة الكبرى","🏆","أسئلة متنوعة بمستويات مختلفة."]
];

const banks = [
[
"عسل أسود","الفيل الأزرق","إكس لارج","اللمبي","عندليب الدقي",
"صعيدي في الجامعة الأمريكية","الناظر","تيتو","كده رضا","آسف على الإزعاج",
"الجزيرة","تراب الماس","الف مبروك","لا تراجع ولا استسلام","طير إنت",
"مراتي مدير عام","إشاعة حب","غزل البنات","الأرض","باب الحديد",
"الزوجة الثانية","الكيت كات","خرج ولم يعد","أحلام هند وكاميليا",
"العار","الإرهاب والكباب","السفارة في العمارة","عسل أبيض",
"جعفر العمدة","الكبير أوي","لن أعيش في جلباب أبي","المال والبنون",
"رأفت الهجان","ليالي الحلمية","حديث الصباح والمساء","جراند أوتيل",
"تحت السيطرة","بـ100 وش","الاختيار","موضوع عائلي",
"البيت بيتي","بالطو","الصفارة","سابع جار",
"ريا وسكينة","مدرسة المشاغبين","العيال كبرت","شاهد ماشفش حاجة",
"الواد سيد الشغال","المتزوجون","الزعيم","سك على بناتك",
"Hamlet","Titanic","Home Alone","Harry Potter","The Lion King",
"Friends","Sherlock","Wednesday","Spider-Man","The Avengers"
],
[
"تملي معاك - عمرو دياب","نور العين - عمرو دياب","قمرين - عمرو دياب",
"أماكن السهر - عمرو دياب","يا أنا يا لأ - عمرو دياب",
"بشرة خير - حسين الجسمي","ستة الصبح - حسين الجسمي",
"بنت الجيران - حسن شاكوش وعمر كمال","3 دقات - أبو ويسرا",
"حلو المكان - تامر حسني","يا بنت الإيه - تامر حسني",
"قرب حبيبي - تامر حسني","عيش بشوقك - تامر حسني",
"آه ونص - نانسي عجرم","يا طبطب - نانسي عجرم",
"أخاصمك آه - نانسي عجرم","بدنا نولع الجو - نانسي عجرم",
"مشاعر - شيرين","كده يا قلبي - شيرين","آه يا ليل - شيرين",
"يا مجنون - أصالة","بنت أكابر - أصالة","سيدي وصالك - أنغام",
"حالة خاصة جدًا - أنغام","أما براوة - نجاة الصغيرة",
"عيون القلب - نجاة الصغيرة","سواح - عبد الحليم حافظ",
"جانا الهوى - عبد الحليم حافظ","قارئة الفنجان - عبد الحليم حافظ",
"ألف ليلة وليلة - أم كلثوم","أنت عمري - أم كلثوم",
"سيرة الحب - أم كلثوم","على رمش عيونها - وديع الصافي",
"3 دقات - أبو","Shape of You - Ed Sheeran",
"Perfect - Ed Sheeran","Hello - Adele","Rolling in the Deep - Adele",
"Let It Go - Idina Menzel","Happy - Pharrell Williams"
],
[
"اللي اختشوا ماتوا","الصبر مفتاح الفرج","على قد لحافك مد رجليك",
"اللي بيته من إزاز ما يحدفش الناس بالطوب","الوقت كالسيف إن لم تقطعه قطعك",
"إيد لوحدها ما تسقفش","القرد في عين أمه غزال","رجعت حليمة لعادتها القديمة",
"من جد وجد ومن زرع حصد","كل تأخيرة وفيها خيرة",
"الباب اللي يجيلك منه الريح سده واستريح","امشي عدل يحتار عدوك فيك",
"الطيور على أشكالها تقع","الكتاب يبان من عنوانه",
"اسأل مجرب ولا تسأل طبيب","اللي فات مات","العين بصيرة والإيد قصيرة",
"يا خبر النهارده بفلوس بكرة يبقى ببلاش",
"اللي ما يعرفش يقول عدس","اتلم المتعوس على خايب الرجا",
"الجار قبل الدار","السكوت علامة الرضا","الحيطان لها ودان",
"اللي أوله شرط آخره نور","ما كل ما يتمنى المرء يدركه",
"في التأني السلامة وفي العجلة الندامة",
"من بره هالله هالله ومن جوه يعلم الله",
"داري على شمعتك تقيد","اللي يعيش ياما يشوف",
"اللي يزرع يحصد"
],
[
"محمد صلاح","أم كلثوم","عبد الحليم حافظ","عادل إمام","أحمد حلمي",
"منى زكي","يسرا","محمد رمضان","أحمد السقا","شيرين",
"عمرو دياب","نانسي عجرم","تامر حسني","أنغام","إسعاد يونس",
"بيومي فؤاد","ميسي","كريستيانو رونالدو","مستر بين","سبايدرمان",
"باتمان","سوبرمان","هاري بوتر","شيرلوك هولمز","سندريلا",
"علاء الدين","توم وجيري","ميكي ماوس","شخصية الجوكر",
"كابتن أمريكا","إلسا","شخصية شارلوك","أبو العربي",
"فطوطة","بوجي","طمطم","بكار","عم شكشك"
],
[
"ارسم قطة","ارسم عربية","ارسم بيت","ارسم شجرة","ارسم شمس",
"ارسم قمر","ارسم طيارة","ارسم سمكة","ارسم أسد","ارسم فيل",
"ارسم ساعة","ارسم موبايل","ارسم كوباية","ارسم جزمة","ارسم مفتاح",
"ارسم بيتزا","ارسم آيس كريم","ارسم سندوتش","ارسم مدرسة","ارسم مستشفى",
"ارسم ملعب كرة","ارسم بحر","ارسم سفينة","ارسم صاروخ","ارسم تاج",
"ارسم قلب","ارسم نظارة","ارسم كاميرا","ارسم كرسي","ارسم شمسية",
"ارسم عروسة","ارسم روبوت","ارسم ديناصور","ارسم فراشة","ارسم وردة",
"ارسم هدية","ارسم شنطة","ارسم كتاب","ارسم تلفزيون","ارسم دراجة"
],
[
{q:"ما عاصمة مصر؟",a:"القاهرة"},
{q:"كم عدد أيام الأسبوع؟",a:"7"},
{q:"ما أكبر كوكب في المجموعة الشمسية؟",a:"المشتري"},
{q:"ما الحيوان المعروف بسفينة الصحراء؟",a:"الجمل"},
{q:"كم ضلعًا للمثلث؟",a:"3"},
{q:"ما لون خليط الأحمر والأبيض؟",a:"وردي"},
{q:"ما عاصمة فرنسا؟",a:"باريس"},
{q:"كم شهرًا في السنة؟",a:"12"},
{q:"ما أسرع حيوان بري؟",a:"الفهد"},
{q:"ما الكوكب المعروف بالكوكب الأحمر؟",a:"المريخ"},
{q:"ما ناتج 9 × 8؟",a:"72"},
{q:"كم دقيقة في الساعة؟",a:"60"},
{q:"ما أكبر محيط؟",a:"المحيط الهادئ"},
{q:"ما اللغة الرسمية في البرازيل؟",a:"البرتغالية"},
{q:"ما العضو الذي يضخ الدم؟",a:"القلب"},
{q:"ما عاصمة السعودية؟",a:"الرياض"},
{q:"كم عدد حروف اللغة العربية؟",a:"28"},
{q:"ما الحيوان الذي يلقب بملك الغابة؟",a:"الأسد"},
{q:"ما ناتج 100 ÷ 4؟",a:"25"},
{q:"ما اسم صغير القطة؟",a:"هريرة"},
{q:"في أي قارة تقع مصر؟",a:"أفريقيا"},
{q:"ما المعدن السائل في درجة حرارة الغرفة؟",a:"الزئبق"},
{q:"ما عاصمة إيطاليا؟",a:"روما"},
{q:"كم عدد ألوان قوس قزح؟",a:"7"},
{q:"ما أكبر حيوان على الأرض؟",a:"الحوت الأزرق"},
{q:"ما ناتج 15 + 27؟",a:"42"},
{q:"ما اسم الجهاز الذي يقيس الحرارة؟",a:"الترمومتر"},
{q:"ما عاصمة اليابان؟",a:"طوكيو"},
{q:"ما الغاز الذي نتنفسه؟",a:"الأكسجين"},
{q:"كم عدد أرجل العنكبوت؟",a:"8"}
],
[
{q:"اشرح كلمة شمس",bad:"نهار، ضوء، حرارة"},
{q:"اشرح كلمة مدرسة",bad:"طلاب، مدرس، فصل"},
{q:"اشرح كلمة طيارة",bad:"سفر، مطار، طيران"},
{q:"اشرح كلمة بيتزا",bad:"جبنة، عجين، إيطاليا"},
{q:"اشرح كلمة موبايل",bad:"تليفون، اتصال، شاشة"},
{q:"اشرح كلمة أسد",bad:"حيوان، غابة، ملك"},
{q:"اشرح كلمة بحر",bad:"مياه، سمك، شاطئ"},
{q:"اشرح كلمة طبيب",bad:"مستشفى، مريض، علاج"},
{q:"اشرح كلمة عروسة",bad:"فرح، فستان، زفاف"},
{q:"اشرح كلمة كرة القدم",bad:"ملعب، جول، لاعب"},
{q:"اشرح كلمة قهوة",bad:"مشروب، بن، فنجان"},
{q:"اشرح كلمة ساعة",bad:"وقت، عقارب، دقيقة"},
{q:"اشرح كلمة مكتبة",bad:"كتب، قراءة، رفوف"},
{q:"اشرح كلمة مطر",bad:"سحاب، شتا، مياه"},
{q:"اشرح كلمة كاميرا",bad:"تصوير، صورة، عدسة"},
{q:"اشرح كلمة مطعم",bad:"أكل، شيف، منيو"},
{q:"اشرح كلمة عصفور",bad:"طائر، جناح، عش"},
{q:"اشرح كلمة نظارة",bad:"عين، نظر، عدسات"},
{q:"اشرح كلمة ثلاجة",bad:"تبريد، أكل، مطبخ"},
{q:"اشرح كلمة شمعة",bad:"نار، شمع، ضوء"}
],
[
"قلّد مذيع نشرة أخبار","قلّد معلّق مباراة كرة قدم",
"قلّد مدرسًا يشرح درسًا","قلّد مذيع برنامج مسابقات",
"قلّد شخصًا يحاول إقناع أصحابه برحلة",
"قلّد بائعًا في السوق","قلّد شخصًا نسي أين وضع هاتفه",
"قلّد مخرجًا يعطي تعليمات للممثلين",
"قلّد شخصًا يتحدث في الهاتف بصوت منخفض",
"قلّد مذيعًا يقدم جائزة","قلّد روبوتًا يتعلم الكلام",
"قلّد شخصًا يحاول إيقاظ أصحابه",
"قلّد طباخًا يشرح وصفة","قلّد حكم مباراة",
"قلّد شخصًا يحكي قصة رعب مضحكة",
"قلّد شخصًا فاز بمسابقة","قلّد شخصًا يبحث عن مفتاحه",
"قلّد مذيع طقس","قلّد شخصًا يشرح لعبة جديدة",
"قلّد شخصًا يبيع منتجًا غريبًا"
],
[
{q:"شيء له أسنان ولا يعض؟",a:"المشط"},
{q:"شيء كلما أخذت منه كبر؟",a:"الحفرة"},
{q:"له أوراق وليس نباتًا؟",a:"الكتاب"},
{q:"يمشي بلا أرجل؟",a:"الوقت"},
{q:"له عين ولا يرى؟",a:"الإبرة"},
{q:"بيت بلا أبواب ولا نوافذ؟",a:"البيضة"},
{q:"شيء نراه ولا نستطيع لمسه؟",a:"الظل"},
{q:"شيء يكتب ولا يقرأ؟",a:"القلم"},
{q:"شيء يسمع بلا أذن ويتكلم بلا لسان؟",a:"الصدى"},
{q:"شيء كلما زاد نقص؟",a:"العمر المتبقي"},
{q:"له رقبة وليس له رأس؟",a:"الزجاجة"},
{q:"شيء يملأ الغرفة ولا يشغل مساحة؟",a:"الضوء"},
{q:"شيء له مفاتيح ولا يفتح أبوابًا؟",a:"البيانو"},
{q:"شيء يجري ولا يتعب؟",a:"النهر"},
{q:"شيء تأكله ولا تستطيع أكله وحده؟",a:"الطبق"},
{q:"شيء له وجه ويدان بلا جسم؟",a:"الساعة"},
{q:"شيء إذا نطق اسمه اختفى؟",a:"الصمت"},
{q:"شيء له أربع أرجل ولا يمشي؟",a:"الكرسي"},
{q:"شيء يدخل الماء ولا يبتل؟",a:"الضوء"},
{q:"شيء نكسره قبل أن نستخدمه؟",a:"البيضة"}
],
[
{q:"كم عدد قارات العالم؟",a:"7"},
{q:"ما عاصمة الأردن؟",a:"عمّان"},
{q:"من رسم لوحة الموناليزا؟",a:"ليوناردو دافنشي"},
{q:"ما الحيوان الذي ينتج الصوف؟",a:"الخروف"},
{q:"كم لاعبًا في فريق كرة القدم داخل الملعب؟",a:"11"},
{q:"ما اسم البحر الذي يفصل مصر عن السعودية؟",a:"البحر الأحمر"},
{q:"ما عاصمة المغرب؟",a:"الرباط"},
{q:"ما الكوكب الأقرب إلى الشمس؟",a:"عطارد"},
{q:"ما ناتج 12 × 12؟",a:"144"},
{q:"ما أكبر دولة في العالم مساحة؟",a:"روسيا"},
{q:"ما اسم صغير الأسد؟",a:"شبل"},
{q:"ما عاصمة الإمارات؟",a:"أبوظبي"},
{q:"كم عدد أضلاع المربع؟",a:"4"},
{q:"ما اسم العملية التي تصنع بها النباتات غذاءها؟",a:"البناء الضوئي"},
{q:"ما عاصمة تركيا؟",a:"أنقرة"},
{q:"ما الحيوان الذي يغير لونه؟",a:"الحرباء"},
{q:"ما ناتج 144 ÷ 12؟",a:"12"},
{q:"ما أكبر عضو في جسم الإنسان؟",a:"الجلد"},
{q:"ما اسم القارة المتجمدة؟",a:"أنتاركتيكا"},
{q:"ما عاصمة العراق؟",a:"بغداد"}
]
];

const $ = (s, root=document) => root.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
}[c]));

const style = document.createElement("style");
style.textContent = `
#mfArenaBtn{flex:0 0 230px;width:230px;min-height:165px;padding:18px;border:2px solid #e8b75f;border-radius:18px;background:linear-gradient(145deg,#302044,#100b1b);color:#ffe0a8;cursor:pointer;text-align:right;box-shadow:0 0 18px #b77a4344}
#mfArenaBtn span{display:block;font-size:38px;margin-bottom:8px}
#mfArenaBtn b{font-size:18px}
#mfArenaBtn small{display:block;margin-top:6px;color:#d9c3e6}
#mfArenaLayer{position:fixed;inset:0;z-index:100000;background:radial-gradient(circle at top,#392044,#090711 70%);color:#fff4e8;overflow:auto;padding:18px;direction:rtl;font-family:Cairo,Arial,sans-serif}
#mfArenaLayer *{box-sizing:border-box}
#mfArenaLayer .arena-wrap{max-width:900px;margin:auto}
#mfArenaLayer .arena-top{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
#mfArenaLayer h2{color:#ffc66e}
#mfArenaLayer .arena-box{background:#171321;border:1px solid #795238;border-radius:16px;padding:16px;margin:14px 0}
#mfArenaLayer input,#mfArenaLayer textarea{width:100%;padding:12px;border:1px solid #8a6245;border-radius:10px;background:#090812;color:white;margin:6px 0;font:inherit}
#mfArenaLayer textarea{min-height:75px}
#mfArenaLayer .arena-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}
#mfArenaLayer .arena-game{background:linear-gradient(145deg,#30203a,#15101e);border:1px solid #795238;border-radius:15px;padding:16px;color:white;text-align:right;cursor:pointer;min-height:140px}
#mfArenaLayer .arena-game span{font-size:30px;display:block}
#mfArenaLayer .arena-game b{display:block;color:#ffcf87;font-size:17px;margin:6px 0}
#mfArenaLayer .arena-game small{color:#c1b5c7;line-height:1.7}
#mfArenaLayer .arena-btn{background:linear-gradient(110deg,#873a36,#d96b2d);color:white;border:1px solid #eeb76b;border-radius:10px;padding:11px 17px;margin:5px;cursor:pointer;font:inherit;font-weight:bold}
#mfArenaLayer .arena-secondary{background:#25152e;border:1px solid #a87942;color:#ffe0a8}
#mfArenaLayer .arena-prompt{font-size:25px;line-height:1.8;text-align:center;color:#ffd18e;padding:24px 10px;white-space:pre-wrap}
#mfArenaLayer .arena-score{display:flex;justify-content:space-around;gap:10px;flex-wrap:wrap;color:#ffc66e;font-weight:bold;font-size:18px}
#mfArenaLayer .arena-muted{color:#c1b5c7;font-size:13px}
#mfArenaLayer .arena-clock{font-size:26px;text-align:center;color:#ffb45e;margin:10px}
@media(max-width:600px){#mfArenaBtn{flex-basis:190px;width:190px;min-height:145px}#mfArenaLayer{padding:10px}#mfArenaLayer .arena-prompt{font-size:21px}}
`;
document.head.appendChild(style);

function addButton(){
  const sections = $("#hub .sections");
  if(!sections || $("#mfArenaBtn")) return;
  const btn=document.createElement("button");
  btn.id="mfArenaBtn";
  btn.innerHTML="<span>🏆</span><b>ساحة التحديات</b><small>10 ألعاب • فريقين • منافسات ونقاط</small>";
  sections.appendChild(btn);
  btn.addEventListener("click",home);
}

function getLayer(){
  let layer=$("#mfArenaLayer");
  if(!layer){
    layer=document.createElement("div");
    layer.id="mfArenaLayer";
    document.body.appendChild(layer);
  }
  return layer;
}

function home(){
 const layer=getLayer();
 layer.innerHTML=`
 <div class="arena-wrap">
  <div class="arena-top"><h2>🏆 ساحة التحديات</h2><button class="arena-btn arena-secondary" id="arenaExit">✕ خروج</button></div>
  <p class="arena-muted">كوّنوا فريقين، واكتبوا أسماء الفرق واللاعبين، وابدأوا المنافسة!</p>
  <div class="arena-box">
   <h3>🟠 الفريق الأول</h3>
   <input id="arenaTeamA" placeholder="اسم الفريق الأول" value="الصقور">
   <textarea id="arenaPlayersA" placeholder="أسماء اللاعبين، كل اسم في سطر أو بينهم فاصلة">اللاعب الأول، اللاعب الثاني</textarea>
  </div>
  <div class="arena-box">
   <h3>🟣 الفريق الثاني</h3>
   <input id="arenaTeamB" placeholder="اسم الفريق الثاني" value="النمور">
   <textarea id="arenaPlayersB" placeholder="أسماء اللاعبين، كل اسم في سطر أو بينهم فاصلة">اللاعب الثالث، اللاعب الرابع</textarea>
  </div>
  <button class="arena-btn" id="arenaStart">ابدأ المنافسة 🚀</button>
  <h3>🎮 اختاروا اللعبة</h3>
  <div class="arena-grid">
   ${games.map((g,i)=>`<button class="arena-game" data-arena-game="${i}"><span>${g[1]}</span><b>${g[0]}</b><small>${g[2]}</small></button>`).join("")}
  </div>
 </div>`;
 $("#arenaExit",layer).onclick=()=>layer.remove();
 $("#arenaStart",layer).onclick=()=>startGame(0);
 layer.querySelectorAll("[data-arena-game]").forEach(b=>b.onclick=()=>startGame(+b.dataset.arenaGame));
}

let state=null;

function readPlayers(id){
 return $(id).value.split(/[,،\n]/).map(x=>x.trim()).filter(Boolean);
}

function startGame(index){
 const layer=getLayer();
 const a=readPlayers("#arenaPlayersA");
 const b=readPlayers("#arenaPlayersB");
 if(!a.length || !b.length){
  alert("اكتبوا اسم لاعب واحد على الأقل في كل فريق.");
  return;
 }
 state={
  game:index,
  teams:[
   {name:$("#arenaTeamA").value.trim()||"الفريق الأول",players:a,score:0,turn:0},
   {name:$("#arenaTeamB").value.trim()||"الفريق الثاني",players:b,score:0,turn:0}
  ],
  team:0,
  used:[],
  current:null,
  timer:null,
  seconds:60
 };
 nextPrompt();
}

function pickPrompt(){
 const bank=banks[state.game];
 let available=bank.map((_,i)=>i).filter(i=>!state.used.includes(i));
 if(!available.length){state.used=[];available=bank.map((_,i)=>i);}
 const index=available[Math.floor(Math.random()*available.length)];
 state.used.push(index);
 return bank[index];
}

function currentPlayer(){
 const team=state.teams[state.team];
 return team.players[team.turn % team.players.length];
}

function nextPrompt(){
 clearInterval(state.timer);
 state.timer=null;
 state.seconds=60;
 state.current=pickPrompt();
 renderGame();
}

function renderGame(){
 const layer=getLayer();
 const g=games[state.game];
 const team=state.teams[state.team];
 const prompt=state.current;
 const player=currentPlayer();
 let question="",extra="";

 if(typeof prompt==="string") question=prompt;
 else question=prompt.q;

 if(state.game===0) extra="🎭 مثّل العنوان لفريقك من غير ما تقول اسمه.";
 if(state.game===1) extra="🎵 استخدموا اسم الأغنية أو المطرب كتلميح، من غير تشغيل كلمات الأغنية.";
 if(state.game===2) extra="🗣️ كمّل المثل بصوت واضح.";
 if(state.game===4) extra="✏️ ارسم الكلمة على ورقة، وممنوع كتابة حروف أو أرقام.";
 if(state.game===5 || state.game===9) extra="الإجابة: "+(prompt.a||"");
 if(state.game===6) extra="🚫 الكلمات الممنوعة: "+(prompt.bad||"");
 if(state.game===7) extra="🎭 مثّل الموقف من غير ما تقول المطلوب.";
 if(state.game===8) extra="🔍 الإجابة: "+(prompt.a||"");
 if(state.game===3) extra="💡 خلو الفريق يخمّن الشخصية.";

 layer.innerHTML=`
 <div class="arena-wrap">
  <div class="arena-top"><h2>${g[1]} ${g[0]}</h2><button class="arena-btn arena-secondary" id="arenaHome">رجوع للألعاب</button></div>
  <div class="arena-box">
   <div class="arena-score">
    <span>${esc(state.teams[0].name)}: ${state.teams[0].score}</span>
    <span>${esc(state.teams[1].name)}: ${state.teams[1].score}</span>
   </div>
  </div>
  <div class="arena-box">
   <h3>الدور على: ${esc(team.name)}</h3>
   <p>اللاعب الحالي: <b>${esc(player)}</b></p>
   <div class="arena-prompt">${esc(question)}</div>
   <p class="arena-muted" style="text-align:center">${esc(extra)}</p>
   <div class="arena-clock" id="arenaClock">⏳ 60 ثانية</div>
  </div>
  <div class="arena-box" style="text-align:center">
   <button class="arena-btn" id="arenaCorrect">إجابة صحيحة + نقطة ⭐</button>
   <button class="arena-btn arena-secondary" id="arenaSkip">تخطي السؤال</button>
   <button class="arena-btn arena-secondary" id="arenaTimer">ابدأ المؤقت</button>
   <button class="arena-btn arena-secondary" id="arenaNext">السؤال التالي</button>
  </div>
  <p class="arena-muted">بعد كل سؤال ينتقل الدور للفريق الآخر. استخدموا زر الإجابة الصحيحة لإضافة نقطة.</p>
 </div>`;
 $("#arenaHome",layer).onclick=home;
 $("#arenaCorrect",layer).onclick=()=>{
  state.teams[state.team].score++;
  advance();
 };
 $("#arenaSkip",layer).onclick=advance;
 $("#arenaNext",layer).onclick=advance;
 $("#arenaTimer",layer).onclick=startTimer;
}

function advance(){
 clearInterval(state.timer);
 state.timer=null;
 const team=state.teams[state.team];
 team.turn++;
 state.team=1-state.team;
 nextPrompt();
}

function startTimer(){
 clearInterval(state.timer);
 const clock=$("#arenaClock");
 if(!clock)return;
 state.seconds=60;
 clock.textContent="⏳ 60 ثانية";
 state.timer=setInterval(()=>{
  state.seconds--;
  const el=$("#arenaClock");
  if(el)el.textContent=state.seconds>0?"⏳ "+state.seconds+" ثانية":"⏰ انتهى الوقت!";
  if(state.seconds<=0)clearInterval(state.timer);
 },1000);
}

if(document.readyState==="loading"){
 document.addEventListener("DOMContentLoaded",addButton);
}else{
 addButton();
}
})();
