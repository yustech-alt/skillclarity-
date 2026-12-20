import Link from "next/link";
import { Logo } from "@/components/Logo";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

async function isSignedIn() {
  if (!isSupabaseConfigured) return false;
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  return Boolean(data?.claims);
}

async function isAdmin() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims?.sub) return false;
  
  const { data: isAdmin } = await supabase.rpc('is_admin');
  return Boolean(isAdmin);
}

export async function Nav() {
  const signedIn = await isSignedIn();
  const admin = await isAdmin();
  
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Logo />
        <nav aria-label="Main">
          <ul className="nav-links">
            <li><Link href="/#how">How it works</Link></li>
            <li><Link href="/careers">Explore careers</Link></li>
            <li><Link href="/#partners">For institutions</Link></li>
            {admin && <li><Link href="/admin">Admin</Link></li>}
          </ul>
        </nav>
        <div className="nav-actions">
          {signedIn ? (
            <Link className="btn btn-solid" href="/dashboard">Dashboard</Link>
          ) : (
            <>
              <Link className="nav-signin" href="/login">Sign in</Link>
              <Link className="btn btn-solid" href="/signup">Get started</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
