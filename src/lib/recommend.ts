import type { Profile } from "./types";

export interface RecItem {
  key: string;
  title: string;
  why: string;
  whyAr: string;
}

const L3: RecItem = {
  key: "l3",
  title: "OTHM Level 3 Foundation Diploma for Higher Education Studies",
  why: "It is open from age 16 with no formal entry requirement, takes about 6–8 months, and OTHM places it at the same level as AS/A Levels or Grade 12. It is the step into Level 4.",
  whyAr: "يبدأ من عمر 16 بدون شرط شهادة رسمي، ومدته حوالي 6–8 أشهر، وOTHM يضعه بمستوى AS/A Levels أو الصف 12. بعدها تنتقل للمستوى 4.",
};

const L4BUS: RecItem = {
  key: "l4bus",
  title: "OTHM Level 4 Diploma in Business Management",
  why: "With A Levels or a Level 3, this is year 1 of a UK bachelor's: 120 credits, about one academic year, in class or online.",
  whyAr: "مع A Levels أو مستوى 3، هذا يعادل السنة الأولى من بكالوريوس بريطاني: 120 ساعة، حوالي سنة، حضوري أو أونلاين.",
};

const L5BUS: RecItem = {
  key: "l5bus",
  title: "OTHM Level 5 Diploma in Business Management",
  why: "Level 5 is year 2. After it, CELT lists a final-year business top-up at Derby, Arden, or Hertfordshire, about one year, by assignment.",
  whyAr: "المستوى 5 هو السنة الثانية. بعدها في صفحة CELT توب-أب السنة الأخيرة بجامعات Derby أو Arden أو Hertfordshire، حوالي سنة، بالواجبات.",
};

const EXT: RecItem = {
  key: "extbus",
  title: "OTHM Level 5 Extended Diploma in Business Management",
  why: "If you would rather cover year 1 and year 2 together, the Extended diploma is 240 credits over about two years, then the final-year top-up.",
  whyAr: "إذا تبي السنة الأولى والثانية مع بعض، الدبلوم الممتد 240 ساعة خلال حوالي سنتين، وبعدها السنة الأخيرة.",
};

const TOPBUS: RecItem = {
  key: "topbus",
  title: "Bachelor's in Business Management (top-up)",
  why: "With Level 4 and Level 5 in business, the final year is about one year of assignments. The page names Derby, Arden, and Hertfordshire.",
  whyAr: "مع مستوى 4 و5 في الإدارة، السنة الأخيرة حوالي سنة بالواجبات. الصفحة تذكر Derby وArden وHertfordshire.",
};

const L4ACC: RecItem = {
  key: "l4acc",
  title: "OTHM Level 4 Diploma in Accounting and Business",
  why: "This is year 1 of an accounting and business degree: about one academic year, face-to-face or online, assessed by assignment and checked by OTHM.",
  whyAr: "هذه السنة الأولى لمسار المحاسبة والأعمال: حوالي سنة دراسية، حضوري أو أونلاين، بالواجبات ومراجعة OTHM.",
};

const TOPACC: RecItem = {
  key: "topacc",
  title: "Bachelor's in Accounting and Finance (top-up)",
  why: "After Level 4 and 5 in Accounting and Business, the top-up is about one year, distance learning, at Derby, Arden, or Hertfordshire. Intakes listed: September, January, May.",
  whyAr: "بعد مستوى 4 و5 في المحاسبة، التوب-أب حوالي سنة عن بعد في Derby أو Arden أو Hertfordshire. الدفعات: سبتمبر، يناير، مايو.",
};

const L4IT: RecItem = {
  key: "l4it",
  title: "OTHM Level 4 Diploma in Information Technology",
  why: "With A Levels or Level 3, this covers cyber security, programming, web and mobile, networks, and systems — year 1 of a UK computing degree, about one academic year.",
  whyAr: "مع A Levels أو مستوى 3، يغطي الأمن السيبراني والبرمجة والشبكات، ويعادل السنة الأولى، حوالي سنة دراسية.",
};

