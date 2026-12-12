
const translations = {
  ar: {
    subtitle: "ملفات غامضة",
    classified: "ملفات تحقيق سرية",
    welcome: "الحقيقة تختبئ بين الأدلة",
    welcomeText: "افتح الملفات، افحص الأماكن، استجوب الشخصيات واكتشف الحقيقة.",
    solo: "اللعب الفردي",
    group: "اللعب الجماعي على نفس الجهاز",
    chooseCase: "اختاري ملف القضية",
    chooseCaseText: "خمسة ملفات بانتظار المحقق.",
    back: "العودة للرئيسية",
    activeFile: "ملف القضية المفتوح",
    locations: "أماكن التحقيق",
    locationsHint: "افحص الأماكن للعثور على الأدلة.",
    suspects: "المشتبه بهم",
    suspectsHint: "استجوب الشخصيات لمعرفة رواياتهم.",
    notebook: "دفتر المحقق",
    accusation: "الاتهام النهائي",
    accusationHint: "راجعي الأدلة ثم اختاري المسؤول.",
    backCases: "العودة للقضايا",
    start: "ابدأ التحقيق",
    search: "تفتيش",
    interview: "استجواب",
    accuse: "اتهام",
    found: "تم العثور على الدليل",
    alreadyFound: "تم تفتيش هذا المكان",
    noEvidence: "لم يتم العثور على أدلة بعد.",
    ask: "اختر سؤالًا",
    correct: "أحسنت! وصلت للحل الصحيح!",
    wrong: "هذا الاتهام غير صحيح. راجع الأدلة وحاول مرة أخرى.",
    solution: "الحقيقة الكاملة",
    groupNote: "التحقيق الجماعي: تبادلوا الأدلة وتناقشوا قبل الاتهام.",
    soloNote: "أنت المحقق المسؤول عن القضية.",
    intro: "ابدأ التحقيق",
    noQuestion: "انتهى الاستجواب.",
    retry: "حاول مرة أخرى",
    footer: "كل دليل مهم"
  },
  en: {
    subtitle: "Mystery Files",
    classified: "CLASSIFIED INVESTIGATION FILES",
    welcome: "The truth is hidden among the clues",
    welcomeText: "Open files, search locations, question suspects and uncover the truth.",
    solo: "Solo Mode",
    group: "Local Group Mode",
    chooseCase: "Choose a case file",
    chooseCaseText: "Five files are waiting for an investigator.",
    back: "Back to Home",
    activeFile: "ACTIVE CASE FILE",
    locations: "Investigation Locations",
    locationsHint: "Search locations to discover clues.",
    suspects: "Suspects",
    suspectsHint: "Question characters to hear their stories.",
    notebook: "Investigator's Notebook",
    accusation: "Final Accusation",
    accusationHint: "Review the clues and choose who is responsible.",
    backCases: "Back to Cases",
    start: "Start Investigation",
    search: "Search",
    interview: "Question",
    accuse: "Accuse",
    found: "Clue discovered",
    alreadyFound: "This location has already been searched.",
    noEvidence: "No clues discovered yet.",
    ask: "Choose a question",
    correct: "Excellent! You found the correct answer!",
    wrong: "That accusation is incorrect. Review the clues and try again.",
    solution: "The full truth",
    groupNote: "Group investigation: share clues and discuss before accusing.",
    soloNote: "You are the investigator in charge.",
    intro: "Start Investigation",
    noQuestion: "The interview is over.",
    retry: "Try Again",
    footer: "EVERY CLUE MATTERS"
  }
};

