import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { signInAction } from "@/features/admin/actions";

const messages: Record<string, string> = {
  setup: "Supabase is not configured yet. Add the project URL and anon key to enable admin sign-in.",
  invalid: "Enter a valid email address and password.",
  credentials: "Email or password is incorrect.",
  unauthorized: "This account does not have administrator access.",
};

type Props = { searchParams: Promise<{ error?: string }> };

export default async function AdminLoginPage({ searchParams }: Props) {
  const { error } = await searchParams;
  return (
    <main className="admin-page" style={{ minHeight: "100vh", paddingTop: 1 }}>
      <div className="login-panel">
        <Link className="club-logo" href="/"><span className="crest">FC</span><span className="club-wordmark">FOOTBALL CLUB<span>ADMIN PORTAL</span></span></Link>
        <h1>Welcome back.</h1>
        <p>Sign in with an authorized club administrator account to manage your site.</p>
        {error && <div className="form-error" style={{ marginBottom: 15 }}>{messages[error] || "Sign in could not be completed."}</div>}
        {!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? (
          <div className="form-error">Admin sign-in is unavailable until Supabase is configured. See the setup guide in README.md.</div>
        ) : (
          <form action={signInAction}>
            <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
            <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
            <button type="submit" className="red-button">Sign in <ArrowLeft size={14} /></button>
          </form>
        )}
        <Link href="/" style={{ display: "inline-block", marginTop: 24, color: "#999", fontSize: 11 }}>← Back to the club website</Link>
      </div>
    </main>
  );
}
