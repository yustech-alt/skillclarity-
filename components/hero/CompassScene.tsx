"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { COMPASS_CHOSEN_INDEX, COMPASS_FAMILIES } from "@/lib/careerFamilies";
import { LABEL_ANGLES, NEEDLE_FINAL, NEEDLE_START, ORBIT_UNITS, SWEEP_SECONDS } from "@/components/hero/compassConfig";

const AMBER = "#e7a33c";
const TEAL = "#4f8c7b";
const HAZE = "#8fa0b3";

function easeOut(p: number) {
  // Fast sweep, slow settle, small overshoot near the end.
  const c1 = 1.1;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
}

function Compass({ onSettled, settled }: { onSettled: () => void; settled: boolean }) {
  const size = useThree((state) => state.size);
  const needle = useRef<THREE.Group>(null);
  const start = useRef<number | null>(null);
  const done = useRef(false);

  const nodes = useMemo(
    () =>
      LABEL_ANGLES.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return [Math.cos(rad) * ORBIT_UNITS, -Math.sin(rad) * ORBIT_UNITS, 0] as [number, number, number];
      }),
    [],
  );

  useFrame((state) => {
    const group = needle.current;
    if (!group) return;
    if (start.current === null) start.current = state.clock.elapsedTime;
    const p = Math.min((state.clock.elapsedTime - start.current) / SWEEP_SECONDS, 1);
    const deg = NEEDLE_START + (NEEDLE_FINAL - NEEDLE_START) * easeOut(p);
    group.rotation.z = -(deg * Math.PI) / 180;
    if (p >= 1 && !done.current) {
      done.current = true;
      onSettled();
    }
  });

  const scale = size.width / 320;

  return (
    <group scale={scale}>
      <ambientLight intensity={1.1} />
      <directionalLight position={[-120, 160, 220]} intensity={2.2} />
      <pointLight position={[100, -80, 120]} intensity={1.2} color={TEAL} />

      <mesh>
        <torusGeometry args={[148, 0.9, 12, 160]} />
        <meshStandardMaterial color={HAZE} metalness={0.3} roughness={0.5} transparent opacity={0.55} />
      </mesh>
      <mesh>
        <torusGeometry args={[112, 1.3, 12, 160]} />
        <meshStandardMaterial color={TEAL} metalness={0.4} roughness={0.45} transparent opacity={0.75} />
      </mesh>
      <mesh>
        <torusGeometry args={[74, 1.6, 12, 128]} />
        <meshStandardMaterial color={AMBER} metalness={0.5} roughness={0.35} transparent opacity={0.55} />
      </mesh>

      {nodes.map((position, index) => {
        const chosen = settled && index === COMPASS_CHOSEN_INDEX;
        return (
          <mesh key={COMPASS_FAMILIES[index]} position={position} scale={chosen ? 1.5 : 1}>
            <sphereGeometry args={[4.2, 20, 20]} />
            <meshStandardMaterial color={chosen ? AMBER : HAZE} metalness={0.3} roughness={0.4} emissive={chosen ? AMBER : "#000000"} emissiveIntensity={chosen ? 0.4 : 0} />
          </mesh>
        );
      })}

      <group ref={needle} rotation={[0, 0, -(NEEDLE_START * Math.PI) / 180]}>
        <mesh position={[0, 102, 0]}>
          <coneGeometry args={[7, 64, 4]} />
          <meshStandardMaterial color={AMBER} metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[0, -110, 0]} rotation={[0, 0, Math.PI]}>
          <coneGeometry args={[5, 48, 4]} />
          <meshStandardMaterial color={HAZE} metalness={0.4} roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
}

export default function CompassScene({
  onReady,
  onSettled,
  settled,
}: {
  onReady: () => void;
  onSettled: () => void;
  settled: boolean;
}) {
  const ready = useRef(false);
  useEffect(() => {
    return () => {
      ready.current = false;
    };
  }, []);

  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 500], zoom: 1, near: 1, far: 1500 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      onCreated={() => {
        if (!ready.current) {
          ready.current = true;
          onReady();
        }
      }}
    >
      <Compass onSettled={onSettled} settled={settled} />
    </Canvas>
  );
}
