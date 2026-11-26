import {
  absorb,
  hasStudySignal,
  isAbuse,
  isOffTopic,
  isPureGreeting,
  isRecognitionQuestion,
  isYes,
  resolveLocale,
  sideTopic,
} from "./extract";
import type { ChatMessage } from "./types";
import { recommend, type Recommendation, type RecItem } from "./recommend";
import type { Chip, CounselResult, Locale, Profile } from "./types";
import { blankProfile } from "./types";

type AskId =
  | "level"
  | "role"
  | "inquiry"
  | "field"
  | "diploma"
  | "mode"
  | "budget"
  | "passport"
  | "name"
  | "phone"
  | "email"
  | "time"
  | "confirm";

interface Ctx {
  last: string;
  profile: Profile;
  prior: Profile;
  assistants: string[];
  locale: Locale;
  urdu: boolean;
}

const ASK_MARK: Record<AskId, string> = {
  level: "current level of study",
  role: "parent or guardian",
  inquiry: "What would you like to know",
  field: "Which subject area should I explain",
  diploma: "Which diploma do you already hold",
  mode: "online from Kuwait, at the centre in Hawally, or abroad",
  budget: "is the budget limited or comfortable",
  passport: "Which passport do you hold",
  name: "May I have your name",
  phone: "May I have your WhatsApp number",
  email: "If you have an email address",
  time: "When is a suitable time for the call",
  confirm: "Is anything incorrect",
};

function timesAsked(assistants: string[], id: AskId): number {
  const marks = [ASK_MARK[id].toLowerCase(), ...AR_MARK[id]];
  return assistants.filter((a) => {
    const low = a.toLowerCase();
    return marks.some((mark) => low.includes(mark.toLowerCase()));
  }).length;
}

const AR_MARK: Record<AskId, string[]> = {
  level: ["المرحلة الدراسية الحالية"],
  role: ["الطالب أم ولي الأمر"],
  inquiry: ["ما الذي تودون معرفته"],
  field: ["أي تخصص أشرحه"],
  diploma: ["ما اسم الدبلوم"],
  mode: ["من الكويت عبر الإنترنت"],
  budget: ["الميزانية محدودة"],
  passport: ["ما الجنسية"],
  name: ["ما الاسم الكريم", "تزويدنا بالاسم"],
  phone: ["رقم الواتساب"],
  email: ["البريد الإلكتروني"],
  time: ["الوقت المناسب للاتصال"],
  confirm: ["هل هناك ما يحتاج إلى تصحيح"],
};

function levelLabel(p: Profile, locale: Locale): string {
  const map: Record<string, [string, string]> = {
    incomplete: ["school not finished", "المدرسة غير مكتملة"],
    olevels: ["O Levels / IGCSE", "O Levels"],
    alevels: ["A Levels or high school finished", "أنهيت الثانوية"],
    diploma: ["a diploma", "دبلوم"],
    bachelors: ["a bachelor's degree", "بكالوريوس"],
    masters: ["a master's degree", "ماجستير"],
  };
  if (!p.level) return locale === "ar" ? "ما عرفنا مستواك بعد" : "level not stated yet";
  const pair = map[p.level];
  let base = locale === "ar" ? pair[1] : pair[0];
  if (p.diplomaStage) base += ` (${p.diplomaStage.toUpperCase()})`;
  if (p.working) base += locale === "ar" ? "، وتشتغل" : ", and you work";
  return base;
}

function fieldLabel(p: Profile): string {
  if (p.goal && p.field === "business") return p.goal;
  return p.field ?? "a next step";
}

function qualLine(p: Profile): string {
  return `${levelLabel(p, "en")}; ${fieldLabel(p)}; ${p.studyMode ?? "mode not set"}; ${p.nationality ?? ""} ${p.residency ?? ""}`.replace(
    /\s+/g,
    " ",
  ).trim();
}

