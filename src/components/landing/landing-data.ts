import {
  BellRing,
  BriefcaseBusiness,
  CalendarCheck,
  ChartNoAxesCombined,
  FileText,
  Handshake,
  KanbanSquare,
  Sparkles,
  Tags,
} from "lucide-react";

export const navItems = [
  { href: "#features", label: "Features" },
  { href: "#workflow", label: "Workflow" },
  { href: "#preview", label: "Preview" },
  { href: "#pricing", label: "Pricing" },
];

export const stats = [
  { label: "Applications organized", value: "180+" },
  { label: "Follow-ups planned", value: "42" },
  { label: "Interview loops tracked", value: "16" },
];

export const featureCards = [
  {
    description:
      "Move applications through saved, applied, interview, offer, and archived stages.",
    icon: KanbanSquare,
    title: "Application pipeline",
  },
  {
    description:
      "Add custom tags for remote roles, referrals, target companies, or priority level.",
    icon: Tags,
    title: "Flexible labels",
  },
  {
    description:
      "Keep recruiter names, referral context, and hiring manager notes near each role.",
    icon: Handshake,
    title: "Contact memory",
  },
  {
    description:
      "See weekly momentum, response rates, and bottlenecks from a single dashboard.",
    icon: ChartNoAxesCombined,
    title: "Progress insights",
  },
  {
    description:
      "Plan interviews and follow-ups without losing the context that makes them matter.",
    icon: CalendarCheck,
    title: "Interview calendar",
  },
  {
    description:
      "Attach resumes, job descriptions, cover letters, and prep notes to every application.",
    icon: FileText,
    title: "Role documents",
  },
  {
    description:
      "Create nudges for thank-you notes, recruiter pings, and application deadlines.",
    icon: BellRing,
    title: "Smart reminders",
  },
  {
    description:
      "Leave room for your own AI ideas later, from fit scoring to tailored prep briefs.",
    icon: Sparkles,
    title: "AI-ready workspace",
  },
  {
    description:
      "Start lightweight, then grow into a full search operating system on your terms.",
    icon: BriefcaseBusiness,
    title: "Built for iteration",
  },
];

export const workflowSteps = [
  {
    eyebrow: "01",
    text: "Capture the company, role, source, deadline, and link as soon as an opportunity appears.",
    title: "Save the lead",
  },
  {
    eyebrow: "02",
    text: "Track each stage, attach notes, and keep recruiter details tied to the right role.",
    title: "Work the pipeline",
  },
  {
    eyebrow: "03",
    text: "Review interviews, follow-ups, and documents before every conversation.",
    title: "Show up prepared",
  },
];

export const previewRows = [
  {
    company: "Northstar Labs",
    role: "Frontend Engineer",
    status: "Interview",
    tone: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-200",
  },
  {
    company: "Atlas Systems",
    role: "Product Engineer",
    status: "Applied",
    tone: "bg-amber-500/15 text-amber-700 dark:text-amber-200",
  },
  {
    company: "Signal Works",
    role: "Full Stack Developer",
    status: "Follow-up",
    tone: "bg-rose-500/15 text-rose-700 dark:text-rose-200",
  },
];
