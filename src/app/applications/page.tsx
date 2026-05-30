import { AppShell } from "@/components/app-shell/app-shell";
import { JobForm } from "@/components/jobs/job-form";
import { JobsBoard } from "@/components/jobs/jobs-board";
import { getCurrentUser } from "@/lib/supabase";
import { listJobs } from "@/lib/jobs";

export default async function ApplicationsPage() {
  const [user, jobs] = await Promise.all([getCurrentUser(), listJobs()]);

  return (
    <AppShell
      active="/applications"
      description="Create applications, update their status, save contacts, and keep notes tied to your Supabase user."
      title="Applications"
      userEmail={user.email}
    >
      <div className="space-y-6">
        <JobForm />
        <JobsBoard jobs={jobs} />
      </div>
    </AppShell>
  );
}
