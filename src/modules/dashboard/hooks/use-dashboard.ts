import { useQuery } from "@tanstack/react-query";
import {
  fetchMetrics,
  fetchActivities,
  fetchChartData,
} from "@/modules/dashboard/api/dashboard.api";
import { DASHBOARD_QUERY_KEYS } from "@/modules/dashboard/constants/query-keys";

export function useMetrics() {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.metrics,
    queryFn: fetchMetrics,
  });
}

export function useRecentActivity() {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.activities,
    queryFn: fetchActivities,
  });
}

export function useChartData() {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.chartData,
    queryFn: fetchChartData,
  });
}
