import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { Task } from "@/modules/projects/api/tasks.api";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

const PRIORITY_COLORS: Record<Task["priority"], string> = {
  low: "bg-muted text-muted-foreground",
  medium: "bg-chart-2/10 text-chart-2",
  high: "bg-warning/10 text-warning",
  critical: "bg-destructive/10 text-destructive",
};

const STATUS_COLORS: Record<Task["status"], string> = {
  todo: "bg-muted text-muted-foreground",
  "in-progress": "bg-chart-1/10 text-chart-1",
  review: "bg-warning/10 text-warning",
  done: "bg-success/10 text-success",
};

interface TaskTableProps {
  tasks: Task[];
}

export function TaskTable({ tasks }: TaskTableProps) {
  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Due Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((task) => (
            <TableRow key={task.id}>
              <TableCell className="font-medium">{task.title}</TableCell>
              <TableCell>
                <Badge variant="outline" className={cn("text-xs", STATUS_COLORS[task.status])}>
                  {task.status.replace("-", " ")}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={cn("text-xs", PRIORITY_COLORS[task.priority])}>
                  {task.priority}
                </Badge>
              </TableCell>
              <TableCell className="text-muted-foreground">
                {task.dueDate ? format(new Date(task.dueDate), "MMM d, yyyy") : "—"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
