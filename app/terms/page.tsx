import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms (draft) | SkillClarity" };

export default function TermsPage() {
  return (
    <div className="wrap narrow legal" style={{ paddingTop: 56, paddingBottom: 72 }}>
      <p className="draft-banner" role="note">
        Draft for review. These terms have not had legal review.
      </p>
      <h1>Terms of use</h1>
      <h2>What SkillClarity is</h2>
      <p>SkillClarity provides career information and exploration support. Recommendations are suggestions to explore. They are not a guarantee of employment or income, a recruitment service, or a formal psychological assessment.</p>
      <h2>Your account</h2>
      <p>Keep your sign-in details private. Give accurate information so your report is useful.</p>
      <h2>Content</h2>
      <p>Career profiles in this build are drafts that still need review. Where we link to outside resources, we are not responsible for their content.</p>
      <h2>Changes</h2>
      <p>We may update these terms. We will show the date of the latest version here.</p>
    </div>
  );
}
