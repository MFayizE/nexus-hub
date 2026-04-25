import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { NotFoundPage } from "@/components/common/NotFoundPage";
import { RouteErrorElement } from "@/components/common/RouteErrorElement";
import { dashboardRoutes } from "@/modules/dashboard/routes";
import { projectRoutes } from "@/modules/projects/routes";
import { settingsRoutes } from "@/modules/settings/routes";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <RouteErrorElement />,
    children: [
      ...dashboardRoutes,
      ...projectRoutes,
      ...settingsRoutes,
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
