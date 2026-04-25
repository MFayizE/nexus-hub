import type { RouteObject } from "react-router-dom";
import { DashboardPage } from "@/modules/dashboard/pages/DashboardPage";

export const dashboardRoutes: RouteObject[] = [
  {
    index: true,
    element: <DashboardPage />,
  },
];
