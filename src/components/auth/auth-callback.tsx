"use client";

import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function AuthCallback() {
  const router = useRouter();
  const [message, setMessage] = useState("Finishing sign in...");

  useEffect(() => {
    async function completeAuth() {
      const params = new URLSearchParams(window.location.hash.slice(1));
      const accessToken = params.get("access_token");

      if (!accessToken) {
        setMessage("No Supabase session was returned.");
        return;
      }

      const response = await fetch("/api/auth/session", {
        body: JSON.stringify({
          access_token: accessToken,
          expires_in: Number(params.get("expires_in") || 0),
          refresh_token: params.get("refresh_token") || undefined,
          token_type: params.get("token_type") || undefined,
        }),
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
      });

      if (!response.ok) {
        setMessage("Could not save your local session.");
        return;
      }

      router.replace("/dashboard");
    }

    completeAuth();
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
      <div className="flex items-center gap-3 rounded-lg border bg-card p-5">
        <Loader2 className="size-5 animate-spin text-primary" />
        <p>{message}</p>
      </div>
    </div>
  );
}
