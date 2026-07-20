import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supportService } from "../services/support.service";
import { SupportConversationListParams } from "../types";
import { showApiErrorToast } from "@/shared/errors/api-error";

export const SUPPORT_KEYS = {
  all: ["support-conversations"] as const,
  lists: () => [...SUPPORT_KEYS.all, "list"] as const,
  list: (params: SupportConversationListParams) => [...SUPPORT_KEYS.lists(), params] as const,
  details: () => [...SUPPORT_KEYS.all, "detail"] as const,
  detail: (id: number) => [...SUPPORT_KEYS.details(), id] as const,
};

// Kept moderate on purpose: this is a polling fallback, not a websocket.
// The inbox list refreshes every 25s, an open thread every 8s.
const LIST_POLL_INTERVAL_MS = 25_000;
const THREAD_POLL_INTERVAL_MS = 8_000;

export const useSupportConversations = (params: SupportConversationListParams = {}) => {
  return useQuery({
    queryKey: SUPPORT_KEYS.list(params),
    queryFn: () => supportService.listConversations(params),
    refetchInterval: LIST_POLL_INTERVAL_MS,
    refetchOnWindowFocus: true,
  });
};

export const useSupportConversation = (id: number | null) => {
  return useQuery({
    queryKey: SUPPORT_KEYS.detail(id ?? -1),
    queryFn: () => supportService.getConversation(id as number),
    enabled: id !== null,
    refetchInterval: id !== null ? THREAD_POLL_INTERVAL_MS : false,
    refetchOnWindowFocus: true,
  });
};

export const useReplyToSupportConversation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, body }: { id: number; body: string }) =>
      supportService.replyToConversation(id, body),
    onSuccess: (data) => {
      queryClient.setQueryData(SUPPORT_KEYS.detail(data.id), data);
      queryClient.invalidateQueries({ queryKey: SUPPORT_KEYS.lists() });
    },
    onError: (error) => {
      showApiErrorToast(error);
    },
  });
};
