"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Text } from "@react-three/drei";
import { useRef, useState } from "react";
import * as THREE from "three";

function CareerNode({ position, color, label, onClick, isActive }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  
  useFrame(() => {
    if (meshRef.current) {
      // Pulsing effect when active
      if (isActive) {
        const scale = 1.2 + Math.sin(Date.now() * 0.005) * 0.1;
        meshRef.current.scale.set(scale, scale, scale);
      } else if (hovered) {
        // Slight scaling on hover
        meshRef.current.scale.set(1.1, 1.1, 1.1);
      } else {
        // Return to normal scale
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
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial 
          color={color} 
          metalness={0.7}
          roughness={0.3}
          emissive={isActive ? color : "#000000"}
          emissiveIntensity={isActive ? 0.3 : 0}
        />
      </mesh>
      
      {hovered && (
        <Text
          position={[0, 0.6, 0]}
          fontSize={0.2}
          color="#e7a33c"
          anchorX="center"
          anchorY="middle"
        >
          {label}
        </Text>
      )}
    </group>
  );
}

function ConnectionLines({ nodes }: any) {
  return (
    <line>
      <lineBasicMaterial 
        color="#4f8c7b" 
        transparent 
        opacity={0.3} 
      />
    </line>
  );
}

export function DiscoveryHub3D() {
  const [activeNode, setActiveNode] = useState<number | null>(null);
  
  const careerNodes = [
    { id: 1, position: [2, 0, 0], color: "#e7a33c", label: "Business" },
    { id: 2, position: [1, 1.7, 0], color: "#4f8c7b", label: "Technology" },
    { id: 3, position: [-1, 1.7, 0], color: "#8fa0b3", label: "Creative" },
    { id: 4, position: [-2, 0, 0], color: "#e7a33c", label: "Finance" },
    { id: 5, position: [-1, -1.7, 0], color: "#4f8c7b", label: "Education" },
    { id: 6, position: [1, -1.7, 0], color: "#8fa0b3", label: "Healthcare" },
    { id: 7, position: [0, 0, 2], color: "#e7a33c", label: "Agriculture" },
    { id: 8, position: [0, 0, -2], color: "#4f8c7b", label: "Operations" },
  ];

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
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        {/* Career nodes */}
        {careerNodes.map((node) => (
          <CareerNode
            key={node.id}
            position={node.position}
            color={node.color}
            label={node.label}
            onClick={() => setActiveNode(node.id === activeNode ? null : node.id)}
            isActive={node.id === activeNode}
          />
        ))}
        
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