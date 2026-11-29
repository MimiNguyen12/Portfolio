export type PortfolioSection = "architecture" | "personal" | "social";
export type PortfolioEntryType =
  | "project"
  | "post"
  | "update"
  | "photo"
  | "concept"
  | "sketch"
  | "model"
  | "progress";
export type ChatSenderRole = "visitor" | "admin";

export type PortfolioEntry = {
  id: string;
  section: PortfolioSection;
  entry_type: PortfolioEntryType;
  title: string;
  summary: string;
  body: string;
  image_url: string | null;
  image_credit: string | null;
  image_source_url: string | null;
  display_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type GuestbookNote = {
  id: string;
  display_name: string;
  message: string;
  is_visible: boolean;
  admin_reply: string | null;
  replied_at: string | null;
  created_at: string;
};

export type ChatMessage = {
  id: string;
  conversation_user_id: string;
  sender_id: string;
  sender_role: ChatSenderRole;
  display_name: string;
  message: string;
  created_at: string;
};
