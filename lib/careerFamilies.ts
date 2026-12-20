export type CareerFamily = {
  id: string;
  name: string;
  short: string;
  description: string;
};

/** Ten families used by the landing page and the draft career catalogue. */
export const CAREER_FAMILIES: CareerFamily[] = [
  { id: "business", name: "Business and management", short: "Business", description: "Planning, coordinating and leading teams, budgets and projects." },
  { id: "technology", name: "Technology", short: "Technology", description: "Building, testing and supporting software, data and digital systems." },
  { id: "creative", name: "Creative and media", short: "Creative", description: "Designing, writing, filming and producing work people see and hear." },
  { id: "finance", name: "Finance and accounting", short: "Finance", description: "Tracking, analysing and advising on money for people and organisations." },
  { id: "education", name: "Education and training", short: "Education", description: "Helping others learn, from classrooms to workplace training." },
  { id: "health", name: "Healthcare", short: "Healthcare", description: "Caring for patients and supporting the systems that keep people well." },
  { id: "agriculture", name: "Agriculture and food", short: "Agriculture", description: "Growing, processing and distributing food and farm products." },
  { id: "operations", name: "Operations and supply chain", short: "Operations", description: "Moving goods, managing stock and keeping processes running." },
  { id: "communications", name: "Communications and public relations", short: "Communications", description: "Shaping how organisations talk with customers, media and the public." },
  { id: "trades", name: "Skilled trades and technical work", short: "Trades", description: "Hands-on technical work such as electrical, mechanical and construction." },
];

/** Eight short labels shown around the hero compass. Order maps to the compass angles. */
export const COMPASS_FAMILIES = [
  "Business",
  "Technology",
  "Creative",
  "Finance",
  "Education",
  "Healthcare",
  "Agriculture",
  "Operations",
] as const;

/** Index of the label the compass needle lands on in the illustration. */
export const COMPASS_CHOSEN_INDEX = 7;
