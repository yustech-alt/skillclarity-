import Link from "next/link";
import { MotionToggle } from "@/components/MotionToggle";
import { contactEmail } from "@/lib/env";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-inner">
        <div className="foot-row">
          <p>A project by Yusuf Media.</p>
          <ul className="foot-links">
            <li><a href={`mailto:${contactEmail}`}>{contactEmail}</a></li>
            <li><Link href="/privacy">Privacy policy (draft)</Link></li>
            <li><Link href="/terms">Terms (draft)</Link></li>
          </ul>
          <MotionToggle />
        </div>
        <p className="foot-disclaimer">
          SkillClarity offers career information and exploration support. It does not guarantee employment, act as a recruiter, or provide a formal psychological assessment.
        </p>
      </div>
    </footer>
  );
}
