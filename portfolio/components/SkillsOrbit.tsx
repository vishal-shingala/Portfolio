"use client";

import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaPython, FaDocker, FaDatabase, FaAws } from "react-icons/fa";
import { SiTypescript, SiTailwindcss, SiNextdotjs, SiGraphql } from "react-icons/si";

const orbits = [
    {
        radius: 120,
        duration: 20,
        items: [
            { icon: FaReact, color: "#61DAFB", name: "React" },
            { icon: SiNextdotjs, color: "#FFFFFF", name: "Next.js" },
            { icon: SiTypescript, color: "#3178C6", name: "TypeScript" },
            { icon: SiTailwindcss, color: "#06B6D4", name: "Tailwind" },
        ]
    },
    {
        radius: 200,
        duration: 30,
        reverse: true,
        items: [
            { icon: FaNodeJs, color: "#339933", name: "Node.js" },
            { icon: FaPython, color: "#3776AB", name: "Python" },
            { icon: FaDatabase, color: "#e34c26", name: "Database" },
            { icon: SiGraphql, color: "#E10098", name: "GraphQL" },
        ]
    },
    {
        radius: 280,
        duration: 40,
        items: [
            { icon: FaDocker, color: "#2496ED", name: "Docker" },
            { icon: FaAws, color: "#FF9900", name: "AWS" },
        ]
    }
];

export default function SkillsOrbit() {
    return (
        <section id="skills" className="min-h-screen w-full flex flex-col items-center justify-center py-24 relative z-10 px-4 overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
            >
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-spaceCyan to-spacePurple">Tech Constellation</span>
                </h2>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                    The technologies orbiting my development core.
                </p>
            </motion.div>

            <div className="relative flex items-center justify-center w-[600px] h-[600px] scale-75 md:scale-100">
                {/* Core Sun */}
                <div className="absolute z-20 w-24 h-24 rounded-full bg-gradient-to-br from-spacePurple to-spaceCyan flex items-center justify-center shadow-[0_0_50px_rgba(106,13,173,0.8)] animate-pulse">
                    <span className="text-white font-bold text-xl tracking-wider">CORE</span>
                </div>

                {/* Orbits */}
                {orbits.map((orbit, orbitIndex) => (
                    <motion.div
                        key={orbitIndex}
                        className="absolute rounded-full border border-gray-700/50"
                        style={{
                            width: orbit.radius * 2,
                            height: orbit.radius * 2,
                        }}
                        animate={{ rotate: orbit.reverse ? -360 : 360 }}
                        transition={{ duration: orbit.duration, repeat: Infinity, ease: "linear" }}
                    >
                        {orbit.items.map((item, itemIndex) => {
                            const angle = (itemIndex / orbit.items.length) * 360;
                            return (
                                <div
                                    key={itemIndex}
                                    className="absolute w-12 h-12 -ml-6 -mt-6 rounded-full bg-black/80 border border-gray-600 flex items-center justify-center group hover:border-white transition-colors cursor-pointer backdrop-blur-md"
                                    style={{
                                        top: "50%",
                                        left: "50%",
                                        transform: `rotate(${angle}deg) translateX(${orbit.radius}px) rotate(-${angle}deg)`,
                                    }}
                                >
                                    <motion.div
                                        animate={{ rotate: orbit.reverse ? 360 : -360 }}
                                        transition={{ duration: orbit.duration, repeat: Infinity, ease: "linear" }}
                                        className="w-full h-full flex items-center justify-center"
                                    >
                                        <item.icon size={24} style={{ color: item.color }} />
                                        <div className="absolute top-full mt-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/90 text-white text-xs px-2 py-1 rounded pointer-events-none whitespace-nowrap border border-white/20">
                                            {item.name}
                                        </div>
                                    </motion.div>
                                </div>
                            );
                        })}
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
