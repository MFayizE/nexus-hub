import { api } from "@/lib/axios";

export interface Member {
  id: string;
  projectId: string;
  name: string;
  email: string;
  role: "owner" | "admin" | "member" | "viewer";
  avatar: string;
  joinedAt: string;
}

export interface InviteMemberPayload {
  name: string;
  email: string;
  role: Member["role"];
}

export async function fetchMembers(projectId: string): Promise<Member[]> {
  const { data } = await api.get<Member[]>(`/projects/${projectId}/members`);
  return data;
}

export async function inviteMember(
  projectId: string,
  payload: InviteMemberPayload,
): Promise<Member> {
  const { data } = await api.post<Member>(`/projects/${projectId}/members`, payload);
  return data;
}

export async function removeMember(memberId: string): Promise<void> {
  await api.delete(`/members/${memberId}`);
}
