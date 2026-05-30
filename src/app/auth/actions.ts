"use server";

import { redirect } from "next/navigation";
import {
  clearSession,
  setSession,
  signInWithPassword,
  signUpWithPassword,
} from "@/lib/supabase";

export type AuthActionState = {
  message: string;
};

export async function signInAction(
  _state: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");

  try {
    const session = await signInWithPassword(email, password);
    await setSession(session);
  } catch (error) {
    return {
      message:
        error instanceof Error
          ? error.message
          : "Could not sign in. Please try again.",
    };
  }

  redirect("/dashboard");
}

export async function signUpAction(
  _state: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");

  try {
    const session = await signUpWithPassword(email, password);

    if (session.access_token) {
      await setSession(session);
    }
  } catch (error) {
    return {
      message:
        error instanceof Error
          ? error.message
          : "Could not create your account. Please try again.",
    };
  }

  redirect("/dashboard");
}

export async function signOutAction() {
  await clearSession();
  redirect("/signin");
}
