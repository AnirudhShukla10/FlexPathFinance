import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Torus, Text } from "@react-three/drei";
import * as THREE from "three";

const SpinningTorus = () => {
  const torusRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (torusRef.current) {
      torusRef.current.rotation.x = state.clock.elapsedTime * 0.5;
      torusRef.current.rotation.y = state.clock.elapsedTime * 0.8;
      torusRef.current.rotation.z = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <group>
      <Torus ref={torusRef} args={[1, 0.3, 16, 100]}>
        <meshStandardMaterial 
          color="#FFD700" 
          metalness={0.8}
          roughness={0.2}
          emissive="#FFD700"
          emissiveIntensity={0.2}
        />
      </Torus>
      <Text
        position={[0, -2, 0]}
        fontSize={0.3}
        color="#FFFFFF"
        anchorX="center"
        anchorY="middle"
      >
        Loading...
      </Text>
    </group>
  );
};

interface LoadingSpinner3DProps {
  message?: string;
  className?: string;
}

export const LoadingSpinner3D = ({ message = "Loading...", className }: LoadingSpinner3DProps) => {
  return (
    <div className={`h-64 w-full flex items-center justify-center ${className}`}>
      <div className="text-center">
        <div className="h-48 w-48 mx-auto">
          <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
            <ambientLight intensity={0.4} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} />
            <SpinningTorus />
          </Canvas>
        </div>
        <p className="text-lg font-semibold text-muted-foreground mt-4">{message}</p>
      </div>
    </div>
  );
};