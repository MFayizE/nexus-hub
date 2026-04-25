import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { Member } from "@/modules/projects/api/members.api";

const ROLE_COLORS: Record<Member["role"], string> = {
  owner: "bg-chart-1/10 text-chart-1",
  admin: "bg-chart-2/10 text-chart-2",
  member: "bg-muted text-muted-foreground",
  viewer: "bg-muted text-muted-foreground",
};

interface MemberCardProps {
  member: Member;
}

export function MemberCard({ member }: MemberCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-lg border p-3">
      <Avatar className="h-9 w-9">
        <AvatarFallback className="bg-primary text-primary-foreground text-xs">
          {member.avatar}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{member.name}</p>
        <p className="text-xs text-muted-foreground truncate">{member.email}</p>
      </div>
      <Badge variant="outline" className={`text-xs ${ROLE_COLORS[member.role]}`}>
        {member.role}
      </Badge>
    </div>
  );
}
