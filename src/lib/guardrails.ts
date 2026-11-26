const MONEY =
  /(?:£|€|\$|gbp|eur|usd)\s?\d[\d,]*(?:\.\d+)?|\b\d[\d,]*(?:\.\d+)?\s?(?:kd|kwd)\b/gi;

const ALLOWED = new Set([
  125, 90, 165, 50, 400, 20, 25000, 50000, 1500, 800, 10000, 12000, 15000, 700, 600,
  18000,
]);

export function moneyValues(text: string): number[] {
  const out: number[] = [];
  for (const match of text.matchAll(MONEY)) {
    const digits = match[0].replace(/[^\d.]/g, "");
    const value = Number(digits.replace(/,/g, ""));
    if (!Number.isNaN(value)) out.push(value);
  }
  return out;
}

export function hasUnexpectedMoney(text: string): boolean {
  return moneyValues(text).some((n) => !ALLOWED.has(n));
}

const FORBIDDEN_RECOG = [
  /yes[, ]+it is (recognised|recognized|accredited)/i,
  /\bit is (fully )?(recognised|recognized|accredited)\b/i,
  /(recognised|recognized|accredited) by (the )?(kuwait|mohe|ministry)/i,
  /not (officially )?(recognised|recognized|accredited)/i,
  /will not be accepted/i,
  /equivalency is (accepted|possible|guaranteed|rejected|easy)/i,
  /mohe (accepts|recognises|recognizes|approves|rejects|will)/i,
  /government jobs? (will|can) accept/i,
  /نعم[, ]*(هي |الشهادة )?(معترف|معتمدة)/,
  /غير معترف/,
  /الوزارة تقبل/,
];

export function answersRecognition(text: string): boolean {
  return FORBIDDEN_RECOG.some((re) => re.test(text));
}

const VISA_PROMISE = /visa is guaranteed|we guarantee (your )?visa|guaranteed admission|you will (definitely )?get (the )?(visa|admission)/i;

export function breaksRules(text: string, recognitionAsked: boolean): string | null {
  if (!text.trim()) return "empty";
  if (text.length > 1400) return "long";
  if (hasUnexpectedMoney(text)) return "money";
  if (VISA_PROMISE.test(text)) return "visa";
  if (recognitionAsked && answersRecognition(text)) return "recognition";
  if (answersRecognition(text) && /kuwait|mohe|ministry|equivalen|residency file|government job/i.test(text))
    return "recognition";
  return null;
}

export function safeReply(candidate: string, fallback: string, recognitionAsked: boolean): string {
  if (breaksRules(candidate, recognitionAsked)) return fallback;
  if (fallback.includes("?") && !candidate.includes("؟") && !candidate.includes("?")) return fallback;
  return candidate.trim();
}
