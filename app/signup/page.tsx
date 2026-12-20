import type { Metadata } from "next";
import { SignUpForm } from "@/components/auth/SignUpForm";

export const metadata: Metadata = { title: "Create your account | SkillClarity" };

export default function SignUpPage() {
  return (
    <div className="wrap auth-page">
      <SignUpForm />
    </div>
  );
}