const casesData = [
  {
    icon: "🏰",
    title: ["سر القصر القديم", "The Old Mansion Mystery"],
    description: [
      "اختفى صاحب قصر عائلة مراد في ظروف غامضة. ثلاثة أشخاص لديهم أسرار.",
      "The owner of the Murad family mansion has mysteriously disappeared. Three people have secrets."
    ],
    story: [
      "وصلت إلى قصر عائلة مراد بعد بلاغ عن اختفاء صاحبه. وجدت آثارًا غريبة ومستندات ناقصة. أمامك خمسة أماكن وثلاث شخصيات.",
      "You arrive at the Murad family mansion after its owner is reported missing. Strange clues and missing documents await you."
    ],
    locations: [
      ["المدخل الرئيسي", "Main Entrance", "سجل الزوار يثبت أن أحمد دخل القصر في وقت متأخر."],
      ["المكتبة", "Library", "ورقة ممزقة تتحدث عن مستندات مالية مخفية."],
      ["غرفة الساعة", "Clock Room", "سجل الصيانة يثبت أن أحمد تعامل مع الساعة."],
      ["غرفة صاحب القصر", "Owner's Room", "وجدت مفتاحًا صغيرًا لخزانة المستندات."],
      ["الحديقة", "Garden", "وجدت ورقة من دفتر أحمد قرب النافورة."]
    ],
    suspects: [
      {
        name: ["أحمد - مدير القصر", "Ahmed - Mansion Manager"],
        questions: [
          ["أين كنت وقت الاختفاء؟", "Where were you when the owner disappeared?"],
          ["هل تعرف شيئًا عن المستندات؟", "Do you know anything about the documents?"]
        ],
        answers: [
          ["كنت أراجع الحسابات في المكتب.", "I was reviewing accounts in the office."],
          ["لا أعرف أي شيء عنها.", "I know nothing about them."]
        ]
      },
      {
        name: ["ليلى - ابنة صاحب القصر", "Layla - Owner's Daughter"],
        questions: [
          ["هل كان والدك قلقًا مؤخرًا؟", "Was your father worried recently?"],
          ["هل تعرفين سر الخزانة؟", "Do you know the secret of the cabinet?"]
        ],
        answers: [
          ["نعم، كان قلقًا بسبب بعض الحسابات.", "Yes, he was worried about some accounts."],
          ["كان المفتاح مع والدي.", "My father had the key."]
        ]
      },
      {
        name: ["سامح - صديق العائلة", "Sameh - Family Friend"],
        questions: [
          ["متى غادرت القصر؟", "When did you leave the mansion?"],
          ["هل لاحظت شيئًا غريبًا؟", "Did you notice anything unusual?"]
        ],
        answers: [
          ["غادرت بعد العشاء.", "I left after dinner."],
          ["رأيت أحمد قرب المكتب.", "I saw Ahmed near the office."]
        ]
      }
    ],
    culprit: 0,
    solution: [
      "أحمد أخفى المستندات وحاول إخفاء مخالفاته المالية. كشفت الورقة الموجودة في الحديقة وسجل الساعة تناقض روايته.",
      "Ahmed hid the documents to conceal financial misconduct. The note in the garden and the clock records exposed his inconsistent story."
    ]
  },
  {
    icon: "🏨",
    title: ["الغرفة رقم 13", "Room Number 13"],
    description: [
      "اختفى نزيل من الفندق، وترك وراءه رسائل وروايات متناقضة.",
      "A hotel guest has disappeared, leaving behind messages and conflicting stories."
    ],
    story: [
      "وصلت إلى فندق قديم بعد اختفاء أحد النزلاء. آخر مكان شوهد فيه كان الغرفة رقم 13.",
      "You arrive at an old hotel after a guest disappears. The last known location was Room 13."
    ],
    locations: [
      ["ممر الفندق", "Hotel Corridor", "سجل الكاميرات يوضح أن أحد النزلاء عاد للممر ليلًا."],
      ["الاستقبال", "Reception", "تم طلب مفتاح إضافي للغرفة رقم 13."],
      ["غرفة الأمتعة", "Luggage Room", "حقيبة تحمل بطاقة باسم غير موجود في السجل."],
      ["المطعم", "Restaurant", "فاتورة مشروب تناقض رواية أحد النزلاء."],
      ["الغرفة 13", "Room 13", "وجدت رسالة تطلب مقابلة سرية."]
    ],
    suspects: [
      {
        name: ["كريم - نزيل الفندق", "Karim - Hotel Guest"],
        questions: [
          ["هل دخلت الممر ليلًا؟", "Did you enter the corridor at night?"],
          ["هل تعرف صاحب الغرفة 13؟", "Do you know the guest in Room 13?"]
        ],
        answers: [
          ["مررت من هناك لأبحث عن هاتفي.", "I passed by looking for my phone."],
          ["قابلته مرة واحدة فقط.", "I met him only once."]
        ]
      },
      {
        name: ["نادية - موظفة الاستقبال", "Nadia - Receptionist"],
        questions: [
          ["من طلب مفتاح الغرفة؟", "Who requested the room key?"],
          ["هل لاحظت شيئًا غريبًا؟", "Did you notice anything unusual?"]
        ],
        answers: [
          ["أحد النزلاء طلب نسخة إضافية.", "A guest requested an extra copy."],
          ["سمعت نقاشًا قرب المصعد.", "I heard an argument near the elevator."]
        ]
      },
      {
        name: ["مازن - عامل الفندق", "Mazen - Hotel Worker"],
        questions: [
          ["هل دخلت الغرفة 13؟", "Did you enter Room 13?"],
          ["ماذا رأيت في الممر؟", "What did you see in the corridor?"]
        ],
        answers: [
          ["دخلت لتنظيف الغرفة.", "I entered to clean the room."],
          ["رأيت كريم يحمل حقيبة.", "I saw Karim carrying a bag."]
        ]
      }
    ],
    culprit: 1,
    solution: [
      "نادية أخفت الرسالة وحاولت تضليل التحقيق لحماية سر متعلق بأحد النزلاء. سجل المفاتيح والرسالة يكشفان الحقيقة.",
      "Nadia hid the message and misled the investigation to protect a guest's secret. The key records and letter reveal the truth."
    ]
  },
  {
    icon: "🚢",
    title: ["جريمة على متن اليخت", "Mystery on the Yacht"],
    description: [
      "اختفى أحد الركاب أثناء رحلة بحرية، وكل شخص لديه رواية مختلفة.",
      "A passenger disappeared during a sea trip. Everyone has a different story."
    ],
    story: [
      "أثناء رحلة بحرية خاصة، اختفى أحد الركاب. لا توجد إجابة واضحة، لكن سجل اليخت يحمل أسرارًا.",
      "During a private sea trip, a passenger disappeared. The yacht's records hold important clues."
    ],
    locations: [
      ["سطح اليخت", "Yacht Deck", "وجدت بطاقة دخول ممزقة بجوار أحد المقاعد."],
      ["الصالون", "Lounge", "كوب على الطاولة يثبت أن شخصًا آخر كان موجودًا."],
      ["غرفة القيادة", "Control Room", "سجل الرحلة يحتوي على تعديل غير مفسر."],
      ["الكابينة الرئيسية", "Main Cabin", "وجدت رسالة تطلب لقاءً سريًا."],
      ["غرفة الطعام", "Dining Room", "فاتورة العشاء تناقض رواية أحد الأشخاص."]
    ],
    suspects: [
      {
        name: ["عمر - قبطان اليخت", "Omar - Yacht Captain"],
        questions: [
          ["هل غادرت غرفة القيادة؟", "Did you leave the control room?"],
          ["هل تم تعديل سجل الرحلة؟", "Was the trip log changed?"]
        ],
        answers: [
          ["غادرت لدقائق فقط.", "I left for only a few minutes."],
          ["لم أقم بأي تعديل.", "I did not make any changes."]
        ]
      },
      {
        name: ["مريم - صاحبة اليخت", "Maryam - Yacht Owner"],
        questions: [
          ["هل تعرفين صاحب الرسالة؟", "Do you know who wrote the letter?"],
          ["لماذا كنتِ قلقة؟", "Why were you worried?"]
        ],
        answers: [
          ["وصلتني رسائل كثيرة ذلك اليوم.", "I received many messages that day."],
          ["كنت أنتظر خبرًا مهمًا.", "I was waiting for important news."]
        ]
      },
      {
        name: ["يوسف - مسؤول الصيانة", "Youssef - Maintenance Officer"],
        questions: [
          ["هل دخلت غرفة القيادة؟", "Did you enter the control room?"],
          ["هل رأيت شيئًا غير معتاد؟", "Did you notice anything unusual?"]
        ],
        answers: [
          ["دخلت لفحص الأجهزة.", "I entered to inspect the equipment."],
          ["رأيت عمر يراجع سجل الرحلة.", "I saw Omar reviewing the trip log."]
        ]
      }
    ],
    culprit: 0,
    solution: [
      "عمر عدّل سجل الرحلة وأخفى معلومات مهمة. تناقض روايته مع سجل اليخت يكشف مسؤوليته عن إخفاء الحقيقة.",
      "Omar changed the trip log and concealed important information. The records contradict his account."
    ]
  },
  {
    icon: "🎨",
    title: ["اللوحة المفقودة", "The Missing Painting"],
    description: [
      "اختفت لوحة نادرة من معرض فني، وثلاثة أشخاص لديهم معلومات مهمة.",
      "A rare painting vanished from an art gallery. Three people hold important information."
    ],
    story: [
      "في صباح افتتاح معرض فني جديد، اكتشف العاملون اختفاء لوحة نادرة. الإطار موجود، لكن اللوحة اختفت.",
      "On the morning of a new gallery opening, staff discovered that a rare painting had vanished. The frame remained, but the painting was gone."
    ],
    locations: [
      ["قاعة العرض", "Exhibition Hall", "إطار اللوحة موجود، لكن اللوحة اختفت."],
      ["المخزن", "Storage Room", "وجدت ورقة تسجيل نقل قطعة فنية."],
      ["غرفة الأمن", "Security Room", "سجل الحراسة يحتوي على توقيت غير معتاد."],
      ["مكتب المدير", "Manager's Office", "وجدت رسالة عن خلاف حول ملكية اللوحة."],
      ["الاستراحة", "Staff Lounge", "فاتورة تثبت أن أحد العاملين غادر في وقت مختلف عن روايته."]
    ],
    suspects: [
      {
        name: ["فادي - مدير المعرض", "Fady - Gallery Manager"],
        questions: [
          ["هل وافقت على نقل اللوحة؟", "Did you approve moving the painting?"],
          ["هل كان هناك خلاف حول ملكيتها؟", "Was there a dispute over its ownership?"]
        ],
        answers: [
          ["لم أوافق على نقلها.", "I did not approve moving it."],
          ["نعم، كان هناك خلاف قديم.", "Yes, there was an old dispute."]
        ]
      },
      {
        name: ["سلمى - مرممة اللوحات", "Salma - Art Restorer"],
        questions: [
          ["متى شاهدت اللوحة آخر مرة؟", "When did you last see the painting?"],
          ["هل دخلتِ المخزن؟", "Did you enter the storage room?"]
        ],
        answers: [
          ["شاهدتها قبل إغلاق المعرض.", "I saw it before the gallery closed."],
          ["دخلت لفحص بعض الإطارات.", "I entered to inspect some frames."]
        ]
      },
      {
        name: ["رامي - مسؤول الأمن", "Ramy - Security Officer"],
        questions: [
          ["هل غادرت غرفة الأمن؟", "Did you leave the security room?"],
          ["هل لاحظت شيئًا في سجل الحراسة؟", "Did you notice anything in the security log?"]
        ],
        answers: [
          ["غادرت لفترة قصيرة.", "I left for a short time."],
          ["هناك تسجيل لم يتم حفظه.", "There is a recording that was not saved."]
        ]
      }
    ],
    culprit: 2,
    solution: [
      "رامي أخفى سجل الحراسة وضلل التحقيق. تناقض أقواله مع التوقيت الموجود في السجل كشف الحقيقة.",
      "Ramy concealed the security log and misled the investigation. The conflicting timestamps exposed the truth."
    ]
  },
  {
    icon: "🚆",
    title: ["آخر رحلة", "The Last Journey"],
    description: [
      "في رحلة قطار غامضة، ظهرت تذكرة لا يعرف أحد صاحبها.",
      "On a mysterious train journey, a ticket appeared with no known owner."
    ],
    story: [
      "خلال رحلة قطار طويلة، اكتشف المفتش وجود تذكرة غير مسجلة. ثلاثة أشخاص لديهم معلومات متناقضة.",
      "During a long train journey, an inspector discovered an unregistered ticket. Three people have conflicting stories."
    ],
    locations: [
      ["عربة الركاب", "Passenger Car", "وجدت تذكرة باسم شخص غير موجود في قائمة الركاب."],
      ["عربة الأمتعة", "Luggage Car", "حقيبة تحمل بطاقة وجهة مختلفة عن وجهة صاحبها."],
      ["عربة المطعم", "Dining Car", "إيصال يثبت أن أحد الركاب كان هنا في وقت مختلف عن روايته."],
      ["مكتب التذاكر", "Ticket Office", "تم تعديل بيانات إحدى التذاكر قبل الرحلة."],
      ["عربة القيادة", "Driver's Car", "سجل الرحلة يحتوي على ملاحظة لم يذكرها السائق."]
    ],
    suspects: [
      {
        name: ["حسن - سائق القطار", "Hassan - Train Driver"],
        questions: [
          ["هل لاحظت شيئًا غير معتاد؟", "Did you notice anything unusual?"],
          ["هل تم تعديل سجل الرحلة؟", "Was the trip log changed?"]
        ],
        answers: [
          ["سمعت نقاشًا بين راكبين.", "I heard two passengers arguing."],
          ["وجدت ملاحظة لم أكتبها بنفسي.", "I found a note I did not write."]
        ]
      },
      {
        name: ["داليا - راكبة", "Dalia - Passenger"],
        questions: [
          ["هل غادرتِ مقعدك؟", "Did you leave your seat?"],
          ["هل تعرفين صاحب الحقيبة؟", "Do you know who owns the bag?"]
        ],
        answers: [
          ["ذهبت إلى عربة المطعم.", "I went to the dining car."],
          ["رأيتها مع أحد الركاب.", "I saw it with another passenger."]
        ]
      },
      {
        name: ["مروان - مفتش التذاكر", "Marwan - Ticket Inspector"],
        questions: [
          ["هل عدلت بيانات أي تذكرة؟", "Did you change any ticket details?"],
          ["هل رأيت شيئًا غريبًا؟", "Did you see anything unusual?"]
        ],
        answers: [
          ["لم أعدل أي تذكرة.", "I did not change any ticket."],
          ["رأيت داليا قرب مكتب التذاكر.", "I saw Dalia near the ticket office."]
        ]
      }
    ],
    culprit: 2,
    solution: [
      "مروان عدّل بيانات التذكرة وأخفى وجود راكب غير مسجل. سجل التذاكر يكشف تناقض روايته.",
      "Marwan changed the ticket details and concealed an unregistered passenger. The ticket records expose his inconsistent story."
    ]
  }
];