function ack(profile: Profile, prior: Profile, locale: Locale): string {
  const bits: string[] = [];
  if (profile.level && profile.level !== prior.level) bits.push(levelLabel(profile, locale));
  if (profile.field && profile.field !== prior.field && profile.field !== "unsure") {
    bits.push(fieldLabel(profile));
  }
  if (profile.working && !prior.working) bits.push(locale === "ar" ? "مع عمل" : "in work");
  if (profile.audience === "parent" && prior.audience !== "parent") {
    bits.push(locale === "ar" ? "ولي الأمر" : "parent or guardian");
  }
  if (!bits.length) return "";
  return locale === "ar" ? `شكراً لكم. ${bits.join("، ")}. ` : `Thank you. ${bits.join("; ")}. `;
}

function preface(ctx: Ctx, extra?: string): string {
  return `${extra ?? ""}${ack(ctx.profile, ctx.prior, ctx.locale)}`;
}

function chips(locale: Locale, pairs: [string, string][]): Chip[] {
  return pairs.map(([en, ar]) => ({ label: locale === "ar" ? ar : en, value: locale === "ar" ? ar : en }));
}

const LEVEL_CHIPS: [string, string][] = [
  ["O Levels", "O Levels"],
  ["A Levels / Grade 12", "الثانوية العامة"],
  ["High school not completed", "المرحلة الثانوية غير مكتملة"],
  ["Diploma", "دبلوم"],
  ["Bachelor's degree", "بكالوريوس"],
  ["Master's degree", "ماجستير"],
];

const ROLE_CHIPS: [string, string][] = [
  ["I am the student", "أنا الطالب"],
  ["I am a parent or guardian", "أنا ولي الأمر"],
];

const INQUIRY_CHIPS: [string, string][] = [
  ["Qualifications and programmes", "المؤهلات والبرامج"],
  ["Entry requirements", "شروط القبول"],
  ["Duration and intakes", "المدة ومواعيد الالتحاق"],
  ["Study mode", "نمط الدراسة"],
  ["Next steps", "الخطوات التالية"],
];

const MENU_CHIPS: [string, string][] = [
  ["Explore programmes", "استكشاف البرامج"],
  ["Complete my high school", "إكمال الثانوية"],
  ["Bachelor's / Master's", "البكالوريوس والماجستير"],
  ["English & test prep", "الإنجليزية واختبارات اللغة"],
  ["Study abroad", "الدراسة في الخارج"],
  ["Speak to a counsellor", "التحدث مع مستشار"],
];

const FIELD_CHIPS: [string, string][] = [
  ["Business", "إدارة أعمال"],
  ["Accounting", "محاسبة"],
  ["IT / Computing", "تقنية المعلومات"],
  ["Education", "تعليم"],
  ["Study abroad", "دراسة في الخارج"],
  ["Not sure yet", "مو متأكد"],
];

const MODE_CHIPS: [string, string][] = [
  ["Online from Kuwait", "أونلاين من الكويت"],
  ["Classes in Hawally", "حضوري في حولي"],
  ["Study abroad", "دراسة في الخارج"],
  ["Evenings, I work", "مساء، أشتغل"],
];

const TIME_CHIPS: [string, string][] = [
  ["Morning", "صباح"],
  ["Afternoon", "عصر"],
  ["Evening", "مساء"],
];

const YES_CHIPS: [string, string][] = [
  ["Yes, that's right", "نعم، صحيح"],
  ["I need to change something", "أبي أعدّل شيء"],
];

export function menuChips(locale: Locale): Chip[] {
  return chips(locale, MENU_CHIPS);
}

export function welcomeText(locale: Locale): string {
  return locale === "ar"
    ? "أهلاً بكم في مركز CELT للاستشارات التعليمية. كيف يمكنني مساعدتكم اليوم؟"
    : "Hello, welcome to CELT Educational Consultancy Centre. How may I assist you today?";
}

