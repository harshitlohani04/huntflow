export function getGoogleSignInUrl() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    );
  }

  const authUrl = `${url.replace(/\/$/, "")}/auth/v1`;
  console.log("Auth URL:", authUrl);
  const params = new URLSearchParams({
    provider: "google",
    redirect_to: `${window.location.origin}/auth/callback`,
  });

  return `${authUrl}/authorize?${params.toString()}&apikey=${anonKey}`;
}


