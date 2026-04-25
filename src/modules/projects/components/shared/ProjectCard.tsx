import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ProjectStatusBadge } from "./ProjectStatusBadge";
import type { Project } from "@/modules/projects/api/projects.api";
import { ArrowRight } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link to={`/projects/${project.id}`} className="group block">
      <Card className="transition-colors hover:border-primary/30">
        <CardHeader className="flex flex-row items-start justify-between gap-2 pb-3">
          <div className="space-y-1">
            <CardTitle className="text-base leading-snug group-hover:text-primary transition-colors">
              {project.name}
            </CardTitle>
            <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <ProjectStatusBadge status={project.status} />
            <span className="text-xs text-muted-foreground">{project.progress}%</span>
          </div>
          <Progress value={project.progress} className="h-1.5" />
        </CardContent>
      </Card>
    </Link>
  );
}