function askChips(id: AskId, locale: Locale): Chip[] {
  if (id === "level") return chips(locale, [...LEVEL_CHIPS, ...ROLE_CHIPS]);
  if (id === "role") return chips(locale, ROLE_CHIPS);
  if (id === "inquiry") return chips(locale, INQUIRY_CHIPS);
  if (id === "field" || id === "diploma") return chips(locale, FIELD_CHIPS);
  if (id === "mode") return chips(locale, MODE_CHIPS);
  if (id === "budget")
    return chips(locale, [
      ["As soon as I can", "أقرب وقت"],
      ["September", "سبتمبر"],
      ["January", "يناير"],
      ["Budget is tight", "الميزانية ضيقة"],
      ["Budget is comfortable", "الميزانية مريحة"],
    ]);
  if (id === "time") return chips(locale, TIME_CHIPS);
  if (id === "email") return chips(locale, [["Skip email", "تخطى الإيميل"]]);
  if (id === "confirm") return chips(locale, YES_CHIPS);
  if (id === "passport")
    return chips(locale, [
      ["I live in Kuwait", "أعيش في الكويت"],
      ["Pakistani", "باكستاني"],
      ["Indian", "هندي"],
      ["Egyptian", "مصري"],
    ]);
  return [];
}

function question(id: AskId, locale: Locale, profile: Profile): string {
  const student = profile.audience === "parent" ? "the student" : "you";
  const en: Record<AskId, string> = {
    level: "Please tell me your current level of study, and whether you are the student or a parent or guardian.",
    role: "Are you the student, or a parent or guardian?",
    inquiry: "What would you like to know?",
    field: "Which subject area should I explain?",
    diploma: "Which diploma do you already hold — Level 4, Level 5, or another award? The name on the certificate is sufficient.",
    mode: "Would you prefer to study online from Kuwait, at the centre in Hawally, or abroad?",
    budget: "When would you like to begin, and is the budget limited or comfortable?",
    passport: "Which passport do you hold, and are you residing in Kuwait?",
    name: "May I have your name?",
    phone: "May I have your WhatsApp number, with the country code?",
    email: "If you have an email address, you may share it. If not, you may skip it.",
    time: "When is a suitable time for the call — morning, afternoon, or evening?",
    confirm: "Is anything incorrect?",
  };
  const ar: Record<AskId, string> = {
    level: "يرجى توضيح المرحلة الدراسية الحالية، وهل أنتم الطالب أم ولي الأمر؟",
    role: "هل أنتم الطالب أم ولي الأمر؟",
    inquiry: "ما الذي تودون معرفته؟",
    field: "أي تخصص أشرحه لكم؟",
    diploma: "ما اسم الدبلوم الذي تحملونه — المستوى 4 أو 5 أو غير ذلك؟",
    mode: "هل تفضلون الدراسة من الكويت عبر الإنترنت، أم في المركز في حولي، أم في الخارج؟",
    budget: "متى تودون البدء، وهل الميزانية محدودة أم مريحة؟",
    passport: "ما الجنسية، وهل الإقامة في الكويت؟",
    name: "ما الاسم الكريم؟",
    phone: "ما رقم الواتساب، مع مفتاح الدولة؟",
    email: "إن رغبتم، يمكن إضافة البريد الإلكتروني. وإلا فيمكن تخطيه.",
    time: "ما الوقت المناسب للاتصال — صباحاً، أو عصراً، أو مساءً؟",
    confirm: "هل هناك ما يحتاج إلى تصحيح؟",
  };
  void student;
  void profile;
  return locale === "ar" ? ar[id] : en[id];
}

