import type { RouteObject } from "react-router-dom";
import { SettingsPage } from "@/modules/settings/pages/SettingsPage";

export const settingsRoutes: RouteObject[] = [{ path: "settings", element: <SettingsPage /> }];
