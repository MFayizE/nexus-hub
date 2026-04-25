import { z } from "zod";

export const inviteMemberSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.email("Please enter a valid email address"),
  role: z.enum(["admin", "member", "viewer"]),
});

export type InviteMemberFormData = z.infer<typeof inviteMemberSchema>;
