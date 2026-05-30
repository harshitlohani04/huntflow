import { AppShell } from "@/components/app-shell/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { listJobs } from "@/lib/jobs";
import { getCurrentUser } from "@/lib/supabase";

export default async function CompaniesPage() {
  const [user, jobs] = await Promise.all([getCurrentUser(), listJobs()]);
  const companies = Array.from(
    jobs.reduce((map, job) => {
      const existing = map.get(job.company) ?? {
        active: 0,
        company: job.company,
        jobs: 0,
        latestRole: job.role,
      };

      existing.jobs += 1;
      existing.latestRole = job.role;

      if (!["rejected", "archived"].includes(job.status)) {
        existing.active += 1;
      }

      map.set(job.company, existing);
      return map;
    }, new Map<
      string,
      { active: number; company: string; jobs: number; latestRole: string }
    >()),
  ).map(([, value]) => value);

  return (
    <AppShell
      active="/companies"
      description="Track target companies, role history, research notes, and hiring preferences."
      title="Companies"
      userEmail={user.email}
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {companies.map((company) => (
          <Card className="rounded-lg" key={company.company}>
            <CardHeader>
              <CardTitle>{company.company}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-muted-foreground">
              <p>Total roles: {company.jobs}</p>
              <p>Active roles: {company.active}</p>
              <p>Latest role: {company.latestRole}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      {companies.length === 0 ? (
        <p className="rounded-lg border border-dashed p-6 text-muted-foreground">
          Add applications to build your company research view.
        </p>
      ) : null}
    </AppShell>
  );
}
