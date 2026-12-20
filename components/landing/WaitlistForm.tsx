"use client";

import { useState, type FormEvent } from "react";
import { formspreeId } from "@/lib/env";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
type Status = "idle" | "sending" | "done" | "error" | "invalid" | "unavailable";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim().toLowerCase();
    if (!EMAIL_RE.test(value)) {
      setStatus("invalid");
      return;
    }
    if (!formspreeId) {
      setStatus("unavailable");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email: value, source: "waitlist-next", referrer: document.referrer }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p className="msg msg-done" role="status">
        You are on the list. We will email you when new places open.
      </p>
    );
  }

  const message =
    status === "invalid"
      ? "That email address is not complete. Check it and try again."
      : status === "error"
        ? "That did not save. Check your connection and try once more."
        : status === "unavailable"
          ? "The waitlist is not configured in this environment."
          : "";

  return (
    <form className="capture" onSubmit={onSubmit} noValidate>
      <label className="capture-label" htmlFor="waitlist-email">Your email</label>
      <div className="capture-row">
        <input
          id="waitlist-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={status === "invalid"}
          aria-describedby="waitlist-msg"
          required
        />
        <button className="btn btn-solid" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Saving\u2026" : "Join the waitlist"}
        </button>
      </div>
      <p className="capture-note">One email when places open. You can unsubscribe at any time.</p>
      <p id="waitlist-msg" className={message ? "msg msg-error" : "sr-only"} role="status" aria-live="polite">
        {message}
      </p>
    </form>
  );
}