let language = "ar";
let currentMode = "solo";
let currentCase = null;
let foundClues = [];
let answeredQuestions = [];

function tr(key) {
  return translations[language][key] || key;
}

function textFor(value) {
  return Array.isArray(value) ? value[language === "ar" ? 0 : 1] : value;
}

function setLanguage() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.body.dir = language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    element.textContent = tr(key);
  });

  document.getElementById("languageButton").textContent =
    language === "ar" ? "EN" : "عربي";

  if (!document.getElementById("cases").hidden) {
    showCases();
  }

  if (currentCase !== null && !document.getElementById("game").hidden) {
    renderInvestigation();
  }
}

function showScreen(screenId) {
  ["home", "cases", "game"].forEach(id => {
    document.getElementById(id).hidden = id !== screenId;
  });
}

function chooseMode(mode) {
  currentMode = mode;
  showCases();
  showScreen("cases");
}

function showCases() {
  const list = document.getElementById("caseList");
  list.innerHTML = "";

  casesData.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "case-card";

    const icon = document.createElement("div");
    icon.className = "case-icon";
    icon.textContent = item.icon;

    const title = document.createElement("h3");
    title.textContent = textFor(item.title);

    const description = document.createElement("p");
    description.textContent = textFor(item.description);

    const button = document.createElement("button");
    button.textContent = tr("start");
    button.onclick = () => openCase(index);

    card.append(icon, title, description, button);
    list.appendChild(card);
  });
}

