"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useChartData } from "@/modules/dashboard/hooks/use-dashboard";
import { LoadingState } from "@/components/common/LoadingState";
import { ErrorState } from "@/components/common/ErrorState";
import { BarChart3 } from "lucide-react";

export function OverviewChart() {
  const { data: chartData, isLoading, isError, refetch } = useChartData();

  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <BarChart3 className="h-4 w-4" />
          Task Overview
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading && <LoadingState rows={4} />}
        {isError && <ErrorState onRetry={() => void refetch()} />}
        {chartData && (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis
                dataKey="month"
                className="text-xs fill-muted-foreground"
                tickLine={false}
                axisLine={false}
              />
              <YAxis className="text-xs fill-muted-foreground" tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--popover)",
                  borderColor: "var(--border)",
                  borderRadius: "var(--radius)",
                  color: "var(--popover-foreground)",
                }}
              />
              <Legend />
              <Bar dataKey="tasks" name="Total Tasks" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
              <Bar
                dataKey="completed"
                name="Completed"
                fill="var(--chart-2)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}
