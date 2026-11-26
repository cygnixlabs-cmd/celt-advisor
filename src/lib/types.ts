export type Locale = "en" | "ar";

export type Level =
  | "incomplete"
  | "olevels"
  | "alevels"
  | "diploma"
  | "bachelors"
  | "masters";

export type Field =
  | "business"
  | "accounting"
  | "it"
  | "education"
  | "hr"
  | "safety"
  | "medicine"
  | "english"
  | "ielts"
  | "arts"
  | "commerce"
  | "acca"
  | "cma"
  | "studyabroad"
  | "ged"
  | "psi"
  | "unsure";

export type Mode = "online" | "hawally" | "abroad" | "evening";

export type DiplomaStage = "l3" | "l4" | "l5" | "l6" | "l7";

export interface Profile {
  name?: string;
  phone?: string;
  email?: string;
  level?: Level;
  diplomaStage?: DiplomaStage;
  field?: Field;
  goal?: string;
  budget?: string;
  timeline?: string;
  nationality?: string;
  residency?: string;
  studyMode?: Mode;
  programmeInterest?: string;
  contactTime?: string;
  inquiry?: "programmes" | "entry" | "duration" | "mode" | "next" | "counsellor";
  audience?: "self" | "parent";
  working?: boolean;
  destination?: string;
  concerns: string[];
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface Chip {
  label: string;
  value: string;
}

export interface CounselResult {
  reply: string;
  chips: Chip[];
  profile: Profile;
  stage: string;
  locale: Locale;
  brief: string;
}

export function blankProfile(): Profile {
  return { concerns: [] };
}