const TOPIT: RecItem = {
  key: "topit",
  title: "Bachelor's of Business Computing and Information Systems (top-up)",
  why: "After Level 4 and 5 in IT, the final year is about one year of assignments. The page names Derby, Arden, Hertfordshire, and Middlesex.",
  whyAr: "بعد مستوى 4 و5 في تقنية المعلومات، السنة الأخيرة حوالي سنة. الصفحة تذكر Derby وArden وHertfordshire وMiddlesex.",
};

const MBA: RecItem = {
  key: "mba",
  title: "MBA top-up after OTHM Level 7 Strategic Management and Leadership",
  why: "The MBA page lists a Level 7 diploma in Strategic Management and Leadership and a related bachelor's, then a one-year top-up at Buckinghamshire New University, Derby, or Buckingham. A counsellor confirms that combination on your certificates. Intakes: September, January, May.",
  whyAr: "صفحة الـ MBA تطلب دبلوم مستوى 7 في الإدارة الاستراتيجية وبكالوريوس في مجال قريب، ثم توب-أب لسنة في Buckinghamshire New University أو Derby أو Buckingham. المستشار يتأكد من شهاداتك. الدفعات: سبتمبر، يناير، مايو.",
};

const MSCACC: RecItem = {
  key: "mscacc",
  title: "MSc Accounting and Finance top-up",
  why: "The page asks for the OTHM Level 7 Diploma in Accounting and Finance (or equivalent) and a bachelor's, then a one-year top-up at Derby, Arden, or Northampton.",
  whyAr: "الصفحة تطلب مستوى 7 في المحاسبة والمالية وبكالوريوس، ثم توب-أب لسنة في Derby أو Arden أو Northampton.",
};

const MAEDU: RecItem = {
  key: "maedu",
  title: "MA in Education Management and Leadership (top-up)",
  why: "After the OTHM Level 7 in Education Management and Leadership, the top-up is listed at 1.5 years, at Derby or Buckingham.",
  whyAr: "بعد مستوى 7 في إدارة التعليم، التوب-أب مذكور بمدة سنة ونصف في Derby أو Buckingham.",
};

const HR: RecItem = {
  key: "hr",
  title: "MA in Human Resource Management",
  why: "The page is for students who complete the OTHM Level 7 HRM diploma (120 credits) and then take the UK top-up. A counsellor confirms the current intake.",
  whyAr: "الصفحة لمن يكمل دبلوم OTHM مستوى 7 في الموارد البشرية ثم التوب-أب. المستشار يتأكد من الدفعة الحالية.",
};

const PM: RecItem = {
  key: "pm",
  title: "MSc in Project Management (top-up)",
  why: "The page names the University of Buckingham and asks for an OTHM Level 7 in Project Management plus a related bachelor's. I could not find a separate Level 7 Project Management course page, so the counsellor should confirm that diploma is running.",
  whyAr: "الصفحة تذكر University of Buckingham وتشترط مستوى 7 في إدارة المشاريع. ما لقيت صفحة مستقلة لهذا الدبلوم، فالمستشار يتأكد إنه مطروح حالياً.",
};

const ACCA: RecItem = {
  key: "acca",
  title: "ACCA",
  why: "CELT is an ACCA Approved Silver Learning Partner. ACCA is 13 exams. Published entry includes two A Levels and three GCSEs (five subjects, including English and Maths), or a bachelor's in any field. A relevant degree may exempt up to nine Fundamentals papers — ACCA decides that, not us. Pass mark is 50%, and membership also needs 36 months of experience.",
  whyAr: "CELT شريك تعليمي فضي مع ACCA. المؤهل 13 اختباراً. من شروط الصفحة: مادتان A Level وثلاث GCSE تشمل الإنجليزي والرياضيات، أو بكالوريوس. الإعفاءات يقررها ACCA. درجة النجاح 50٪، والعضوية تحتاج 36 شهر خبرة.",
};

const CMA: RecItem = {
  key: "cma",
  title: "CMA (Part 1 and Part 2)",
  why: "CELT advertises CMA training for Part 1 and Part 2, plus IFRS and corporate tax. No fee or timetable is published, so the counsellor will confirm the next batch.",
  whyAr: "CELT تعلن تدريب CMA للجزء الأول والثاني مع IFRS والضريبة. الرسوم والموعد غير منشورين، والمستشار يتأكد من الدفعة.",
};

