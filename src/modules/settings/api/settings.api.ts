import { api } from "@/lib/axios";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  notifications: {
    email: boolean;
    push: boolean;
    mentions: boolean;
    updates: boolean;
  };
}

export async function fetchProfile(): Promise<UserProfile> {
  const { data } = await api.get<UserProfile>("/profile");
  return data;
}

export async function updateProfile(payload: Partial<UserProfile>): Promise<UserProfile> {
  const { data } = await api.put<UserProfile>("/profile", payload);
  return data;
}
