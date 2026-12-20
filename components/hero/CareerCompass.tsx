"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { useMemo, useState, useSyncExternalStore, type PointerEvent } from "react";
import { useMotionPreference } from "@/components/MotionProvider";
import { COMPASS_CHOSEN_INDEX, COMPASS_FAMILIES } from "@/lib/careerFamilies";
import { LABEL_ANGLES, NEEDLE_FINAL, NEEDLE_START, SWEEP_SECONDS } from "@/components/hero/compassConfig";

const CompassScene = dynamic(() => import("@/components/hero/CompassScene"), { ssr: false });

type Mode = "pending" | "static" | "3d";

function canUseWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Checked once per page load. Wide screen, enough cores, no data saver, WebGL available. */
let capabilityCache: boolean | undefined;
function getCapable3d() {
  if (capabilityCache === undefined) {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    capabilityCache =
      window.matchMedia("(min-width: 900px)").matches &&
      (navigator.hardwareConcurrency ?? 4) >= 4 &&
      !nav.connection?.saveData &&
      canUseWebGL();
  }
  return capabilityCache;
}
const noopSubscribe = () => () => {};

export function CareerCompass() {
  const { reduced } = useMotionPreference();
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const capable3d = useSyncExternalStore(noopSubscribe, getCapable3d, () => false);
  const [sceneReady, setSceneReady] = useState(false);
  const [finished, setFinished] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const mode: Mode = !hydrated ? "pending" : !reduced && capable3d ? "3d" : "static";
  const settled = finished || reduced;

  const ticks = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => {
        const major = i % 5 === 0;
        const angle = (i / 60) * Math.PI * 2 - Math.PI / 2;
        const r1 = major ? 122 : 128;
        return {
          key: i,
          major,
          x1: 160 + Math.cos(angle) * r1,
          y1: 160 + Math.sin(angle) * r1,
          x2: 160 + Math.cos(angle) * 134,
          y2: 160 + Math.sin(angle) * 134,
        };
      }),
    [],
  );

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduced || mode !== "3d" || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 8, y: px * 10 });
  }

  const finalRotation = NEEDLE_FINAL;
  const animateStaticNeedle = mode === "static";

  return (
    <div className="hero-dial">
      <div className="dial-stage" onPointerMove={onPointerMove} onPointerLeave={() => setTilt({ x: 0, y: 0 })}>
        <div
          className={`dial${mode === "3d" && sceneReady ? " has-3d" : ""}`}
          aria-hidden="true"
          style={{ ["--tx" as string]: `${tilt.x}deg`, ["--ty" as string]: `${tilt.y}deg` }}
        >
          <svg viewBox="0 0 320 320" className="dial-svg" focusable="false">
            <circle className="ring ring-outer" cx="160" cy="160" r="148" />
            <circle className="ring ring-mid" cx="160" cy="160" r="112" />
            <circle className="ring ring-inner" cx="160" cy="160" r="74" />
            <g className="ticks">
              {ticks.map((t) => (
                <line key={t.key} className={t.major ? "major" : undefined} x1={t.x1.toFixed(2)} y1={t.y1.toFixed(2)} x2={t.x2.toFixed(2)} y2={t.y2.toFixed(2)} />
              ))}
            </g>
            {animateStaticNeedle ? (
              <motion.g
                initial={reduced ? false : { rotate: NEEDLE_START }}
                animate={{ rotate: finalRotation }}
                transition={{ duration: reduced ? 0 : SWEEP_SECONDS, ease: [0.32, 0.9, 0.24, 1] }}
                onAnimationComplete={() => setFinished(true)}
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
              >
                <path className="needle-blade" d="M160 26 L168 74 L160 90 L152 74 Z" />
                <path className="needle-tail" d="M160 294 L155 246 L165 246 Z" />
              </motion.g>
            ) : null}
          </svg>

          {mode === "3d" ? (
            <div className="dial-canvas">
              <CompassScene onReady={() => setSceneReady(true)} onSettled={() => setFinished(true)} settled={settled} />
            </div>
          ) : null}

          <ul className="orbit">
            {COMPASS_FAMILIES.map((name, i) => (
              <li
                key={name}
                className={settled && i === COMPASS_CHOSEN_INDEX ? "is-chosen" : undefined}
                style={{ ["--a" as string]: `${LABEL_ANGLES[i]}deg` }}
              >
                {name}
              </li>
            ))}
          </ul>

          <div className="dial-core" style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "40%", zIndex: 2, pointerEvents: "none" }}>
            <motion.div
              className="dial-result-inner"
              style={{ display: "grid", gap: 2, textAlign: "center" }}
              initial={false}
              animate={{ opacity: settled ? 1 : 0, y: settled ? 0 : 6 }}
              transition={{ duration: reduced ? 0 : 0.6 }}
            >
              <span style={{ font: "11px var(--mono)", color: "var(--haze)" }}>Starting point</span>
              <strong style={{ font: "600 clamp(18px, 2.2vw, 24px)/1.1 var(--display)", color: "var(--amber)" }}>Operations</strong>
              <span style={{ font: "11px var(--mono)", color: "var(--haze)" }}>worth exploring</span>
            </motion.div>
          </div>
        </div>
      </div>
      <p className="dial-caption">Illustration of the discovery moment. Not a real result.</p>
      <p className="sr-only">
        A compass lists career areas including business, technology, creative work, finance, education, healthcare, agriculture and operations, and its needle settles on one as an example.
      </p>
    </div>
  );
}
