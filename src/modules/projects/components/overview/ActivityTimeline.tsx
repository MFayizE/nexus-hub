import { formatDistanceToNow } from "date-fns";

interface ActivityTimelineProps {
  items: {
    id: string;
    label: string;
    timestamp: string;
  }[];
}

export function ActivityTimeline({ items }: ActivityTimelineProps) {
  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div key={item.id} className="flex gap-3">
          <div className="relative flex flex-col items-center">
            <div className="h-2 w-2 rounded-full bg-primary" />
            {index < items.length - 1 && <div className="w-px flex-1 bg-border" />}
          </div>
          <div className="pb-4">
            <p className="text-sm">{item.label}</p>
            <p className="text-xs text-muted-foreground">
              {formatDistanceToNow(new Date(item.timestamp), { addSuffix: true })}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
