export const PROJECT_QUERY_KEYS = {
  all: ["projects"] as const,
  detail: (id: string) => ["projects", id] as const,
  tasks: (projectId: string) => ["projects", projectId, "tasks"] as const,
  members: (projectId: string) => ["projects", projectId, "members"] as const,
  files: (projectId: string) => ["projects", projectId, "files"] as const,
} as const;
