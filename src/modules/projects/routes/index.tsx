import type { RouteObject } from "react-router-dom";
import { ProjectsListPage } from "@/modules/projects/pages/ProjectsListPage";
import { ProjectDetailPage } from "@/modules/projects/pages/ProjectDetailPage";

export const projectRoutes: RouteObject[] = [
  { path: "projects", element: <ProjectsListPage /> },
  { path: "projects/:id", element: <ProjectDetailPage /> },
];
