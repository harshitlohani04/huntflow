"use client";

import { Loader2, WandSparkles } from "lucide-react";
import { useActionState } from "react";
import {
  analyzeResumeAction,
  saveTailoredResumeAction,
} from "@/app/resume-analyzer/actions";
import type { Job, ResumeAnalyzerState } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const initialState: ResumeAnalyzerState = {
  analysis: null,
  message: "",
};

export function ResumeAnalyzerClient({ jobs }: { jobs: Job[] }) {
  const [state, formAction, pending] = useActionState(
    analyzeResumeAction,
    initialState,
  );

  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <Card className="rounded-lg">
        <CardHeader>
          <CardTitle>Analyze resume against a role</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="job_id">Attach to tracked job</Label>
              <select
                className="h-9 w-full rounded-lg border border-input bg-background px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                id="job_id"
                name="job_id"
              >
                <option value="">No tracked job</option>
                {jobs.map((job) => (
                  <option key={job.id} value={job.id}>
                    {job.company} · {job.role}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Target role</Label>
              <Input id="role" name="role" placeholder="Frontend Engineer" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="job_url">Job link</Label>
              <Input id="job_url" name="job_url" type="url" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="job_description">Job description fallback</Label>
              <Textarea
                className="min-h-36"
                id="job_description"
                name="job_description"
                placeholder="Paste the job description here if the link cannot be read."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="resume_text">Resume text</Label>
              <Textarea
                className="min-h-56"
                id="resume_text"
                name="resume_text"
                placeholder="Paste your current resume text here."
                required
              />
            </div>
            <Button className="h-10" disabled={pending} type="submit">
              {pending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <WandSparkles className="size-4" />
              )}
              Analyze resume
            </Button>
          </form>
          {state.message ? (
            <p className="mt-4 rounded-lg border bg-muted p-3 text-muted-foreground">
              {state.message}
            </p>
          ) : null}
        </CardContent>
      </Card>

      <Card className="rounded-lg">
        <CardHeader>
          <CardTitle className="flex items-center justify-between gap-3">
            Editable tailored resume
            {state.analysis ? (
              <Badge className="rounded-lg bg-primary/10 text-primary">
                {state.analysis.match_percentage}% match
              </Badge>
            ) : null}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {state.analysis ? (
            <form action={saveTailoredResumeAction} className="space-y-4">
              <input
                name="job_id"
                type="hidden"
                value={state.analysis.job_id ?? ""}
              />
              <input
                name="match_percentage"
                type="hidden"
                value={state.analysis.match_percentage}
              />
              <div className="grid gap-3 md:grid-cols-2">
                <KeywordPanel
                  label="Matched"
                  words={state.analysis.matched_keywords}
                />
                <KeywordPanel
                  label="Missing"
                  words={state.analysis.missing_keywords}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tailored_resume">Final resume draft</Label>
                <Textarea
                  className="min-h-[420px] font-mono text-sm"
                  defaultValue={state.analysis.tailored_resume}
                  id="tailored_resume"
                  name="tailored_resume"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="suggestions">Change suggestions</Label>
                <Textarea
                  className="min-h-36"
                  defaultValue={state.analysis.suggestions.join("\n")}
                  id="suggestions"
                  name="suggestions"
                />
              </div>
              <Button type="submit" variant="outline">
                Save final draft to selected job
              </Button>
            </form>
          ) : (
            <p className="rounded-lg border border-dashed p-6 text-muted-foreground">
              Run an analysis to get match percentage, missing keywords,
              suggested changes, and an editable resume draft.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function KeywordPanel({ label, words }: { label: string; words: string[] }) {
  return (
    <div className="rounded-lg border p-3">
      <h3 className="font-heading font-semibold">{label} keywords</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {words.slice(0, 12).map((word) => (
          <Badge key={word} variant="outline">
            {word}
          </Badge>
        ))}
      </div>
    </div>
  );
}
