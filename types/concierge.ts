export interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  createdAt: string;
  suggestedFollowUps?: string[];
  triggerCard?: "waitlist" | "escalation" | null;
}

export interface WaitlistFormData {
  name: string;
  email: string;
  city: "Sydney" | "Melbourne" | "Brisbane";
  tierInterest: "VIP" | "Diamond" | "Inner Circle" | "Garnet & Ruby";
  notes?: string;
}

export interface EscalationFormData {
  fullName: string;
  email: string;
  phone?: string;
  issueCategory: "Ticketing & ACL Refund" | "Accessibility & Companion" | "VIP Accommodations" | "Medical Exception" | "Other";
  questionSummary: string;
}