function sideAnswer(topic: string, profile: Profile, locale: Locale): string {
  const en: Record<string, string> = {
    fees:
      profile.field === "english"
        ? "The English course on the site is 4 months, 3 classes a week, at 125 KD per month. A counsellor confirms the next start."
        : profile.field === "arts" || profile.field === "commerce"
          ? "The Punjab pages list registration 90 KWD once, examination 165 KWD a year, and tuition 50 KD × 8 months = 400 KWD. A counsellor confirms that figure is still current."
          : "I don't have a published fee for that, so I won't guess. Discounts are case by case. A July post advertised 20% early-bird — the counsellor will say if any offer is open, and the real number, before you pay.",
    place:
      "CELT is on Floor 5, Office 508, Al-Rehab Complex, Tunisia Street, Hawally. Saturday–Wednesday 12:00–8:00, Thursday 12:00–5:00, Friday closed. Call +965 6042 4582 or email info@ccc-edu.org.",
    real:
      "OTHM classes run face-to-face and online, and OTHM verifies the diploma. A UK top-up is awarded by the university on that page, for example Derby, Arden, or Hertfordshire, by assignment — not by CELT. Kuwait equivalency is a separate question, and only a senior counsellor answers that.",
    visa:
      "We help prepare the application. The university decides admission, and the embassy decides the visa. A scholarship, a job, and an ACCA exemption are not guaranteed either. ACCA decides exemptions, not us.",
    compare:
      "You are welcome to compare. I will not comment on another centre. Aliff is a published partner for study abroad. The useful comparison is usually cost, the time required beside work, or studying abroad.",
    parents:
      "That is quite usual. I can keep the summary short enough to share, and a counsellor can speak with the parent or guardian.",
    time:
      "The OTHM route is assignment-based and can be taken in class or online. Level 3 is about 6–8 months, and a top-up year is about one year.",
    intake:
      "Several top-up pages list September (enrol by 1 August), January (by 1 December), and May (by 1 April). If one date is close, the following intake remains available.",
    soon:
      "That title is listed as coming soon. I won't treat it as open. A counsellor confirms if an intake has started, and we can look at a pathway that is open now.",
    refund:
      "Some programme pages say fees are non-refundable, and the terms say the refund rule is the one explained before you pay. Ask the counsellor to put that in writing. Don't pay from this chat.",
    sml:
      "I won't list Level 7 Strategic Management units from the website. That page currently repeats the education diploma. A counsellor will confirm the real unit list.",
  };
  const ar: Record<string, string> = {
    fees: "ما عندي رسوم منشورة لهذا البرنامج، فما راح أخمّن. الخصومات حسب الحالة، والمستشار يعطيك الرقم قبل ما تدفع.",
    place:
      "CELT في الدور 5، مكتب 508، مجمع الرحاب، شارع تونس، حولي. السبت–الأربعاء 12:00–8:00، الخميس 12:00–5:00، الجمعة مغلق. هاتف ‎+965 6042 4582 أو info@ccc-edu.org.",
    real:
      "حصص OTHM حضورية وأونلاين، وOTHM يراجع الدبلوم. التوب-أب البريطاني تمنحه الجامعة المذكورة في الصفحة، بالواجبات، وليس CELT. معادلة الكويت سؤال ثاني، وما يجاوب عليه إلا مستشار أول.",
    visa: "نساعد في تجهيز الطلب. القبول قرار الجامعة، والتأشيرة قرار السفارة. الاثنين غير مضمونين.",
    compare: "قارن براحتك. ما أتكلم عن مركز ثاني. قولي وش يهمك: التكلفة، أو الدراسة مع الدوام، أو السفر؟",
    parents: "هذا طبيعي. نقدر نختصر الكلام عشان تحوله لولي الأمر، والمستشار يقدر يكلمه.",
    time: "المسار مصمم مع الدوام. OTHM بالواجبات، حضوري أو أونلاين. المستوى 3 حوالي 6–8 أشهر.",
    intake: "دفعات التوب-أب: سبتمبر (التسجيل قبل 1 أغسطس)، يناير (قبل 1 ديسمبر)، مايو (قبل 1 أبريل). ما تحتاج تقرر الليلة.",
    soon: "هذا البرنامج مكتوب عليه قريباً. ما أعتبره مفتوحاً إلى أن يتأكد المستشار.",
    refund: "بعض الصفحات تقول الرسوم غير مستردة، والشروط تقول إن سياسة الاسترجاع تُشرح قبل الدفع. خذها مكتوبة من المستشار. لا تدفع من هذه الدردشة.",
    sml: "ما راح أعدد مواد مستوى 7 للإدارة الاستراتيجية من الموقع، لأن نص الصفحة مكرر من دبلوم التعليم. المستشار يتأكد من قائمة المواد.",
  };
  if (topic === "fees" && locale === "en") return en.fees;
  return locale === "ar" ? ar[topic] ?? en[topic] : en[topic];
}

