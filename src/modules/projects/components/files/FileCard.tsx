import { Card, CardContent } from "@/components/ui/card";
import type { ProjectFile } from "@/modules/projects/api/files.api";
import { FileText, Image, File, Pen } from "lucide-react";
import { format } from "date-fns";

const FILE_ICONS: Record<string, typeof FileText> = {
  document: FileText,
  image: Image,
  figma: Pen,
  pdf: FileText,
};

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

interface FileCardProps {
  file: ProjectFile;
}

export function FileCard({ file }: FileCardProps) {
  const Icon = FILE_ICONS[file.type] ?? File;

  return (
    <Card>
      <CardContent className="flex items-center gap-3 p-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
          <Icon className="h-5 w-5 text-muted-foreground" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{file.name}</p>
          <p className="text-xs text-muted-foreground">
            {formatFileSize(file.size)} • {file.uploadedBy} •{" "}
            {format(new Date(file.uploadedAt), "MMM d, yyyy")}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
