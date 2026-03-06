"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ProjectModal from "./ProjectModal";
import { FaShoppingCart, FaChartPie, FaLightbulb, FaExternalLinkAlt } from "react-icons/fa";

const projectsData = [
    {
        id: "1",
        title: "ShopIQ",
        description: "An intelligent e-commerce platform built with modern web technologies. Optimized for seamless shopping experiences.",
        problem: "Managing complex global state for the shopping cart and ensuring fast checkout performance under load.",
        tech: ["TypeScript", "Next.js", "Tailwind CSS"],
        githubUrl: "https://github.com/vishal-shingala/ShopIQ",
        liveUrl: "https://shop-iq-nine.vercel.app",
        color: "#6a0dad",
        icon: <FaShoppingCart className="text-4xl text-spacePurple" />
    },
    {
        id: "2",
        title: "Finance Dashboard",
        description: "A comprehensive financial analytics dashboard providing clear insights into revenue and trends.",
        problem: "Handling large datasets efficiently on the client-side without lagging the UI or causing memory leaks.",
        tech: ["JavaScript", "React", "Recharts"],
        githubUrl: "https://github.com/vishal-shingala/Finance-dashboard",
        liveUrl: "https://finance-dashboard-seven-plum.vercel.app",
        color: "#00ffff",
        icon: <FaChartPie className="text-4xl text-spaceCyan" />
    },
    {
        id: "3",
        title: "InsightIQ",
        description: "A data visualization and intelligence application designed to uncover actionable metrics.",
        problem: "Designing an intuitive interface that allows non-technical users to build and run complex data queries.",
        tech: ["JavaScript", "Node.js", "MongoDB"],
        githubUrl: "https://github.com/vishal-shingala/InsightIQ",
        liveUrl: "",
        color: "#3b82f6",
        icon: <FaLightbulb className="text-4xl text-spaceBlue" />
    },
];

export default function ProjectsShowcase() {
    const [selectedProject, setSelectedProject] = useState<typeof projectsData[0] | null>(null);

    return (
        <section id="projects" className="min-h-screen w-full flex items-center justify-center py-24 relative z-10 px-4 md:px-8">
            <div className="max-w-6xl w-full">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-spaceCyan to-spacePurple">Stellar Projects</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Discover some of the galaxies I've built in the form of web applications. Click a project to explore its details.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projectsData.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            onClick={() => setSelectedProject(project)}
                            className="group relative bg-black/40 backdrop-blur-md border border-gray-800 rounded-2xl p-8 hover:border-spaceCyan/50 transition-all cursor-pointer overflow-hidden flex flex-col items-center justify-between text-center min-h-[320px] shadow-[0_4px_30px_rgba(0,0,0,0.1)] hover:shadow-[0_0_30px_rgba(0,255,255,0.15)]"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-10 -mr-10 -mt-10 pointer-events-none group-hover:opacity-30 transition-opacity" style={{ backgroundColor: project.color }}></div>

                            <div className="bg-black/50 p-6 rounded-full border border-gray-800 shadow-[0_0_15px_rgba(0,0,0,0.5)] mb-6 group-hover:scale-110 transition-transform duration-300">
                                {project.icon}
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold text-white mb-3 tracking-wide">{project.title}</h3>
                            </div>

                            <div className="mt-6 flex gap-4 w-full justify-center" onClick={(e) => e.stopPropagation()}>
                                {project.liveUrl && (
                                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-full bg-spacePurple hover:bg-spaceBlue text-white text-sm font-medium transition-colors border border-transparent hover:border-white/20">
                                        <FaExternalLinkAlt size={12} /> Live Demo
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        </section>
    );
}