function openCase(index) {
  currentCase = index;
  showScreen("game");

  document.getElementById("caseTitle").textContent =
    textFor(casesData[index].title);

  document.getElementById("caseDescription").textContent =
    textFor(casesData[index].description);

  document.getElementById("caseNumber").textContent =
    "#" + String(index + 1).padStart(3, "0");

  renderInvestigation();
}

function renderInvestigation() {
  const data = casesData[currentCase];

  foundClues = [];
  answeredQuestions = [];

  document.getElementById("storyPanel").textContent =
    textFor(data.story) + " " +
    (currentMode === "group" ? tr("groupNote") : tr("soloNote"));

  document.getElementById("evidenceArea").innerHTML =
    `<p>${tr("noEvidence")}</p>`;

  document.getElementById("resultArea").innerHTML = "";

  renderLocations();
  renderSuspects();
  renderAccusations();
}

function renderLocations() {
  const area = document.getElementById("locationsArea");
  area.innerHTML = "";

  const data = casesData[currentCase];

  data.locations.forEach((place, index) => {
    const button = document.createElement("button");
    button.textContent = "🔎 " + textFor([place[0], place[1]]);

    button.onclick = () => {
      if (foundClues.includes(index)) return;

      foundClues.push(index);
      button.disabled = true;
      button.textContent += " ✓";

      const evidence = document.createElement("div");
      evidence.className = "evidence-item";
      evidence.textContent =
        "📌 " + textFor([place[2], place[2]]) ;

      document.getElementById("evidenceArea").appendChild(evidence);

      const empty = document.querySelector("#evidenceArea > p");
      if (empty) empty.remove();
    };

    area.appendChild(button);
  });
}

