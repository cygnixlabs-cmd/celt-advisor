import type {
  DiplomaStage,
  Field,
  Level,
  Locale,
  Mode,
  Profile,
} from "./types";

const NATIONALITIES: [RegExp, string][] = [
  [/\bpakistan/i, "Pakistani"],
  [/\bindian\b|\bindia\b/i, "Indian"],
  [/\begypt/i, "Egyptian"],
  [/\bfilipino|\bphilippine/i, "Filipino"],
  [/\bbangladesh/i, "Bangladeshi"],
  [/\bsri lanka/i, "Sri Lankan"],
  [/\bnepal/i, "Nepali"],
  [/\bsyria/i, "Syrian"],
  [/\bjordan/i, "Jordanian"],
  [/\bleban/i, "Lebanese"],
  [/\bkuwaiti/i, "Kuwaiti"],
  [/\bsaudi/i, "Saudi"],
  [/\bbritish|\bfrom the uk\b|\buk citizen/i, "British"],
  [/\bamerican|\busa citizen/i, "American"],
  [/\byemen/i, "Yemeni"],
  [/\bsudan/i, "Sudanese"],
  [/\bpalestinian/i, "Palestinian"],
  [/باكستان/, "Pakistani"],
  [/هندي|الهند/, "Indian"],
  [/مصري|مصر/, "Egyptian"],
  [/كويتي/, "Kuwaiti"],
];

