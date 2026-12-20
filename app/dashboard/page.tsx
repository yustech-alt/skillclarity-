import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { signOut } from "@/app/actions";
import { contactEmail, isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import { Dashboard3D } from "@/components/dashboard/Dashboard3D";

export const metadata: Metadata = { title: "Your dashboard | SkillClarity" };

export default async function DashboardPage() {
  if (!isSupabaseConfigured) redirect("/login");
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (!userId) redirect("/login");

  const { data: profile } = await supabase.from("profiles").select("display_name").eq("id", userId).maybeSingle();
  const name = profile?.display_name?.trim() || "there";

  // Check if user has completed discovery

  const { data: session } = await supabase
    .from("discovery_sessions")
    .select("status")
    .eq("user_id", userId)
    .eq("status", "completed")
    .limit(1)
    .maybeSingle();

  const hasCompletedDiscovery = !!session;

  // Mock stats for the 3D dashboard
  const stats = {
    totalUsers: 1247,
    sessionsCompleted: 892,
    recommendations: 892,
    completionRate: 0.72
  };

  return (
    <div className="wrap dash">
      <h1>Welcome, {name}</h1>
      <p className="dash-lede">
        This is your starting point. Your discovery, recommendation and roadmap will appear here as each part of SkillClarity opens.
      </p>

      <div style={{ marginBottom: "30px" }}>
        <Dashboard3D stats={stats} />
      </div>

      <div className="dash-grid">
        <section className="dash-panel" aria-labelledby="p-status">
          <span className={`status-tag ${hasCompletedDiscovery ? 'status-completed' : ''}`}>
            {hasCompletedDiscovery ? 'Completed' : 'Not started'}
          </span>
          <h2 id="p-status">Discovery</h2>
          <p>The guided discovery session helps us understand your interests and situation.</p>
          <a href="/discovery" className="btn btn-ghost" style={{ marginTop: "12px" }}>
            {hasCompletedDiscovery ? "Retake Discovery" : "Start Discovery"}
          </a>
        </section>
        
        <section className="dash-panel" aria-labelledby="p-path">
          <span className={`status-tag ${hasCompletedDiscovery ? '' : 'status-empty'}`}>
            {hasCompletedDiscovery ? 'Ready' : 'Empty'}
          </span>
          <h2 id="p-path">Your suggested path</h2>
          <p>After discovery, your suggested starting point and the reasons for it will appear here.</p>
          {hasCompletedDiscovery && (
            <a href="/recommendation" className="btn btn-ghost" style={{ marginTop: "12px" }}>
              View Recommendation
            </a>
          )}
        </section>
        
        <section className="dash-panel" aria-labelledby="p-roadmap">
          <span className={`status-tag ${hasCompletedDiscovery ? '' : 'status-empty'}`}>
            {hasCompletedDiscovery ? 'Ready' : 'Empty'}
          </span>
          <h2 id="p-roadmap">Roadmap progress</h2>
          <p>Your beginner roadmap and saved progress will appear here.</p>
          {hasCompletedDiscovery && (
            <a href="/roadmap" className="btn btn-ghost" style={{ marginTop: "12px" }}>
              View Roadmap
            </a>
          )}
        </section>
        
        <section className="dash-panel" aria-labelledby="p-account">
          <h2 id="p-account">Account</h2>
          <p style={{ marginBottom: 16 }}>
            To delete your account and data, email <a href={`mailto:${contactEmail}?subject=Delete%20my%20SkillClarity%20account`}>{contactEmail}</a>. Self-service deletion is planned.
          </p>
          <form action={signOut}>
            <button className="btn btn-ghost" type="submit">Sign out</button>
          </form>
        </section>
      </div>
    </div>
  );
}
