import { getCareerBySlug } from "@/lib/careers";
import Link from "next/link";
import { Recommendation3D } from "@/components/recommendation/Recommendation3D";

export default async function RecommendationPage() {
  // Using a real career for the recommendation
  const careerSlug = "supply-chain-coordinator";
  const career = getCareerBySlug(careerSlug);
  
  if (!career) {
    return (
      <div className="wrap" style={{ padding: "40px 0" }}>
        <h1>Recommendation Not Found</h1>
        <p>We couldn't find a recommendation for you at this time.</p>
        <Link href="/dashboard" className="btn btn-solid">Return to Dashboard</Link>
      </div>
    );
  }

  const primaryCareer = {
    title: career.title,
    category: career.family
  };
  
  const alternativeCareers = [
    { title: "Procurement Specialist", category: "business" },
    { title: "Project Coordinator", category: "business" }
  ];

  return (
    <div className="wrap" style={{ padding: "40px 0" }}>
      <h1>Your Career Recommendation</h1>
      
      <div style={{ marginBottom: "30px" }}>
        <Recommendation3D 
          primaryCareer={primaryCareer} 
          alternativeCareers={alternativeCareers} 
        />
      </div>
      
      <article style={{ 
        background: "var(--panel)", 
        border: "1px solid var(--line)",
        padding: "24px",
        borderRadius: "2px"
      }}>
        <h2>{career.title}</h2>
        <p>{career.family.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase())}. A path worth exploring first.</p>
        
        <section style={{ margin: "24px 0" }}>
          <h3>Why this may fit you</h3>
          <p>
            Based on your discovery answers, this role aligns with your interests in organizing and problem-solving. 
            Coordinating orders and deliveries uses these skills directly.
          </p>
        </section>
        
        <section style={{ margin: "24px 0" }}>
          <h3>What the work involves</h3>
          <ul>
            {career.typical_tasks.map((task, index) => (
              <li key={index} style={{ margin: "8px 0" }}>{task}</li>
            ))}
          </ul>
        </section>
        
        <section style={{ margin: "24px 0" }}>
          <h3>A first step to try</h3>
          <p>{career.starter_project}</p>
        </section>
        
        <section style={{ margin: "24px 0" }}>
          <h3>Related paths</h3>
          <div>
            <span style={{ 
              display: "inline-block",
              border: "1px solid var(--teal)",
              color: "var(--teal-soft)",
              padding: "4px 8px",
              margin: "0 8px 8px 0",
              fontSize: "14px"
            }}>
              Procurement Specialist
            </span>
            <span style={{ 
              display: "inline-block",
              border: "1px solid var(--teal)",
              color: "var(--teal-soft)",
              padding: "4px 8px",
              margin: "0 8px 8px 0",
              fontSize: "14px"
            }}>
              Project Coordinator
            </span>
          </div>
        </section>
        
        <section style={{ 
          background: "rgba(231, 163, 60, 0.1)",
          borderLeft: "3px solid var(--amber)",
          padding: "16px 20px",
          margin: "24px 0"
        }}>
          <h3>What may be difficult</h3>
          <ul>
            {career.challenges.map((challenge, index) => (
              <li key={index} style={{ margin: "8px 0" }}>{challenge}</li>
            ))}
          </ul>
        </section>
      </article>
      
      <div style={{ textAlign: "center", margin: "32px 0" }}>
        <Link href="/roadmap" className="btn btn-solid">
          View Your Roadmap
        </Link>
      </div>
    </div>
  );
}