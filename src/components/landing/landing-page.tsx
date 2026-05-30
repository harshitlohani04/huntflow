import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { featureCards, workflowSteps } from "./landing-data";
import { HeroSection } from "./hero-section";
import { LandingNav } from "./landing-nav";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <LandingNav />
      <main>
        <HeroSection />
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6" id="features">
          <div className="max-w-2xl">
            <Badge className="rounded-lg" variant="outline">
              Everything in reach
            </Badge>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
              A tracker that behaves like a real workspace.
            </h2>
            <p className="mt-4 text-muted-foreground">
              The first version gives you the frontend foundation and route
              structure. You can decide how the backend, data model, and AI
              features should evolve.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featureCards.map((feature) => (
              <Card className="rounded-lg" key={feature.title}>
                <CardHeader>
                  <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <feature.icon className="size-5" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        <section className="border-y bg-muted/40" id="workflow">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
              <div>
                <Badge className="rounded-lg" variant="outline">
                  Workflow
                </Badge>
                <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
                  Keep the search moving from lead to offer.
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Inspired by mature job tracker workflows: capture, organize,
                  prepare, and follow up. The implementation stays modular so
                  each area can become its own feature later.
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {workflowSteps.map((step) => (
                  <Card className="rounded-lg" key={step.title}>
                    <CardHeader>
                      <Badge className="w-fit rounded-lg bg-primary/10 text-primary">
                        {step.eyebrow}
                      </Badge>
                      <CardTitle>{step.title}</CardTitle>
                      <CardDescription>{step.text}</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6" id="preview">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <Badge className="rounded-lg" variant="outline">
                Route preview
              </Badge>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
                Pages are ready for your backend experiments.
              </h2>
              <p className="mt-4 text-muted-foreground">
                Every landing page link goes somewhere real. The app routes are
                intentionally light, with enough UI to explore the product shape
                without locking you into a database design.
              </p>
            </div>
            <Tabs defaultValue="dashboard">
              <TabsList className="w-full justify-start">
                <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
                <TabsTrigger value="applications">Applications</TabsTrigger>
                <TabsTrigger value="interviews">Interviews</TabsTrigger>
              </TabsList>
              {[
                {
                  text: "A summary-first home for weekly search momentum, priority follow-ups, and status distribution.",
                  value: "dashboard",
                },
                {
                  text: "A pipeline surface for roles, companies, stages, documents, and notes.",
                  value: "applications",
                },
                {
                  text: "A preparation view for interview rounds, dates, contacts, and next steps.",
                  value: "interviews",
                },
              ].map((tab) => (
                <TabsContent className="mt-4" key={tab.value} value={tab.value}>
                  <Card className="rounded-lg">
                    <CardContent className="p-6">
                      <p className="text-muted-foreground">{tab.text}</p>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        <section className="border-y bg-card" id="pricing">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_360px] lg:items-center">
              <div>
                <Badge className="rounded-lg" variant="outline">
                  Free to shape
                </Badge>
                <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
                  Start with the app shell, then make the tracker yours.
                </h2>
                <p className="mt-4 max-w-2xl text-muted-foreground">
                  Authentication is wired for Supabase credentials and Google
                  OAuth. The tracking backend is left open so you can explore
                  schema, policies, and automations yourself.
                </p>
              </div>
              <Card className="rounded-lg">
                <CardHeader>
                  <CardTitle>Starter</CardTitle>
                  <CardDescription>Frontend foundation</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-semibold">Free</div>
                  <Link
                    className={cn(buttonVariants(), "mt-6 h-10 w-full")}
                    href="/signup"
                  >
                    Start building
                    <ArrowRight className="size-4" />
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t" id="footer">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto]">
          <div>
            <div className="font-semibold">HuntFlow</div>
            <p className="mt-2 max-w-md text-base text-muted-foreground">
              A modular job tracking workspace for applications, interviews,
              contacts, and follow-ups.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 text-base">
            <div className="space-y-2">
              <div className="font-medium">Product</div>
              <Link
                className="block text-muted-foreground hover:text-foreground"
                href="/dashboard"
              >
                Dashboard
              </Link>
              <Link
                className="block text-muted-foreground hover:text-foreground"
                href="/applications"
              >
                Applications
              </Link>
            </div>
            <div className="space-y-2">
              <div className="font-medium">Account</div>
              <Link
                className="block text-muted-foreground hover:text-foreground"
                href="/signin"
              >
                Sign in
              </Link>
              <Link
                className="block text-muted-foreground hover:text-foreground"
                href="/settings"
              >
                Settings
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
