import { Trash2 } from "lucide-react";
import { deleteJobAction, updateJobStatusAction } from "@/app/jobs/actions";
import type { Job } from "@/lib/types";
import { jobStatuses } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stageLabels = {
  applied: "Applied",
  archived: "Archived",
  interview: "Interview",
  offer: "Offer",
  rejected: "Rejected",
  saved: "Saved",
};

export function JobsBoard({ jobs }: { jobs: Job[] }) {
  return (
    <div className="grid gap-4 xl:grid-cols-3">
      {jobStatuses.map((status) => {
        const stageJobs = jobs.filter((job) => job.status === status);

        return (
          <Card className="rounded-lg" key={status}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {stageLabels[status]}
                <Badge variant="outline">{stageJobs.length}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {stageJobs.length ? (
                stageJobs.map((job) => <JobCard job={job} key={job.id} />)
              ) : (
                <p className="rounded-lg border border-dashed p-4 text-muted-foreground">
                  No jobs in this stage yet.
                </p>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

function JobCard({ job }: { job: Job }) {
  return (
    <div className="rounded-lg border bg-background p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-heading font-semibold">{job.role}</h3>
          <p className="text-muted-foreground">{job.company}</p>
        </div>
        {job.match_percentage === null ? null : (
          <Badge className="rounded-lg bg-primary/10 text-primary">
            {job.match_percentage}% match
          </Badge>
        )}
      </div>
      <div className="mt-3 grid gap-2 text-sm text-muted-foreground">
        {job.location ? <p>{job.location}</p> : null}
        {job.deadline ? <p>Follow-up: {job.deadline}</p> : null}
        {job.contact_name ? <p>Contact: {job.contact_name}</p> : null}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <form action={updateJobStatusAction}>
          <input name="id" type="hidden" value={job.id} />
          <select
            className="h-8 rounded-lg border border-input bg-background px-2 text-sm"
            defaultValue={job.status}
            name="status"
          >
            {jobStatuses.map((status) => (
              <option key={status} value={status}>
                {stageLabels[status]}
              </option>
            ))}
          </select>
          <Button className="ml-2" size="sm" type="submit" variant="outline">
            Save
          </Button>
        </form>
        <form action={deleteJobAction}>
          <input name="id" type="hidden" value={job.id} />
          <Button size="icon-sm" type="submit" variant="destructive">
            <Trash2 className="size-4" />
          </Button>
        </form>
      </div>
      {job.notes ? (
        <p className="mt-3 text-sm text-muted-foreground">{job.notes}</p>
      ) : null}
    </div>
  );
}
