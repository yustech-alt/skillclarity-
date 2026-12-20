"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, PresentationControls, ContactShadows, Environment, Float } from "@react-three/drei";
import { useRef, useState, useEffect } from "react";
import * as THREE from "three";

function CompassModel({ hovered, ...props }: { hovered: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      // Gentle rotation animation
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
      
      // Subtle bobbing effect when hovered
      if (hovered && groupRef.current.position) {
        groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.05;
      }
    }
  });

  return (
    <group ref={groupRef} {...props} dispose={null}>
      {/* Outer ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.8, 0.08, 16, 64]} />
        <meshStandardMaterial 
          color="#4f8c7b" 
          metalness={0.3}
          roughness={0.4}
        />
      </mesh>
      
      {/* Middle ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.3, 0.06, 16, 64]} />
        <meshStandardMaterial 
          color="#e7a33c" 
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>
      
      {/* Inner ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.9, 0.04, 16, 64]} />
        <meshStandardMaterial 
          color="#0b1420" 
          metalness={0.7}
          roughness={0.2}
        />
      </mesh>
      
      {/* Compass needle */}
      <group rotation={[0, 0, Math.PI / 4]}>
        <mesh ref={meshRef}>
          <coneGeometry args={[0.08, 0.8, 32]} />
          <meshStandardMaterial 
            color="#e7a33c" 
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0, -0.4, 0]}>
          <coneGeometry args={[0.08, 0.8, 32]} />
          <meshStandardMaterial 
            color="#8fa0b3" 
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>
      </group>
      
      {/* Center sphere */}
      <mesh>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshStandardMaterial 
          color="#0b1420" 
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
    </group>
  );
}

function FloatingLabels() {
  const labels = [
    { position: [2.5, 1, 0], text: "Business" },
    { position: [2, -1.5, 0.5], text: "Technology" },
    { position: [-1, 2, -0.5], text: "Creative" },
    { position: [-2.5, -0.5, 0], text: "Finance" },
    { position: [0, 2.5, 0.5], text: "Education" },
    { position: [1.5, 0, -2], text: "Healthcare" },
    { position: [-2, -1, 1], text: "Agriculture" },
    { position: [0, -2, -1], text: "Operations" },
  ];
  
  return (
    <>
      {labels.map((label, index) => (
        <Float key={index} speed={1} rotationIntensity={0.5} floatIntensity={0.5}>
          <mesh position={label.position as [number, number, number]}>
            <boxGeometry args={[0.8, 0.3, 0.1]} />
            <meshStandardMaterial 
              color="#0b1420" 
              transparent 
              opacity={0.8}
              metalness={0.2}
              roughness={0.7}
            />
          </mesh>
          <text3D
            position={[-0.35, -0.05, 0.06]}
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.15}
            height={0.01}
          >
            {label.text}
            <meshStandardMaterial color="#e7a33c" />
          </text3D>
        </Float>
      ))}
    </>
  );
}

export function EnhancedCompass() {
  const [hovered, setHovered] = useState(false);
  
  return (
    <div 
      className="enhanced-compass-container"
      style={{ 
        width: '100%', 
        height: '400px',
        position: 'relative',
        cursor: hovered ? 'pointer' : 'default'
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Canvas shadows>
        <PresentationControls 
          global 
          zoom={0.8} 
          rotation={[0, -Math.PI / 4, 0]} 
          polar={[0, Math.PI / 4]} 
          azimuth={[-Math.PI / 4, Math.PI / 4]}
        >
          <PerspectiveCamera makeDefault fov={50} position={[0, 0, 5]} />
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          <ContactShadows opacity={0.4} scale={10} blur={1} far={10} />
          <CompassModel hovered={hovered} />
          <FloatingLabels />
          <Environment preset="city" />
        </PresentationControls>
        <OrbitControls enableZoom={false} />
      </Canvas>
      
      <style jsx>{`
        .enhanced-compass-container {
          background: radial-gradient(circle at 30% 30%, rgba(79, 140, 123, 0.1), transparent 70%),
                      radial-gradient(circle at 70% 70%, rgba(231, 163, 60, 0.1), transparent 70%);
        }
      `}</style>
    </div>
  );
}