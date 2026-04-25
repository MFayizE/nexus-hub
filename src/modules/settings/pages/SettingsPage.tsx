import { PageHeader } from "@/components/common/PageHeader";
import { ProfileForm } from "@/modules/settings/components/ProfileForm";
import { NotificationToggle } from "@/modules/settings/components/NotificationToggle";

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Manage your account and notification preferences" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ProfileForm />
        <NotificationToggle />
      </div>
    </div>
  );
}
