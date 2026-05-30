import { AppShell } from "@/components/app-shell/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getDashboardData } from "@/lib/jobs";

export default async function DashboardPage() {
  const { activeJobs, followUpsDue, jobs, metrics, user } =
    await getDashboardData();

  return (
    <AppShell
      active="/dashboard"
      description="Your Supabase-backed overview for applications, interview stages, follow-ups, and resume match scores."
      title="Dashboard"
      userEmail={user.email}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <Card className="rounded-lg" key={metric.label}>
            <CardHeader>
              <CardTitle className="text-base text-muted-foreground">
                {metric.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-semibold">{metric.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card className="rounded-lg">
          <CardHeader>
            <CardTitle>Priority pipeline</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {activeJobs.slice(0, 5).map((job) => (
              <div className="rounded-lg border p-3" key={job.id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-heading font-semibold">{job.role}</h3>
                    <p className="text-muted-foreground">{job.company}</p>
                  </div>
                  <Badge variant="outline">{job.status}</Badge>
                </div>
              </div>
            ))}
            {activeJobs.length === 0 ? (
              <p className="text-muted-foreground">
                Add applications to see your active search here.
              </p>
            ) : null}
          </CardContent>
        </Card>
        <Card className="rounded-lg">
          <CardHeader>
            <CardTitle>Upcoming follow-ups</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {followUpsDue.map((job) => (
              <div className="rounded-lg border p-3" key={job.id}>
                <h3 className="font-heading font-semibold">{job.role}</h3>
                <p className="text-muted-foreground">
                  {job.company} · {job.deadline}
                </p>
              </div>
            ))}
            {followUpsDue.length === 0 ? (
              <p className="text-muted-foreground">
                No follow-ups due in the next seven days.
              </p>
            ) : null}
            <p className="text-sm text-muted-foreground">
              Total tracked roles: {jobs.length}
            </p>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
