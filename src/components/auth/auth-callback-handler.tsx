"use client";

import { useEffect } from "react";

export function AuthCallbackHandler() {
  useEffect(() => {
    if (!window.location.hash.includes("access_token")) {
      return;
    }

    const params = new URLSearchParams(window.location.hash.slice(1));
    const session = {
      access_token: params.get("access_token"),
      expires_in: Number(params.get("expires_in") || 0),
      refresh_token: params.get("refresh_token"),
      token_type: params.get("token_type"),
    };

    fetch("/api/auth/session", {
      body: JSON.stringify(session),
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
    });
    window.history.replaceState(null, "", window.location.pathname);
  }, []);

  return null;
}