const ADA: RecItem = {
  key: "ada",
  title: "Associate Degree in Arts (University of the Punjab)",
  why: "A two-year ADA awarded by the University of the Punjab, with exams in Kuwait. The page lists intermediate or equivalent as entry, and classes about three times a week. Published fees: registration 90 KWD once, examination 165 KWD a year, tuition 50 KD × 8 months = 400 KWD. A counsellor confirms the fee is current.",
  whyAr: "شهادة ADA لمدة سنتين من جامعة البنجاب، والاختبار في الكويت. الصفحة تذكر الثانوية أو ما يعادلها. الرسوم المنشورة: تسجيل 90 د.ك مرة، اختبار 165 د.ك بالسنة، دراسة 50 د.ك × 8 أشهر = 400 د.ك. المستشار يتأكد أنها سارية.",
};

const ADC: RecItem = {
  key: "adc",
  title: "Associate Degree in Commerce (University of the Punjab)",
  why: "A two-year commerce award from the University of the Punjab, exams in Kuwait, with accounting, law, tax, and auditing in the published subject list. The same fee table is on the page: 90 KWD registration, 165 KWD exam per year, 400 KWD tuition. Entry details are thinner than ADA, so the counsellor should read your certificate.",
  whyAr: "تجارة لمدة سنتين من جامعة البنجاب، والاختبار في الكويت. نفس جدول الرسوم منشور: 90 و165 و400 د.ك. تفاصيل القبول أوضح في الآداب، فالمستشار يراجع شهادتك.",
};

const IELTS: RecItem = {
  key: "ielts",
  title: "IELTS, PTE, or TOEFL preparation",
  why: "Preparation classes are listed at about 1.5 months, two hours a class, for Academic and General IELTS as well as PTE and TOEFL. I don't have a published fee, and I can't promise a score.",
  whyAr: "التحضير حوالي شهر ونصف، حصة ساعتين، لآيلتس الأكاديمي والعام وأيضاً PTE وTOEFL. الرسوم غير منشورة، وما أقدر أعد بدرجة.",
};

const ENG: RecItem = {
  key: "eng",
  title: "English course",
  why: "The published course is 4 months, 3 classes a week, at 125 KD per month, focused on reading, grammar, writing, and standard American English.",
  whyAr: "الدورة المنشورة 4 أشهر، 3 حصص بالأسبوع، بـ 125 د.ك شهرياً، للقراءة والقواعد والكتابة.",
};

const GED: RecItem = {
  key: "ged",
  title: "GED preparation",
  why: "GED is four subjects: maths, language arts, social studies, and science. CELT offers preparation. I can't promise a pass, and the fee isn't published.",
  whyAr: "GED أربع مواد: رياضيات، لغة، اجتماعيات، وعلوم. CELT تقدم التحضير. ما أقدر أعد بالنجاح، والرسوم غير منشورة.",
};

const PSI: RecItem = {
  key: "psi",
  title: "PSI test centre",
  why: "A CELT post says the centre is an authorized PSI test centre in Kuwait, and a counsellor confirms which exams you can sit. The exam list and fee are not on that post.",
  whyAr: "منشور من CELT يقول إن المركز مركز اختبار PSI معتمد في الكويت. قائمة الاختبارات والرسوم غير موجودة في المنشور، والمستشار يتأكد.",
};

const OHS3: RecItem = {
  key: "ohs3",
  title: "OTHM Level 3 certificate in Occupational Health and Safety",
  why: "If you are new to safety, the Level 3 certificate is the start CELT lists. The Level 6 diploma is for people who already hold a basic OHS certificate or are over 21 with about two years of practice.",
  whyAr: "إذا أنت جديد على السلامة، البداية المذكورة هي شهادة المستوى 3. دبلوم المستوى 6 لمن عنده شهادة أساسية أو خبرة عملية حوالي سنتين وعمره فوق 21.",
};

