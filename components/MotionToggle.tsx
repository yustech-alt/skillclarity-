"use client";

import { useMotionPreference } from "@/components/MotionProvider";

export function MotionToggle() {
  const { manual, toggleManual } = useMotionPreference();
  return (
    <button type="button" className="motion-toggle" aria-pressed={manual} onClick={toggleManual}>
      {manual ? "Motion reduced" : "Reduce motion"}
    </button>
  );
}
