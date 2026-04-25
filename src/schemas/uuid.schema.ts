import { z } from "zod";

export const uuidSchema = z.uuid();

export type Uuid = z.infer<typeof uuidSchema>;