const OHS6: RecItem = {
  key: "ohs6",
  title: "OTHM Level 6 Diploma in Occupational Health and Safety",
  why: "Level 6 is aimed at a senior safety role and is described as about four months full-time, also available blended. Entry on the page is a basic OHS certificate (NEBOSH, IOSH, or the British Safety Council certificates named there) or, if you are over 21, about two years of practice. Completing it lets you apply for CertIOSH — the institute still decides membership.",
  whyAr: "المستوى 6 لأدوار السلامة الأعلى، وحوالي 4 أشهر بدوام كامل أو مدمج. القبول بشهادة سلامة أساسية أو خبرة سنتين لمن فوق 21. الإكمال يسمح بالتقديم لـ CertIOSH، والجهة هي من يقرر.",
};

const L4EDU: RecItem = {
  key: "l4edu",
  title: "OTHM Level 4 Diploma in Education and Training Management",
  why: "With A Levels or Level 3, this is year 1 of an education pathway: about one academic year, in class or online, covering teaching practice, programme design, and reflection.",
  whyAr: "مع A Levels أو مستوى 3، هذه السنة الأولى لمسار التعليم: حوالي سنة، حضوري أو أونلاين.",
};

const MED: RecItem = {
  key: "med",
  title: "Medicine study-abroad counselling",
  why: "CELT counsels for medicine abroad. The medicine page says entry rules differ by university, entrance exams in science are common, and English scores are often required. Universities named include Debrecen, Charles University, and Tbilisi State. I can't promise a seat, a scholarship, or a licence to practise.",
  whyAr: "CELT تنصح لدراسة الطب في الخارج. الشروط تختلف، وغالباً في اختبار قبول ودرجة إنجليزي. من الجامعات المذكورة Debrecen وCharles وTbilisi. ما أقدر أعد بمقعد أو منحة أو ترخيص.",
};

const ABROAD: RecItem = {
  key: "abroad",
  title: "Study-abroad counselling",
  why: "CELT shortlists courses and helps with the application, scholarship guidance, and the visa file for the UK, USA, Canada, Germany, Ireland, Australia, New Zealand, Hungary, and the UAE. The study-abroad page names Aliff as a partner. The university decides admission and the embassy decides the visa.",
  whyAr: "CELT تساعد في اختيار الجامعة والطلب والمنح وملف التأشيرة لبريطانيا وأمريكا وكندا وألمانيا وإيرلندا وأستراليا ونيوزيلندا والمجر والإمارات. الشريك المذكور Aliff. القبول قرار الجامعة والتأشيرة قرار السفارة.",
};

export interface Recommendation {
  lead: RecItem;
  alt?: RecItem;
  note?: string;
  noteAr?: string;
}

