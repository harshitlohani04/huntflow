"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser, supabaseFetch } from "@/lib/supabase";
import type { Job, JobStatus } from "@/lib/types";

function nullableString(formData: FormData, key: string) {
  const value = String(formData.get(key) || "").trim();
  return value.length ? value : null;
}

function revalidateJobViews() {
  revalidatePath("/dashboard");
  revalidatePath("/applications");
  revalidatePath("/companies");
  revalidatePath("/contacts");
  revalidatePath("/interviews");
}

export async function createJobAction(formData: FormData) {
  const user = await getCurrentUser();
  const payload = {
    company: String(formData.get("company") || "").trim(),
    contact_email: nullableString(formData, "contact_email"),
    contact_name: nullableString(formData, "contact_name"),
    deadline: nullableString(formData, "deadline"),
    job_description: nullableString(formData, "job_description"),
    job_url: nullableString(formData, "job_url"),
    location: nullableString(formData, "location"),
    notes: nullableString(formData, "notes"),
    role: String(formData.get("role") || "").trim(),
    status: String(formData.get("status") || "saved") as JobStatus,
    user_id: user.id,
  };

  if (!payload.company || !payload.role) {
    throw new Error("Company and role are required.");
  }

  await supabaseFetch<Job[]>(
    "/jobs",
    {
      body: JSON.stringify(payload),
      method: "POST",
    },
    { prefer: "return=representation" },
  );

  revalidateJobViews();
}

export async function updateJobStatusAction(formData: FormData) {
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "saved") as JobStatus;

  await supabaseFetch<Job[]>(
    `/jobs?id=eq.${encodeURIComponent(id)}`,
    {
      body: JSON.stringify({ status }),
      method: "PATCH",
    },
    { prefer: "return=representation" },
  );

  revalidateJobViews();
}

export async function deleteJobAction(formData: FormData) {
  const id = String(formData.get("id") || "");

  await supabaseFetch<null>(`/jobs?id=eq.${encodeURIComponent(id)}`, {
    method: "DELETE",
  });

  revalidateJobViews();
}
