/**
 * In-memory mock API server.
 * Simulates network delay and provides CRUD operations for all modules.
 */

import type { InternalAxiosRequestConfig } from "axios";

// ---------- Types ----------

interface Project {
  id: string;
  name: string;
  description: string;
  status: "active" | "completed" | "on-hold" | "archived";
  priority: "low" | "medium" | "high" | "critical";
  progress: number;
  createdAt: string;
  updatedAt: string;
}

interface Task {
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

interface Member {
  id: string;
  projectId: string;
  name: string;
  email: string;
  role: "owner" | "admin" | "member" | "viewer";
  avatar: string;
  joinedAt: string;
}

interface ProjectFile {
  id: string;
  projectId: string;
  name: string;
  type: string;
  size: number;
  uploadedBy: string;
  uploadedAt: string;
}

interface UserProfile {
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

interface MetricData {
  totalProjects: number;
  activeProjects: number;
  totalTasks: number;
  completedTasks: number;
  teamMembers: number;
  completionRate: number;
}

interface ActivityItem {
  id: string;
  type: "project_created" | "task_completed" | "member_joined" | "file_uploaded";
  description: string;
  timestamp: string;
  user: string;
}

// ---------- Seed Data ----------

let projects: Project[] = [
  {
    id: "proj-1",
    name: "Website Redesign",
    description: "Complete overhaul of the company website with modern UI/UX",
    status: "active",
    priority: "high",
    progress: 65,
    createdAt: "2026-03-15T10:00:00Z",
    updatedAt: "2026-04-20T14:30:00Z",
  },
  {
    id: "proj-2",
    name: "Mobile App v2",
    description: "Native mobile app rebuild with React Native",
    status: "active",
    priority: "critical",
    progress: 40,
    createdAt: "2026-02-01T09:00:00Z",
    updatedAt: "2026-04-22T11:00:00Z",
  },
  {
    id: "proj-3",
    name: "API Migration",
    description: "Migrate legacy REST APIs to GraphQL",
    status: "on-hold",
    priority: "medium",
    progress: 20,
    createdAt: "2026-01-10T08:00:00Z",
    updatedAt: "2026-03-15T16:00:00Z",
  },
  {
    id: "proj-4",
    name: "Design System",
    description: "Unified design system and component library",
    status: "completed",
    priority: "high",
    progress: 100,
    createdAt: "2025-11-01T10:00:00Z",
    updatedAt: "2026-02-28T15:00:00Z",
  },
  {
    id: "proj-5",
    name: "Analytics Dashboard",
    description: "Real-time analytics and reporting platform",
    status: "active",
    priority: "medium",
    progress: 55,
    createdAt: "2026-03-01T09:00:00Z",
    updatedAt: "2026-04-24T10:00:00Z",
  },
  {
    id: "proj-6",
    name: "CI/CD Pipeline",
    description: "Automated deployment pipeline with GitHub Actions",
    status: "archived",
    priority: "low",
    progress: 100,
    createdAt: "2025-09-01T10:00:00Z",
    updatedAt: "2025-12-15T12:00:00Z",
  },
];

let tasks: Task[] = [
  {
    id: "task-1",
    projectId: "proj-1",
    title: "Design homepage mockup",
    description: "Create high-fidelity mockup for the new homepage",
    status: "done",
    priority: "high",
    assigneeId: "mem-1",
    dueDate: "2026-04-15T00:00:00Z",
    createdAt: "2026-03-20T10:00:00Z",
  },
  {
    id: "task-2",
    projectId: "proj-1",
    title: "Implement responsive header",
    description: "Build the responsive navigation header component",
    status: "in-progress",
    priority: "high",
    assigneeId: "mem-2",
    dueDate: "2026-04-28T00:00:00Z",
    createdAt: "2026-03-25T10:00:00Z",
  },
  {
    id: "task-3",
    projectId: "proj-1",
    title: "Set up CMS integration",
    description: "Integrate headless CMS for content management",
    status: "todo",
    priority: "medium",
    assigneeId: null,
    dueDate: "2026-05-10T00:00:00Z",
    createdAt: "2026-04-01T10:00:00Z",
  },
  {
    id: "task-4",
    projectId: "proj-1",
    title: "Performance audit",
    description: "Run Lighthouse and optimize Core Web Vitals",
    status: "todo",
    priority: "critical",
    assigneeId: "mem-3",
    dueDate: "2026-05-15T00:00:00Z",
    createdAt: "2026-04-05T10:00:00Z",
  },
  {
    id: "task-5",
    projectId: "proj-1",
    title: "Write E2E tests",
    description: "Playwright tests for critical user flows",
    status: "review",
    priority: "medium",
    assigneeId: "mem-1",
    dueDate: "2026-05-01T00:00:00Z",
    createdAt: "2026-04-10T10:00:00Z",
  },
  {
    id: "task-6",
    projectId: "proj-2",
    title: "Set up navigation",
    description: "Configure React Navigation v7",
    status: "done",
    priority: "high",
    assigneeId: "mem-4",
    dueDate: "2026-03-01T00:00:00Z",
    createdAt: "2026-02-10T10:00:00Z",
  },
  {
    id: "task-7",
    projectId: "proj-2",
    title: "Build authentication flow",
    description: "Social login + biometric auth",
    status: "in-progress",
    priority: "critical",
    assigneeId: "mem-2",
    dueDate: "2026-04-30T00:00:00Z",
    createdAt: "2026-03-01T10:00:00Z",
  },
  {
    id: "task-8",
    projectId: "proj-5",
    title: "Chart component library",
    description: "Build reusable chart components with Recharts",
    status: "in-progress",
    priority: "high",
    assigneeId: "mem-1",
    dueDate: "2026-05-05T00:00:00Z",
    createdAt: "2026-03-15T10:00:00Z",
  },
];

let members: Member[] = [
  {
    id: "mem-1",
    projectId: "proj-1",
    name: "Sarah Chen",
    email: "sarah@nexushub.dev",
    role: "owner",
    avatar: "SC",
    joinedAt: "2026-03-15T10:00:00Z",
  },
  {
    id: "mem-2",
    projectId: "proj-1",
    name: "Alex Rivera",
    email: "alex@nexushub.dev",
    role: "admin",
    avatar: "AR",
    joinedAt: "2026-03-16T10:00:00Z",
  },
  {
    id: "mem-3",
    projectId: "proj-1",
    name: "Jordan Lee",
    email: "jordan@nexushub.dev",
    role: "member",
    avatar: "JL",
    joinedAt: "2026-03-20T10:00:00Z",
  },
  {
    id: "mem-4",
    projectId: "proj-2",
    name: "Taylor Kim",
    email: "taylor@nexushub.dev",
    role: "admin",
    avatar: "TK",
    joinedAt: "2026-02-05T10:00:00Z",
  },
  {
    id: "mem-5",
    projectId: "proj-1",
    name: "Morgan Park",
    email: "morgan@nexushub.dev",
    role: "viewer",
    avatar: "MP",
    joinedAt: "2026-04-01T10:00:00Z",
  },
  {
    id: "mem-6",
    projectId: "proj-5",
    name: "Casey Nguyen",
    email: "casey@nexushub.dev",
    role: "member",
    avatar: "CN",
    joinedAt: "2026-03-05T10:00:00Z",
  },
];

let files: ProjectFile[] = [
  {
    id: "file-1",
    projectId: "proj-1",
    name: "design-system.figma",
    type: "figma",
    size: 4_500_000,
    uploadedBy: "Sarah Chen",
    uploadedAt: "2026-03-20T10:00:00Z",
  },
  {
    id: "file-2",
    projectId: "proj-1",
    name: "brand-guidelines.pdf",
    type: "pdf",
    size: 2_100_000,
    uploadedBy: "Alex Rivera",
    uploadedAt: "2026-03-22T14:00:00Z",
  },
  {
    id: "file-3",
    projectId: "proj-1",
    name: "wireframes-v2.png",
    type: "image",
    size: 850_000,
    uploadedBy: "Jordan Lee",
    uploadedAt: "2026-04-01T11:00:00Z",
  },
  {
    id: "file-4",
    projectId: "proj-2",
    name: "app-architecture.md",
    type: "document",
    size: 15_000,
    uploadedBy: "Taylor Kim",
    uploadedAt: "2026-02-15T09:00:00Z",
  },
  {
    id: "file-5",
    projectId: "proj-1",
    name: "meeting-notes-apr.docx",
    type: "document",
    size: 45_000,
    uploadedBy: "Morgan Park",
    uploadedAt: "2026-04-15T16:00:00Z",
  },
];

const userProfile: UserProfile = {
  id: "user-1",
  name: "Mohamed Fayis",
  email: "fayis@nexushub.dev",
  avatar: "MF",
  role: "Admin",
  notifications: {
    email: true,
    push: true,
    mentions: true,
    updates: false,
  },
};

const activities: ActivityItem[] = [
  {
    id: "act-1",
    type: "task_completed",
    description: "Completed 'Design homepage mockup' in Website Redesign",
    timestamp: "2026-04-25T14:30:00Z",
    user: "Sarah Chen",
  },
  {
    id: "act-2",
    type: "member_joined",
    description: "Morgan Park joined Website Redesign",
    timestamp: "2026-04-25T11:00:00Z",
    user: "Morgan Park",
  },
  {
    id: "act-3",
    type: "file_uploaded",
    description: "Uploaded 'meeting-notes-apr.docx' to Website Redesign",
    timestamp: "2026-04-24T16:00:00Z",
    user: "Morgan Park",
  },
  {
    id: "act-4",
    type: "project_created",
    description: "Created project 'Analytics Dashboard'",
    timestamp: "2026-04-24T09:00:00Z",
    user: "Mohamed Fayis",
  },
  {
    id: "act-5",
    type: "task_completed",
    description: "Completed 'Set up navigation' in Mobile App v2",
    timestamp: "2026-04-23T15:00:00Z",
    user: "Taylor Kim",
  },
];

// ---------- Helpers ----------

function delay(ms = 300): Promise<void> {
  const jitter = Math.random() * 200;
  return new Promise((resolve) => setTimeout(resolve, ms + jitter));
}

function generateId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}`;
}

function jsonResponse(data: unknown, status = 200) {
  return {
    data,
    status,
    statusText: status === 200 ? "OK" : status === 201 ? "Created" : "Error",
    headers: { "content-type": "application/json" },
    config: {} as InternalAxiosRequestConfig,
  };
}

function extractPath(url: string | undefined): string {
  if (!url) return "";
  // Remove base URL prefix
  return url.replace(/^\/api/, "").replace(/^https?:\/\/[^/]+\/api/, "");
}

// ---------- Handler ----------

export async function mockHandler(config: InternalAxiosRequestConfig) {
  const path = extractPath(config.url);
  const method = config.method?.toLowerCase() ?? "get";

  await delay();

  // Dashboard
  if (path === "/metrics" && method === "get") {
    const metrics: MetricData = {
      totalProjects: projects.length,
      activeProjects: projects.filter((p) => p.status === "active").length,
      totalTasks: tasks.length,
      completedTasks: tasks.filter((t) => t.status === "done").length,
      teamMembers: new Set(members.map((m) => m.email)).size,
      completionRate: Math.round(
        (tasks.filter((t) => t.status === "done").length / tasks.length) * 100,
      ),
    };
    return jsonResponse(metrics);
  }

  if (path === "/activities" && method === "get") {
    return jsonResponse(activities);
  }

  // Projects CRUD
  if (path === "/projects" && method === "get") {
    return jsonResponse(projects);
  }

  const projectMatch = /^\/projects\/([^/]+)$/.exec(path);
  if (projectMatch && method === "get") {
    const project = projects.find((p) => p.id === projectMatch[1]);
    if (!project) return jsonResponse({ error: "Not found" }, 404);
    return jsonResponse(project);
  }

  if (path === "/projects" && method === "post") {
    const body =
      typeof config.data === "string"
        ? (JSON.parse(config.data) as Record<string, unknown>)
        : (config.data as Record<string, unknown>);
    const newProject: Project = {
      id: generateId("proj"),
      name: body.name as string,
      description: body.description as string,
      status: "active",
      priority: (body.priority as Project["priority"]) ?? "medium",
      progress: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    projects.push(newProject);
    return jsonResponse(newProject, 201);
  }

  if (projectMatch && method === "put") {
    const idx = projects.findIndex((p) => p.id === projectMatch[1]);
    if (idx === -1) return jsonResponse({ error: "Not found" }, 404);
    const body =
      typeof config.data === "string"
        ? (JSON.parse(config.data) as Partial<Project>)
        : (config.data as Partial<Project>);
    projects[idx] = { ...projects[idx]!, ...body, updatedAt: new Date().toISOString() };
    return jsonResponse(projects[idx]);
  }

  if (projectMatch && method === "delete") {
    projects = projects.filter((p) => p.id !== projectMatch[1]);
    return jsonResponse({ success: true });
  }

  // Tasks
  const tasksMatch = /^\/projects\/([^/]+)\/tasks$/.exec(path);
  if (tasksMatch && method === "get") {
    return jsonResponse(tasks.filter((t) => t.projectId === tasksMatch[1]));
  }

  if (tasksMatch && method === "post") {
    const body =
      typeof config.data === "string"
        ? (JSON.parse(config.data) as Record<string, unknown>)
        : (config.data as Record<string, unknown>);
    const newTask: Task = {
      id: generateId("task"),
      projectId: tasksMatch[1]!,
      title: body.title as string,
      description: body.description as string,
      status: "todo",
      priority: (body.priority as Task["priority"]) ?? "medium",
      assigneeId: (body.assigneeId as string) ?? null,
      dueDate: (body.dueDate as string) ?? null,
      createdAt: new Date().toISOString(),
    };
    tasks.push(newTask);
    return jsonResponse(newTask, 201);
  }

  const taskMatch = /^\/tasks\/([^/]+)$/.exec(path);
  if (taskMatch && method === "put") {
    const idx = tasks.findIndex((t) => t.id === taskMatch[1]);
    if (idx === -1) return jsonResponse({ error: "Not found" }, 404);
    const body =
      typeof config.data === "string"
        ? (JSON.parse(config.data) as Partial<Task>)
        : (config.data as Partial<Task>);
    tasks[idx] = { ...tasks[idx]!, ...body };
    return jsonResponse(tasks[idx]);
  }

  if (taskMatch && method === "delete") {
    tasks = tasks.filter((t) => t.id !== taskMatch[1]);
    return jsonResponse({ success: true });
  }

  // Members
  const membersMatch = /^\/projects\/([^/]+)\/members$/.exec(path);
  if (membersMatch && method === "get") {
    return jsonResponse(members.filter((m) => m.projectId === membersMatch[1]));
  }

  if (membersMatch && method === "post") {
    const body =
      typeof config.data === "string"
        ? (JSON.parse(config.data) as Record<string, unknown>)
        : (config.data as Record<string, unknown>);
    const newMember: Member = {
      id: generateId("mem"),
      projectId: membersMatch[1]!,
      name: body.name as string,
      email: body.email as string,
      role: (body.role as Member["role"]) ?? "member",
      avatar: ((body.name as string) ?? "")
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase(),
      joinedAt: new Date().toISOString(),
    };
    members.push(newMember);
    return jsonResponse(newMember, 201);
  }

  const memberMatch = /^\/members\/([^/]+)$/.exec(path);
  if (memberMatch && method === "delete") {
    members = members.filter((m) => m.id !== memberMatch[1]);
    return jsonResponse({ success: true });
  }

  // Files
  const filesMatch = /^\/projects\/([^/]+)\/files$/.exec(path);
  if (filesMatch && method === "get") {
    return jsonResponse(files.filter((f) => f.projectId === filesMatch[1]));
  }

  if (filesMatch && method === "post") {
    const body =
      typeof config.data === "string"
        ? (JSON.parse(config.data) as Record<string, unknown>)
        : (config.data as Record<string, unknown>);
    const newFile: ProjectFile = {
      id: generateId("file"),
      projectId: filesMatch[1]!,
      name: body.name as string,
      type: body.type as string,
      size: (body.size as number) ?? 0,
      uploadedBy: userProfile.name,
      uploadedAt: new Date().toISOString(),
    };
    files.push(newFile);
    return jsonResponse(newFile, 201);
  }

  const fileMatch = /^\/files\/([^/]+)$/.exec(path);
  if (fileMatch && method === "delete") {
    files = files.filter((f) => f.id !== fileMatch[1]);
    return jsonResponse({ success: true });
  }

  // User Profile / Settings
  if (path === "/profile" && method === "get") {
    return jsonResponse(userProfile);
  }

  if (path === "/profile" && method === "put") {
    const body =
      typeof config.data === "string"
        ? (JSON.parse(config.data) as Partial<UserProfile>)
        : (config.data as Partial<UserProfile>);
    Object.assign(userProfile, body);
    return jsonResponse(userProfile);
  }

  // Chart data for dashboard
  if (path === "/chart-data" && method === "get") {
    const chartData = [
      { month: "Jan", tasks: 12, completed: 8 },
      { month: "Feb", tasks: 18, completed: 14 },
      { month: "Mar", tasks: 24, completed: 19 },
      { month: "Apr", tasks: 30, completed: 22 },
      { month: "May", tasks: 15, completed: 10 },
      { month: "Jun", tasks: 20, completed: 16 },
    ];
    return jsonResponse(chartData);
  }

  return null;
}