export function recommend(profile: Profile): Recommendation | { need: "level" | "field" | "diploma" } {
  const field = profile.field;
  const level = profile.level;
  const stage = profile.diplomaStage;

  if (field === "medicine") return { lead: MED, alt: IELTS };
  if (field === "studyabroad" || profile.studyMode === "abroad") {
    return { lead: ABROAD, alt: field === "business" ? L4BUS : undefined };
  }
  if (field === "acca") return { lead: ACCA, alt: level === "bachelors" ? MSCACC : L4ACC };
  if (field === "cma") return { lead: CMA, alt: ACCA };
  if (field === "ielts") return { lead: IELTS, alt: ENG };
  if (field === "english") return { lead: ENG, alt: IELTS };
  if (field === "ged") return { lead: GED, alt: L3 };
  if (field === "psi") return { lead: PSI };
  if (field === "safety") {
    if (level === "bachelors" || level === "diploma" || stage === "l6") return { lead: OHS6, alt: OHS3 };
    return { lead: OHS3, alt: OHS6 };
  }

  if (!level && field && !["unsure"].includes(field)) {
    if (field === "arts") return { need: "level" };
    if (field === "commerce") return { need: "level" };
  }
  if (!level) return { need: "level" };
  if (!field || field === "unsure") {
    if (level === "incomplete" || level === "olevels") {
      return {
        lead: L3,
        note: "Once you pick a field, Level 4 follows in that subject.",
        noteAr: "إذا حددت التخصص، المستوى 4 يكون في نفس المجال.",
      };
    }
    if (level === "alevels") {
      return {
        lead: L4BUS,
        note: "I used business as the usual start while you choose. Say the word and I will switch the field.",
        noteAr: "حطيت الإدارة كبداية شائعة إلى أن تختار التخصص.",
      };
    }
    if (level === "bachelors") return { lead: MBA };
    return { need: "field" };
  }
  if (level === "diploma" && !stage && field !== "arts" && field !== "commerce") return { need: "diploma" };

  if (level === "incomplete" || level === "olevels") {
    return {
      lead: L3,
      alt: field === "business" ? L4BUS : field === "accounting" ? L4ACC : field === "it" ? L4IT : undefined,
      note: "I would not start the Punjab associate degree from O Levels. That route asks for intermediate or equivalent.",
      noteAr: "ما أنصح بالبدء بشهادة جامعة البنجاب من O Levels، لأن الصفحة تطلب الثانوية أو ما يعادلها.",
    };
  }

  if (level === "alevels") {
    if (field === "arts") return { lead: ADA, alt: L4BUS };
    if (field === "commerce") return { lead: ADC, alt: L4ACC };
    if (field === "accounting") return { lead: L4ACC, alt: ACCA };
    if (field === "it") return { lead: L4IT };
    if (field === "education") return { lead: L4EDU };
    if (field === "hr") return { lead: L4BUS, alt: HR };
    return { lead: L4BUS, alt: EXT };
  }

  if (level === "diploma") {
    if (field === "arts") return { lead: ADA };
    if (field === "commerce" || field === "accounting") {
      if (stage === "l5" || stage === "l6" || stage === "l7") return { lead: TOPACC, alt: ACCA };
      if (stage === "l4") return { lead: { ...L5BUS, key: "l5acc", title: "OTHM Level 5 Diploma in Accounting and Business", why: "You would complete year 2, and then the accounting and finance top-up is the final year.", whyAr: "تكمل السنة الثانية، وبعدها توب-أب المحاسبة هو السنة الأخيرة." }, alt: ACCA };
      return { lead: ADC, alt: L4ACC };
    }
    if (field === "it") {
      if (stage === "l4") return { lead: { ...L4IT, key: "l5it", title: "OTHM Level 5 Diploma in Information Technology", why: "Level 5 is year 2: software, databases, networks, and an IT project. After it, the computing top-up is the final year.", whyAr: "المستوى 5 هو السنة الثانية. بعدها توب-أب الحوسبة هو السنة الأخيرة." } };
      return { lead: TOPIT };
    }
    if (field === "education") return { lead: stage === "l4" ? L4EDU : MAEDU };
    if (stage === "l4") return { lead: L5BUS, alt: EXT };
    if (stage === "l7") return { lead: MBA };
    return { lead: TOPBUS };
  }

  if (level === "masters" && !profile.goal) {
    return {
      lead: {
        key: "already",
        title: "A counsellor review of your master's",
        why: "You already hold a master's, so I won't pile on another programme until I know the gap. Tell me if you want ACCA, CMA, study abroad, or a second degree, and the counsellor will read the certificate.",
        whyAr: "عندك ماجستير، فما راح أضيف برنامج ثاني قبل ما نعرف الفجوة. قل لي إذا تبي ACCA أو CMA أو دراسة بالخارج، والمستشار يراجع الشهادة.",
      },
    };
  }

  if (level === "bachelors" || level === "masters") {
    if (field === "accounting") return { lead: MSCACC, alt: ACCA };
    if (field === "education") return { lead: MAEDU };
    if (field === "hr") return { lead: HR };
    if (field === "it") {
      return {
        lead: {
          key: "it-master",
          title: "A counsellor review for a computing master's",
          why: "Computing master's titles on the site (data analytics, cyber security) are marked coming soon. I won't enrol you into a closed title. A counsellor can see whether a study-abroad master's or another open route fits your bachelor's.",
          whyAr: "ماجستير الحوسبة في الموقع مكتوب عليه قريباً. ما أسجلك في برنامج غير مفتوح. المستشار يشوف إذا ماجستير بالخارج أو مسار مفتوح يناسب بكالوريوسك.",
        },
      };
    }
    if (profile.goal?.toLowerCase().includes("project")) return { lead: PM };
    return { lead: MBA, alt: field === "business" ? undefined : HR };
  }

  return { need: "field" };
}

export function readyToRecommend(profile: Profile): boolean {
  const result = recommend(profile);
  return "lead" in result;
}
