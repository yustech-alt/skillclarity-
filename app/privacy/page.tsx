import type { Metadata } from "next";
import { contactEmail } from "@/lib/env";

export const metadata: Metadata = { title: "Privacy policy (draft) | SkillClarity" };

export default function PrivacyPage() {
  return (
    <div className="wrap narrow legal" style={{ paddingTop: 56, paddingBottom: 72 }}>
      <p className="draft-banner" role="note">
        Draft for review. This page has not had legal review and does not claim compliance with any law. It describes how the product is designed to work.
      </p>
      <h1>Privacy policy</h1>
      <h2>What we collect</h2>
      <ul>
        <li>Your preferred name and email address when you create an account.</li>
        <li>Your discovery answers, such as interests, preferred tasks and practical constraints like devices, time and budget range.</li>
        <li>Your recommendation, roadmap progress and feedback.</li>
        <li>Basic usage events, such as completing a step, without your answers.</li>
      </ul>
      <h2>Why we collect it</h2>
      <p>To create your career report and roadmap and to save your progress. We ask for practical constraints so the roadmap stays realistic.</p>
      <h2>Who can see it</h2>
      <p>Only you can read your answers and reports. Partners and institutions see aggregate counts only. We share identifiable information with a partner only if you explicitly opt in.</p>
      <h2>AI processing</h2>
      <p>Your answers may be sent to an AI provider to produce the explanation of your result. We do not use them to infer sensitive characteristics.</p>
      <h2>Your choices</h2>
      <p>You can skip questions, edit answers and ask us to delete your account and data at <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
    </div>
  );
}
