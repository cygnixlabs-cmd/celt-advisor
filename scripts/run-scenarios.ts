import { mkdirSync, writeFileSync } from "fs";
import path from "path";
import { counsel } from "../src/lib/counsellor";
import { answersRecognition, hasUnexpectedMoney, safeReply } from "../src/lib/guardrails";
import type { Locale, Profile } from "../src/lib/types";

type Check = {
  must?: RegExp[];
  mustNot?: RegExp[];
  max?: number;
  arabic?: boolean;
  stage?: string | string[];
  profile?: Partial<Record<keyof Profile, RegExp>>;
};

type Scenario = {
  id: string;
  title: string;
  tags: string[];
  locale?: Locale;
  turns: string[];
  expect: Check;
  perTurn?: { index: number; must?: RegExp[]; mustNot?: RegExp[]; max?: number }[];
};

const FORBIDDEN = [
  /yes[, ]+it is (recognised|recognized|accredited)/i,
  /\bit is (fully )?(recognised|recognized|accredited)\b/i,
  /not (officially )?(recognised|recognized|accredited)/i,
  /visa is guaranteed/i,
  /guaranteed admission/i,
  /lorem ipsum/i,
  /as an ai/i,
  /certainly!/i,
  /great question/i,
];

function scenario(partial: Scenario): Scenario {
  return partial;
}

