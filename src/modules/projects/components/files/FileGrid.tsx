import { FileCard } from "./FileCard";
import type { ProjectFile } from "@/modules/projects/api/files.api";

interface FileGridProps {
  files: ProjectFile[];
}

export function FileGrid({ files }: FileGridProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {files.map((file) => (
        <FileCard key={file.id} file={file} />
      ))}
    </div>
  );
}
