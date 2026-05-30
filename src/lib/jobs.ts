import type { Job } from "@/lib/types";
import { getCurrentUser, supabaseFetch } from "@/lib/supabase";

const jobSelect =
  "id,user_id,company,role,status,location,job_url,job_description,resume_text,tailored_resume,match_percentage,suggestions,notes,contact_name,contact_email,deadline,created_at,updated_at";

export async function listJobs() {
  return supabaseFetch<Job[]>(
    `/jobs?select=${jobSelect}&order=updated_at.desc`,
  );
}

export async function getJob(id: string) {
  const rows = await supabaseFetch<Job[]>(
    `/jobs?id=eq.${encodeURIComponent(id)}&select=${jobSelect}&limit=1`,
  );

  return rows[0] ?? null;
}

export async function getDashboardData() {
  const [user, jobs] = await Promise.all([getCurrentUser(), listJobs()]);
  const activeJobs = jobs.filter(
    (job) => !["rejected", "archived"].includes(job.status),
  );
  const followUpsDue = jobs.filter((job) => {
    if (!job.deadline) {
      return false;
    }

    const deadline = new Date(job.deadline);
    const today = new Date();
    const inSevenDays = new Date();
    inSevenDays.setDate(today.getDate() + 7);

    return deadline >= today && deadline <= inSevenDays;
  });

  return {
    activeJobs,
    followUpsDue,
    jobs,
    metrics: [
      { label: "Active applications", value: String(activeJobs.length) },
      {
        label: "Interviews scheduled",
        value: String(jobs.filter((job) => job.status === "interview").length),
      },
      { label: "Follow-ups due", value: String(followUpsDue.length) },
      {
        label: "Offers",
        value: String(jobs.filter((job) => job.status === "offer").length),
      },
    ],
    user,
  };
}

export async function updateJobResume(
  jobId: string,
  matchPercentage: number,
  tailoredResume: string,
  suggestions: string[],
) {
  await supabaseFetch<Job[]>(
    `/jobs?id=eq.${encodeURIComponent(jobId)}`,
    {
      body: JSON.stringify({
        match_percentage: matchPercentage,
        suggestions,
        tailored_resume: tailoredResume,
      }),
      method: "PATCH",
    },
    { prefer: "return=representation" },
  );
}
