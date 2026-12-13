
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


// ===== MYSTERY FILES - PARTY GAMES =====

const partySection = document.getElementById("partyGames");

if (partySection) {
  const originalPartyMenu = partySection.innerHTML;

  function partyPage(title, content) {
    partySection.innerHTML = `
      <div class="section-heading">
        <p class="eyebrow">MYSTERY FILES PARTY</p>
        <h2>${title}</h2>
      </div>
      <div class="investigation-panel" id="partyContent"></div>
      <button class="back-button" id="partyBack">العودة للألعاب</button>
    `;
    partySection.hidden = false;
    document.getElementById("partyContent").innerHTML = content;
    document.getElementById("partyBack").onclick = partyMenu;
  }

  function partyMenu() {
    partySection.innerHTML = originalPartyMenu;
    partySection.hidden = false;
    connectPartyButtons();
  }

  const truth = [
    "ما أكتر موقف مضحك حصلك؟",
    "إيه أغرب أكلة جربتها؟",
    "مين أكتر شخص بيضحكك؟",
    "إيه موهبة نفسك تتعلمها؟",
    "لو سافرت أي بلد تختار إيه؟"
  ];

  const dares = [
    "قلّد شخصية كرتونية لمدة 20 ثانية.",
    "احكي نكتة للجميع.",
    "اتكلم بصوت روبوت لمدة دقيقة.",
    "غنّي مقطع من اختيارك.",
    "اعمل إعلان مضحك عن قلم."
  ];

  const choices = [
    "تعيش في قصر ولا في جزيرة؟",
    "تقدر تطير ولا تختفي؟",
    "تسافر للماضي ولا المستقبل؟",
    "تعيش من غير ألعاب ولا من غير أفلام؟",
    "تكون محقق ولا مخترع؟"
  ];

  const most = [
    "مين الأكثر احتمالًا ينسى عيد ميلاده؟",
    "مين الأكثر احتمالًا يبقى مشهور؟",
    "مين الأكثر احتمالًا يضحك في وقت جدي؟",
    "مين الأكثر احتمالًا يسافر حول العالم؟",
    "مين الأكثر احتمالًا يحل لغز بسرعة؟"
  ];

  const words = [
    "مظلة", "قمر", "مدرسة", "بطريق",
    "قلعة", "شوكولاتة", "محقق", "سفينة"
  ];

  function randomItem(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function connectPartyButtons() {
    partySection.querySelectorAll("button").forEach(button => {
      const label = button.textContent;

      if (label.includes("الإمبوستر")) button.onclick = impostorGame;
      if (label.includes("حقيقة")) button.onclick = truthGame;
      if (label.includes("الأكثر")) button.onclick = mostGame;
      if (label.includes("تختار")) button.onclick = choiceGame;
      if (label.includes("خمن")) button.onclick = wordGame;
    });
  }

  function truthGame() {
    partyPage("🎭 حقيقة أم تحدي", `
      <h3 id="truthQuestion">اختاروا حقيقة أو تحدي!</h3>
      <button class="primary-button" id="truthBtn">حقيقة</button>
      <button class="secondary-button" id="dareBtn">تحدي</button>
      <button class="back-button" id="nextTruth">سؤال جديد</button>
    `);

    document.getElementById("truthBtn").onclick = () =>
      document.getElementById("truthQuestion").textContent = randomItem(truth);

    document.getElementById("dareBtn").onclick = () =>
      document.getElementById("truthQuestion").textContent = randomItem(dares);

    document.getElementById("nextTruth").onclick = truthGame;
  }

  function choiceGame() {
    partyPage("🤔 تختار إيه؟", `
      <h3 id="choiceQuestion">${randomItem(choices)}</h3>
      <button class="primary-button" id="nextChoice">اختيار جديد</button>
    `);
    document.getElementById("nextChoice").onclick = choiceGame;
  }

  function mostGame() {
    partyPage("😂 مين الأكثر احتمالًا؟", `
      <h3 id="mostQuestion">${randomItem(most)}</h3>
      <p>صوّتوا للشخص اللي شايفين إنه الأنسب!</p>
      <button class="primary-button" id="nextMost">سؤال جديد</button>
    `);
    document.getElementById("nextMost").onclick = mostGame;
  }

  function wordGame() {
    const word = randomItem(words);
    let hidden = word.split("").map(() => "_").join(" ");

    partyPage("🧠 خمن الكلمة", `
      <h3>خمنوا الكلمة السرية!</h3>
      <h2 id="secretWord">${hidden}</h2>
      <p>تلميح: حاولوا تخمنوا الكلمة مع بعض.</p>
      <button class="primary-button" id="showWord">إظهار الإجابة</button>
      <button class="secondary-button" id="newWord">كلمة جديدة</button>
    `);

    document.getElementById("showWord").onclick = () =>
      document.getElementById("secretWord").textContent = word;

    document.getElementById("newWord").onclick = wordGame;
  }


function impostorGame() {
  const categories = {
    "🍕 أكلات": ["بيتزا", "كشري", "برجر", "ملوخية", "سوشي", "محشي"],
    "⚽ لاعيبة": ["محمد صلاح", "ميسي", "رونالدو", "نيمار", "هالاند"],
    "🚘 سيارات": ["BMW", "مرسيدس", "فيراري", "لامبورجيني", "تويوتا"],
    "🐾 حيوانات": ["أسد", "فيل", "زرافة", "بطريق", "دولفين"],
    "🎬 مشاهير": ["ممثل", "مغني", "لاعب", "مذيع", "مخرج"]
  };

  let category = "";
  let players = [];
  let secret = "";
  let impostor = 0;
  let current = 0;
  let votes = [];

  function escapeName(name) {
    return name.replace(/[&<>"']/g, c =>
      ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]
    );
  }

  function chooseCategory() {
    partyPage("🎃 اختاروا التصنيف", `
      <p>اختاروا المجال اللي هتلعبوا فيه</p>
      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px">
        ${Object.keys(categories).map(c =>
          `<button class="primary-button categoryBtn">${c}</button>`
        ).join("")}
      </div>
    `);

    document.querySelectorAll(".categoryBtn").forEach(btn => {
      btn.onclick = () => {
        category = btn.textContent;
        players = [];
        addPlayers();
      };
    });
  }

  function addPlayers() {
    partyPage("👥 إضافة اللاعبين", `
      <p>التصنيف المختار: ${category}</p>
      <input id="newPlayer" placeholder="اكتب اسم اللاعب الأول">
      <button class="secondary-button" id="addPlayer">+ إضافة لاعب</button>
      <div id="playersList"></div>
      <button class="primary-button" id="beginRound">ابدأ الجولة</button>
    `);

    const list = document.getElementById("playersList");

    function refreshList() {
      list.innerHTML = players.map((p, i) =>
        `<p style="padding:10px;background:#172338;border-radius:10px">
          ${i + 1}. ${escapeName(p)}
          <button class="back-button removePlayer" data-i="${i}">حذف</button>
        </p>`
      ).join("");

      list.querySelectorAll(".removePlayer").forEach(btn => {
        btn.onclick = () => {
          players.splice(Number(btn.dataset.i), 1);
          refreshList();
        };
      });
    }

    document.getElementById("addPlayer").onclick = () => {
      const input = document.getElementById("newPlayer");
      const name = input.value.trim();

      if (!name) return alert("اكتب اسم اللاعب الأول");
      if (players.some(p => p.toLowerCase() === name.toLowerCase()))
        return alert("الاسم موجود بالفعل");

      players.push(name);
      input.value = "";
      input.placeholder = "اكتب اسم اللاعب التالي";
      refreshList();
    };

    document.getElementById("beginRound").onclick = () => {
      if (players.length < 3)
        return alert("لازم 3 لاعبين على الأقل");

      secret = randomItem(categories[category]);
      impostor = Math.floor(Math.random() * players.length);
      current = 0;
      votes = [];
      showRole();
    };
  }

  function showRole() {
    if (current >= players.length) {
      partyPage("🕵️ انتهى توزيع الأدوار", `
        <h3>كل لاعب عرف دوره!</h3>
        <p>ابدأوا النقاش والتلميحات، وحاولوا اكتشاف الإمبوستر.</p>
        <button class="primary-button" id="goVote">انتقلوا للتصويت 🗳️</button>
      `);
      document.getElementById("goVote").onclick = startVoting;
      return;
    }

    partyPage("🔐 توزيع الأدوار", `
      <h3>مرروا الجهاز إلى:</h3>
      <h2>${escapeName(players[current])}</h2>
      <p>اضغط لكشف دورك، وتأكّد ألا يراه أحد غيرك.</p>
      <button class="primary-button" id="reveal">اكشف دوري 👀</button>
    `);

    document.getElementById("reveal").onclick = () => {
      const isImpostor = current === impostor;

      partyPage("🤫 دورك السري", `
        <h2>${isImpostor ? "👀 أنت الإمبوستر!" : "الكلمة السرية هي:"}</h2>
        <h1 style="color:#e5b84f">
          ${isImpostor ? "حاول اكتشاف الكلمة!" : secret}
        </h1>
        <p>احفظ دورك ولا تخبر أحدًا.</p>
        <button class="primary-button" id="passDevice">إخفاء وتسليم الجهاز</button>
      `);

      document.getElementById("passDevice").onclick = () => {
        current++;
        showRole();
      };
    };
  }

  function startVoting() {
    current = 0;
    votes = [];
    voteNext();
  }

  function voteNext() {
    if (current >= players.length) {
      showResults();
      return;
    }

    const voter = players[current];
    const candidates = players.filter(p => p !== voter);

    partyPage("🗳️ التصويت السري", `
      <h3>دور التصويت: ${escapeName(voter)}</h3>
      <p>مين تتوقع يكون الإمبوستر؟</p>
      <div id="voteChoices">
        ${candidates.map(p =>
          `<button class="secondary-button voteChoice" data-name="${escapeName(p)}">${escapeName(p)}</button>`
        ).join("")}
      </div>
    `);

    document.querySelectorAll(".voteChoice").forEach(btn => {
      btn.onclick = () => {
        votes.push(btn.dataset.name);
        current++;
        voteNext();
      };
    });
  }

  function showResults() {
    const counts = {};
    votes.forEach(name => counts[name] = (counts[name] || 0) + 1);

    const highest = Math.max(...Object.values(counts));
    const winners = Object.keys(counts).filter(p => counts[p] === highest);

    const tied = winners.length > 1;
    const caught = !tied && winners[0] === players[impostor];

    partyPage("🎃 النتيجة النهائية", `
      <h2>🗳️ نتيجة التصويت</h2>
      ${Object.entries(counts).map(([name, count]) =>
        `<p>${escapeName(name)} : ${count} صوت</p>`
      ).join("")}
      <hr>
      <h2>${tied ? "التصويت تعادل!" : "أكثر شخص حصل على أصوات: " + escapeName(winners[0])}</h2>
      <h2 style="color:#e5b84f">
        ${caught ? "🎉 اكتشفتم الإمبوستر!" : "😈 الإمبوستر فاز!"}
      </h2>
      <h3>الإمبوستر الحقيقي: ${escapeName(players[impostor])}</h3>
      <h3>الكلمة السرية: ${secret}</h3>
      <button class="primary-button" id="playAgain">🔄 جولة جديدة</button>
      <button class="back-button" id="backMenu">العودة للألعاب</button>
    `);

    document.getElementById("playAgain").onclick = chooseCategory;
    document.getElementById("backMenu").onclick = partyMenu;
  }

  chooseCategory();
}

connectPartyButtons();
}


/* ===== MYSTERY FILES - PARTY GAMES ===== */
(() => {
  const root = document.getElementById("partyGames");
  if (!root) return;

  const style = document.createElement("style");
  style.textContent = `
    #partyGames { text-align:center; }
    #partyGames .party-menu {
      display:grid; grid-template-columns:repeat(auto-fit,minmax(140px,1fr));
      gap:12px; margin:22px 0;
    }
    #partyGames button {
      cursor:pointer; border-radius:13px; padding:13px;
      border:1px solid #d9ad57; background:#17263b;
      color:white; font-weight:bold; font-size:15px;
    }
    #partyGames button:hover { background:#34465e; }
    #partyGames .party-card {
      background:#101c30; border:1px solid #bd9142;
      border-radius:16px; padding:18px; margin:12px 0;
    }
    #partyGames .party-choice {
      display:inline-block; margin:7px; min-width:120px;
    }
    #partyGames input {
      display:block; width:95%; max-width:400px;
      padding:13px; margin:12px auto; border-radius:10px;
      background:#101c30; color:white; border:1px solid #d9ad57;
    }
    #partyGames .game-result { color:#edc46c; font-size:19px; margin:18px; }
    #partyGames .board {
      display:grid; grid-template-columns:repeat(5,1fr);
      gap:5px; max-width:390px; margin:20px auto;
    }
    #partyGames .cell {
      min-height:52px; display:flex; align-items:center;
      justify-content:center; background:#25364b;
      border:1px solid #bd9142; border-radius:7px;
      font-size:14px; flex-direction:column;
    }
    #partyGames .cell.active { background:#a77b3c; color:#111; }
    #partyGames .party-back { margin:20px auto; }
  `;
  document.head.appendChild(style);

  const riddles = [
    ["ما الشيء الذي له أسنان ولا يعض؟", "المشط"],
    ["ما الشيء الذي كلما أخذت منه كبر؟", "الحفرة"],
    ["ما الشيء الذي يمشي بلا قدمين؟", "الوقت"],
    ["ما الشيء الذي له عين ولا يرى؟", "الإبرة"],
    ["ما الشيء الذي يكتب ولا يقرأ؟", "القلم"],
    ["ما الشيء الذي يسمع بلا أذن ويتكلم بلا لسان؟", "الصدى"]
  ];

  const guesses = [
    ["🐘", "حيوان ضخم له خرطوم", ["الفيل", "الزرافة", "الأسد"], 0],
    ["🍉", "فاكهة خضراء من الخارج وحمراء من الداخل", ["التفاح", "البطيخ", "البرتقال"], 1],
    ["🦒", "حيوان طويل الرقبة", ["الزرافة", "الحصان", "الفيل"], 0],
    ["🍕", "أكلة دائرية إيطالية مشهورة", ["البرجر", "البيتزا", "الكشري"], 1],
    ["🐧", "طائر لا يطير ويعيش في مناطق باردة", ["البطريق", "النسر", "العصفور"], 0],
    ["🚀", "وسيلة تنطلق إلى الفضاء", ["السفينة", "القطار", "الصاروخ"], 2]
  ];

  const choices = [
    ["تعيشي في مصر 🇪🇬 ولا بلد تانية 🌍؟", "مصر", "بلد تانية"],
    ["تسافري للمستقبل 🚀 ولا الماضي ⏳؟", "المستقبل", "الماضي"],
    ["تفضلي البحر 🌊 ولا الجبل ⛰️؟", "البحر", "الجبل"],
    ["تعيشي في قصر 🏰 ولا جزيرة 🏝️؟", "قصر", "جزيرة"],
    ["تختاري السفر ✈️ ولا المغامرات 🎢؟", "السفر", "المغامرات"],
    ["تفضلي الصيف ☀️ ولا الشتاء ❄️؟", "الصيف", "الشتاء"]
  ];

  let current = 0;
  let boardPosition = 1;
  let players = [];
  let turn = 0;
  let votes = {};
  let imposter = "";
  let secretWord = "";

  function menu() {
    root.innerHTML = `
      <h2>🎉 سهرة الأصدقاء 🎉</h2>
      <p>اختاروا اللعبة وابدأوا المتعة!</p>
      <div class="party-menu">
        <button data-game="imposter">🕵️ الإمبوستر</button>
        <button data-game="guess">👀 خمن هو مين</button>
        <button data-game="choice">🤔 اختار حاجة</button>
        <button data-game="riddle">🧠 ألغاز وذكاء</button>
        <button data-game="ludo">🎲 ليدو</button>
        <button data-game="snake">🐍 السلم والتعبان</button>
        <button data-game="truth">🎭 حقيقة أم تحدي</button>
        <button data-game="likely">😂 مين الأكثر احتمالًا؟</button>
      </div>
      <button class="back-button party-back" id="partyHome">
        العودة للرئيسية
      </button>
      <div id="partyContent"></div>
    `;
  }

  function content(html) {
    root.querySelector("#partyContent").innerHTML = html;
  }

  function back() {
    menu();
  }

  function imposterStart() {
    content(`
      <div class="party-card">
        <h2>🕵️ مين الإمبوستر؟</h2>
        <p>اكتبوا أسماء اللاعبين وافصلوا بينها بفاصلة.</p>
        <input id="playerNames" placeholder="أحمد، جنى، يوسف، ليلى">
        <button id="startImposter">ابدأ الجولة</button>
      </div>
    `);
  }

  function imposterRound() {
    players = document.getElementById("playerNames").value
      .split(/[،,]/).map(x => x.trim()).filter(Boolean);

    if (players.length < 3) {
      alert("اكتبوا أسماء 3 لاعبين على الأقل!");
      return;
    }

    const words = ["القاهرة", "البيتزا", "كرة القدم", "المدرسة", "البحر"];
    secretWord = words[Math.floor(Math.random() * words.length)];
    imposter = players[Math.floor(Math.random() * players.length)];

    let index = 0;
    content(`
      <div class="party-card">
        <h2>🎭 توزيع الأدوار</h2>
        <p id="roleName"></p>
        <button id="showRole">اكشف الدور</button>
        <p id="roleText" class="game-result"></p>
        <button id="nextRole" hidden>اللاعب التالي</button>
      </div>
    `);

    function reveal() {
      document.getElementById("roleName").textContent =
        "الدور للاعب: " + players[index];
      document.getElementById("roleText").textContent =
        players[index] === imposter ? "أنت الإمبوستر 🕵️" :
        "الكلمة السرية: " + secretWord;
      document.getElementById("showRole").hidden = true;
      document.getElementById("nextRole").hidden = false;
    }

    function next() {
      index++;
      if (index >= players.length) {
        content(`
          <div class="party-card">
            <h2>🗣️ وقت النقاش!</h2>
            <p>اسألوا بعض وحاولوا اكتشاف الإمبوستر.</p>
            <h3>صوّتوا على الشخص المشتبه فيه:</h3>
            ${players.map(p => `<button class="voteBtn" data-name="${p.replace(/"/g, "&quot;")}">${p}</button>`).join("")}
            <p id="voteResult" class="game-result"></p>
          </div>
        `);
        return;
      }
      document.getElementById("roleName").textContent =
        "الدور للاعب: " + players[index];
      document.getElementById("roleText").textContent = "";
      document.getElementById("showRole").hidden = false;
      document.getElementById("nextRole").hidden = true;
    }

    document.getElementById("showRole").onclick = reveal;
    document.getElementById("nextRole").onclick = next;
  }

  function guessGame() {
    current = Math.floor(Math.random() * guesses.length);
    const q = guesses[current];
    content(`
      <div class="party-card">
        <h2>👀 خمن هو مين؟</h2>
        <div style="font-size:85px">${q[0]}</div>
        <h3>${q[1]}</h3>
        ${q[2].map((v,i) => `<button class="party-choice guessBtn" data-index="${i}">${v}</button>`).join("")}
        <p id="guessResult" class="game-result"></p>
        <button id="nextGuess">السؤال التالي</button>
      </div>
    `);
  }

  function choiceGame() {
    current = Math.floor(Math.random() * choices.length);
    const q = choices[current];
    content(`
      <div class="party-card">
        <h2>🤔 اختار حاجة</h2>
        <h3>${q[0]}</h3>
        <button class="party-choice chooseBtn">${q[1]}</button>
        <button class="party-choice chooseBtn">${q[2]}</button>
        <p id="choiceResult" class="game-result"></p>
        <button id="nextChoice">سؤال جديد</button>
      </div>
    `);
  }

  function riddleGame() {
    current = Math.floor(Math.random() * riddles.length);
    content(`
      <div class="party-card">
        <h2>🧠 ألغاز وذكاء</h2>
        <h3>${riddles[current][0]}</h3>
        <input id="riddleAnswer" placeholder="اكتب إجابتك هنا">
        <button id="checkRiddle">تحقق من الإجابة</button>
        <p id="riddleResult" class="game-result"></p>
        <button id="nextRiddle">لغز جديد</button>
      </div>
    `);
  }

  function boardGame(type) {
    boardPosition = 1;
    turn = 0;
    players = ["🔴", "🔵"];
    const ladders = {3:11, 8:16, 20:28};

    const snakes = {14:5, 24:12, 29:18};

    function draw() {
      let cells = "";
      for (let i = 30; i >= 1; i--) {
        let label = i;
        if (type === "snake") {
          if (ladders[i]) label += " 🪜";
          if (snakes[i]) label += " 🐍";
        }
        if (i === boardPosition) label += " " + players[turn];
        cells += `<div class="cell ${i === boardPosition ? "active" : ""}">${label}</div>`;
      }

      content(`
        <div class="party-card">
          <h2>${type === "ludo" ? "🎲 ليدو" : "🐍 السلم والتعبان"}</h2>
          <p>اللاعب الحالي: ${players[turn]}</p>
          <div class="board">${cells}</div>
          <h3 id="diceResult">ارمِ النرد!</h3>
          <button id="rollDice">🎲 ارمي النرد</button>
          <p class="game-result" id="boardResult"></p>
          <button id="restartBoard">إعادة اللعب</button>
        </div>
      `);
    }

    root.querySelector("#partyContent").onclick = e => {
      if (e.target.id === "restartBoard") {
        boardGame(type);
      }
      if (e.target.id === "rollDice") {
        const dice = Math.floor(Math.random() * 6) + 1;
        let next = boardPosition + dice;
        if (next > 30) next = boardPosition;

        if (type === "snake") {
          if (ladders[next]) next = ladders[next];
          else if (snakes[next]) next = snakes[next];
        }

        boardPosition = next;
        if (boardPosition >= 30) {
          content(`<h2>🏆 اللاعب ${players[turn]} فاز!</h2><button id="restartBoard">العبوا تاني</button>`);
          return;
        }
        turn = 1 - turn;
        draw();
      }
    };
    draw();
  }

  root.addEventListener("click", e => {
    const game = e.target.dataset.game;
    if (game === "imposter") imposterStart();
    if (game === "guess") guessGame();
    if (game === "choice") choiceGame();
    if (game === "riddle") riddleGame();
    if (game === "ludo") boardGame("ludo");
    if (game === "snake") boardGame("snake");

    if (e.target.id === "startImposter") imposterRound();

    if (e.target.classList.contains("guessBtn")) {
      const correct = Number(e.target.dataset.index) === guesses[current][3];
      document.getElementById("guessResult").textContent =
        correct ? "🎉 إجابة صحيحة!" : "❌ حاولي مرة أخرى!";
    }

    if (e.target.classList.contains("chooseBtn")) {
      document.getElementById("choiceResult").textContent =
        "اختيارك: " + e.target.textContent + " ✨";
    }

    if (e.target.id === "nextGuess") guessGame();
    if (e.target.id === "nextChoice") choiceGame();
    if (e.target.id === "nextRiddle") riddleGame();

    if (e.target.id === "checkRiddle") {
      const answer = document.getElementById("riddleAnswer").value.trim();
      document.getElementById("riddleResult").textContent =
        answer === riddles[current][1] ?
        "🎉 إجابة صحيحة!" :
        "حاولي مرة أخرى، أو جربي إجابة مختلفة.";
    }

    if (e.target.id === "partyHome") {
      root.hidden = true;
      document.getElementById("home").hidden = false;
    }

    if (e.target.classList.contains("voteBtn")) {
      const result = document.getElementById("voteResult");
      result.textContent = "تم التصويت! الإمبوستر كان: " + imposter;
    }
  });

  menu();

function boardGame(type) {
  let positions = [1, 1];
  let turn = 0;
  const ladders = {3:11, 8:16, 20:28};
  const snakes = {14:5, 24:12, 29:18};

  function draw(message = "ارموا النرد!") {
    let cells = "";

    for (let i = 30; i >= 1; i--) {
      let tokens = "";
      if (positions[0] === i) tokens += "🔴";
      if (positions[1] === i) tokens += "🔵";

      let extra = "";
      if (type === "snake") {
        if (ladders[i]) extra = "🪜";
        if (snakes[i]) extra = "🐍";
      }

      cells += `
        <div style="
          background:${i % 2 ? '#ffe6a8' : '#b9e5ff'};
          border:2px solid #76542d;
          border-radius:9px;
          min-height:48px;
          display:flex;
          flex-direction:column;
          align-items:center;
          justify-content:center;
          font-weight:bold;
          font-size:17px;">
          ${i} ${extra}<br>${tokens}
        </div>`;
    }

    content(`
      <div class="party-card">
        <h2>${type === "ludo" ? "🎲 ليدو" : "🐍 السلم والتعبان"}</h2>
        <h3>دور اللاعب ${turn === 0 ? "🔴" : "🔵"}</h3>
        <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px;">
          ${cells}
        </div>
        <h3 id="diceResult">${message}</h3>
        <button id="rollDice">🎲 ارمي النرد</button>
        <button id="restartBoard">🔄 إعادة اللعب</button>
        <button id="partyHome">الرئيسية</button>
      </div>
    `);
  }

  const area = root.querySelector("#partyContent");

  area.onclick = e => {
    if (e.target.id === "restartBoard") {
      positions = [1, 1];
      turn = 0;
      draw();
    }

    if (e.target.id === "rollDice") {
      let dice = Math.floor(Math.random() * 6) + 1;
      let next = positions[turn] + dice;

      if (next > 30) next = positions[turn];

      if (type === "snake") {
        next = ladders[next] || snakes[next] || next;
      }

      positions[turn] = next;

      if (next === 30) {
        draw("🏆 اللاعب " + (turn === 0 ? "🔴" : "🔵") + " فاز!");
        return;
      }

      let result = "🎲 النرد: " + dice;
      turn = 1 - turn;
      draw(result);
    }
  };

  draw();
}
})();

          ${i} ${extra}<br>${tokens}
        </div>`;
    }

    content(`
      <div class="party-card">
        <h2>${type === "ludo" ? "🎲 ليدو" : "🐍 السلم والتعبان"}</h2>
        <h3>دور اللاعب ${turn === 0 ? "🔴" : "🔵"}</h3>
        <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px;">
          ${cells}
        </div>
        <h3 id="diceResult">${message}</h3>
        <button id="rollDice">🎲 ارمي النرد</button>
        <button id="restartBoard">🔄 إعادة اللعب</button>
        <button id="partyHome">الرئيسية</button>
      </div>
    `);
  }

  const area = root.querySelector("#partyContent");

  area.onclick = e => {
    if (e.target.id === "restartBoard") {
      positions = [1, 1];
      turn = 0;
      draw();
    }

    if (e.target.id === "rollDice") {
      let dice = Math.floor(Math.random() * 6) + 1;
      let next = positions[turn] + dice;

      if (next > 30) next = positions[turn];

      if (type === "snake") {
        next = ladders[next] || snakes[next] || next;
      }

      positions[turn] = next;

      if (next === 30) {
        draw("🏆 اللاعب " + (turn === 0 ? "🔴" : "🔵") + " فاز!");
        return;
      }

      let result = "🎲 النرد: " + dice;
      turn = 1 - turn;
      draw(result);
    }
  };

  draw();
}
})();

