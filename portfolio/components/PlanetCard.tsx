"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

interface PlanetCardProps {
    color: string;
    onClick: () => void;
}

function Planet({ color }: { color: string }) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += 0.005;
            meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
        }
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <mesh ref={meshRef}>
                <sphereGeometry args={[2, 64, 64]} />
                <meshStandardMaterial
                    color={color}
                    roughness={0.4}
                    metalness={0.6}
                    wireframe={false}
                />
                {/* Atmosphere glow */}
                <mesh>
                    <sphereGeometry args={[2.1, 32, 32]} />
                    <meshBasicMaterial color={color} transparent opacity={0.1} />
                </mesh>
            </mesh>
        </Float>
    );
}

export default function PlanetCard({ color, onClick }: PlanetCardProps) {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            className="w-full h-64 relative cursor-pointer group"
            onClick={onClick}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <div className={`absolute inset-0 transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10 flex items-end justify-center pb-4 rounded-xl">
                    <span className="text-white font-medium tracking-wide">View Coordinates</span>
                </div>
            </div>
            <Canvas camera={{ position: [0, 0, 6], fov: 45 }} className="rounded-xl overflow-hidden bg-black/20 border border-white/5 group-hover:border-white/20 transition-colors">
                <ambientLight intensity={1.5} />
                <directionalLight position={[5, 5, 5]} intensity={2} color="#ffffff" />
                <pointLight position={[-5, -5, -5]} intensity={1} color={color} />
                <Planet color={color} />
            </Canvas>
        </div>
    );
}
