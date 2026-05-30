import {
  Bell,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ContactRound,
  LayoutDashboard,
  LogOut,
  ScanSearch,
  Settings,
} from "lucide-react";
import Link from "next/link";
import { signOutAction } from "@/app/auth/actions";
import { AuthCallbackHandler } from "@/components/auth/auth-callback-handler";
import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const appLinks = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/applications", icon: BriefcaseBusiness, label: "Applications" },
  { href: "/companies", icon: Building2, label: "Companies" },
  { href: "/contacts", icon: ContactRound, label: "Contacts" },
  { href: "/interviews", icon: CalendarDays, label: "Interviews" },
  { href: "/resume-analyzer", icon: ScanSearch, label: "Resume Analyzer" },
  { href: "/settings", icon: Settings, label: "Settings" },
];

type AppShellProps = {
  active: string;
  children: React.ReactNode;
  description: string;
  eyebrow?: string;
  title: string;
  userEmail?: string;
};

export function AppShell({
  active,
  children,
  description,
  eyebrow = "Workspace",
  title,
  userEmail,
}: AppShellProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <AuthCallbackHandler />
      <div className="grid min-h-screen lg:grid-cols-[260px_1fr]">
        <aside className="border-b bg-card lg:border-b-0 lg:border-r">
          <div className="flex h-16 items-center justify-between px-4 lg:justify-start">
            <Link className="flex items-center gap-2 font-semibold" href="/">
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <BriefcaseBusiness className="size-5" />
              </span>
              HuntFlow
            </Link>
            <div className="lg:hidden">
              <ThemeToggle />
            </div>
          </div>
          <nav className="flex gap-1 overflow-x-auto border-t p-3 lg:flex-col lg:border-t-0">
            {appLinks.map((item) => (
              <Link
                className={cn(
                  "flex min-w-fit items-center gap-2 rounded-lg px-3 py-2 text-base text-foreground hover:bg-muted hover:text-foreground",
                  active === item.href && "bg-primary/10 text-primary",
                )}
                href={item.href}
                key={item.href}
              >
                <item.icon className="size-4" />
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <div className="flex min-w-0 flex-col">
          <header className="hidden h-16 items-center justify-end gap-2 border-b px-6 lg:flex">
            {userEmail ? (
              <span className="mr-auto text-sm text-muted-foreground">
                {userEmail}
              </span>
            ) : null}
            <Link className={buttonVariants({ variant: "ghost" })} href="/">
              Home
            </Link>
            <ThemeToggle />
            <form action={signOutAction}>
              <button className={buttonVariants()} type="submit">
                <LogOut className="size-4" />
                Sign out
              </button>
            </form>
          </header>
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <Badge className="rounded-lg" variant="outline">
                  {eyebrow}
                </Badge>
                <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
                  {title}
                </h1>
                <p className="mt-2 max-w-2xl text-muted-foreground">
                  {description}
                </p>
              </div>
              <Link
                className={cn(buttonVariants({ variant: "outline" }), "w-fit")}
                href="/applications"
              >
                <Bell className="size-4" />
                Plan next action
              </Link>
            </div>
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

export function EmptyStateCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <Card className="rounded-lg border-dashed">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
