import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { fetchFiles, uploadFile, deleteFile } from "@/modules/projects/api/files.api";
import type { UploadFilePayload } from "@/modules/projects/api/files.api";
import { PROJECT_QUERY_KEYS } from "@/modules/projects/constants/query-keys";

export function useFiles(projectId: string) {
  return useQuery({
    queryKey: PROJECT_QUERY_KEYS.files(projectId),
    queryFn: () => fetchFiles(projectId),
    enabled: !!projectId,
  });
}

export function useUploadFile(projectId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UploadFilePayload) => uploadFile(projectId, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: PROJECT_QUERY_KEYS.files(projectId) });
      toast.success("File uploaded successfully");
    },
    onError: () => {
      toast.error("Failed to upload file");
    },
  });
}

export function useDeleteFile(projectId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (fileId: string) => deleteFile(fileId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: PROJECT_QUERY_KEYS.files(projectId) });
      toast.success("File deleted");
    },
    onError: () => {
      toast.error("Failed to delete file");
    },
  });
}