function renderSuspects() {
  const area = document.getElementById("suspectsArea");
  area.innerHTML = "";

  const data = casesData[currentCase];

  data.suspects.forEach((suspect, suspectIndex) => {
    const button = document.createElement("button");
    button.textContent = "🗣️ " + textFor(suspect.name);

    button.onclick = () => interviewSuspect(suspectIndex);

    area.appendChild(button);
  });
}

function interviewSuspect(index) {
  const suspect = casesData[currentCase].suspects[index];
  const evidenceArea = document.getElementById("evidenceArea");

  const box = document.createElement("div");
  box.className = "dialogue-box";

  const heading = document.createElement("h4");
  heading.textContent = textFor(suspect.name);
  box.appendChild(heading);

  const intro = document.createElement("p");
  intro.textContent = tr("ask");
  box.appendChild(intro);

  suspect.questions.forEach((question, questionIndex) => {
    const button = document.createElement("button");
    button.textContent = textFor(question);

    const answerKey = currentCase + "-" + index + "-" + questionIndex;

    if (answeredQuestions.includes(answerKey)) {
      button.disabled = true;
    }

    button.onclick = () => {
      if (answeredQuestions.includes(answerKey)) return;

      answeredQuestions.push(answerKey);
      button.disabled = true;

      const answer = document.createElement("p");
      answer.textContent = "💬 " + textFor(suspect.answers[questionIndex]);
      box.appendChild(answer);
    };

    box.appendChild(button);
  });

  evidenceArea.appendChild(box);

  const empty = evidenceArea.querySelector(":scope > p");
  if (empty && empty.textContent === tr("noEvidence")) {
    empty.remove();
  }
}

