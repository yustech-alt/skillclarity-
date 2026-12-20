// Career data based on the build prompt requirements
export const CAREERS = [
  {
    id: "supply-chain-coordinator",
    slug: "supply-chain-coordinator",
    title: "Supply Chain Coordinator",
    family: "operations",
    summary: "Coordinate the flow of goods and materials from suppliers to consumers",
    typical_tasks: [
      "Track orders and stock levels in a spreadsheet or system",
      "Follow up with suppliers and transport providers",
      "Spot delays early and propose fixes"
    ],
    challenges: [
      "Plans change often and delays are common",
      "Some days are repetitive follow-up work"
    ],
    entry_routes: [
      "Entry-level logistics coordinator positions",
      "Internships in warehouse or distribution companies",
      "Assistant roles in procurement departments"
    ],
    foundation_skills: [
      "Basic computer literacy and spreadsheet skills",
      "Communication and follow-up abilities",
      "Attention to detail and organizational skills"
    ],
    optional_skills: [
      "Inventory management software certification",
      "Supply chain fundamentals course",
      "Lean manufacturing principles"
    ],
    starter_project: "Map how an item reaches a shop you know, from supplier to shelf, in one page. Note where it could be delayed. Then decide whether the work holds your interest.",
    intro_text: "Supply chain coordinators ensure that products move efficiently from manufacturers to consumers. They work with suppliers, warehouses, and transportation companies to keep goods flowing.",
    intro_video_url: null,
    intro_video_title: null,
    intro_video_provider: null,
    status: "reviewed",
    last_reviewed_at: "2026-12-18T00:00:00Z"
  },
  {
    id: "procurement-specialist",
    slug: "procurement-specialist",
    title: "Procurement Specialist",
    family: "business",
    summary: "Source and purchase goods and services for organizations",
    typical_tasks: [
      "Identify and evaluate potential suppliers",
      "Negotiate contracts and pricing",
      "Manage vendor relationships"
    ],
    challenges: [
      "Balancing cost savings with quality requirements",
      "Managing complex contracts and compliance"
    ],
    entry_routes: [
      "Entry-level purchasing assistant roles",
      "Internships in corporate procurement departments",
      "Certificate programs in procurement"
    ],
    foundation_skills: [
      "Analytical thinking and negotiation skills",
      "Understanding of contracts and legal requirements",
      "Proficiency in procurement software"
    ],
    optional_skills: [
      "Certified Professional in Supply Management (CPSM)",
      "Project management certification"
    ],
    starter_project: "Research suppliers for a common office supply and compare pricing, delivery times, and terms from at least three vendors.",
    intro_text: "Procurement specialists find the best suppliers and negotiate favorable terms for their organizations. They ensure quality products at competitive prices while maintaining good vendor relationships.",
    intro_video_url: null,
    intro_video_title: null,
    intro_video_provider: null,
    status: "reviewed",
    last_reviewed_at: "2026-12-18T00:00:00Z"
  },
  {
    id: "project-coordinator",
    slug: "project-coordinator",
    title: "Project Coordinator",
    family: "business",
    summary: "Support project managers in planning and executing initiatives",
    typical_tasks: [
      "Schedule meetings and track action items",
      "Maintain project documentation and timelines",
      "Coordinate communication between team members"
    ],
    challenges: [
      "Managing competing priorities and deadlines",
      "Keeping projects on track despite obstacles"
    ],
    entry_routes: [
      "Administrative roles in project-based organizations",
      "Internships with project management offices",
      "Certificate programs in project management"
    ],
    foundation_skills: [
      "Strong organizational and communication skills",
      "Proficiency in project management software",
      "Ability to multitask and prioritize"
    ],
    optional_skills: [
      "Project Management Professional (PMP) certification",
      "Agile methodology training"
    ],
    starter_project: "Plan and execute a small personal project like organizing a community event or redecorating a room, documenting all steps and timelines.",
    intro_text: "Project coordinators support project managers by handling administrative tasks, scheduling, and communication. They help ensure projects stay organized and on schedule.",
    intro_video_url: null,
    intro_video_title: null,
    intro_video_provider: null,
    status: "reviewed",
    last_reviewed_at: "2026-12-18T00:00:00Z"
  }
];

export function getCareerBySlug(slug: string) {
  return CAREERS.find(career => career.slug === slug);
}

export function getCareersByFamily(family: string) {
  return CAREERS.filter(career => career.family === family);
}

export function getAllCareers() {
  return CAREERS;
}