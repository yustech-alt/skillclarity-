"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Text } from "@react-three/drei";
import { useRef, useState } from "react";
import * as THREE from "three";

function CareerCard({ position, career, isActive, onClick }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  
  useFrame(() => {
    if (meshRef.current) {
      if (isActive) {
        const scale = 1.1 + Math.sin(Date.now() * 0.005) * 0.05;
        meshRef.current.scale.set(scale, scale, scale);
      } else if (hovered) {
        meshRef.current.scale.set(1.05, 1.05, 1.05);
      } else {
        meshRef.current.scale.set(1, 1, 1);
      }
    }
  });

  return (
    <group 
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={onClick}
    >
      <mesh ref={meshRef} castShadow>
        <boxGeometry args={[1.5, 2, 0.1]} />
        <meshStandardMaterial 
          color={isActive ? "#e7a33c" : "#0b1420"} 
          metalness={0.3}
          roughness={0.7}
        />
      </mesh>
      
      <Text
        position={[0, 0.7, 0.06]}
        fontSize={0.15}
        color={isActive ? "#0b1420" : "#e7a33c"}
        anchorX="center"
        anchorY="middle"
      >
        {career.title}
      </Text>
      
      <Text
        position={[0, 0.3, 0.06]}
        fontSize={0.1}
        color={isActive ? "#0b1420" : "#8fa0b3"}
        anchorX="center"
        anchorY="middle"
      >
        {career.category}
      </Text>
    </group>
  );
}

export function Recommendation3D({ primaryCareer, alternativeCareers }: any) {
  const [activeCareer, setActiveCareer] = useState(0);
  
  const careers = [
    { title: primaryCareer.title, category: primaryCareer.category },
    ...alternativeCareers.map((c: any) => ({ title: c.title, category: c.category }))
  ];

  return (
    <div 
      style={{ 
        width: '100%', 
        height: '400px',
        position: 'relative',
        background: 'radial-gradient(circle at 30% 30%, rgba(79, 140, 123, 0.1), transparent 70%), radial-gradient(circle at 70% 70%, rgba(231, 163, 60, 0.1), transparent 70%)'
      }}
    >
      <Canvas shadows>
        <PerspectiveCamera makeDefault fov={50} position={[0, 0, 5]} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        
        {/* Primary career card */}
        <CareerCard
          position={[0, 0, 0]}
          career={careers[0]}
          isActive={activeCareer === 0}
          onClick={() => setActiveCareer(0)}
        />
        
        {/* Alternative career cards */}
        {careers.slice(1).map((career, index) => (
          <CareerCard
            key={index + 1}
            position={[-2 + index * 2, -1, 0]}
            career={career}
            isActive={activeCareer === index + 1}
            onClick={() => setActiveCareer(index + 1)}
          />
        ))}
        
        <OrbitControls 
          enableZoom={true} 
          enablePan={false}
          minDistance={3}
          maxDistance={8}
        />
      </Canvas>
    </div>
  );
}