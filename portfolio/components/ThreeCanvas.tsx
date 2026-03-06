"use client";

import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { ReactNode } from "react";
import BackgroundPlanets from "./BackgroundPlanets";

import { MotionValue } from "framer-motion";

interface ThreeCanvasProps {
    children?: ReactNode;
    scrollYProgress?: MotionValue<number>;
}

export default function ThreeCanvas({ children }: ThreeCanvasProps) {
    return (
        <div className="absolute inset-0 z-0 h-screen w-full pointer-events-none">
            <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                <BackgroundPlanets />
                {children}
            </Canvas>
        </div>
    );
}
