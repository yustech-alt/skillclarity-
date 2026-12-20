"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Text } from "@react-three/drei";
import { useRef, useState } from "react";
import * as THREE from "three";

function DashboardWidget({ position, title, value, icon, color }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  
  useFrame(() => {
    if (meshRef.current) {
      if (hovered) {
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
    >
      <mesh ref={meshRef} castShadow>
        <boxGeometry args={[1.8, 1.2, 0.1]} />
        <meshStandardMaterial 
          color="#0b1420" 
          metalness={0.2}
          roughness={0.8}
        />
      </mesh>
      
      <Text
        position={[0, 0.3, 0.06]}
        fontSize={0.15}
        color="#e7a33c"
        anchorX="center"
        anchorY="middle"
      >
        {title}
      </Text>
      
      <Text
        position={[0, 0, 0.06]}
        fontSize={0.25}
        color={color || "#8fa0b3"}
        anchorX="center"
        anchorY="middle"
      >
        {value}
      </Text>
    </group>
  );
}

function ProgressRing({ position, progress }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.z = Math.PI * 2 * progress;
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.5, 0.1, 16, 64, Math.PI * 2 * progress]} />
        <meshStandardMaterial 
          color="#4f8c7b" 
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>
      
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.5, 0.1, 16, 64]} />
        <meshStandardMaterial 
          color="#0b1420" 
          metalness={0.2}
          roughness={0.8}
          transparent
          opacity={0.5}
        />
      </mesh>
    </group>
  );
}

export function Dashboard3D({ stats }: any) {
  return (
    <div 
      style={{ 
        width: '100%', 
        height: '500px',
        position: 'relative',
        background: 'radial-gradient(circle at center, rgba(79, 140, 123, 0.1), transparent 70%)'
      }}
    >
      <Canvas shadows>
        <PerspectiveCamera makeDefault fov={50} position={[0, 0, 8]} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        
        {/* Stats widgets */}
        <DashboardWidget
          position={[-2, 1, 0]}
          title="Total Users"
          value={stats.totalUsers || "0"}
          color="#e7a33c"
        />
        
        <DashboardWidget
          position={[0, 1, 0]}
          title="Sessions Completed"
          value={stats.sessionsCompleted || "0"}
          color="#4f8c7b"
        />
        
        <DashboardWidget
          position={[2, 1, 0]}
          title="Recommendations"
          value={stats.recommendations || "0"}
          color="#8fa0b3"
        />
        
        {/* Progress visualization */}
        <ProgressRing
          position={[0, -1, 0]}
          progress={stats.completionRate || 0}
        />
        
        <Text
          position={[0, -1.8, 0.06]}
          fontSize={0.15}
          color="#eee8dd"
          anchorX="center"
          anchorY="middle"
        >
          Overall Completion Rate
        </Text>
        
        <OrbitControls 
          enableZoom={true} 
          enablePan={false}
          minDistance={5}
          maxDistance={10}
        />
      </Canvas>
    </div>
  );
}