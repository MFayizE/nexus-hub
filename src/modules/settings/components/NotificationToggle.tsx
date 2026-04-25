"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useProfile, useUpdateProfile } from "@/modules/settings/hooks/use-settings";
import { LoadingState } from "@/components/common/LoadingState";

const NOTIFICATION_OPTIONS = [
  { key: "email" as const, label: "Email notifications", description: "Receive updates via email" },
  { key: "push" as const, label: "Push notifications", description: "Browser push notifications" },
  {
    key: "mentions" as const,
    label: "Mentions",
    description: "Get notified when someone mentions you",
  },
  {
    key: "updates" as const,
    label: "Project updates",
    description: "Activity updates for your projects",
  },
];

export function NotificationToggle() {
  const { data: profile, isLoading } = useProfile();
  const updateProfile = useUpdateProfile();

  function handleToggle(key: keyof NonNullable<typeof profile>["notifications"], checked: boolean) {
    if (!profile) return;
    updateProfile.mutate({
      notifications: { ...profile.notifications, [key]: checked },
    });
  }

  if (isLoading) return <LoadingState rows={4} />;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Notifications</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {NOTIFICATION_OPTIONS.map((option) => (
          <div key={option.key} className="flex items-center justify-between gap-4">
            <div className="space-y-0.5">
              <Label htmlFor={`notif-${option.key}`}>{option.label}</Label>
              <p className="text-xs text-muted-foreground">{option.description}</p>
            </div>
            <Switch
              id={`notif-${option.key}`}
              checked={profile?.notifications[option.key] ?? false}
              onCheckedChange={(checked) => handleToggle(option.key, checked)}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
