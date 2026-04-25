import { api } from "@/lib/axios";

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

interface ChartDataPoint {
  month: string;
  tasks: number;
  completed: number;
}

export async function fetchMetrics(): Promise<MetricData> {
  const { data } = await api.get<MetricData>("/metrics");
  return data;
}

export async function fetchActivities(): Promise<ActivityItem[]> {
  const { data } = await api.get<ActivityItem[]>("/activities");
  return data;
}

export async function fetchChartData(): Promise<ChartDataPoint[]> {
  const { data } = await api.get<ChartDataPoint[]>("/chart-data");
  return data;
}
