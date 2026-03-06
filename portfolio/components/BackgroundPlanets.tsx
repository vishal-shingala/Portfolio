"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function BackgroundPlanets() {
    const groupRef = useRef<THREE.Group>(null);
    const sunRef = useRef<THREE.Mesh>(null);
    const mercuryRef = useRef<THREE.Mesh>(null);
    const venusRef = useRef<THREE.Mesh>(null);
    const earthRef = useRef<THREE.Mesh>(null);
    const marsRef = useRef<THREE.Mesh>(null);
    const jupiterRef = useRef<THREE.Mesh>(null);
    const saturnRef = useRef<THREE.Mesh>(null);
    const saturnRingsRef = useRef<THREE.Mesh>(null);
    const uranusRef = useRef<THREE.Mesh>(null);
    const neptuneRef = useRef<THREE.Mesh>(null);

    useFrame((state, delta) => {
        const time = state.clock.getElapsedTime();

        if (groupRef.current) {
            // Very slowly tilt and rotate the entire solar system
            groupRef.current.rotation.x = Math.PI / 8; // slight tilt
            groupRef.current.rotation.y += delta * 0.01;
        }

        // Sun spin
        if (sunRef.current) sunRef.current.rotation.y += delta * 0.05;

        // Helper function for orbit and rotation
        const updatePlanet = (
            ref: React.RefObject<THREE.Mesh | null>,
            distance: number,
            speed: number,
            rotationSpeed: number,
            offset: number = 0
        ) => {
            if (ref.current) {
                ref.current.position.x = Math.sin(time * speed + offset) * distance;
                ref.current.position.z = Math.cos(time * speed + offset) * distance;
                ref.current.rotation.y += delta * rotationSpeed;
            }
        };

        // Orbits: distance, orbit speed, rotation speed, arbitrary offset
        updatePlanet(mercuryRef, 4, 0.4, 0.1, 0);
        updatePlanet(venusRef, 6, 0.3, 0.08, 2);
        updatePlanet(earthRef, 8, 0.25, 0.2, 4);
        updatePlanet(marsRef, 10, 0.2, 0.15, 1);
        updatePlanet(jupiterRef, 15, 0.1, 0.4, 3);

        // Saturn is special due to rings
        updatePlanet(saturnRef, 20, 0.08, 0.35, 5);
        if (saturnRef.current && saturnRingsRef.current) {
            saturnRingsRef.current.position.copy(saturnRef.current.position);
            saturnRingsRef.current.rotation.x = Math.PI / 2.2;
            saturnRingsRef.current.rotation.y += delta * 0.1;
        }

        updatePlanet(uranusRef, 25, 0.06, 0.2, 2.5);
        updatePlanet(neptuneRef, 30, 0.05, 0.2, 5.5);
    });

    return (
        <group ref={groupRef} position={[0, -2, -15]}>
            <ambientLight intensity={0.15} />
            <pointLight position={[0, 0, 0]} intensity={2.5} distance={100} color="#FFEDAA" />

            {/* Sun */}
            <mesh ref={sunRef} position={[0, 0, 0]}>
                <sphereGeometry args={[2.5, 32, 32]} />
                <meshBasicMaterial color="#ffaa00" />
            </mesh>
            {/* Sun Glow */}
            <mesh position={[0, 0, 0]}>
                <sphereGeometry args={[2.7, 32, 32]} />
                <meshBasicMaterial color="#ff8800" transparent opacity={0.2} blending={THREE.AdditiveBlending} />
            </mesh>

            {/* Mercury */}
            <mesh ref={mercuryRef}>
                <sphereGeometry args={[0.3, 32, 32]} />
                <meshStandardMaterial color="#888888" roughness={0.8} />
            </mesh>

            {/* Venus */}
            <mesh ref={venusRef}>
                <sphereGeometry args={[0.5, 32, 32]} />
                <meshStandardMaterial color="#f5d76e" roughness={0.6} />
            </mesh>

            {/* Earth */}
            <mesh ref={earthRef}>
                <sphereGeometry args={[0.6, 32, 32]} />
                <meshStandardMaterial color="#2b82c9" roughness={0.5} metalness={0.1} />
            </mesh>

            {/* Mars */}
            <mesh ref={marsRef}>
                <sphereGeometry args={[0.4, 32, 32]} />
                <meshStandardMaterial color="#c1440e" roughness={0.7} />
            </mesh>

            {/* Jupiter */}
            <mesh ref={jupiterRef}>
                <sphereGeometry args={[1.4, 32, 32]} />
                <meshStandardMaterial color="#d39c7e" roughness={0.6} />
            </mesh>

            {/* Saturn */}
            <mesh ref={saturnRef}>
                <sphereGeometry args={[1.2, 32, 32]} />
                <meshStandardMaterial color="#eaddb5" roughness={0.5} />
            </mesh>
            {/* Saturn Rings */}
            <mesh ref={saturnRingsRef}>
                <ringGeometry args={[1.5, 2.5, 64]} />
                <meshStandardMaterial color="#c5b083" side={THREE.DoubleSide} transparent opacity={0.8} roughness={0.8} />
            </mesh>

            {/* Uranus */}
            <mesh ref={uranusRef}>
                <sphereGeometry args={[0.9, 32, 32]} />
                <meshStandardMaterial color="#a1c6ea" roughness={0.4} />
            </mesh>

            {/* Neptune */}
            <mesh ref={neptuneRef}>
                <sphereGeometry args={[0.85, 32, 32]} />
                <meshStandardMaterial color="#4b70dd" roughness={0.4} />
            </mesh>
        </group>
    );
}
