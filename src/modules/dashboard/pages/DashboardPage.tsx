"use client";

import { PageHeader } from "@/components/common/PageHeader";
import { StatsCard } from "@/modules/dashboard/components/StatsCard";
import { ActivityFeed } from "@/modules/dashboard/components/ActivityFeed";
import { OverviewChart } from "@/modules/dashboard/components/OverviewChart";
import { useMetrics } from "@/modules/dashboard/hooks/use-dashboard";
import { LoadingState } from "@/components/common/LoadingState";
import { ErrorState } from "@/components/common/ErrorState";
import { FolderKanban, CheckCircle2, Users, TrendingUp } from "lucide-react";

export function DashboardPage() {
  const { data: metrics, isLoading, isError, refetch } = useMetrics();

  if (isLoading) return <LoadingState rows={6} />;
  if (isError) return <ErrorState onRetry={() => void refetch()} />;

  return (
    <div className="space-y-6">
      <PageHeader title="Dashboard" description="Overview of your projects and team activity" />

      {metrics && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Total Projects"
            value={metrics.totalProjects}
            description={`${metrics.activeProjects} active`}
            icon={FolderKanban}
          />
          <StatsCard
            title="Total Tasks"
            value={metrics.totalTasks}
            description={`${metrics.completedTasks} completed`}
            icon={CheckCircle2}
          />
          <StatsCard
            title="Team Members"
            value={metrics.teamMembers}
            description="Across all projects"
            icon={Users}
          />
          <StatsCard
            title="Completion Rate"
            value={`${metrics.completionRate}%`}
            description="Tasks completed"
            icon={TrendingUp}
          />
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <OverviewChart />
        <ActivityFeed />
      </div>
    </div>
  );
}
