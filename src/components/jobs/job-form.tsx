import { Plus } from "lucide-react";
import { createJobAction } from "@/app/jobs/actions";
import { jobStatuses } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function JobForm() {
  return (
    <Card className="rounded-lg">
      <CardHeader>
        <CardTitle>Add application</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={createJobAction} className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="company">Company</Label>
            <Input id="company" name="company" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <Input id="role" name="role" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <select
              className="h-9 w-full rounded-lg border border-input bg-background px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              defaultValue="saved"
              id="status"
              name="status"
            >
              {jobStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input id="location" name="location" placeholder="Remote, India" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="job_url">Job URL</Label>
            <Input id="job_url" name="job_url" type="url" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="deadline">Next follow-up</Label>
            <Input id="deadline" name="deadline" type="date" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact_name">Contact name</Label>
            <Input id="contact_name" name="contact_name" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact_email">Contact email</Label>
            <Input id="contact_email" name="contact_email" type="email" />
          </div>
          <div className="space-y-2 lg:col-span-2">
            <Label htmlFor="job_description">Job description</Label>
            <Textarea
              className="min-h-28"
              id="job_description"
              name="job_description"
            />
          </div>
          <div className="space-y-2 lg:col-span-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea className="min-h-24" id="notes" name="notes" />
          </div>
          <div className="lg:col-span-2">
            <Button className="h-10" type="submit">
              <Plus className="size-4" />
              Add application
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
