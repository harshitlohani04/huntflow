import { AppShell } from "@/components/app-shell/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { listJobs } from "@/lib/jobs";
import { getCurrentUser } from "@/lib/supabase";

export default async function ContactsPage() {
  const [user, jobs] = await Promise.all([getCurrentUser(), listJobs()]);
  const contacts = jobs.filter((job) => job.contact_name || job.contact_email);

  return (
    <AppShell
      active="/contacts"
      description="Keep recruiters, referrals, hiring managers, and networking notes connected to roles."
      title="Contacts"
      userEmail={user.email}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {contacts.map((job) => (
          <Card className="rounded-lg" key={job.id}>
            <CardHeader>
              <CardTitle>{job.contact_name || "Unnamed contact"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-muted-foreground">
              {job.contact_email ? <p>{job.contact_email}</p> : null}
              <p>
                {job.company} · {job.role}
              </p>
              <p>Status: {job.status}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      {contacts.length === 0 ? (
        <p className="rounded-lg border border-dashed p-6 text-muted-foreground">
          Add contact details to applications to see them here.
        </p>
      ) : null}
    </AppShell>
  );
}
