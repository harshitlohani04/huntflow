import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { previewRows, stats } from "./landing-data";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_20%,rgba(20,184,166,0.24),transparent_31%),radial-gradient(circle_at_85%_8%,rgba(251,146,60,0.22),transparent_26%)]" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
        <div>
          <Badge
            className="h-7 rounded-lg bg-primary/10 px-3 text-primary"
            variant="outline"
          >
            Job search command center
          </Badge>
          <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
            Track every application with calm, clear momentum.
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-muted-foreground">
            HuntFlow turns applications, interviews, recruiters, deadlines, and
            documents into one searchable workspace. No more scattered tabs,
            stale sheets, or mystery follow-ups.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              className={cn(buttonVariants({ size: "lg" }), "h-11 px-5")}
              href="/signup"
            >
              Create your tracker
              <ArrowRight className="size-4" />
            </Link>
            <Link
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "h-11 px-5",
              )}
              href="/dashboard"
            >
              View dashboard shell
            </Link>
          </div>
          <div className="mt-8 grid gap-3 text-base text-muted-foreground sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                className="rounded-lg border bg-card/70 p-3"
                key={stat.label}
              >
                <div className="font-semibold text-foreground">
                  {stat.value}
                </div>
                <div>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <Card className="rounded-lg border-foreground/10 bg-card/80 shadow-2xl shadow-primary/10 backdrop-blur">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between gap-4 border-b pb-4">
              <div>
                <p className="text-base text-muted-foreground">
                  Pipeline preview
                </p>
                <h2 className="text-xl font-semibold">May search sprint</h2>
              </div>
              <Badge className="rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-200">
                71% on track
              </Badge>
            </div>
            <div className="mt-5 grid grid-cols-4 gap-2 text-sm text-muted-foreground">
              {["Saved", "Applied", "Interview", "Offer"].map(
                (stage, index) => (
                  <div className="rounded-lg bg-muted p-3" key={stage}>
                    <div>{stage}</div>
                    <div className="mt-2 text-xl font-semibold text-foreground">
                      {[14, 8, 5, 1][index]}
                    </div>
                  </div>
                ),
              )}
            </div>
            <div className="mt-5 space-y-3">
              {previewRows.map((row) => (
                <div
                  className="grid gap-3 rounded-lg border bg-background/70 p-3 sm:grid-cols-[1fr_auto]"
                  key={`${row.company}-${row.role}`}
                >
                  <div>
                    <div className="font-medium">{row.role}</div>
                    <div className="text-base text-muted-foreground">
                      {row.company}
                    </div>
                  </div>
                  <span
                    className={cn(
                      "inline-flex h-7 items-center rounded-lg px-2 text-sm font-medium",
                      row.tone,
                    )}
                  >
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-lg border bg-accent/40 p-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-5 text-primary" />
                <p className="text-base text-muted-foreground">
                  Next action: send a follow-up to Northstar Labs before Friday.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
