export type SupportConversationStatus = "open" | "closed";
export type SupportMessageSender = "user" | "team" | "system";
export type SupportMessageSource = "text" | "voice" | "system";

export interface SupportMessage {
  id: number;
  conversation_id: number;
  author_user_id: number | null;
  sender_type: SupportMessageSender;
  source: SupportMessageSource;
  body: string;
  created_at: string;
}

export interface SupportConversationDetail {
  id: number;
  user_id: number;
  status: SupportConversationStatus;
  created_at: string;
  updated_at: string;
  last_user_message_at: string | null;
  last_team_message_at: string | null;
  has_unread: boolean;
  messages: SupportMessage[];
}

export interface SupportConversationSummary {
  id: number;
  user_id: number;
  user_email: string;
  user_name: string;
  status: SupportConversationStatus;
  message_count: number;
  last_message_preview: string | null;
  updated_at: string;
  last_user_message_at: string | null;
  last_team_message_at: string | null;
}

export interface SupportConversationListResponse {
  items: SupportConversationSummary[];
  total: number;
  skip: number;
  limit: number;
}

export interface SupportConversationListParams {
  skip?: number;
  limit?: number;
}
