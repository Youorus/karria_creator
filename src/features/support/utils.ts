import { SupportConversationSummary } from "./types";

/**
 * A conversation is "awaiting reply" when the last message came from the
 * user and the team hasn't answered since. Drives the pending badges in
 * the sidebar and conversation list.
 */
export function isAwaitingReply(conversation: SupportConversationSummary): boolean {
  if (conversation.status === "closed") return false;
  if (!conversation.last_user_message_at) return false;
  if (!conversation.last_team_message_at) return true;
  return new Date(conversation.last_user_message_at) > new Date(conversation.last_team_message_at);
}
