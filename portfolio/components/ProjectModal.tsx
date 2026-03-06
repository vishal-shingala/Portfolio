import { MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaGithub, FaExternalLinkAlt } from "react-icons/fa";

interface Project {
    id: string;
    title: string;
    description: string;
    problem?: string;
    tech: string[];
    githubUrl: string;
    liveUrl: string;
    color: string;
    icon?: React.ReactNode;
}

interface ProjectModalProps {
    project: Project | null;
    onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
    if (!project) return null;

    const handleBackdropClick = (e: MouseEvent) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                onClick={handleBackdropClick}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    transition={{ type: "spring", damping: 20, stiffness: 300 }}
                    className="relative w-full max-w-2xl bg-black border border-spaceCyan/50 rounded-2xl p-6 md:p-8 shadow-[0_0_40px_rgba(0,255,255,0.15)] overflow-hidden"
                >
                    {/* Decorative background glow */}
                    <div
                        className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none -mt-32 -mr-32"
                        style={{ backgroundColor: project.color }}
                    />

                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
                    >
                        <FaTimes size={20} />
                    </button>

                    <h3 className="text-3xl font-bold mb-2 text-white">{project.title}</h3>

                    <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((t, i) => (
                            <span key={i} className="text-xs px-2 py-1 rounded-md bg-white/10 text-spaceCyan border border-spaceCyan/30">
                                {t}
                            </span>
                        ))}
                    </div>

                    <p className="text-gray-300 mb-6 leading-relaxed">
                        {project.description}
                    </p>

                    {project.problem && (
                        <div className="bg-black/40 border border-gray-800 rounded-xl p-5 mb-8 border-l-4 border-l-spacePurple shadow-[0_0_15px_rgba(0,0,0,0.3)]">
                            <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
                                <span className="text-spacePurple">⚠</span> The Challenge
                            </h4>
                            <p className="text-sm text-gray-400 leading-relaxed italic">{project.problem}</p>
                        </div>
                    )}

                    <div className="flex gap-4">
                        {project.githubUrl && (
                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium transition-colors border border-white/10">
                                <FaGithub /> Source
                            </a>
                        )}
                        {project.liveUrl && (
                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-2 rounded-full bg-spacePurple hover:bg-spaceBlue text-white font-medium transition-colors shadow-[0_0_15px_rgba(106,13,173,0.4)]">
                                <FaExternalLinkAlt size={14} /> Live Demo
                            </a>
                        )}
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