// ==========================================
// 6 ألعاب جديدة - تحديات الأصدقاء
// ==========================================

function addNewFriendsGames() {
  const section = document.getElementById("partyGames");
  if (!section || document.getElementById("newFriendsGames")) return;

  const area = document.createElement("div");
  area.id = "newFriendsGames";
  area.innerHTML = `
    <h2>🎉 تحديات الأصدقاء الجديدة</h2>
    <button class="primary-button" data-fgame="secret">🕵️ مين صاحب السر؟</button>
    <button class="primary-button" data-fgame="liar">🤥 المحقق الكذاب</button>
    <button class="primary-button" data-fgame="words">🔗 اربط الكلمات</button>
    <button class="primary-button" data-fgame="memory">🧠 تحدي الذاكرة</button>
    <button class="primary-button" data-fgame="character">🎭 خمن الشخصية</button>
    <button class="primary-button" data-fgame="forbidden">🙊 السؤال الممنوع</button>
    <div id="newFriendGameArea"></div>
  `;
  section.insertBefore(area, section.querySelector(".back-button"));

area.querySelectorAll("[data-fgame]").forEach(btn => {
  btn.onclick = function(e) {
    e.preventDefault();
    e.stopPropagation();
    playNewFriendGame(this.dataset.fgame);
  };
});
}
function playNewFriendGame(type) {
  const area = document.getElementById("newFriendGameArea");
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  const games = {
    secret: ["تفاحة","بحر","سيارة","قمر","مدرسة","مفتاح"],
    liar: ["ما أكتر أكلة بتحبها؟","ما أغرب موقف حصلك؟","إيه المكان اللي نفسك تزوره؟"],
    words: ["شمس","بحر","كتاب","مغامرة","قهوة","سفر"],
    character: [
      ["بطل خارق مشهور يرتدي زي العنكبوت","سبايدرمان"],
      ["شخصية صفراء تعيش في قاع البحر","سبونج بوب"],
      ["محقق مشهور من القصص البوليسية","شيرلوك هولمز"],
      ["ساحر مشهور من مدرسة هوجورتس","هاري بوتر"]
    ],
    forbidden: ["بتحب البيتزا؟","بتحب السهر؟","رحت البحر قبل كده؟","بتحب الألعاب؟"]
  };

  if (type === "secret") {
    const word = pick(games.secret);
    area.innerHTML = `<h3>مين صاحب السر؟</h3>
      <p>مرروا الهاتف بين اللاعبين. كل لاعب يضغط ليشوف دوره.</p>
      <button class="primary-button" id="secretTurn">اعرض دوري</button>
      <h3 id="secretRole"></h3>`;
    let turn = 0;
    document.getElementById("secretTurn").onclick = () => {
      turn++;
      document.getElementById("secretRole").textContent =
        turn % 3 === 0 ? "أنت صاحب السر! حاول تكتشف الكلمة." : "الكلمة السرية: " + word;
      document.getElementById("secretTurn").textContent = "اللاعب التالي";
    };
  }

  if (type === "liar") {
    area.innerHTML = `<h3>🤥 المحقق الكذاب</h3>
      <h2>${pick(games.liar)}</h2>
      <p>لاعب يحكي إجابة، والباقي يسألوه ويحاولوا يكتشفوا هل بيقول الحقيقة!</p>
      <button class="primary-button" onclick="playNewFriendGame('liar')">سؤال جديد</button>`;
  }

  if (type === "words") {
    area.innerHTML = `<h3>🔗 اربط الكلمات</h3>
      <h1>${pick(games.words)}</h1>
      <p>كل لاعب يقول كلمة مرتبطة بها، وممنوع تكرار الكلمات!</p>
      <button class="primary-button" onclick="playNewFriendGame('words')">كلمة جديدة</button>`;
  }

  if (type === "memory") {
    const items = ["🍎 تفاحة","🚗 سيارة","⭐ نجمة","🐱 قطة","⚽ كرة","🌹 وردة"];
    area.innerHTML = `<h3>🧠 تحدي الذاكرة</h3>
      <h2 id="memoryList">${items.join(" - ")}</h2>
      <button class="primary-button" id="hideMemory">إخفاء الكلمات</button>
      <input id="memoryAnswer" placeholder="اكتب الكلمات اللي فاكرها">
      <button class="primary-button" id="checkMemory">تحقق</button>
      <h3 id="memoryResult"></h3>`;
    document.getElementById("hideMemory").onclick = () => {
      document.getElementById("memoryList").textContent = "اختفت الكلمات!";
    };
    document.getElementById("checkMemory").onclick = () => {
      const answer = document.getElementById("memoryAnswer").value;
      const score = items.filter(x => answer.includes(x.split(" ")[1])).length;
      document.getElementById("memoryResult").textContent = `تذكرت ${score} من 6 ⭐`;
    };
  }

  if (type === "character") {
    const item = pick(games.character);
    area.innerHTML = `<h3>🎭 خمن الشخصية</h3>
      <p>${item[0]}</p>
      <input id="guessCharacter" placeholder="اكتب اسم الشخصية">
      <button class="primary-button" id="checkCharacter">تحقق</button>
      <h3 id="characterResult"></h3>`;
    document.getElementById("checkCharacter").onclick = () => {
      const answer = document.getElementById("guessCharacter").value.trim();
      document.getElementById("characterResult").textContent =
        answer === item[1] ? "إجابة صحيحة! 🏆" : "حاول تاني!";
    };
  }

  if (type === "forbidden") {
    area.innerHTML = `<h3>🙊 السؤال الممنوع</h3>
      <h2>${pick(games.forbidden)}</h2>
      <p>جاوب من غير ما تقول أيوه أو لأ!</p>
      <button class="primary-button" onclick="playNewFriendGame('forbidden')">سؤال جديد</button>`;
  }
}

addNewFriendsGames();