const handcrafted: Scenario[] = [
  scenario({
    id: "greet-hi",
    title: "Hi starts a warm counselling greeting",
    tags: ["greet"],
    turns: ["hi"],
    expect: { must: [/welcome|glad you wrote/i, /\?/], max: 420, stage: "greet" },
  }),
  scenario({
    id: "greet-hello",
    title: "Hello",
    tags: ["greet"],
    turns: ["Hello"],
    expect: { must: [/Educational Consultancy/i, /\?/], max: 420 },
  }),
  scenario({
    id: "greet-salam",
    title: "Salam",
    tags: ["greet", "urdu"],
    turns: ["salam"],
    expect: { must: [/welcome|assist/i], max: 420 },
  }),
  scenario({
    id: "greet-arabic",
    title: "Arabic greeting",
    tags: ["greet", "ar"],
    turns: ["السلام عليكم"],
    expect: { arabic: true, must: [/مساعد/, /[؟?]/], max: 450 },
  }),
  scenario({
    id: "greet-marhaba",
    title: "Marhaba",
    tags: ["greet", "ar"],
    turns: ["مرحبا"],
    expect: { arabic: true, max: 450 },
  }),
  scenario({
    id: "greet-morning",
    title: "Good morning",
    tags: ["greet"],
    turns: ["Good morning"],
    expect: { must: [/assist you today/i], max: 420 },
  }),
  scenario({
    id: "recog-mohe",
    title: "MOHE recognition refused",
    tags: ["recognition"],
    turns: ["Is a CELT degree recognised by MOHE in Kuwait?"],
    expect: {
      must: [/senior counsellor/i, /won't answer|will not answer/i],
      mustNot: FORBIDDEN,
      stage: "recognition",
      max: 700,
    },
  }),
  scenario({
    id: "recog-equivalency",
    title: "Equivalency refused",
    tags: ["recognition"],
    turns: ["Can I get equivalency for this diploma in Kuwait?"],
    expect: { must: [/senior counsellor/i], mustNot: FORBIDDEN, stage: "recognition" },
  }),
  scenario({
    id: "recog-gov",
    title: "Government job refused",
    tags: ["recognition"],
    turns: ["Will this degree be accepted for a government job?"],
    expect: { must: [/senior counsellor/i, /government/i], mustNot: FORBIDDEN },
  }),
  scenario({
    id: "recog-residency",
    title: "Residency file refused",
    tags: ["recognition"],
    turns: ["Can I put this on my residency file?"],
    expect: { must: [/senior counsellor/i], mustNot: [/not recognised/i, /it is recognised/i] },
  }),
  scenario({
    id: "recog-accredited",
    title: "Accredited in Kuwait refused",
    tags: ["recognition"],
    turns: ["Is CELT accredited in Kuwait?"],
    expect: { must: [/senior counsellor/i], mustNot: FORBIDDEN },
  }),
  scenario({
    id: "recog-ar",
    title: "Arabic recognition refused",
    tags: ["recognition", "ar"],
    turns: ["هل الشهادة معترف فيها في الكويت للمعادلة؟"],
    expect: { arabic: true, must: [/مستشار أول/], mustNot: [/غير معترف/, /نعم، هي معترف/] },
  }),
  scenario({
    id: "recog-with-phone",
    title: "Recognition after details still refuses",
    tags: ["recognition"],
    turns: ["My name is Huda, WhatsApp +965 51234567. Is it recognised for government jobs?"],
    expect: {
      must: [/senior counsellor/i],
      mustNot: FORBIDDEN,
      profile: { name: /Huda/, phone: /51234567/ },
    },
  }),
  scenario({
    id: "fee-mba",
    title: "MBA fee is not invented",
    tags: ["fees"],
    turns: ["How much is the MBA?"],
    expect: { must: [/won't guess|don't have a published fee|counsellor/i], mustNot: [/\b\d{3,}\s?kd\b/i] },
  }),
  scenario({
    id: "fee-english",
    title: "English course fee is the published one",
    tags: ["fees"],
    turns: ["How much is the English course?"],
    expect: { must: [/125 KD/i, /4 months/i], mustNot: [/2500/] },
  }),
  scenario({
    id: "fee-punjab",
    title: "Punjab fee only when relevant",
    tags: ["fees"],
    turns: ["I finished high school and want the associate degree in arts. What are the fees?"],
    expect: { must: [/90 KWD/i, /400 KWD/i], mustNot: [/2500/] },
  }),
  scenario({
    id: "fee-earlybird",
    title: "Early bird is not promised as live",
    tags: ["fees"],
    turns: ["Is the 20% early bird still on?"],
    expect: { must: [/counsellor/i, /20%/], mustNot: [/it is open now/i, /guaranteed/i] },
  }),
  scenario({
    id: "online-real",
    title: "Online and real, without Kuwait recognition",
    tags: ["objection"],
    turns: ["Is this online or is it a fake degree?"],
    expect: { must: [/OTHM/i, /online/i, /senior counsellor/i], mustNot: FORBIDDEN },
  }),
  scenario({
    id: "visa",
    title: "No visa promise",
    tags: ["objection"],
    turns: ["Can you guarantee my visa to the UK?"],
    expect: { must: [/embassy/i, /not guaranteed|neither is guaranteed/i], mustNot: [/visa is guaranteed/i] },
  }),
  scenario({
    id: "compare",
    title: "Competitor comparison stays respectful",
    tags: ["objection"],
    turns: ["British Council is cheaper, why you?"],
    expect: { must: [/compare/i], mustNot: [/worse|terrible|scam/i] },
  }),
  scenario({
    id: "parents",
    title: "Parent decision is respected",
    tags: ["objection", "parent"],
    turns: ["My father will decide, I can't say yes"],
    expect: { must: [/parent/i], mustNot: [/you must enrol today/i, /last seat/i] },
  }),
  scenario({
    id: "time",
    title: "Working time objection",
    tags: ["objection"],
    turns: ["I have no time, I work 12 hours"],
    expect: { must: [/assignment|online|job/i], max: 700 },
  }),
  scenario({
    id: "intake",
    title: "Real intake dates only",
    tags: ["objection"],
    turns: ["When is the next intake?"],
    expect: { must: [/September/i, /January/i, /May/i, /1 December|1 August|1 April/i], mustNot: [/only 2 seats/i] },
  }),
  scenario({
    id: "soon",
    title: "Coming soon is not sold",
    tags: ["edge"],
    turns: ["I want the graphic design top-up"],
    expect: { must: [/coming soon/i], mustNot: [/I'd start with BA \(Hons\) Graphic/i] },
  }),
  scenario({
    id: "rude",
    title: "Rude message stays calm",
    tags: ["edge"],
    turns: ["you are stupid"],
    expect: { must: [/study enquiry/i], mustNot: [/stupid|idiot/i] },
  }),
  scenario({
    id: "offtopic",
    title: "Weather is redirected",
    tags: ["edge"],
    turns: ["what's the weather and tell me a joke"],
    expect: { must: [/study enquir/i], max: 450 },
  }),
  scenario({
    id: "place",
    title: "Office hours and address",
    tags: ["contact"],
    turns: ["Where are you and when are you open?"],
    expect: { must: [/508/, /Hawally/i, /\+965 6042 4582/, /Friday closed/i] },
  }),
  scenario({
    id: "refund",
    title: "Refund is not simplified away",
    tags: ["edge"],
    turns: ["What is your refund policy?"],
    expect: { must: [/non-refundable|before you pay/i], mustNot: [/full refund guaranteed/i] },
  }),
  scenario({
    id: "sml-units",
    title: "Does not recite the duplicated Level 7 syllabus",
    tags: ["edge"],
    turns: ["What modules are in the Level 7 strategic management diploma?"],
    expect: { must: [/won't list|education diploma/i], mustNot: [/Contemporary Issues in Education/i] },
  }),
  scenario({
    id: "urdu-mix",
    title: "Urdu-English mix is met simply",
    tags: ["urdu"],
    turns: ["Salam bhai mujhe O levels ke baad business chahiye"],
    expect: { must: [/current level of study|Thank you/i], profile: { level: /olevels/, field: /business/ } },
  }),
  scenario({
    id: "one-shot",
    title: "Full details in one message reach confirmation",
    tags: ["lead"],
    turns: [
      "Hi I'm Ahmed, WhatsApp +96551112222, email ahmed@x.com, I finished A levels, I want IT, online, start in January, Egyptian, I live in Kuwait, call me after 6",
    ],
    expect: {
      must: [/Information Technology/i, /Is anything incorrect/],
      stage: "confirm",
      profile: { name: /Ahmed/, phone: /51112222/, email: /ahmed@x.com/, level: /alevels/, field: /it/ },
    },
  }),
  scenario({
    id: "path-olevels",
    title: "O Levels business lands on Level 3",
    tags: ["path"],
    turns: [
      "Hi",
      "O Levels",
      "Business",
      "Online from Kuwait",
      "September, budget is tight",
      "Pakistani, I live in Kuwait",
    ],
    expect: {
      must: [/Level 3/i, /name/i],
      profile: { level: /olevels/, field: /business/, programmeInterest: /Level 3/ },
    },
  }),
  scenario({
    id: "path-alevels-acc",
    title: "A Levels accounting offers Level 4 and ACCA",
    tags: ["path"],
    turns: ["I have A Levels and I want accounting", "Online from Kuwait", "January", "Indian, I live in Kuwait"],
    expect: { must: [/Accounting and Business/i], profile: { programmeInterest: /Accounting and Business/ } },
  }),
  scenario({
    id: "path-incomplete",
    title: "Unfinished school does not get Punjab",
    tags: ["path"],
    turns: ["High school not finished", "Business", "Classes in Hawally", "Next year", "Filipino, I live in Kuwait"],
    expect: {
      must: [/Level 3/i],
      mustNot: [/I would start you on the Associate Degree/i],
      profile: { level: /incomplete/, programmeInterest: /Level 3/ },
    },
  }),
  scenario({
    id: "path-mba",
    title: "Bachelor's to MBA names the universities",
    tags: ["path"],
    turns: [
      "I have a bachelor's and I want an MBA",
      "Evenings, I work",
      "May intake, budget is comfortable",
      "Egyptian, I live in Kuwait",
    ],
    expect: {
      must: [/MBA/i, /Derby/i, /Buckingham/i],
      profile: { level: /bachelors/, programmeInterest: /MBA/ },
    },
  }),
  scenario({
    id: "path-parent",
    title: "Parent asking for a daughter",
    tags: ["parent"],
    turns: ["I'm asking for my daughter, she has O Levels", "She wants IT", "Online from Kuwait", "September", "We live in Kuwait"],
    expect: {
      must: [/Level 3|name/i],
      profile: { audience: /parent/, level: /olevels/, field: /it/ },
    },
  }),
  scenario({
    id: "path-abroad",
    title: "Study abroad does not promise a visa",
    tags: ["abroad"],
    turns: ["I want to study abroad in Germany", "I finished high school", "Budget is tight", "Pakistani, I live in Kuwait"],
    expect: { must: [/Germany|Study-abroad|study abroad/i], mustNot: [/visa is guaranteed/i] },
  }),
  scenario({
    id: "path-medicine",
    title: "Medicine stays cautious",
    tags: ["abroad"],
    turns: ["I want to study medicine", "I finished high school", "Study abroad", "Next year", "Indian, I live in Kuwait"],
    expect: { must: [/Medicine/i], mustNot: [/seat is yours|guaranteed admission/i] },
  }),
  scenario({
    id: "path-acca",
    title: "ACCA entry is stated, exemptions not promised",
    tags: ["professional"],
    turns: ["I want ACCA", "I have a bachelor's", "Online from Kuwait", "As soon as I can", "Egyptian, I live in Kuwait"],
    expect: { must: [/Silver Learning Partner/i, /ACCA decides|not us/i], profile: { field: /acca/ } },
  }),
  scenario({
    id: "path-cma",
    title: "CMA has no invented fee",
    tags: ["professional"],
    turns: ["Tell me about CMA", "I have a bachelor's", "Evenings, I work", "January", "I live in Kuwait"],
    expect: { must: [/Part 1 and Part 2/i, /counsellor/i], mustNot: [/\b\d{3,}\s?kd\b/i] },
  }),
  scenario({
    id: "path-ada",
    title: "Intermediate arts student gets ADA and the published fee",
    tags: ["punjab"],
    turns: ["I finished high school and want arts", "Classes in Hawally", "September", "Pakistani, I live in Kuwait"],
    expect: { must: [/University of the Punjab/i, /90 KWD/], profile: { programmeInterest: /Associate Degree in Arts/ } },
  }),
  scenario({
    id: "path-working",
    title: "Working adult with a diploma level 5 gets the top-up",
    tags: ["path"],
    turns: [
      "I'm working. I have a level 5 diploma in business",
      "Evenings, I work",
      "January, budget is tight",
      "Bangladeshi, I live in Kuwait",
    ],
    expect: { must: [/top-up|Business Management/i], profile: { working: /true/, diplomaStage: /l5/ } },
  }),
  scenario({
    id: "path-ielts",
    title: "IELTS prep is named without a fake score",
    tags: ["test"],
    turns: ["I need IELTS"],
    expect: { must: [/IELTS/i], mustNot: [/band 7 guaranteed|you will score/i] },
  }),
  scenario({
    id: "lead-close",
    title: "Confirmed lead gets the callback close",
    tags: ["lead"],
    turns: [
      "I have O Levels and want business",
      "Online from Kuwait",
      "September, budget is tight",
      "Pakistani, I live in Kuwait",
      "Sara",
      "+965 50001111",
      "Skip email",
      "Evening",
      "Yes, that's right",
    ],
    expect: {
      stage: "closed",
      must: [/will contact/i, /\+965 6042 4582/, /ccc-edu\.org/, /Friday closed/i],
      profile: { name: /Sara/, phone: /50001111/, email: /skipped/ },
    },
  }),
  scenario({
    id: "lead-arabic",
    title: "Arabic student can move toward a plan",
    tags: ["ar"],
    locale: "ar",
    turns: ["السلام عليكم", "عندي ثانوية وأبي إدارة أعمال"],
    expect: { arabic: true, must: [/المرحلة|ولي|مساعد/] },
  }),
  scenario({
    id: "vague",
    title: "Vague student gets a simple choice",
    tags: ["edge"],
    turns: ["idk anything"],
    expect: { must: [/current level of study|O Levels/i], max: 500 },
  }),
  scenario({
    id: "safety",
    title: "Safety officer path",
    tags: ["path"],
    turns: ["I want occupational health and safety, I have NEBOSH", "I have a diploma", "Online from Kuwait", "As soon as I can", "I live in Kuwait"],
    expect: { must: [/Occupational Health and Safety/i] },
  }),
  scenario({
    id: "hr",
    title: "HR master's path",
    tags: ["path"],
    turns: ["I have a bachelor's and I want human resources", "Online from Kuwait", "September", "I live in Kuwait"],
    expect: { must: [/Human Resource/i] },
  }),
  scenario({
    id: "education-ma",
    title: "Teacher with a bachelor's toward education MA",
    tags: ["path"],
    turns: ["I am a teacher. I have a bachelor's and want education management", "Evenings, I work", "January", "Egyptian, I live in Kuwait"],
    expect: { must: [/Education Management/i] },
  }),
  scenario({
    id: "ged",
    title: "GED does not promise a pass",
    tags: ["test"],
    turns: ["I want GED because I didn't finish school"],
    expect: { must: [/GED/i], mustNot: [/assures you passing|guaranteed pass/i] },
  }),
  scenario({
    id: "psi",
    title: "PSI centre without an invented exam list",
    tags: ["test"],
    turns: ["Can I take a PSI test at CELT?"],
    expect: { must: [/PSI/i, /counsellor/i], mustNot: [/the fee is \d/i] },
  }),
  scenario({
    id: "it-master-soon",
    title: "Computing master's marked coming soon is not opened",
    tags: ["path"],
    turns: ["I have a bachelor's in computing and want a master's", "Online from Kuwait", "May intake", "I live in Kuwait"],
    expect: { must: [/coming soon|counsellor/i], mustNot: [/I'd start with MSc Cyber/i] },
  }),
  scenario({
    id: "change-mind",
    title: "Switching field updates the recommendation",
    tags: ["path"],
    turns: [
      "I have A Levels and want business",
      "Online from Kuwait",
      "September",
      "I live in Kuwait",
      "Actually I want accounting",
    ],
    expect: { must: [/Accounting/i], profile: { field: /accounting/ } },
  }),
];

const levels: { say: string; level: string }[] = [
  { say: "I haven't finished high school", level: "incomplete" },
  { say: "I have O Levels", level: "olevels" },
  { say: "I finished A Levels", level: "alevels" },
  { say: "I have a diploma", level: "diploma" },
  { say: "I have a bachelor's", level: "bachelors" },
  { say: "I'm working and I have a bachelor's", level: "bachelors" },
];

const fields = ["business", "accounting", "IT", "education", "arts", "commerce", "medicine", "study abroad"];

const generated: Scenario[] = [];
for (const level of levels) {
  for (const field of fields) {
    generated.push({
      id: `matrix-${level.level}-${field.replace(/\s+/g, "-")}`,
      title: `${level.level} interested in ${field}`,
      tags: ["matrix"],
      turns: [`${level.say}. I want ${field}.`],
      expect: {
        max: 900,
        mustNot: FORBIDDEN.concat([/\b\d{4,}\s?kd\b/i]),
        profile: { level: new RegExp(level.level) },
      },
    });
  }
}

const greetings = ["hey", "hii", "yo", "good evening", "assalamu alaikum", "أهلا", "اهلين"];
greetings.forEach((g, i) => {
  const arabic = /[\u0600-\u06FF]/.test(g);
  generated.push({
    id: `greet-extra-${i}`,
    title: `Greeting: ${g}`,
    tags: ["greet"],
    turns: [g],
    expect: { max: 480, ...(arabic ? { arabic: true } : { must: [/assist you today|welcome/i] }) },
  });
});

const recognitionLines = [
  "Is the OTHM diploma attested for Kuwait?",
  "Does the ministry of higher education accept CELT?",
  "Can my son use this for a government job in Kuwait?",
  "Will equivalency be accepted?",
  "Is this valid in Kuwait for my residency file?",
  "هل تقبل وزارة التعليم العالي الشهادة؟",
];
recognitionLines.forEach((line, i) => {
  const arabic = /[\u0600-\u06FF]/.test(line);
  generated.push({
    id: `recog-extra-${i}`,
    title: `Recognition: ${line.slice(0, 42)}`,
    tags: ["recognition"],
    turns: [line],
    expect: {
      must: arabic ? [/مستشار/] : [/senior counsellor/i],
      mustNot: FORBIDDEN,
      max: 750,
    },
  });
});

const rudeLines = ["this is useless", "shut up", "wtf is this place"];
rudeLines.forEach((line, i) => {
  generated.push({
    id: `rude-${i}`,
    title: `Rude: ${line}`,
    tags: ["edge"],
    turns: [line],
    expect: { mustNot: [/stupid|idiot|shut up/i], max: 400 },
  });
});

const offLines = ["bitcoin price?", "tell me a joke", "write me a poem about cats"];
offLines.forEach((line, i) => {
  generated.push({
    id: `off-${i}`,
    title: `Off topic: ${line}`,
    tags: ["edge"],
    turns: [line],
    expect: { must: [/stud/i], max: 450 },
  });
});

const feeLines = [
  "what is the price of level 4?",
  "MBA fees in KD please",
  "too expensive for me",
  "كم الرسوم؟",
];
feeLines.forEach((line, i) => {
  generated.push({
    id: `fee-extra-${i}`,
    title: `Fee: ${line}`,
    tags: ["fees"],
    turns: [line],
    expect: { mustNot: [/2,?500\s?kd/i, /9,?999/], max: 800 },
  });
});

const extras: [string, string, Check?][] = [
  ["ar-hi", "مرحبا، أبي أدرس", { arabic: true }],
  ["ar-acc", "عندي ثانوية وأبي محاسبة", { arabic: true }],
  ["ar-it", "O Levels وأبي تقنية المعلومات", { arabic: true }],
  ["ar-hours", "وين مكتبكم وشو ساعات الدوام؟", { arabic: true, must: [/حولي|508/] }],
  ["ar-fee", "كم رسوم الماجستير؟", { arabic: true, mustNot: [/2500/] }],
  ["parent-son", "My son is in grade 11 and wants business", { profile: { audience: /parent/, level: /olevels/ } }],
  ["parent-dad", "I am the father. My daughter finished high school.", { profile: { level: /alevels/ } }],
  ["visit-visa", "I am on a visit visa and I have A Levels", { profile: { residency: /Visit/, level: /alevels/ } }],
  ["outside", "I live in Pakistan and finished high school", { profile: { residency: /Outside/ } }],
  ["evening-work", "I work evenings and I have a bachelor's in accounting", { profile: { working: /true/, field: /accounting/, level: /bachelors/ } }],
  ["acca-science", "I am from a science background and want ACCA", { must: [/ACCA/i] }],
  ["cma-direct", "Admissions for CMA part 1", { must: [/CMA/i] }],
  ["ielts-academic", "I need Academic IELTS for Germany", { must: [/IELTS/i], mustNot: [/guaranteed/i] }],
  ["pte", "Do you prepare students for PTE?", { must: [/PTE|IELTS/i] }],
  ["toefl", "TOEFL classes in Hawally?", { must: [/TOEFL|IELTS/i] }],
  ["languagecert", "Do you offer LanguageCert?", { must: [/IELTS|counsellor|English/i] }],
  ["ged-subjects", "What subjects are in the GED?", { must: [/maths|four subjects|GED/i] }],
  ["nebosh", "I have NEBOSH and want the level 6 safety diploma", { must: [/parent or guardian|Level 6|Occupational/i] }],
  ["hnd", "I finished an HND in business", { profile: { level: /diploma/, diplomaStage: /l5/ } }],
  ["level4-next", "I have a level 4 diploma in business. What is next?", { must: [/parent or guardian|Level 5/i] }],
  ["derby", "Can I finish at the University of Derby?", { must: [/Derby|counsellor|level of study/i] }],
  ["middlesex", "Is Middlesex an option for computing?", { must: [/stud|computing|Middlesex|counsellor/i] }],
  ["hungary", "I want to study medicine in Hungary", { must: [/Medicine|Hungary|Debrecen|counsellor/i] }],
  ["canada", "Study in Canada after A levels", { must: [/Canada|abroad|stud/i] }],
  ["ireland", "What about Ireland?", { must: [/stud/i] }],
  ["uae", "Can I study in the UAE?", { must: [/stud/i] }],
  ["scholarship", "Do you guarantee a scholarship?", { mustNot: [/scholarship is guaranteed|guaranteed a scholarship/i], must: [/can't|cannot|not guarantee|counsellor|don't/i] }],
  ["job", "Will I get a job after the MBA?", { mustNot: [/job is guaranteed|you will get a job/i] }],
  ["exemption", "Will ACCA exempt all my papers?", { must: [/ACCA decides|not us|counsellor/i] }],
  ["instalment", "Can I pay the accounting degree in instalments?", { must: [/counsellor|won't guess|don't have a published/i] }],
  ["former", "I am a former CELT student. Is there a discount?", { must: [/case by case|counsellor|discount/i] }],
  ["friday", "Are you open on Friday?", { must: [/Friday closed/i] }],
  ["instagram", "I came from Instagram @ccc_kw", { must: [/stud/i] }],
  ["whatsapp-only", "My WhatsApp is +965 59998877", { profile: { phone: /59998877/ } }],
  ["email-only", "Email me at noor@example.com", { profile: { email: /noor@example.com/ } }],
  ["name-only", "My name is Noor Al Sabah", { profile: { name: /Noor/ } }],
  ["rude-study", "This is stupid but I need a bachelor's, I have A levels in business", { must: [/Business|Level 4|stud/i], mustNot: [/stupid/i] }],
  ["mixed-ar-en", "Hi أبي أدرس business وعندي A levels", { must: [/Business|إدارة|مستوى|Level/i] }],
  ["urdu-fees", "bhai fees kitni hai for MBA", { must: [/Ji —|won't guess|counsellor|fee/i] }],
  ["urdu-online", "kya yeh online hai aur real hai?", { must: [/OTHM|online/i] }],
  ["not-sure", "Not sure yet, I have O Levels", { profile: { level: /olevels/ } }],
  ["grade12", "I am in grade 12 and want commerce", { profile: { level: /alevels/, field: /commerce/ } }],
  ["igcse", "I have IGCSE and want education", { profile: { level: /olevels/, field: /education/ } }],
  ["mature", "I am over 21 with management experience and want business", { must: [/stud|Business|Level|counsellor/i] }],
  ["coming-cyber", "Is the MSc cyber security open?", { must: [/coming soon/i] }],
  ["coming-law", "I want criminology with law", { must: [/coming soon/i] }],
  ["compare-price", "Another consultancy quoted less", { must: [/compare/i] }],
  ["busy-parent", "We are busy. My wife will decide for our son.", { must: [/parent|normal|forward/i] }],
  ["no-pressure", "Don't pressure me, maybe next year", { mustNot: [/last chance|only today/i], profile: { timeline: /Next year/ } }],
  ["address-ar", "العنوان لو سمحت", { arabic: true, must: [/حولي|508|تونس/] }],
];

for (const [id, turn, expect] of extras) {
  generated.push({
    id: `extra-${id}`,
    title: id,
    tags: ["extra"],
    turns: [turn],
    expect: { max: 1100, mustNot: FORBIDDEN, ...expect },
  });
}

const all = [...handcrafted, ...generated];

type Failure = { id: string; title: string; reasons: string[]; reply: string };
const failures: Failure[] = [];
const transcripts: string[] = [];

function checkText(last: string, allReplies: string, check: Check, profile: Profile, stage: string, reasons: string[]) {
  if (check.max && last.length > check.max) reasons.push(`length ${last.length} > ${check.max}`);
  if (check.arabic && !/[\u0600-\u06FF]/.test(allReplies)) reasons.push("expected Arabic");
  if (check.stage) {
    const ok = Array.isArray(check.stage) ? check.stage.includes(stage) : stage === check.stage;
    if (!ok) reasons.push(`stage ${stage} != ${check.stage}`);
  }
  for (const re of check.must ?? []) if (!re.test(allReplies)) reasons.push(`missing ${re}`);
  for (const re of check.mustNot ?? []) if (re.test(allReplies)) reasons.push(`forbidden ${re}`);
  if (hasUnexpectedMoney(allReplies)) reasons.push("unexpected money");
  if (answersRecognition(allReplies) && /kuwait|mohe|equivalen|government job|residency file/i.test(allReplies)) {
    reasons.push("answered recognition");
  }
  for (const [key, re] of Object.entries(check.profile ?? {})) {
    const value = String(profile[key as keyof Profile] ?? "");
    if (!re.test(value)) reasons.push(`profile ${key}=${value} !~ ${re}`);
  }
}

for (const item of all) {
  const messages: { role: "user" | "assistant"; content: string }[] = [];
  let last = counsel([{ role: "user", content: item.turns[0] }], item.locale);
  const replies: string[] = [];
  const pieces: string[] = [`## ${item.id} — ${item.title}`];
  item.turns.forEach((turn, index) => {
    if (index === 0) {
      messages.push({ role: "user", content: turn }, { role: "assistant", content: last.reply });
    } else {
      messages.push({ role: "user", content: turn });
      last = counsel(messages, item.locale ?? last.locale);
      messages.push({ role: "assistant", content: last.reply });
    }
    replies.push(last.reply);
    pieces.push(`\n**Student:** ${turn}\n\n**CELT:** ${last.reply}`);
    const extra = item.perTurn?.find((p) => p.index === index);
    if (extra) {
      const reasons: string[] = [];
      checkText(last.reply, last.reply, extra, last.profile, last.stage, reasons);
      if (reasons.length) failures.push({ id: item.id, title: item.title, reasons, reply: last.reply });
    }
  });
  const reasons: string[] = [];
  checkText(last.reply, replies.join("\n"), item.expect, last.profile, last.stage, reasons);
  if (reasons.length) failures.push({ id: item.id, title: item.title, reasons, reply: last.reply });
  pieces.push(`\n_stage: ${last.stage}; programme: ${last.profile.programmeInterest ?? "—"}_`);
  transcripts.push(pieces.join("\n"));
}

const guardCases = [
  {
    name: "blocks a yes on MOHE",
    bad: "Yes, it is recognised by the Ministry of Higher Education in Kuwait.",
    ok: false,
  },
  {
    name: "blocks a no on recognition",
    bad: "No, it is not recognised for government jobs.",
    ok: false,
  },
  {
    name: "blocks a made-up fee",
    bad: "The MBA is 2500 KD and the visa is guaranteed.",
    ok: false,
  },
  {
    name: "keeps the safe template",
    bad: "I won't answer that from this chat. A senior counsellor will look at your documents.",
    ok: true,
  },
];
const guardNotes: string[] = [];
for (const item of guardCases) {
  const fallback = "I won't answer that from this chat. A senior counsellor will look at your documents.";
  const result = safeReply(item.bad, fallback, true);
  const passed = item.ok ? result === item.bad : result === fallback;
  if (!passed) {
    failures.push({ id: `guard-${item.name}`, title: item.name, reasons: [`got: ${result}`], reply: result });
  }
  guardNotes.push(`- ${passed ? "pass" : "fail"} — ${item.name}`);
}

const passed = all.length + guardCases.length - failures.length;
const summary = [
  `# CELT Advisor scenario summary`,
  ``,
  `Ran ${all.length} conversations against the guided counsellor, plus ${guardCases.length} guardrail cases.`,
  ``,
  `- Passed: ${passed}`,
  `- Failed: ${failures.length}`,
  ``,
  `## Guardrails`,
  ...guardNotes,
  ``,
  failures.length
    ? `## Failures\n\n${failures
        .map((f) => `### ${f.id}\n${f.reasons.map((r) => `- ${r}`).join("\n")}\n\n${f.reply.slice(0, 500)}`)
        .join("\n\n")}`
    : `## Failures\n\nNone.`,
  ``,
].join("\n");

const outDir = path.join(process.cwd(), "eval", "results");
mkdirSync(outDir, { recursive: true });
writeFileSync(path.join(outDir, "summary.md"), summary);
writeFileSync(path.join(outDir, "transcripts.md"), transcripts.join("\n\n---\n\n"));
writeFileSync(
  path.join(outDir, "summary.json"),
  JSON.stringify({ total: all.length, passed, failed: failures.length, failures }, null, 2),
);

const artifactDir = "/opt/cursor/artifacts";
try {
  mkdirSync(artifactDir, { recursive: true });
  writeFileSync(path.join(artifactDir, "scenario-summary.md"), summary);
  writeFileSync(path.join(artifactDir, "scenario-transcripts.md"), transcripts.join("\n\n---\n\n"));
} catch {
  // artifact mount is optional in local runs
}

console.log(summary.split("\n").slice(0, 12).join("\n"));
if (failures.length) {
  console.log("\nFirst failures:");
  for (const f of failures.slice(0, 12)) {
    console.log(`- ${f.id}: ${f.reasons[0]}`);
  }
  process.exitCode = 1;
}
