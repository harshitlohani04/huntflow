import { AppShell } from "@/components/app-shell/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { listJobs } from "@/lib/jobs";
import { getCurrentUser } from "@/lib/supabase";

export default async function InterviewsPage() {
  const [user, jobs] = await Promise.all([getCurrentUser(), listJobs()]);
  const interviews = jobs.filter((job) => job.status === "interview");

  return (
    <AppShell
      active="/interviews"
      description="Plan upcoming calls, onsite loops, take-home tasks, and post-interview follow-ups."
      title="Interviews"
      userEmail={user.email}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {interviews.map((job) => (
          <Card className="rounded-lg" key={job.id}>
            <CardHeader>
              <CardTitle>{job.role}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-muted-foreground">
              <p>{job.company}</p>
              {job.deadline ? <p>Next date: {job.deadline}</p> : null}
              {job.notes ? <p>{job.notes}</p> : null}
            </CardContent>
          </Card>
        ))}
      </div>
      {interviews.length === 0 ? (
        <p className="rounded-lg border border-dashed p-6 text-muted-foreground">
          Move an application to interview to see it here.
        </p>
      ) : null}
    </AppShell>
  );
}
