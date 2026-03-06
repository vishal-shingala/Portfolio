"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

export default function Astronaut() {
    const meshRef = useRef<THREE.Mesh>(null);

    // Simple placeholder for an astronaut: a TorusKnot to look "spaceship-like"
    // For a real model, we would use useGLTF("/astronaut.glb")

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
            meshRef.current.rotation.y += 0.005;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <mesh ref={meshRef} position={[2, 0, 0]}>
                <torusKnotGeometry args={[1, 0.3, 128, 16]} />
                <meshStandardMaterial color="#6a0dad" wireframe />
            </mesh>
        </Float>
    );
}