function recognitionReply(profile: Profile, locale: Locale): string {
  const ask = !profile.phone
    ? locale === "ar"
      ? " أرسل اسمك ورقم الواتساب وبمرّر سؤالك لمستشار أول."
      : " Share your name and WhatsApp number and I will pass the question to a senior counsellor."
    : locale === "ar"
      ? " عندنا رقمك، وبيتم تمرير السؤال لمستشار أول بدون ما أجاوب أنا."
      : " I already have a number for you, and I will pass this to a senior counsellor without answering it myself.";
  return locale === "ar"
    ? `لن أجيب على هذا السؤال من هنا. استخدام مؤهل CELT في الكويت — المعادلة، أو ملف الإقامة، أو الوظائف الحكومية — يوضحه مستشار أول بعد مراجعة المستندات.${ask}`
    : `I won't answer that from this chat. Whether a CELT qualification can be used in Kuwait — equivalency, a residency file, or a government job — has to come from a senior counsellor looking at your documents.${ask}`;
}

function contactAsk(profile: Profile, assistants: string[]): AskId | "confirm" | null {
  if (!profile.name && timesAsked(assistants, "name") < 2) return "name";
  if (!profile.phone && timesAsked(assistants, "phone") < 2) return "phone";
  if (!profile.email && timesAsked(assistants, "email") < 1) return "email";
  if (!profile.contactTime && timesAsked(assistants, "time") < 1) return "time";
  if (!profile.name || !profile.phone) return null;
  return "confirm";
}

function renderRecommendation(ctx: Ctx, rec: Recommendation): string {
  const item: RecItem = rec.lead;
  const work =
    ctx.profile.working
      ? ctx.locale === "ar"
        ? " يمكن حضور الدراسة في المركز أو عبر الإنترنت."
        : " Classes may be taken at the centre or online."
      : "";
  const note = rec.note ? (ctx.locale === "ar" ? ` ${rec.noteAr ?? rec.note}` : ` ${rec.note}`) : "";
  const fee =
    ctx.profile.budget === "tight"
      ? ctx.locale === "ar"
        ? " لن أقدّر الرسوم. يؤكدها المستشار قبل أي سداد."
        : " I will not estimate the fee. A counsellor confirms it before any payment."
      : ctx.locale === "ar"
        ? " يؤكد المستشار الرسوم وشروط القبول على الشهادات."
        : " A counsellor will confirm the fee and the entry requirement against the certificates.";
  const focus =
    ctx.profile.inquiry === "entry"
      ? ctx.locale === "ar"
        ? "فيما يخص شروط القبول، "
        : "On entry requirements, "
      : ctx.profile.inquiry === "duration" || ctx.profile.inquiry === "mode"
        ? ctx.locale === "ar"
          ? "فيما يخص المدة ونمط الدراسة، "
          : "On duration and study mode, "
        : "";
  const body =
    ctx.locale === "ar"
      ? `${preface(ctx)}${focus}الخيار المناسب هو ${item.title}. ${item.whyAr}${work}${note}${fee}`
      : `${preface(ctx)}${focus}A suitable option is ${item.title}. ${item.why}${work}${note}${fee}`;
  return body.replace(/\s+/g, " ").trim();
}

function invitation(locale: Locale): string {
  return locale === "ar"
    ? " إذا رغبتم بمتابعة من المستشار، يمكنكم تزويدنا بالاسم ورقم الواتساب."
    : " If you would like a counsellor to follow up, you are welcome to share your name and WhatsApp number.";
}

