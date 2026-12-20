import { getAllCareers } from "@/lib/careers";
import Link from "next/link";

export default async function CareersPage() {
  const careers = getAllCareers();
  
  // Group careers by family
  const careersByFamily: Record<string, any[]> = {};
  
  careers.forEach(career => {
    if (!careersByFamily[career.family]) {
      careersByFamily[career.family] = [];
    }
    careersByFamily[career.family].push(career);
  });

  return (
    <div className="wrap" style={{ padding: "40px 0" }}>
      <h1>Career Catalogue</h1>
      <p style={{ color: "#8fa0b3", marginBottom: "32px" }}>
        Explore the diverse range of careers available through SkillClarity
      </p>
      
      <div style={{ 
        background: "var(--panel)", 
        border: "1px solid var(--line)",
        borderRadius: "8px",
        padding: "30px",
        marginBottom: "40px",
        textAlign: "center"
      }}>
        <h2 style={{ color: "#e7a33c", marginBottom: "20px" }}>Interactive Career Explorer</h2>
        <p style={{ color: "#b9c5d2", marginBottom: "20px" }}>
          Our 3D career explorer helps you visualize connections between different career paths
        </p>
        <button className="btn btn-solid" style={{ minWidth: "200px" }}>
          Launch 3D Explorer
        </button>
      </div>
      
      {Object.entries(careersByFamily).map(([family, familyCareers]) => (
        <div key={family} style={{ marginBottom: "40px" }}>
          <h2 style={{ 
            textTransform: "capitalize", 
            marginBottom: "16px",
            color: "var(--amber)"
          }}>
            {family.replace(/-/g, " ")}
          </h2>
          
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", 
            gap: "24px" 
          }}>
            {familyCareers.map(career => (
              <div 
                key={career.slug}
                style={{ 
                  background: "var(--panel)", 
                  border: "1px solid var(--line)",
                  padding: "24px",
                  borderRadius: "2px"
                }}
              >
                <h3 style={{ marginBottom: "12px" }}>{career.title}</h3>
                <p style={{ 
                  color: "#b9c5d2", 
                  marginBottom: "16px",
                  fontSize: "15px"
                }}>
                  {career.summary}
                </p>
                <Link 
                  href={`/careers/${career.slug}`}
                  className="btn btn-ghost"
                  style={{ fontSize: "14px" }}
                >
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}