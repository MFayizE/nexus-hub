import { api } from "@/lib/axios";

export interface ProjectFile {
  id: string;
  projectId: string;
  name: string;
  type: string;
  size: number;
  uploadedBy: string;
  uploadedAt: string;
}

export interface UploadFilePayload {
  name: string;
  type: string;
  size: number;
}

export async function fetchFiles(projectId: string): Promise<ProjectFile[]> {
  const { data } = await api.get<ProjectFile[]>(`/projects/${projectId}/files`);
  return data;
}

export async function uploadFile(
  projectId: string,
  payload: UploadFilePayload,
): Promise<ProjectFile> {
  const { data } = await api.post<ProjectFile>(`/projects/${projectId}/files`, payload);
  return data;
}

export async function deleteFile(fileId: string): Promise<void> {
  await api.delete(`/files/${fileId}`);
}
