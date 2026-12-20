import Link from "next/link";

export function Logo() {
  return (
    <Link className="wordmark" href="/" aria-label="SkillClarity home">
      <svg className="wordmark-dial" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10.5" />
        <path d="M12 3.5 L14 12 L12 20.5 L10 12 Z" />
      </svg>
      <span>
        Skill<em>Clarity</em>
      </span>
    </Link>
  );
}
