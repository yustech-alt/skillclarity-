export default async function ResourcesPage() {
  return (
    <div className="wrap" style={{ padding: "40px 0" }}>
      <h1>Career Resources</h1>
      <p style={{ color: "#8fa0b3", marginBottom: "32px" }}>
        Helpful resources to support your career exploration journey
      </p>
      
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
        gap: "24px" 
      }}>
        <div style={{ 
          background: "var(--panel)", 
          border: "1px solid var(--line)",
          padding: "24px",
          borderRadius: "2px"
        }}>
          <h2>Career Assessment Tools</h2>
          <p style={{ 
            color: "#b9c5d2", 
            marginBottom: "16px"
          }}>
            Free tools to help you understand your interests and strengths
          </p>
          <a href="#" className="btn btn-ghost" style={{ fontSize: "14px" }}>
            Explore Tools
          </a>
        </div>
        
        <div style={{ 
          background: "var(--panel)", 
          border: "1px solid var(--line)",
          padding: "24px",
          borderRadius: "2px"
        }}>
          <h2>Industry Insights</h2>
          <p style={{ 
            color: "#b9c5d2", 
            marginBottom: "16px"
          }}>
            Reports and articles about emerging career trends
          </p>
          <a href="#" className="btn btn-ghost" style={{ fontSize: "14px" }}>
            Read Articles
          </a>
        </div>
        
        <div style={{ 
          background: "var(--panel)", 
          border: "1px solid var(--line)",
          padding: "24px",
          borderRadius: "2px"
        }}>
          <h2>Learning Platforms</h2>
          <p style={{ 
            color: "#b9c5d2", 
            marginBottom: "16px"
          }}>
            Free and low-cost courses to develop new skills
          </p>
          <a href="#" className="btn btn-ghost" style={{ fontSize: "14px" }}>
            Browse Courses
          </a>
        </div>
      </div>
    </div>
  );
}