function renderAccusations() {
  const area = document.getElementById("accusationArea");
  area.innerHTML = "";

  const data = casesData[currentCase];

  data.suspects.forEach((suspect, index) => {
    const button = document.createElement("button");
    button.textContent = "⚖️ " + tr("accuse") + ": " + textFor(suspect.name);
    button.onclick = () => accuseSuspect(index);
    area.appendChild(button);
  });
}

function accuseSuspect(index) {
  const data = casesData[currentCase];
  const result = document.getElementById("resultArea");
  result.innerHTML = "";

  const card = document.createElement("div");
  card.className = "result-card";

  const heading = document.createElement("h3");
  const message = document.createElement("p");

  if (index === data.culprit) {
    heading.textContent = "🎯 " + tr("correct");
    message.textContent = textFor(data.solution);
  } else {
    heading.textContent = "🔍 " + tr("wrong");
    message.textContent = tr("retry");
  }

  card.append(heading, message);
  result.appendChild(card);
}

function goHome() {
  currentCase = null;
  showScreen("home");
}

function goCases() {
  currentCase = null;
  showCases();
  showScreen("cases");
}

document.getElementById("soloButton").onclick = () => chooseMode("solo");
document.getElementById("groupButton").onclick = () => chooseMode("group");
document.getElementById("homeButton").onclick = goHome;
document.getElementById("casesButton").onclick = goCases;

document.getElementById("languageButton").onclick = () => {
  language = language === "ar" ? "en" : "ar";
  setLanguage();
};

setLanguage();
showScreen("home");


/* ===== نظام اللاعبين الجماعي داخل اللعبة ===== */

let teamPlayers = [];
let teamTurn = 0;

