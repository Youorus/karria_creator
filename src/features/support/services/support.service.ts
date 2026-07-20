import apiClient from "@/shared/services/api-client";
import {
  SupportConversationDetail,
  SupportConversationListParams,
  SupportConversationListResponse,
} from "../types";

export const supportService = {
  listConversations: async (
    params?: SupportConversationListParams
  ): Promise<SupportConversationListResponse> => {
    const response = await apiClient.get("/support/admin/conversations", { params });
    return response.data;
  },

  getConversation: async (id: number): Promise<SupportConversationDetail> => {
    const response = await apiClient.get(`/support/admin/conversations/${id}`);
    return response.data;
  },

  replyToConversation: async (
    id: number,
    body: string
  ): Promise<SupportConversationDetail> => {
    const response = await apiClient.post(`/support/admin/conversations/${id}/reply`, {
      body,
    });
    return response.data;
  },
};
