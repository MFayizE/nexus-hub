import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { fetchProfile, updateProfile } from "@/modules/settings/api/settings.api";
import type { UserProfile } from "@/modules/settings/api/settings.api";
import { SETTINGS_QUERY_KEYS } from "@/modules/settings/constants/query-keys";

export function useProfile() {
  return useQuery({
    queryKey: SETTINGS_QUERY_KEYS.profile,
    queryFn: fetchProfile,
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: Partial<UserProfile>) => updateProfile(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: SETTINGS_QUERY_KEYS.profile });
      toast.success("Profile updated successfully");
    },
    onError: () => {
      toast.error("Failed to update profile");
    },
  });
}