function updateTeamTurn() {
  if (currentMode !== "group" || teamPlayers.length === 0) return;

  const info = document.getElementById("teamTurnInfo");
  if (info) {
    info.textContent = "🎮 دور اللاعب: " + teamPlayers[teamTurn];
  }
}

function nextTeamTurn() {
  if (currentMode !== "group" || teamPlayers.length === 0) return;

  teamTurn = (teamTurn + 1) % teamPlayers.length;
  updateTeamTurn();
}

function chooseMode(mode) {
  currentMode = mode;
  teamPlayers = [];
  teamTurn = 0;

  if (mode === "solo") {
    showCases();
    showScreen("cases");
    return;
  }

  const section = document.getElementById("cases");
  const oldPanel = document.getElementById("teamSetup");

  if (oldPanel) oldPanel.remove();

  const panel = document.createElement("div");
  panel.id = "teamSetup";
  panel.className = "investigation-panel";

  const heading = document.createElement("h3");
  heading.textContent = "🎮 إعداد اللعب الجماعي";

  const label = document.createElement("p");
  label.textContent = "اختاروا عدد اللاعبين من 3 إلى 5:";

  const count = document.createElement("select");
  count.id = "teamCount";
  count.style.cssText = "width:100%;padding:12px;margin:10px 0;border-radius:8px;";

  [3, 4, 5].forEach(number => {
    const option = document.createElement("option");
    option.value = number;
    option.textContent = number + " لاعبين";
    count.appendChild(option);
  });

  const namesArea = document.createElement("div");
  namesArea.id = "teamNames";

  function createNameInputs() {
    namesArea.innerHTML = "";

    for (let i = 0; i < Number(count.value); i++) {
      const input = document.createElement("input");
      input.type = "text";
      input.placeholder = "اسم اللاعب " + (i + 1);
      input.className = "team-name-input";
      input.style.cssText =
        "display:block;width:100%;padding:12px;margin:10px 0;border-radius:8px;box-sizing:border-box;";
      namesArea.appendChild(input);
    }
  }

  count.addEventListener("change", createNameInputs);
  createNameInputs();

  const start = document.createElement("button");
  start.textContent = "ابدأ اللعب الجماعي";

  start.onclick = () => {
    const inputs = namesArea.querySelectorAll("input");
    const names = Array.from(inputs).map(input => input.value.trim());

    if (names.some(name => !name)) {
      alert("اكتبوا أسماء جميع اللاعبين أولاً.");
      return;
    }

    teamPlayers = names;
    teamTurn = 0;

    showCases();
    showScreen("cases");

    const caseList = document.getElementById("caseList");
    caseList.hidden = false;
  };

  panel.append(heading, label, count, namesArea, start);

  const caseList = document.getElementById("caseList");
  caseList.hidden = true;
  section.insertBefore(panel, caseList);

  showScreen("cases");
}

function openCase(index) {
  currentCase = index;
  showScreen("game");

  document.getElementById("caseTitle").textContent =
    textFor(casesData[index].title);

  document.getElementById("caseDescription").textContent =
    textFor(casesData[index].description);

  document.getElementById("caseNumber").textContent =
    "#" + String(index + 1).padStart(3, "0");

  renderInvestigation();

  const oldInfo = document.getElementById("teamTurnInfo");
  if (oldInfo) oldInfo.remove();

  if (currentMode === "group" && teamPlayers.length > 0) {
    const info = document.createElement("h3");
    info.id = "teamTurnInfo";
    document.getElementById("storyPanel").appendChild(info);
    updateTeamTurn();
  }
}

/* الانتقال بين اللاعبين عند تنفيذ التحقيق */
document.getElementById("locationsArea").addEventListener("click", function(event) {
  if (event.target.tagName === "BUTTON" && !event.target.disabled) {
    nextTeamTurn();
  }
}, true);

document.getElementById("suspectsArea").addEventListener("click", function(event) {
  if (event.target.tagName === "BUTTON" && !event.target.disabled) {
    nextTeamTurn();
  }
}, true);

document.getElementById("evidenceArea").addEventListener("click", function(event) {
  if (
    event.target.tagName === "BUTTON" &&
    !event.target.disabled &&
    event.target.closest(".dialogue-box")
  ) {
    nextTeamTurn();
  }
}, true);


