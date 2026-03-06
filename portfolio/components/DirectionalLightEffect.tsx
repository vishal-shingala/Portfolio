"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { MotionValue } from "framer-motion";

interface DirectionalLightEffectProps {
    scrollYProgress?: MotionValue<number>;
}

export default function DirectionalLightEffect({ scrollYProgress }: DirectionalLightEffectProps) {
    const lightRef = useRef<THREE.DirectionalLight>(null);

    useFrame(() => {
        if (lightRef.current && scrollYProgress) {
            const scroll = scrollYProgress.get();
            // Start bright and fade as you scroll down
            lightRef.current.intensity = Math.max(0.5, 3.5 - scroll * 3);

            // Adjust direction while scrolling - start high on the right, move lower
            lightRef.current.position.set(20 - scroll * 10, 20 - scroll * 15, 10);
        }
    });

    return (
        <directionalLight
            ref={lightRef}
            position={[20, 20, 10]} // Coming from the right initially
            intensity={3.5}
            color="#FFEDAA" // Yellowish sunlight
        />
    );
}