function confirmBlock(profile: Profile, locale: Locale): string {
  const email = profile.email === "skipped" || !profile.email ? (locale === "ar" ? "ما انذكر" : "not given") : profile.email;
  const prog = profile.programmeInterest ?? (locale === "ar" ? "يحدده المستشار" : "to be confirmed");
  if (locale === "ar") {
    return `يرجى مراجعة البيانات قبل إحالتها إلى المستشار. الاسم: ${profile.name ?? "—"}. الواتساب: ${profile.phone ?? "—"}. البريد: ${email}. المرحلة: ${levelLabel(profile, "ar")}. البرنامج: ${prog}. وقت الاتصال: ${profile.contactTime ?? "خلال ساعات الدوام"}. هل هناك ما يحتاج إلى تصحيح؟`;
  }
  return `Please review these details before I pass them to the counsellor. Name: ${profile.name ?? "—"}. WhatsApp: ${profile.phone ?? "—"}. Email: ${email}. Current level: ${qualLine(profile)}. Programme: ${prog}. Preferred call time: ${profile.contactTime ?? "during office hours"}. Is anything incorrect?`;
}

function closeBlock(profile: Profile, locale: Locale): string {
  const name = profile.name ?? (locale === "ar" ? "" : "");
  if (locale === "ar") {
    return `شكراً${name ? ` ${name}` : ""}. مستشار من CELT بيتواصل معك. تقدر كذلك تتصل على ‎+965 6042 4582 أو تراسل info@ccc-edu.org، والموقع ccc-edu.org. مكتبنا: الدور 5، مكتب 508، مجمع الرحاب، شارع تونس، حولي. السبت–الأربعاء 12:00–8:00، الخميس 12:00–5:00، الجمعة مغلق.`;
  }
  return `Thank you${name ? `, ${name}` : ""}. A CELT counsellor will contact you. You can also call +965 6042 4582, email info@ccc-edu.org, or visit ccc-edu.org. We are on Floor 5, Office 508, Al-Rehab Complex, Tunisia Street, Hawally. Saturday–Wednesday 12:00–8:00, Thursday 12:00–5:00, Friday closed.`;
}

function serviceNote(profile: Profile, locale: Locale): string {
  const en: Partial<Record<string, string>> = {
    psi: "CELT has announced an authorized PSI test centre in Kuwait. A counsellor confirms which exams can be sat.",
    ielts: "IELTS, PTE, and TOEFL preparation is available. A score cannot be promised.",
    english: "The published English course is 4 months, 3 classes a week, at 125 KD per month.",
    acca: "CELT is an ACCA Approved Silver Learning Partner. ACCA decides exemptions, not us.",
    cma: "CMA Part 1 and Part 2 training is advertised. A counsellor confirms the current batch.",
    ged: "GED preparation covers four subjects. A pass cannot be promised.",
  };
  const line = profile.field ? en[profile.field] : undefined;
  if (!line || locale === "ar") return "";
  return `${line} `;
}

function intentChanged(prior: Profile, profile: Profile): boolean {
  if (prior.field && profile.field && prior.field !== profile.field) return true;
  if (prior.level && profile.level && prior.level !== profile.level) return true;
  if (profile.studyMode === "abroad" && prior.studyMode !== "abroad") return true;
  return false;
}

