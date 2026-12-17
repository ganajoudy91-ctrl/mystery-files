
(() => {
"use strict";

if (window.__MF_QUESTION_BANK__) return;
window.__MF_QUESTION_BANK__ = true;

const topics = [
"فرح شعبي","عزومة رمضان","مصيف العيلة","المدرسة","الجامعة",
"المواصلات","السوبر ماركت","الجيران","الأصحاب","الأكل المصري",
"الأفلام","المسلسلات","الكورة","السفر","الموبايل",
"السوشيال ميديا","الأعياد","عيد الميلاد","المطبخ","الشغل",
"المواقف المحرجة","الفلوس","الهدايا","الحيوانات","البيت",
"المشاوير","الفسح","الامتحانات","الأسرار","المقالب"
];

const forms = [
"لو حصل موقف متعلق بـ {t}، مين أول واحد تتوقع يعمل مصيبة؟",
"إيه أغرب حاجة ممكن تحصل بسبب {t}؟",
"احكي موقف خيالي مضحك عن {t}.",
"مين من الموجودين ممكن يتصرف بغرابة في موضوع {t}؟",
"لو بقيت مسؤول عن {t} يوم كامل، هتعمل إيه؟",
"اختار شخصًا من الموجودين واديله تحديًا متعلقًا بـ {t}.",
"إيه السؤال المحرج اللي ممكن تسأله عن {t}؟"
];

const gameTasks = [
"مين الكداب؟: حاول تخمن الحقيقة عن",
"محكمة العيلة: وجّه اتهامًا كوميديًا عن",
"صوت بالسر: صوّت سرًا لمين يناسبه",
"العميل السري: نفّذ مهمة سرية مرتبطة بـ",
"الممنوعات: اشرح للناس من غير ذكر اسم",
"قنبلة الكلام: اذكر بسرعة 3 أمثلة عن",
"إجابة غلط بس: جاوب إجابة غلط عن",
"كروت الفزعة والغدر: اختر تأثيرًا مضحكًا متعلقًا بـ",
"مين اتكشف؟: اكتشف مين ممكن يعمل حركة غريبة في",
"عجلة الورطة: اختار تحديًا مرتبطًا بـ",
"الصندوق الأسود: تخيل مفاجأة داخل صندوق تخص",
"المواجهة الأخيرة: تحدى الفريق الآخر بسؤال عن"
];

const titles = [
"مين الكداب؟","محكمة العيلة","صوت بالسر","العميل السري",
"الممنوعات","قنبلة الكلام","إجابة غلط بس","كروت الفزعة والغدر",
"مين اتكشف؟","عجلة الورطة","الصندوق الأسود","المواجهة الأخيرة"
];

const pools = titles.map((title,index) => {
 const result = [];
 for (let t=0;t<topics.length;t++) {
  for (let f=0;f<forms.length;f++) {
   result.push({
    topic:topics[t],
    question:gameTasks[index]+" "+topics[t]+"؟ "+forms[f].replace("{t}",topics[t])
   });
  }
 }
 return result;
});

const shuffle = arr => {
 const a=[...arr];
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [a[i],a[j]]=[a[j],a[i]];
 }
 return a;
};

const used = new Map();

function addBank() {
 const layer=document.getElementById("mfHalloweenLayer");
 if(!layer) return;

 const card=layer.querySelector(".mf-card");
 const heading=layer.querySelector(".mf-top h2");
 if(!card || !heading || card.querySelector(".mf-bank")) return;

 const index=titles.findIndex(t=>heading.textContent.includes(t));
 if(index<0) return;

 if(!used.has(index)) used.set(index,shuffle(pools[index]));

 const bank=used.get(index);
 const box=document.createElement("section");
 box.className="mf-bank";
 box.style.cssText="margin-top:18px;padding:16px;border:1px solid #a64bff;border-radius:15px;background:linear-gradient(145deg,#24132e,#100d19);text-align:center;color:white";

 box.innerHTML=`
 <div style="font-size:25px">🎃 📚</div>
 <h3 style="color:#ffb45e;margin:8px">بنك الأسئلة والتحديات</h3>
 <p class="mf-bank-count" style="color:#d8c5e5">متبقي 210 سؤال</p>
 <div class="mf-bank-question" style="font-size:19px;line-height:1.9;min-height:90px;padding:12px;color:#fff">
 اضغط لعرض أول سؤال!
 </div>
 <button type="button" class="mf-bank-next" style="background:#8c38b8;color:white;border:0;border-radius:10px;padding:13px 20px;font-weight:bold">
 🎲 سؤال جديد
 </button>
 <button type="button" class="mf-bank-reset" style="background:#382044;color:white;border:1px solid #a64bff;border-radius:10px;padding:11px;margin:8px">
 إعادة الأسئلة من البداية
 </button>
 `;

 const question=box.querySelector(".mf-bank-question");
 const count=box.querySelector(".mf-bank-count");

 function next() {
  const current=used.get(index);
  if(!current.length) {
   question.textContent="خلصت أسئلة اللعبة كلها! 🎉";
   count.textContent="متبقي 0 سؤال";
   return;
  }
  const item=current.pop();
  question.textContent=item.question;
  count.textContent="متبقي "+current.length+" سؤال";
 }

 box.querySelector(".mf-bank-next").onclick=next;
 box.querySelector(".mf-bank-reset").onclick=()=>{
  used.set(index,shuffle(pools[index]));
  next();
 };
 card.appendChild(box);
}

const observer=new MutationObserver(addBank);
observer.observe(document.body,{childList:true,subtree:true});

if(document.readyState==="loading"){
 document.addEventListener("DOMContentLoaded",addBank);
}else{
 addBank();
}
})();
