import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { fetchTasks, createTask, updateTask, deleteTask } from "@/modules/projects/api/tasks.api";
import type { CreateTaskPayload, Task } from "@/modules/projects/api/tasks.api";
import { PROJECT_QUERY_KEYS } from "@/modules/projects/constants/query-keys";

export function useTasks(projectId: string) {
  return useQuery({
    queryKey: PROJECT_QUERY_KEYS.tasks(projectId),
    queryFn: () => fetchTasks(projectId),
    enabled: !!projectId,
  });
}

export function useCreateTask(projectId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateTaskPayload) => createTask(projectId, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: PROJECT_QUERY_KEYS.tasks(projectId) });
      toast.success("Task created successfully");
    },
    onError: () => {
      toast.error("Failed to create task");
    },
  });
}

export function useUpdateTask(projectId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...payload }: Partial<Task> & { id: string }) => updateTask(id, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: PROJECT_QUERY_KEYS.tasks(projectId) });
      toast.success("Task updated");
    },
    onError: () => {
      toast.error("Failed to update task");
    },
  });
}

export function useDeleteTask(projectId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (taskId: string) => deleteTask(taskId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: PROJECT_QUERY_KEYS.tasks(projectId) });
      toast.success("Task deleted");
    },
    onError: () => {
      toast.error("Failed to delete task");
    },
  });
}
