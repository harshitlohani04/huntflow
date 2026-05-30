import { AppShell } from "@/components/app-shell/app-shell";
import { ResumeAnalyzerClient } from "@/components/resume/resume-analyzer-client";
import { listJobs } from "@/lib/jobs";
import { getCurrentUser } from "@/lib/supabase";

export default async function ResumeAnalyzerPage() {
  const [user, jobs] = await Promise.all([getCurrentUser(), listJobs()]);

  return (
    <AppShell
      active="/resume-analyzer"
      description="Paste a resume and job link to extract the role description, calculate match percentage, suggest changes, and edit the tailored resume draft."
      title="Resume Analyzer"
      userEmail={user.email}
    >
      <ResumeAnalyzerClient jobs={jobs} />
    </AppShell>
  );
}
