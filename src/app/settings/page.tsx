import { AppShell, EmptyStateCard } from "@/components/app-shell/app-shell";
import { getCurrentUser } from "@/lib/supabase";

export default async function SettingsPage() {
  const user = await getCurrentUser();

  return (
    <AppShell
      active="/settings"
      description="Local development account settings backed by your Supabase Auth user."
      title="Settings"
      userEmail={user.email}
    >
      <EmptyStateCard
        description={`Signed in as ${user.email}. Profile rows are created in Supabase through the database trigger in supabase/schema.sql.`}
        title="Account"
      />
    </AppShell>
  );
}
