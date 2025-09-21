import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";
import * as THREE from "three";

interface ChartData {
  label: string;
  value: number;
  color: string;
}

interface FinancialChart3DProps {
  data: ChartData[];
  type: "pie" | "bar" | "line";
  title: string;
  className?: string;
}

// 3D Bar Chart Component
const Bar3D = ({ position, height, color, label }: { 
  position: [number, number, number]; 
  height: number; 
  color: string; 
  label: string;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      meshRef.current.scale.y = hovered ? height * 1.1 : height;
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[0.8, 1, 0.8]} />
        <meshStandardMaterial 
          color={color} 
          metalness={0.3}
          roughness={0.4}
          emissive={hovered ? color : "#000000"}
          emissiveIntensity={hovered ? 0.2 : 0}
        />
      </mesh>
      <Text
        position={[0, -0.8, 0]}
        fontSize={0.2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
      <Text
        position={[0, height + 0.3, 0]}
        fontSize={0.15}
        color={color}
        anchorX="center"
        anchorY="middle"
      >
        ₹{(height * 100000).toLocaleString()}
      </Text>
    </group>
  );
};

// 3D Pie Segment Component
const PieSegment = ({ 
  startAngle, 
  endAngle, 
  radius, 
  color, 
  label, 
  value 
}: { 
  startAngle: number; 
  endAngle: number; 
  radius: number; 
  color: string; 
  label: string;
  value: number;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.scale.setScalar(hovered ? 1.05 : 1);
    }
  });

  // Create pie segment geometry
  const geometry = new THREE.RingGeometry(0.2, radius, 8, 1, startAngle, endAngle - startAngle);
  
  return (
    <group>
      <mesh
        ref={meshRef}
        geometry={geometry}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial 
          color={color}
          metalness={0.2}
          roughness={0.8}
          emissive={hovered ? color : "#000000"}
          emissiveIntensity={hovered ? 0.3 : 0}
        />
      </mesh>
      <Text
        position={[
          Math.cos((startAngle + endAngle) / 2) * (radius + 0.5),
          Math.sin((startAngle + endAngle) / 2) * (radius + 0.5),
          0.1
        ]}
        fontSize={0.15}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </group>
  );
};

// Floating particles background
const Particles = () => {
  const particlesRef = useRef<THREE.Points>(null);
  
  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  const particleCount = 100;
  const positions = new Float32Array(particleCount * 3);
  
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#FFD700" transparent opacity={0.6} />
    </points>
  );
};

export const FinancialChart3D = ({ data, type, title, className }: FinancialChart3DProps) => {
  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className={`chart-container h-96 w-full ${className}`}>
      <h3 className="text-lg font-semibold text-center mb-4 gradient-text">{title}</h3>
      <Canvas camera={{ position: [5, 5, 5], fov: 60 }}>
        <ambientLight intensity={0.4} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <Particles />
        
        {type === "bar" && (
          <group>
            {data.map((item, index) => (
              <Bar3D
                key={item.label}
                position={[(index - data.length / 2) * 1.5, 0, 0]}
                height={item.value / maxValue * 3}
                color={item.color}
                label={item.label}
              />
            ))}
          </group>
        )}

        {type === "pie" && (
          <group rotation={[Math.PI / 2, 0, 0]}>
            {data.map((item, index) => {
              const total = data.reduce((sum, d) => sum + d.value, 0);
              const startAngle = data.slice(0, index).reduce((sum, d) => sum + (d.value / total) * Math.PI * 2, 0);
              const endAngle = startAngle + (item.value / total) * Math.PI * 2;
              
              return (
                <PieSegment
                  key={item.label}
                  startAngle={startAngle}
                  endAngle={endAngle}
                  radius={2}
                  color={item.color}
                  label={item.label}
                  value={item.value}
                />
              );
            })}
          </group>
        )}

        <OrbitControls enableZoom={true} enablePan={false} />
      </Canvas>
    </div>
  );
};