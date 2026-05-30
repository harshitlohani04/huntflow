"use server";

import { revalidatePath } from "next/cache";
import { updateJobResume } from "@/lib/jobs";
import { getCurrentUser, supabaseFetch } from "@/lib/supabase";
import type { ResumeAnalysis, ResumeAnalyzerState } from "@/lib/types";

const stopWords = new Set([
  "about",
  "after",
  "also",
  "and",
  "are",
  "based",
  "been",
  "but",
  "can",
  "for",
  "from",
  "have",
  "into",
  "our",
  "that",
  "the",
  "their",
  "this",
  "with",
  "will",
  "work",
  "you",
  "your",
]);

async function fetchJobDescription(jobUrl: string) {
  if (!jobUrl) {
    return "";
  }

  try {
    const response = await fetch(jobUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; HuntFlowLocalAnalyzer/1.0; +http://localhost)",
      },
      next: { revalidate: 0 },
    });

    if (!response.ok) {
      return "";
    }

    const html = await response.text();
    return html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/\s+/g, " ")
      .slice(0, 12_000)
      .trim();
  } catch {
    return "";
  }
}

function extractKeywords(text: string) {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !stopWords.has(word));

  const counts = new Map<string, number>();

  for (const word of words) {
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 32)
    .map(([word]) => word);
}

function buildTailoredResume(
  resume: string,
  matched: string[],
  missing: string[],
  role: string,
) {
  const headline = role
    ? `Target role: ${role}`
    : "Target role: Tailored application";
  const keywordLine = [...matched.slice(0, 8), ...missing.slice(0, 6)].join(
    ", ",
  );

  return [
    headline,
    "",
    "Profile",
    `Candidate profile tailored around ${keywordLine || "the job requirements"}.`,
    "",
    "Resume Draft",
    resume.trim(),
    "",
    "Suggested Additions",
    ...missing
      .slice(0, 8)
      .map((keyword) => `- Add a concrete example showing ${keyword}.`),
  ].join("\n");
}

function suggestChanges(missing: string[], matched: string[]) {
  const suggestions = [
    "Move the most relevant project or experience bullet closer to the top of the resume.",
    "Mirror the job title and core domain language in the summary section when truthful.",
    "Quantify impact with metrics such as latency, revenue, conversion, usage, or time saved.",
  ];

  if (missing.length) {
    suggestions.push(
      `Add evidence for missing keywords: ${missing.slice(0, 8).join(", ")}.`,
    );
  }

  if (matched.length) {
    suggestions.push(
      `Keep these aligned terms visible: ${matched.slice(0, 8).join(", ")}.`,
    );
  }

  return suggestions;
}

export async function analyzeResumeAction(
  _state: ResumeAnalyzerState,
  formData: FormData,
): Promise<ResumeAnalyzerState> {
  const user = await getCurrentUser();
  const jobId = String(formData.get("job_id") || "") || null;
  const jobUrl = String(formData.get("job_url") || "").trim();
  const pastedDescription = String(
    formData.get("job_description") || "",
  ).trim();
  const resume = String(formData.get("resume_text") || "").trim();
  const role = String(formData.get("role") || "").trim();

  if (!resume) {
    return { analysis: null, message: "Paste your resume text first." };
  }

  const fetchedDescription = await fetchJobDescription(jobUrl);
  const jobDescription = pastedDescription || fetchedDescription;

  if (!jobDescription) {
    return {
      analysis: null,
      message:
        "I could not read the job URL. Paste the job description and run the analysis again.",
    };
  }

  const jobKeywords = extractKeywords(jobDescription);
  const resumeText = resume.toLowerCase();
  const matched = jobKeywords.filter((keyword) => resumeText.includes(keyword));
  const missing = jobKeywords.filter(
    (keyword) => !resumeText.includes(keyword),
  );
  const matchPercentage = Math.min(
    98,
    Math.round((matched.length / Math.max(jobKeywords.length, 1)) * 100),
  );
  const tailoredResume = buildTailoredResume(resume, matched, missing, role);
  const suggestions = suggestChanges(missing, matched);
  const analysis: ResumeAnalysis = {
    job_description: jobDescription,
    job_id: jobId,
    job_url: jobUrl || null,
    match_percentage: matchPercentage,
    matched_keywords: matched,
    missing_keywords: missing,
    original_resume: resume,
    suggestions,
    tailored_resume: tailoredResume,
  };

  const inserted = await supabaseFetch<ResumeAnalysis[]>(
    "/resume_analyses",
    {
      body: JSON.stringify({
        ...analysis,
        user_id: user.id,
      }),
      method: "POST",
    },
    { prefer: "return=representation" },
  );

  if (jobId) {
    await updateJobResume(jobId, matchPercentage, tailoredResume, suggestions);
  }

  revalidatePath("/applications");
  revalidatePath("/resume-analyzer");

  return {
    analysis: inserted[0] ?? analysis,
    message: "Resume analysis complete.",
  };
}

export async function saveTailoredResumeAction(formData: FormData) {
  const jobId = String(formData.get("job_id") || "");
  const matchPercentage = Number(formData.get("match_percentage") || 0);
  const tailoredResume = String(formData.get("tailored_resume") || "");
  const suggestions = String(formData.get("suggestions") || "")
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  if (jobId) {
    await updateJobResume(jobId, matchPercentage, tailoredResume, suggestions);
  }

  revalidatePath("/applications");
  revalidatePath("/resume-analyzer");
}
