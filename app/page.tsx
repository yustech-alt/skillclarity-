import Link from "next/link";
import { Briefcase, Cpu, GraduationCap, HeartPulse, Landmark, Megaphone, Palette, Sprout, Truck, Wrench, type LucideIcon } from "lucide-react";
import { EnhancedCompass } from "@/components/hero/EnhancedCompass";
import { WaitlistForm } from "@/components/landing/WaitlistForm";
import { CAREER_FAMILIES } from "@/lib/careerFamilies";
import { contactEmail } from "@/lib/env";

const FAMILY_ICONS: Record<string, LucideIcon> = {
  business: Briefcase,
  technology: Cpu,
  creative: Palette,
  finance: Landmark,
  education: GraduationCap,
  health: HeartPulse,
  agriculture: Sprout,
  operations: Truck,
  communications: Megaphone,
  trades: Wrench,
};

const FAQ = [
  {
    q: "What does SkillClarity do?",
    a: "It guides you through questions about what you enjoy and what your situation allows, then suggests one career path to explore first. You see why it was suggested, what the work involves, and a small first step to test your interest.",
  },
  {
    q: "Who is it for?",
    a: "University students, final-year students and recent graduates in Nigeria. It also suits anyone who has started learning skills and is not sure which direction fits.",
  },
  {
    q: "How are recommendations formed?",
    a: "Your answers are matched against a catalogue of career profiles. An AI model helps explain the match in plain language. Suggestions can be imperfect, so you can say when one does not feel right, and the choice stays yours.",
  },
  {
    q: "What data do you collect?",
    a: "Your name, email and your discovery answers. We ask about devices, time and budget only to shape a realistic roadmap. We do not share your answers with universities or partners unless you choose to.",
  },
  {
    q: "Does SkillClarity guarantee a job?",
    a: "No. It gives career information and exploration support. It is not a recruiter, and it cannot promise employment or income.",
  },
  {
    q: "Is it free?",
    a: "Yes. Access is free for individuals. Universities and programme partners may sponsor access for their students.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1>
              Discover more. <em>Choose with clarity.</em>
            </h1>
            <p className="lede">
              Explore career paths you may not have considered, understand what the work involves, and find a practical next step that fits your interests.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-solid" href="/signup">Start discovering</Link>
              <Link className="btn btn-ghost" href="/#how">See how it works</Link>
              <Link className="btn btn-ghost" href="/careers">Explore careers</Link>
            </div>
            <p className="hero-note">Free for individuals. Your answers stay private unless you choose to share them.</p>

          </div>
          <EnhancedCompass />
        </div>
      </section>

      <section className="section section-tint" id="how">
        <div className="wrap">
          <h2 className="section-head">Three steps from unsure to a first move</h2>
          <ol className="step-list">
            <li>
              <span className="step-index">Step 1</span>
              <h3>Discover yourself</h3>
              <p>Answer a guided set of questions about the activities you enjoy, how you like to work and what your situation allows. Skip any question and come back later.</p>
            </li>
            <li>
              <span className="step-index">Step 2</span>
              <h3>Explore a career direction</h3>
              <p>See one path to explore first, with the reasons tied to your own answers, what the work involves and what may be hard about it.</p>
            </li>
            <li>
              <span className="step-index">Step 3</span>
              <h3>Take your next step</h3>
              <p>Follow a short roadmap that fits your time, device and budget, starting with a small experiment before you commit to a course.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section" id="careers">

        <div className="wrap">
          <h2 className="section-head">Careers across many kinds of work</h2>
          <p className="section-lede">
            Many people know only a few careers. SkillClarity draws from families of work across the economy, not only technology.
          </p>
          <ul className="family-list">
            {CAREER_FAMILIES.map((family) => {
              const Icon = FAMILY_ICONS[family.id] ?? Briefcase;
              return (
                <li key={family.id}>
                  <span className="family-icon" aria-hidden="true"><Icon size={20} strokeWidth={1.6} /></span>
                  <h3>{family.name}</h3>
                  <p>{family.description}</p>
                </li>
              );
            })}
          </ul>
          <p className="family-note">
            Not every path suits every person or is equally easy to enter. Your report shows entry routes and what is required, not only job titles.
          </p>
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap">
          <h2 className="section-head">What you receive</h2>
          <ul className="receive-list">
            <li>
              <h3>A career explanation</h3>
              <p>A plain-language description of the work, the tasks people do day to day and the parts that can be difficult.</p>
            </li>
            <li>
              <h3>The reasoning</h3>
              <p>Why this path may fit, linked to the answers you gave. You can say when it does not feel right.</p>
            </li>
            <li>
              <h3>A starter roadmap</h3>
              <p>A short sequence of steps adapted to your time, device access and budget, with progress saved to your account.</p>
            </li>
            <li>
              <h3>An introduction to the career</h3>
              <p>A verified video or a written overview with its source, so you can see the work before you decide.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap sample-grid">
          <div className="sample-intro">
            <h2 className="section-head">What a result looks like</h2>
            <p>
              This example uses made-up answers to show the structure. It contains no real person, salary or job data.
            </p>
          </div>

          <article className="report" aria-label="Example report">
            <div className="report-tape">Example report, not your result</div>
            <header className="report-head">
              <p className="report-for">Prepared for an example user who likes organising and practical problem solving</p>
              <h3 className="report-title">Supply chain coordinator</h3>
              <p className="report-sub">Operations and supply chain. A path worth exploring first.</p>
            </header>
            <dl className="report-fields">
              <div>
                <dt>Why this may fit</dt>
                <dd>The example user said they like keeping lists tidy, solving scheduling puzzles and working with a small team. Coordinating orders and deliveries uses all three.</dd>
              </div>
              <div>
                <dt>What the work involves</dt>
                <dd>
                  <ul>
                    <li>Tracking orders and stock levels in a spreadsheet or system</li>
                    <li>Following up with suppliers and transport providers</li>
                    <li>Spotting delays early and proposing fixes</li>
                  </ul>
                </dd>
              </div>
              <div>
                <dt>A first step to try</dt>
                <dd>Map how an item reaches a shop you know, from supplier to shelf, in one page. Note where it could be delayed. Then decide whether the work holds your interest.</dd>
              </div>
              <div>
                <dt>Related paths</dt>
                <dd><span className="chip">Procurement</span><span className="chip">Project coordination</span></dd>
              </div>
              <div className="report-risk">
                <dt>What may be difficult</dt>
                <dd>Plans change often and delays are common. Some days are repetitive follow-up work.</dd>
              </div>
            </dl>
          </article>
        </div>
      </section>

      <section className="section section-tint" id="partners">
        <div className="wrap partner-grid">
          <div>
            <h2 className="section-head">For universities and programme partners</h2>
            <p className="section-lede">
              Help your students and participants explore careers with a free, guided experience. We are starting with small pilots.
            </p>
            <a className="btn btn-ghost" href={`mailto:${contactEmail}?subject=SkillClarity%20partnership`}>Talk to us about a pilot</a>
          </div>
          <ul className="partner-points">
            <li>
              <h3>Sponsored access</h3>
              <p>Institutions can sponsor access for a defined group, so students use it at no cost.</p>
            </li>
            <li>
              <h3>Referral partnerships</h3>
              <p>A partner gets its own link. We measure visits, sign-ups and completed discovery sessions in aggregate.</p>
            </li>
            <li>
              <h3>Privacy first</h3>
              <p>Partners do not see individual answers or reports. Sharing needs the student&apos;s explicit, optional consent.</p>
            </li>
            <li>
              <h3>Recommendations stay independent</h3>
              <p>Sponsorship never changes which career path is suggested. Partner opportunities are labelled.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="wrap">
          <h2 className="section-head">Questions people ask</h2>
          <div className="faq">
            {FAQ.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p className="faq-body">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint" id="waitlist">
        <div className="wrap narrow">
          <h2 className="section-head">Not ready to create an account?</h2>
          <p className="section-lede">Join the waitlist and we will email you when new places open.</p>
          <WaitlistForm />
        </div>
      </section>
    </>
  );
}
