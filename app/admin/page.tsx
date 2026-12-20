import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const supabase = await createClient();
  
  // Check if user is admin
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  
  if (!userId) {
    redirect("/login");
  }
  
  // Check if user is admin
  const { data: isAdmin, error } = await supabase.rpc('is_admin');
  
  if (error || !isAdmin) {
    redirect("/dashboard");
  }
  
  // Get stats
  const { data: stats, error: statsError } = await supabase.rpc('admin_stats');
  
  return (
    <div className="wrap" style={{ padding: "40px 0" }}>
      <h1>Admin Dashboard</h1>
      
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
        gap: "24px",
        margin: "32px 0"
      }}>
        <div style={{ 
          background: "var(--panel)", 
          border: "1px solid var(--line)",
          padding: "24px",
          borderRadius: "2px"
        }}>
          <h2>Total Users</h2>
          <p style={{ fontSize: "32px", color: "var(--amber)" }}>
            {stats?.users || 0}
          </p>
        </div>
        
        <div style={{ 
          background: "var(--panel)", 
          border: "1px solid var(--line)",
          padding: "24px",
          borderRadius: "2px"
        }}>
          <h2>Sessions Started</h2>
          <p style={{ fontSize: "32px", color: "var(--amber)" }}>
            {stats?.sessions_started || 0}
          </p>
        </div>
        
        <div style={{ 
          background: "var(--panel)", 
          border: "1px solid var(--line)",
          padding: "24px",
          borderRadius: "2px"
        }}>
          <h2>Sessions Completed</h2>
          <p style={{ fontSize: "32px", color: "var(--amber)" }}>
            {stats?.sessions_completed || 0}
          </p>
        </div>
        
        <div style={{ 
          background: "var(--panel)", 
          border: "1px solid var(--line)",
          padding: "24px",
          borderRadius: "2px"
        }}>
          <h2>Recommendations</h2>
          <p style={{ fontSize: "32px", color: "var(--amber)" }}>
            {stats?.recommendations || 0}
          </p>
        </div>
      </div>
      
      {stats?.by_partner && stats.by_partner.length > 0 && (
        <div style={{ 
          background: "var(--panel)", 
          border: "1px solid var(--line)",
          padding: "24px",
          borderRadius: "2px",
          marginTop: "32px"
        }}>
          <h2>Registrations by Partner</h2>
          <table style={{ width: "100%", marginTop: "16px" }}>
            <thead>
              <tr>
                <th style={{ textAlign: "left", padding: "8px" }}>Partner</th>
                <th style={{ textAlign: "right", padding: "8px" }}>Registrations</th>
              </tr>
            </thead>
            <tbody>
              {stats.by_partner.map((partner: any) => (
                <tr key={partner.partner}>
                  <td style={{ padding: "8px" }}>{partner.partner}</td>
                  <td style={{ padding: "8px", textAlign: "right" }}>{partner.registrations}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}