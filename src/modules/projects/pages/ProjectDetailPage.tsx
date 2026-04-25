"use client";

import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { LoadingState } from "@/components/common/LoadingState";
import { ErrorState } from "@/components/common/ErrorState";
import { EmptyState } from "@/components/common/EmptyState";
import { useProject } from "@/modules/projects/hooks/use-projects";
import { useTasks, useCreateTask } from "@/modules/projects/hooks/use-tasks";
import { useMembers, useInviteMember } from "@/modules/projects/hooks/use-members";
import { useFiles, useUploadFile } from "@/modules/projects/hooks/use-files";
import { ProjectStatusBadge } from "@/modules/projects/components/shared/ProjectStatusBadge";
import { StatsCards } from "@/modules/projects/components/overview/StatsCards";
import { ActivityTimeline } from "@/modules/projects/components/overview/ActivityTimeline";
import { TaskTable } from "@/modules/projects/components/tasks/TaskTable";
import { TaskFilters } from "@/modules/projects/components/tasks/TaskFilters";
import { CreateTaskDialog } from "@/modules/projects/components/tasks/CreateTaskDialog";
import { MemberList } from "@/modules/projects/components/members/MemberList";
import { InviteMemberDialog } from "@/modules/projects/components/members/InviteMemberDialog";
import { FileGrid } from "@/modules/projects/components/files/FileGrid";
import { UploadFileDialog } from "@/modules/projects/components/files/UploadFileDialog";
import { ArrowLeft, Plus, ListChecks, Users, FileText, LayoutDashboard } from "lucide-react";

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const projectId = id ?? "";

  const {
    data: project,
    isLoading: projectLoading,
    isError: projectError,
    refetch: refetchProject,
  } = useProject(projectId);
  const { data: tasks, isLoading: tasksLoading } = useTasks(projectId);
  const { data: members, isLoading: membersLoading } = useMembers(projectId);
  const { data: files, isLoading: filesLoading } = useFiles(projectId);

  const createTask = useCreateTask(projectId);
  const inviteMember = useInviteMember(projectId);
  const uploadFile = useUploadFile(projectId);

  const [taskDialogOpen, setTaskDialogOpen] = useState(false);
  const [memberDialogOpen, setMemberDialogOpen] = useState(false);
  const [fileDialogOpen, setFileDialogOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");

  if (projectLoading) return <LoadingState rows={8} />;
  if (projectError || !project) return <ErrorState onRetry={() => void refetchProject()} />;

  const filteredTasks =
    statusFilter === "all" ? (tasks ?? []) : (tasks ?? []).filter((t) => t.status === statusFilter);

  const overviewStats = [
    {
      title: "Tasks",
      value: tasks?.length ?? 0,
      icon: ListChecks,
      description: `${tasks?.filter((t) => t.status === "done").length ?? 0} completed`,
    },
    { title: "Members", value: members?.length ?? 0, icon: Users },
    { title: "Files", value: files?.length ?? 0, icon: FileText },
    { title: "Progress", value: `${project.progress}%`, icon: LayoutDashboard },
  ];

  const timelineItems = [
    { id: "1", label: `Project "${project.name}" created`, timestamp: project.createdAt },
    { id: "2", label: "Last updated", timestamp: project.updatedAt },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" asChild>
          <Link to="/projects">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight">{project.name}</h1>
            <ProjectStatusBadge status={project.status} />
          </div>
          <p className="text-sm text-muted-foreground">{project.description}</p>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">
            <LayoutDashboard className="mr-1.5 h-4 w-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="tasks">
            <ListChecks className="mr-1.5 h-4 w-4" />
            Tasks ({tasks?.length ?? 0})
          </TabsTrigger>
          <TabsTrigger value="members">
            <Users className="mr-1.5 h-4 w-4" />
            Members ({members?.length ?? 0})
          </TabsTrigger>
          <TabsTrigger value="files">
            <FileText className="mr-1.5 h-4 w-4" />
            Files ({files?.length ?? 0})
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <StatsCards stats={overviewStats} />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div>
              <h3 className="mb-3 text-sm font-medium">Activity</h3>
              <ActivityTimeline items={timelineItems} />
            </div>
          </div>
        </TabsContent>

        {/* Tasks Tab */}
        <TabsContent value="tasks" className="space-y-4">
          <div className="flex items-center justify-between">
            <TaskFilters statusFilter={statusFilter} onStatusChange={setStatusFilter} />
            <Button size="sm" onClick={() => setTaskDialogOpen(true)}>
              <Plus className="mr-1 h-4 w-4" />
              Add Task
            </Button>
          </div>
          {tasksLoading && <LoadingState rows={4} />}
          {!tasksLoading && filteredTasks.length === 0 && (
            <EmptyState
              icon={ListChecks}
              title="No tasks yet"
              description="Create your first task"
              action={
                <Button size="sm" onClick={() => setTaskDialogOpen(true)}>
                  <Plus className="mr-1 h-4 w-4" />
                  Add Task
                </Button>
              }
            />
          )}
          {!tasksLoading && filteredTasks.length > 0 && <TaskTable tasks={filteredTasks} />}
          <CreateTaskDialog
            open={taskDialogOpen}
            onOpenChange={setTaskDialogOpen}
            onSubmit={(data) =>
              createTask.mutate(data, { onSuccess: () => setTaskDialogOpen(false) })
            }
            isPending={createTask.isPending}
          />
        </TabsContent>

        {/* Members Tab */}
        <TabsContent value="members" className="space-y-4">
          <div className="flex justify-end">
            <Button size="sm" onClick={() => setMemberDialogOpen(true)}>
              <Plus className="mr-1 h-4 w-4" />
              Invite Member
            </Button>
          </div>
          {membersLoading && <LoadingState rows={3} />}
          {!membersLoading && (members?.length ?? 0) === 0 && (
            <EmptyState
              icon={Users}
              title="No members"
              description="Invite team members to collaborate"
            />
          )}
          {!membersLoading && members && members.length > 0 && <MemberList members={members} />}
          <InviteMemberDialog
            open={memberDialogOpen}
            onOpenChange={setMemberDialogOpen}
            onSubmit={(data) =>
              inviteMember.mutate(data, { onSuccess: () => setMemberDialogOpen(false) })
            }
            isPending={inviteMember.isPending}
          />
        </TabsContent>

        {/* Files Tab */}
        <TabsContent value="files" className="space-y-4">
          <div className="flex justify-end">
            <Button size="sm" onClick={() => setFileDialogOpen(true)}>
              <Plus className="mr-1 h-4 w-4" />
              Upload File
            </Button>
          </div>
          {filesLoading && <LoadingState rows={3} />}
          {!filesLoading && (files?.length ?? 0) === 0 && (
            <EmptyState
              icon={FileText}
              title="No files"
              description="Upload files to share with the team"
            />
          )}
          {!filesLoading && files && files.length > 0 && <FileGrid files={files} />}
          <UploadFileDialog
            open={fileDialogOpen}
            onOpenChange={setFileDialogOpen}
            onSubmit={(data) =>
              uploadFile.mutate(data, { onSuccess: () => setFileDialogOpen(false) })
            }
            isPending={uploadFile.isPending}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