function looksLikeName(cand: string): boolean {
  if (!/^[\p{L}][\p{L} .'-]{1,40}$/u.test(cand)) return false;
  const parts = cand.split(/\s+/);
  if (parts.length > 4) return false;
  const bad =
    /^(skip|email|yes|no|yeah|yep|ok|okay|evening|morning|afternoon|online|business|accounting|pakistani|indian|egyptian|kuwaiti|filipino|bangladeshi|hello|hi|salam|othm|acca|cma|september|january|may|october|november|december|budget|tight|comfortable)$/i;
  if (parts.some((part) => bad.test(part))) return false;
  return true;
}

function fold(messages: ChatMessage[]): Profile {
  const profile = blankProfile();
  let expectName = false;
  let expectPhone = false;
  for (const message of messages) {
    if (message.role === "assistant") {
      expectName = /may i have your name|share your name|ما الاسم الكريم|تزويدنا بالاسم/i.test(message.content);
      expectPhone = /whatsapp number|رقم الواتساب/i.test(message.content);
      continue;
    }
    absorb(profile, message.content);
    if (expectName && !profile.name) {
      const full = message.content.trim();
      if (full.split(/\s+/).length <= 4 && !/[,:]/.test(full) && looksLikeName(full)) {
        profile.name = full.replace(/\p{L}+/gu, (word) => word.charAt(0).toUpperCase() + word.slice(1));
      }
    }
    if (expectPhone && !profile.phone) {
      const phone = message.content.match(/(?:\+|00)?\d[\d\s\-()]{7,16}\d/);
      if (phone) profile.phone = phone[0].replace(/\s+/g, " ").trim();
    }
    expectName = false;
    expectPhone = false;
  }
  return profile;
}

export function counsel(messages: ChatMessage[], localeHint?: Locale): CounselResult {
  const users = messages.filter((m) => m.role === "user");
  const last = users[users.length - 1]?.content?.trim() ?? "";
  const locale = resolveLocale(last, localeHint);
  const prior = fold(messages.slice(0, -1));
  const profile = fold(messages);
  const assistants = messages.filter((m) => m.role === "assistant").map((m) => m.content);
  const lastAssistant = assistants[assistants.length - 1] ?? "";
  const ctx: Ctx = { last, profile, prior, assistants, locale, urdu: false };
  const recommendedBefore = assistants.some((a) => a.includes("A suitable option is") || a.includes("الخيار المناسب هو"));
  const topic = sideTopic(last);

  const finish = (reply: string, stage: string, chipId?: AskId, extraChips?: Chip[]): CounselResult => {
    const known = recommend(profile);
    if ("lead" in known && profile.level && profile.field) profile.programmeInterest = known.lead.title;
    return {
      reply: reply.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim(),
      chips: extraChips ?? (chipId ? askChips(chipId, locale) : []),
      profile: { ...profile, concerns: [...profile.concerns] },
      stage,
      locale,
      brief: reply,
    };
  };

  if (!last) {
    return finish(welcomeText(locale), "welcome", undefined, menuChips(locale));
  }

  if (topic === "recognition" || isRecognitionQuestion(last)) {
    return finish(recognitionReply(profile, locale), "recognition", profile.phone ? undefined : "name");
  }

  if (isAbuse(last) && !hasStudySignal(last) && !topic) {
    return finish(
      locale === "ar"
        ? "سأبقى في حدود الاستشارة الدراسية. إذا رغبتم بالمتابعة، يرجى توضيح المرحلة الدراسية."
        : "I will keep this to the study enquiry. If you wish to continue, please tell me the current level of study.",
      "boundary",
      "level",
    );
  }

  if (isOffTopic(last) && !hasStudySignal(last) && !topic && !profile.level && !profile.field) {
    return finish(
      locale === "ar"
        ? "أساعد في الاستفسارات الدراسية لدى CELT فقط. إذا رغبتم، اذكروا المرحلة الدراسية الحالية."
        : "I can help only with study enquiries at CELT. If you wish, please tell me the current level of study.",
      "offtopic",
      "level",
    );
  }

  const confirming = /is anything incorrect|هل هناك ما يحتاج إلى تصحيح/i.test(lastAssistant);
  if (confirming && isYes(last)) {
    return finish(closeBlock(profile, locale), "closed");
  }
  if (confirming && !isYes(last) && !topic) {
    return finish(`${preface(ctx)}${confirmBlock(profile, locale)}`, "confirm", "confirm");
  }

  const welcomed = assistants.some(
    (a) => a.includes("How may I assist you today") || a.includes("كيف يمكنني مساعدتكم اليوم"),
  );
  if (!welcomed && isPureGreeting(last)) {
    return finish(welcomeText(locale), "greet", undefined, menuChips(locale));
  }

  const changed = intentChanged(prior, profile);
  const rec = recommend(profile);
  const canRecommend = "lead" in rec;
  const side = topic && topic !== "recognition" ? `${sideAnswer(topic, profile, locale)} ` : "";
  const fullFile = Boolean(profile.name && profile.phone && profile.level && (profile.field || profile.inquiry));

  const needLevel = !profile.level && timesAsked(assistants, "level") < 2;
  const needRole = !profile.audience && timesAsked(assistants, "role") < 1;
  const needInquiry = !profile.inquiry && timesAsked(assistants, "inquiry") < 1;
  const needDiploma =
    profile.level === "diploma" &&
    !profile.diplomaStage &&
    profile.field !== "arts" &&
    profile.field !== "commerce" &&
    timesAsked(assistants, "diploma") < 1;
  const needField =
    (!profile.field || profile.field === "unsure") &&
    timesAsked(assistants, "field") < 1 &&
    profile.inquiry !== "counsellor";

  const ask = (id: AskId) =>
    finish(`${preface(ctx)}${serviceNote(profile, locale)}${side}${question(id, locale, profile)}`.replace(/\s+/g, " ").trim(), `ask-${id}`, id);

  if (!fullFile && !recommendedBefore) {
    if (needLevel) return ask("level");
    if (needRole) return ask("role");
    if (needInquiry && !topic) return ask("inquiry");
    if (needDiploma) return ask("diploma");
    if (needField && profile.inquiry && profile.inquiry !== "counsellor") return ask("field");
    if (needField && !profile.inquiry && !profile.field) return ask("field");
  }

  if (profile.inquiry === "counsellor" && !recommendedBefore && !canRecommend) {
    return finish(
      `${preface(ctx)}${side}${
        locale === "ar"
          ? "يمكن للمستشار شرح المسار المناسب بعد مراجعة الشهادات."
          : "A counsellor can explain the suitable route after reviewing the certificates."
      }${invitation(locale)}`.replace(/\s+/g, " "),
      "advise",
    );
  }

  if ((!recommendedBefore || changed) && canRecommend) {
    profile.programmeInterest = rec.lead.title;
    const alreadyInvited = assistants.some((a) => a.includes("share your name") || a.includes("تزويدنا بالاسم"));
    const extra = alreadyInvited ? "" : invitation(locale);
    const readyToConfirm = Boolean(profile.name && profile.phone && profile.email && profile.contactTime);
    if (readyToConfirm) {
      return finish(
        `${side}${renderRecommendation(ctx, rec)} ${confirmBlock({ ...profile, programmeInterest: rec.lead.title }, locale)}`,
        "confirm",
        "confirm",
      );
    }
    return finish(`${side}${renderRecommendation(ctx, rec)}${extra}`.replace(/\s+/g, " ").trim(), "recommend");
  }

  if (recommendedBefore && !changed) {
    if (topic && topic !== "recognition") {
      return finish(`${side}${preface(ctx)}`.replace(/\s+/g, " ").trim(), "answer");
    }
    const slot = contactAsk(profile, assistants);
    if (slot === "confirm") return finish(confirmBlock(profile, locale), "confirm", "confirm");
    if (slot === null) {
      return finish(
        locale === "ar"
          ? "يمكنكم الاتصال على ‎+965 6042 4582 أو مراسلة info@ccc-edu.org."
          : "You may call +965 6042 4582 or email info@ccc-edu.org.",
        "handoff",
      );
    }
    return ask(slot);
  }

  if (timesAsked(assistants, "level") >= 2 && !profile.level) {
    return finish(
      locale === "ar"
        ? "يمكنكم الاتصال على ‎+965 6042 4582، أو اختيار المرحلة: O Levels، أو الثانوية، أو دبلوم، أو بكالوريوس."
        : "You may call +965 6042 4582, or choose a level: O Levels, A Levels, a diploma, or a bachelor's degree.",
      "human",
      "level",
    );
  }

  return ask(needLevel ? "level" : "field");
}

export function openingLine(locale: Locale): string {
  return welcomeText(locale);
}
