import { getCareerBySlug } from "@/lib/careers";

export default async function CareerDetailPage({ params }: { params: { slug: string } }) {
  const career = getCareerBySlug(params.slug);
  
  if (!career) {
    return (
      <div className="wrap" style={{ padding: "40px 0" }}>
        <h1>Career Not Found</h1>
        <p>We couldn't find the career you're looking for.</p>
        <a href="/careers" className="btn btn-solid">Browse All Careers</a>
      </div>
    );
  }

  return (
    <div className="wrap" style={{ padding: "40px 0" }}>
      <div style={{ marginBottom: "24px" }}>
        <a href="/careers" style={{ color: "var(--amber-soft)", textDecoration: "none" }}>
          ← Back to Careers
        </a>
      </div>
      
      <article style={{ 
        background: "var(--panel)", 
        border: "1px solid var(--line)",
        padding: "32px",
        borderRadius: "2px"
      }}>
        <header style={{ 
          borderBottom: "1px solid var(--line)", 
          paddingBottom: "24px", 
          marginBottom: "24px" 
        }}>
          <h1 style={{ 
            fontSize: "clamp(32px, 4.6vw, 48px)", 
            color: "var(--amber)", 
            margin: "0 0 8px"
          }}>
            {career.title}
          </h1>
          <p style={{ 
            color: "var(--teal-soft)", 
            fontSize: "16px",
            margin: "0"
          }}>
            {career.family.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase())}
          </p>
        </header>
        
        <section style={{ marginBottom: "32px" }}>
          <h2>About this Career</h2>
          <p style={{ 
            fontSize: "16px", 
            color: "#ccd6e0",
            lineHeight: "1.6"
          }}>
            {career.intro_text}
          </p>
        </section>
        
        <section style={{ marginBottom: "32px" }}>
          <h2>Typical Tasks</h2>
          <ul style={{ 
            paddingLeft: "24px",
            color: "#ccd6e0",
            fontSize: "16px"
          }}>
            {career.typical_tasks.map((task, index) => (
              <li key={index} style={{ marginBottom: "8px" }}>{task}</li>
            ))}
          </ul>
        </section>
        
        <section style={{ marginBottom: "32px" }}>
          <h2>Entry Routes</h2>
          <ul style={{ 
            paddingLeft: "24px",
            color: "#ccd6e0",
            fontSize: "16px"
          }}>
            {career.entry_routes.map((route, index) => (
              <li key={index} style={{ marginBottom: "8px" }}>{route}</li>
            ))}
          </ul>
        </section>
        
        <section style={{ marginBottom: "32px" }}>
          <h2>Foundation Skills</h2>
          <ul style={{ 
            paddingLeft: "24px",
            color: "#ccd6e0",
            fontSize: "16px"
          }}>
            {career.foundation_skills.map((skill, index) => (
              <li key={index} style={{ marginBottom: "8px" }}>{skill}</li>
            ))}
          </ul>
        </section>
        
        <section style={{ marginBottom: "32px" }}>
          <h2>Challenges</h2>
          <ul style={{ 
            paddingLeft: "24px",
            color: "#ccd6e0",
            fontSize: "16px"
          }}>
            {career.challenges.map((challenge, index) => (
              <li key={index} style={{ marginBottom: "8px" }}>{challenge}</li>
            ))}
          </ul>
        </section>
        
        <section style={{ 
          background: "rgba(231, 163, 60, 0.07)",
          borderLeft: "2px solid var(--amber)",
          padding: "20px 24px",
          borderRadius: "0 2px 2px 0"
        }}>
          <h2>Starter Project</h2>
          <p style={{ 
            fontSize: "16px", 
            color: "#ccd6e0",
            lineHeight: "1.6"
          }}>
            {career.starter_project}
          </p>
        </section>
      </article>
    </div>
  );
}