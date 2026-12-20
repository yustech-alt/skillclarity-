const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const PASSWORD_MIN = 8;

export function validateEmail(value: string): string | undefined {
  if (!EMAIL_RE.test(value.trim())) return "Enter a complete email address, such as you@example.com.";
  return undefined;
}

export function validatePassword(value: string): string | undefined {
  if (value.length < PASSWORD_MIN) return `Use at least ${PASSWORD_MIN} characters.`;
  return undefined;
}

export function validateName(value: string): string | undefined {
  const name = value.trim();
  if (name.length < 1) return "Enter the name you want us to use.";
  if (name.length > 80) return "Use 80 characters or fewer.";
  return undefined;
}

export function readReferralCookie(): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.split("; ").find((row) => row.startsWith("sc_ref="));
  if (!match) return undefined;
  const value = decodeURIComponent(match.slice("sc_ref=".length));
  return /^[a-z0-9-]{3,40}$/.test(value) ? value : undefined;
}