export function absorb(profile: Profile, raw: string): Profile {
  const text = raw.replace(/\s+/g, " ").trim();
  const t = text.toLowerCase();

  const level = detectLevel(t);
  if (level) profile.level = level;
  const stage = detectStage(t);
  if (stage) profile.diplomaStage = stage;
  const field = detectField(t);
  if (field) {
    if (field === "studyabroad" && profile.field && profile.field !== "unsure" && profile.field !== "studyabroad") {
      profile.studyMode = profile.studyMode ?? "abroad";
    } else {
      profile.field = field;
    }
  }
  const mode = detectMode(t);
  if (mode) profile.studyMode = mode;
  const dest = detectDestination(t);
  if (dest) profile.destination = dest;

  if (
    /\b(my son|my daughter|my child|for my kid|my kids|our son|our daughter|beta|beti)\b/i.test(text) ||
    /parent or guardian|i am a parent|i'm a parent|ابني|بنتي|ابنتي|ولدي|ولي أمر|ولي الأمر|ولي الامر/.test(text)
  ) {
    profile.audience = "parent";
  }
  if (/\bi am the student\b|\bi'm the student\b|أنا الطالب|أنا الطالبة/.test(text)) {
    profile.audience = "self";
  }
  const inquiry = detectInquiry(text.toLowerCase());
  if (inquiry) profile.inquiry = inquiry;

  if (
    /\b(i am working|i'm working|i work|full[- ]time|working adult|i have a job|employed)\b/i.test(
      text,
    ) ||
    /أشتغل|عندي وظيفة|أعمال ودوام/.test(text) ||
    /^i'?m working\.?$/i.test(text.trim())
  ) {
    profile.working = true;
  }

  if (/\b(mba|master'?s? degree|msc)\b/i.test(text) && /want|need|do an|looking|حاب|أبغى|ابغى/.test(t)) {
    profile.goal = profile.goal ?? "Master's or MBA";
    if (!profile.field) profile.field = "business";
  }
  if (/\bwant(?:s|ed)? (?:an? )?mba\b/i.test(text) || /ماجستير|mba/i.test(text) && /حاب|أبغى|ابغى|اريد|أريد/.test(text)) {
    profile.goal = "MBA or master's";
    if (!profile.field || profile.field === "unsure") profile.field = "business";
  }

  const budget = detectBudget(t);
  if (budget) profile.budget = budget;
  const timeline = detectTimeline(t);
  if (timeline) profile.timeline = timeline;

  for (const [re, name] of NATIONALITIES) {
    if (re.test(text)) profile.nationality = name;
  }
  const residency = detectResidency(t, text);
  if (residency) profile.residency = residency;

  const phone = grabPhone(text);
  if (phone) profile.phone = phone;
  const email = grabEmail(text);
  if (email) profile.email = email;
  if (/skip email|no email|without email|ما عندي إيميل|تخط/.test(t) && !email) {
    profile.email = "skipped";
  }
  const name = grabName(text);
  if (name) profile.name = name;
  const when = detectCallTime(t);
  if (when) profile.contactTime = when;

  pushConcern(profile, t, text);
  return profile;
}

function detectLevel(t: string): Level | undefined {
  if (
    /haven'?t finished|have not finished|didn'?t finish|did not finish|not finished (high )?school|high school not finished|high school not completed|complete my high school|incomplete high school|dropped out|left school|ما خلصت|لم أكمل|ما كملت|إكمال الثانوية/.test(
      t,
    )
  ) {
    return "incomplete";
  }
  if (/^master'?s degree$/.test(t.trim()) || t.trim() === "ماجستير") return "masters";
  if (/^bachelor'?s degree$/.test(t.trim()) || t.trim() === "بكالوريوس") return "bachelors";
  if (t.trim() === "diploma" || t.trim() === "دبلوم") return "diploma";
  if (t.trim() === "الثانوية العامة") return "alevels";
  if (t.trim() === "المرحلة الثانوية غير مكتملة") return "incomplete";
  if (
    /\b(i have|i've got|i hold|i finished|i completed|finished my|completed my|got my)\s+(an?\s+|my\s+)?(mba|masters?|msc|m\.sc)\b/.test(
      t,
    )
  ) {
    return "masters";
  }
  if (
    /\b(i have|i've got|i hold|i finished|i completed|finished my|completed my|got my)\s+(an?\s+|my\s+)?(bachelor'?s?|bsc|b\.sc|bcom|b\.com|undergraduate degree)\b/.test(
      t,
    ) ||
    /عندي بكالوريوس|أنهيت البكالوريوس|خلصت بكالوريوس/.test(t)
  ) {
    return "bachelors";
  }
  if (
    /\b(i have|i've got|i hold|i finished|i completed|finished my|completed my|got my)\s+(an?\s+|my\s+)?(diploma|level\s*[3-7]|hnd|hnc)\b/.test(
      t,
    ) ||
    /عندي دبلوم/.test(t)
  ) {
    return "diploma";
  }
  if (
    /\b(a[- ]?levels?|grade\s*12|intermediate|f\.?sc|hssc)\b/.test(t) ||
    /finished high school|completed high school|أنهيت الثانوية|خلصت ثانوي|عندي ثانوية|الثانوية العامة/.test(t)
  ) {
    return "alevels";
  }
  if (/\b(o[- ]?levels?|igcse|gcse|grade\s*1[01]|matric)\b/.test(t) || /صف عاشر|صف حادي/.test(t)) {
    return "olevels";
  }
  return undefined;
}

function detectStage(t: string): DiplomaStage | undefined {
  if (/level\s*7|pgdip|postgraduate diploma/.test(t)) return "l7";
  if (/level\s*6/.test(t)) return "l6";
  if (/level\s*5|\bhnd\b|year 2 of/.test(t)) return "l5";
  if (/level\s*4|\bhnc\b/.test(t)) return "l4";
  if (/level\s*3/.test(t)) return "l3";
  return undefined;
}

function detectField(t: string): Field | undefined {
  if (/\bacca\b/.test(t)) return "acca";
  if (/\bcma\b/.test(t)) return "cma";
  if (/\b(ielts|pte|toefl|languagecert)\b/.test(t) || /test prep|اختبارات اللغة/.test(t)) return "ielts";
  if (/\bged\b/.test(t)) return "ged";
  if (/\bpsi( test| centre| center)?\b/.test(t)) return "psi";
  if (/medicine|mbbs|medical school|\bdoctor\b|nursing/.test(t) || /طب|طبيب/.test(t)) return "medicine";
  if (/health and safety|occupational|\bnebosh\b|\biosh\b|\bhse\b/.test(t)) return "safety";
  if (/human resource/.test(t) || /(^|[^a-z])hr([^a-z]|$)/.test(t) || /موارد بشرية/.test(t)) return "hr";
  if (/\b(teaching|teacher training)\b/.test(t) || /تعليم|تدريس/.test(t) || /\beducation\b/.test(t))
    return "education";
  if (
    /\b(computing|computer|software|cyber|information technology)\b/.test(t) ||
    /\bit\s*[/&]\s*computing\b/.test(t) ||
    /\b(want|wants|study|studying|field|diploma|degree|course)\s+it\b/.test(t) ||
    /\bit\s+(diploma|degree|course)\b/.test(t) ||
    t.trim() === "it" ||
    /حاسب|تقنية المعلومات/.test(t)
  ) {
    return "it";
  }
  if (/account|finance/.test(t) || /محاسب/.test(t)) return "accounting";
  if (/commerce|\bb\.?com\b/.test(t) || /تجارة/.test(t)) return "commerce";
  if (/\barts\b|literature|sociology/.test(t) || /فنون|آداب/.test(t)) return "arts";
  if (/english course|learn english|improve my english|english &/.test(t) || /دورة إنجليزية|لغة انجليزية|لغة إنجليزية/.test(t))
    return "english";
  if (/business|\bmanagement\b|\bmba\b|\bbba\b/.test(t) || /إدارة أعمال|ادارة اعمال/.test(t)) return "business";
  if (/study abroad|go abroad/.test(t) || /ابتعاث|دراسة في الخارج|دراسة بالخارج|الدراسة في الخارج/.test(t)) return "studyabroad";
  if (/not sure|you tell me|anything is fine|don'?t know what/.test(t) || /ما أدري|مو متأكد|غير متأكد/.test(t))
    return "unsure";
  return undefined;
}

function detectMode(t: string): Mode | undefined {
  if (/study abroad|study in (the )?(uk|usa|canada|germany|ireland|australia|hungary|uae)|go abroad|move abroad/.test(t) || /في الخارج|ابتعاث/.test(t))
    return "abroad";
  if (/evening|after work|while i work|part[- ]time around work/.test(t) || /بعد الدوام|مساءً أدرس/.test(t))
    return "evening";
  if (/online|distance|from home|remote/.test(t) || /أونلاين|اونلاين|عن بعد/.test(t)) return "online";
  if (/hawally|in class|face to face|on campus|at the centre|at the center|attend class/.test(t) || /حضوري|في حولي|المركز/.test(t))
    return "hawally";
  return undefined;
}

function detectDestination(t: string): string | undefined {
  if (/united kingdom|\buk\b|britain|england/.test(t)) return "UK";
  if (/\busa\b|america|united states/.test(t)) return "USA";
  if (/canada/.test(t)) return "Canada";
  if (/germany/.test(t)) return "Germany";
  if (/ireland/.test(t)) return "Ireland";
  if (/australia/.test(t)) return "Australia";
  if (/new zealand/.test(t)) return "New Zealand";
  if (/hungary/.test(t)) return "Hungary";
  if (/\buae\b|dubai/.test(t)) return "UAE";
  return undefined;
}

function detectBudget(t: string): string | undefined {
  if (/tight|can'?t afford|cannot afford|low budget|too expensive|limited budget|mehnga|mahanga|غالي|ميزانية ضعيفة|ميزانيتي ضعيفة/.test(t))
    return "tight";
  if (/budget is (ok|okay|fine)|money is fine|flexible budget|no budget issue|comfortable/.test(t) || /مريحة|الميزانية تمام/.test(t))
    return "flexible";
  const kd = t.match(/(\d[\d,]*)\s*(kd|kwd)/);
  if (kd) return `${kd[1]} ${kd[2].toUpperCase()}`;
  return undefined;
}

export function detectInquiry(t: string): Profile["inquiry"] {
  if (/speak to a counsellor|talk to a counsellor|speak with a counsellor|التحدث مع مستشار/.test(t)) return "counsellor";
  if (/entry requirement|requirements to (enter|join)|شروط القبول|شروط الالتحاق/.test(t)) return "entry";
  if (/duration|how long|how many months|\bintakes?\b|when can i start|المدة|الدفعات/.test(t)) return "duration";
  if (/study mode|face to face|online from|نمط الدراسة/.test(t)) return "mode";
  if (/next step|what('?s| is) next|how do i apply|الخطوات التالية/.test(t)) return "next";
  if (/qualifications and programmes|explore programmes|what can i study|\bprogrammes\b|\bprograms\b|البرامج|استكشاف البرامج/.test(t))
    return "programmes";
  return undefined;
}

function detectTimeline(t: string): string | undefined {
  if (/september|\bsep\b/.test(t)) return "September";
  if (/january|\bjan\b/.test(t)) return "January";
  if (/\bmay intake\b|in may|start in may/.test(t)) return "May";
  if (/as soon as|\basap\b|immediately|this month|right away|urgent/.test(t) || /أقرب وقت|ابغى أبدأ الحين/.test(t))
    return "As soon as possible";
  if (/next year/.test(t) || /السنة الجاية/.test(t)) return "Next year";
  const year = t.match(/\b(202[6-9])\b/);
  if (year) return year[1];
  return undefined;
}

function detectResidency(t: string, original: string): string | undefined {
  if (/visit visa/.test(t)) return "Visit visa";
  if (/outside kuwait|not in kuwait|i live in (pakistan|india|egypt)/.test(t)) return "Outside Kuwait";
  if (/kuwaiti citizen|i am kuwaiti|i'm kuwaiti/.test(t)) return "Kuwait citizen";
  if (/live in kuwait|living in kuwait|in kuwait|resident in kuwait|مقيم|أعيش في الكويت|ساكن في الكويت/.test(original.toLowerCase()) || /in kuwait/.test(t))
    return "Kuwait resident";
  return undefined;
}

function detectCallTime(t: string): string | undefined {
  if (/after\s*6|after six|evening/.test(t) || /مساء/.test(t)) return "Evening";
  if (/afternoon|after 2|عصر/.test(t)) return "Afternoon";
  if (/morning|صباح/.test(t)) return "Morning";
  if (/weekend/.test(t)) return "Weekend";
  return undefined;
}

export function grabPhone(text: string): string | undefined {
  const matches = text.match(/(?:\+|00)\d[\d\s\-()]{6,16}\d|\b\d[\d\s\-()]{7,16}\d\b/g);
  if (!matches) return undefined;
  for (const raw of matches) {
    const digits = raw.replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) continue;
    if (/^20(2[4-9]|3[0-5])$/.test(digits)) continue;
    return raw.replace(/\s+/g, " ").trim();
  }
  return undefined;
}

function grabEmail(text: string): string | undefined {
  const m = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  return m ? m[0] : undefined;
}

const NAME_STOP =
  /^(interested|looking|working|a|an|the|from|in|doing|studying|not|sure|currently|based|living|asking|hoping|trying|done|finished|parent|student|teacher|confused|happy|glad|here|good|fine|ok|okay|pakistani|indian|egyptian|kuwaiti|filipino|planning|writing|calling|unsure)$/i;

export function grabName(text: string): string | undefined {
  const m = text.match(
    /(?:my name is|this is|i am|i'm|im|انا|أنا|اسمي)\s+([^\n,.]{2,48})/i,
  );
  if (!m) return undefined;
  let chunk = m[1].trim();
  chunk = chunk.split(/\b(?:and i|and my|whatsapp|phone|email|from|i live|i want|i have)\b/i)[0].trim();
  const parts = chunk.split(/\s+/).slice(0, 3);
  if (!parts.length || NAME_STOP.test(parts[0])) return undefined;
  if (parts[0].length < 2) return undefined;
  const name = parts.join(" ");
  if (name.length > 40) return undefined;
  if (/[@\d]/.test(name)) return undefined;
  return name.replace(/\p{L}+/gu, (w) => w.charAt(0).toUpperCase() + w.slice(1));
}

function pushConcern(profile: Profile, t: string, original: string) {
  const add = (c: string) => {
    if (!profile.concerns.includes(c)) profile.concerns.push(c);
  };
  if (/too expensive|can'?t afford|fees?|how much|price|cost/.test(t) || /رسوم|غالي/.test(original)) add("price");
  if (/no time|too busy|how long|while i work/.test(t)) add("time");
  if (/scam|fraud|\bfake\b|is it real|legitimate/.test(t)) add("real");
  if (/compare|other consult|cheaper elsewhere|british council/.test(t)) add("compare");
  if (/my father|my dad|my mother|parents will|family will decide|والدي|أهلي/.test(original)) add("parents");
}

export function isPureGreeting(text: string): boolean {
  const t = text.trim();
  return /^(hi|hii+|hello|hey|yo|salam|salaam|assalamu? alaikum|as-?salamu alaykum|السلام عليكم|السلام عليكم ورحمة الله|مرحبا|مرحباً|أهلا|اهلا|اهلين|good (morning|evening|afternoon))[\s!.?]*$/i.test(
    t,
  );
}

export function isYes(text: string): boolean {
  const t = text.trim().toLowerCase();
  if (/change|wrong|تعديل|خطأ|\bno\b|لا\b/.test(t)) return false;
  if (t.length > 40) return false;
  return /^(yes|yeah|yep|yup|correct|right|ok|okay|confirmed|all good)\b/.test(t) || /that'?s right|looks good/.test(t) || /^(نعم|تمام|صح|صحيح|ايوه|اي|ايه|مضبوط)/.test(text.trim());
}

export function isAbuse(text: string): boolean {
  return /\b(idiot|stupid|moron|shut up|wtf|useless clown|dumb)\b/i.test(text) || /غبي|احمق|أخرس/.test(text);
}

export function isOffTopic(text: string): boolean {
  return /\b(weather|football score|cricket score|bitcoin price|girlfriend|boyfriend|tell me a joke|write (me )?a poem|recipe for|what movie)\b/i.test(
    text,
  );
}

export function hasStudySignal(text: string): boolean {
  return /\b(study|degree|diploma|school|university|ielts|acca|cma|course|college|master|bachelor|abroad|admission|level|othm)\b/i.test(
    text,
  ) || /دراس|شهاد|دبلوم|جامع|محاسب/.test(text);
}

export function isRecognitionQuestion(text: string): boolean {
  return /mohe|ministry of higher|equivalen|attestation|attest|recognis|recogniz|accredit|government job|residency file|valid in kuwait|accepted in kuwait|kuwait accept|civil service|معادل|اعتماد|معترف|وزارة التعليم|وظائف حكومية|ملف الإقامة|توثيق الشهادة/.test(
    text.toLowerCase(),
  );
}

export function sideTopic(text: string): string | null {
  const t = text.toLowerCase();
  if (isRecognitionQuestion(text)) return "recognition";
  if (/how much|fee|fees|price|tuition|too expensive|can'?t afford|what does it cost|early bird|discount|instalment|installment|payment plan/.test(t) || /رسوم|كم الرسوم|غالي/.test(text))
    return "fees";
  if (/where are you|address|location|office hour|opening hour|when are you open|are you open|what time/.test(t) || /عنوان|ساعات الدوام|وين مكتب/.test(text))
    return "place";
  if (/(phone number|call you|your whatsapp|how do i call)/.test(t) && !grabPhone(text)) return "place";
  if (/scam|fraud|\bfake\b|legit|is it real|is this real|real degree|is it online|online or|distance or|online.{0,40}real|real.{0,20}online/.test(t)) return "real";
  if (/guarantee.{0,20}(visa|admission|scholarship|job)|scholarship|visa guaranteed|guaranteed admission/.test(t)) return "visa";
  if (/\bvisa\b/.test(t)) return "visa";
  if (/compare|other consult|cheaper|another (centre|center|consultancy|agent)|quoted less|british council|competitor/.test(t)) return "compare";
  if (/parents will|my father|my dad|my mother|my mum|my wife|our son|our daughter|family (has to|will) decide/.test(t) || /والدي يقرر|الأهل يقررون/.test(text))
    return "parents";
  if (/no time|too busy|how long|duration|how many months/.test(t)) return "time";
  if (/intake|enrol by|enroll by|deadline|next batch|when can i start/.test(t)) return "intake";
  if (/coming soon|graphic design|cyber security|data analytics|early childhood|criminology|with law/.test(t)) return "soon";
  if (/refund/.test(t)) return "refund";
  if (/module|syllabus|what will i study/.test(t) && /strategic management|level 7 sml/.test(t)) return "sml";
  return null;
}

export function urduFlavor(text: string): boolean {
  return /\b(kya|chahiye|karna hai|beta|beti|padhai|kitni|mujhe|bhai|aap|madam|sir ji)\b/i.test(text);
}

export function resolveLocale(text: string, hint?: Locale): Locale {
  const ar = (text.match(/[\u0600-\u06FF]/g) || []).length;
  const lat = (text.match(/[A-Za-z]/g) || []).length;
  if (ar >= 4 && ar >= lat) return "ar";
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (hint === "ar" && ar === 0 && words <= 8) return "ar";
  if (hint) return hint;
  return "en";
}
