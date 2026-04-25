import { api } from "@/lib/axios";

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: "todo" | "in-progress" | "review" | "done";
  priority: "low" | "medium" | "high" | "critical";
  assigneeId: string | null;
  dueDate: string | null;
  createdAt: string;
}

export interface CreateTaskPayload {
  title: string;
  description: string;
  priority: Task["priority"];
  assigneeId?: string;
  dueDate?: string;
}

export async function fetchTasks(projectId: string): Promise<Task[]> {
  const { data } = await api.get<Task[]>(`/projects/${projectId}/tasks`);
  return data;
}

export async function createTask(projectId: string, payload: CreateTaskPayload): Promise<Task> {
  const { data } = await api.post<Task>(`/projects/${projectId}/tasks`, payload);
  return data;
}

export async function updateTask(taskId: string, payload: Partial<Task>): Promise<Task> {
  const { data } = await api.put<Task>(`/tasks/${taskId}`, payload);
  return data;
}

export async function deleteTask(taskId: string): Promise<void> {
  await api.delete(`/tasks/${taskId}`);
}
