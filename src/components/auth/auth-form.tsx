"use client";

import { BriefcaseBusiness, Globe, Loader2 } from "lucide-react";
import Link from "next/link";
import { useActionState, useState } from "react";
import { signInAction, signUpAction } from "@/app/auth/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getGoogleSignInUrl } from "@/lib/supabase-browser";

type AuthMode = "signin" | "signup";

export function AuthForm({ mode }: { mode: AuthMode }) {
  const [error, setError] = useState("");
  const isSignup = mode === "signup";
  const [state, formAction, pending] = useActionState(
    isSignup ? signUpAction : signInAction,
    { message: "" },
  );

  function continueWithGoogle() {
    setError("");

    try {
      window.location.href = getGoogleSignInUrl();
    } catch (authError) {
      setError(
        authError instanceof Error
          ? authError.message
          : "Google sign-in could not be started.",
      );
    }
  }

  return (
    <div className="min-h-screen bg-background px-4 py-8 text-foreground">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center justify-center">
        <div className="grid w-full gap-8 lg:grid-cols-[1fr_420px] lg:items-center">
          <section className="hidden lg:block">
            <Link
              className="inline-flex items-center gap-2 font-semibold"
              href="/"
            >
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <BriefcaseBusiness className="size-5" />
              </span>
              HuntFlow
            </Link>
            <h1 className="mt-12 max-w-xl text-5xl font-semibold leading-tight">
              Keep every opportunity moving without rebuilding your spreadsheet.
            </h1>
            <p className="mt-5 max-w-lg text-muted-foreground">
              Sign in to manage applications, interview stages, contacts,
              deadlines, resume analyses, and tailored job materials.
            </p>
          </section>

          <Card className="rounded-lg">
            <CardHeader>
              <CardTitle className="text-2xl">
                {isSignup ? "Create your account" : "Welcome back"}
              </CardTitle>
              <CardDescription>
                {isSignup
                  ? "Use email and password or continue with Google."
                  : "Sign in with email and password or Google."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                className="h-10 w-full"
                onClick={continueWithGoogle}
                type="button"
                variant="outline"
              >
                <Globe className="size-4" />
                Continue with Google
              </Button>

              <div className="my-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-sm text-muted-foreground">
                <span className="h-px bg-border" />
                or
                <span className="h-px bg-border" />
              </div>

              <form action={formAction} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    autoComplete="email"
                    id="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                    type="email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    autoComplete={
                      isSignup ? "new-password" : "current-password"
                    }
                    id="password"
                    minLength={6}
                    name="password"
                    placeholder="At least 6 characters"
                    required
                    type="password"
                  />
                </div>

                {error || state.message ? (
                  <p className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-base text-destructive">
                    {error || state.message}
                  </p>
                ) : null}

                <Button
                  className="h-10 w-full"
                  disabled={pending}
                  type="submit"
                >
                  {pending ? <Loader2 className="size-4 animate-spin" /> : null}
                  {isSignup ? "Create account" : "Sign in"}
                </Button>
              </form>

              <p className="mt-6 text-center text-base text-muted-foreground">
                {isSignup ? "Already have an account?" : "New to HuntFlow?"}{" "}
                <Link
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                  href={isSignup ? "/signin" : "/signup"}
                >
                  {isSignup ? "Sign in" : "Create one"}
                </Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
