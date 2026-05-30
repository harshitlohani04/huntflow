import { NextResponse } from "next/server";
import { setSession } from "@/lib/supabase";
import type { AuthSession } from "@/lib/types";

export async function POST(request: Request) {
  const session = (await request.json()) as AuthSession;

  if (!session.access_token) {
    return NextResponse.json(
      { error: "Missing access token" },
      { status: 400 },
    );
  }

  await setSession(session);

  return NextResponse.json({ ok: true });
}
