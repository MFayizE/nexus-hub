"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useRecentActivity } from "@/modules/dashboard/hooks/use-dashboard";
import { LoadingState } from "@/components/common/LoadingState";
import { ErrorState } from "@/components/common/ErrorState";
import { EmptyState } from "@/components/common/EmptyState";
import { FolderPlus, CheckCircle2, UserPlus, Upload, Activity } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const ACTIVITY_ICONS = {
  project_created: FolderPlus,
  task_completed: CheckCircle2,
  member_joined: UserPlus,
  file_uploaded: Upload,
} as const;

export function ActivityFeed() {
  const { data: activities, isLoading, isError, refetch } = useRecentActivity();

  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Activity className="h-4 w-4" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading && <LoadingState rows={4} />}
        {isError && <ErrorState onRetry={() => void refetch()} />}
        {activities?.length === 0 && <EmptyState title="No recent activity" />}
        {activities && activities.length > 0 && (
          <ScrollArea className="h-[300px] pr-3">
            <div className="space-y-4">
              {activities.map((activity) => {
                const Icon = ACTIVITY_ICONS[activity.type];
                return (
                  <div key={activity.id} className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted">
                      <Icon className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1 space-y-0.5">
                      <p className="text-sm leading-snug">{activity.description}</p>
                      <p className="text-xs text-muted-foreground">
                        {activity.user} •{" "}
                        {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}
