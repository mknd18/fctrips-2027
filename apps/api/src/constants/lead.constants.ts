export const LeadConstants = {
  Status: {
    NEW: "new",
    IN_PROGRESS: "in_progress",
    FOLLOW_UP: "follow_up",
    CONVERTED: "converted",
    CLOSED: "closed",
  } as const,

  Source: {
    WEBSITE: "website",
    WHATSAPP: "whatsapp",
    EMAIL: "email",
    PHONE: "phone",
    EXHIBITION: "exhibition",
    REFERRAL: "referral",
    OTHER: "other",
  } as const,

  Priority: {
    HIGH: "high",
    MEDIUM: "medium",
    LOW: "low",
  } as const,
};
