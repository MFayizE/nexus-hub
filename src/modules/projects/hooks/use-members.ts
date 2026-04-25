import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { fetchMembers, inviteMember, removeMember } from "@/modules/projects/api/members.api";
import type { InviteMemberPayload } from "@/modules/projects/api/members.api";
import { PROJECT_QUERY_KEYS } from "@/modules/projects/constants/query-keys";

export function useMembers(projectId: string) {
  return useQuery({
    queryKey: PROJECT_QUERY_KEYS.members(projectId),
    queryFn: () => fetchMembers(projectId),
    enabled: !!projectId,
  });
}

export function useInviteMember(projectId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: InviteMemberPayload) => inviteMember(projectId, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: PROJECT_QUERY_KEYS.members(projectId) });
      toast.success("Member invited successfully");
    },
    onError: () => {
      toast.error("Failed to invite member");
    },
  });
}

export function useRemoveMember(projectId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (memberId: string) => removeMember(memberId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: PROJECT_QUERY_KEYS.members(projectId) });
      toast.success("Member removed");
    },
    onError: () => {
      toast.error("Failed to remove member");
    },
  });
}
