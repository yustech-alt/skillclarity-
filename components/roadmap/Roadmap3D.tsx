"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Text } from "@react-three/drei";
import { useRef, useState } from "react";
import * as THREE from "three";

function Milestone({ position, title, status, onClick }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  
  useFrame(() => {
    if (meshRef.current) {
      if (hovered) {
        meshRef.current.scale.set(1.1, 1.1, 1.1);
      } else {
        meshRef.current.scale.set(1, 1, 1);
      }
    }
  });

  const getColor = () => {
    switch (status) {
      case 'completed': return '#4f8c7b';
      case 'in_progress': return '#e7a33c';
      default: return '#8fa0b3';
    }
  };

  return (
    <group 
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={onClick}
    >
      <mesh ref={meshRef} castShadow>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshStandardMaterial 
          color={getColor()} 
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
      
      <Text
        position={[0, -0.5, 0]}
        fontSize={0.15}
        color="#eee8dd"
        anchorX="center"
        anchorY="middle"
      >
        {title}
      </Text>
    </group>
  );
}

function PathLine({ points }: any) {
  const lineRef = useRef<THREE.Line>(null);
  
  return (
    <line ref={lineRef}>
      <lineBasicMaterial 
        color="#4f8c7b" 
        transparent 
        opacity={0.5} 
      />
    </line>
  );
}

export function Roadmap3D() {
  const milestones = [
    { id: 1, position: [-2, 0, 0], title: "Understand Role", status: "completed" },
    { id: 2, position: [-1, 0.5, 0], title: "Foundational Concepts", status: "completed" },
    { id: 3, position: [0, 1, 0], title: "Essential Skills", status: "in_progress" },
    { id: 4, position: [1, 0.5, 0], title: "Practical Project", status: "not_started" },
    { id: 5, position: [2, 0, 0], title: "Review Experience", status: "not_started" },
  ];

  return (
    <div 
      style={{ 
        width: '100%', 
        height: '400px',
        position: 'relative',
        background: 'radial-gradient(circle at center, rgba(231, 163, 60, 0.1), transparent 70%)'
      }}
    >
      <Canvas shadows>
        <PerspectiveCamera makeDefault fov={50} position={[0, 0, 5]} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        
        {/* Path line connecting milestones */}
        <PathLine points={milestones.map(m => m.position)} />
        
        {/* Milestones */}
        {milestones.map((milestone) => (
          <Milestone
            key={milestone.id}
            position={milestone.position}
            title={milestone.title}
            status={milestone.status}
            onClick={() => console.log(`Clicked milestone ${milestone.id}`)}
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