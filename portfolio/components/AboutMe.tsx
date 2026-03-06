"use client";

import { motion } from "framer-motion";
import { FaTerminal, FaRocket, FaLaptopCode, FaCubes } from "react-icons/fa";

export default function AboutMe() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <section id="about" className="min-h-screen w-full flex items-center justify-center py-24 relative z-10 px-4 md:px-8">
            <div className="max-w-6xl w-full">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-spaceCyan to-spacePurple">Command Center</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Logging my journey through the digital universe. Specialized in building stellar front-end applications and robust back-end systems.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6"
                >
                    {/* Main Console Panel */}
                    <motion.div variants={itemVariants} className="lg:col-span-8 bg-black/40 backdrop-blur-md border border-spacePurple/30 rounded-2xl p-8 relative overflow-hidden group hover:border-spacePurple/60 transition-colors shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-spacePurple/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
                        <div className="flex items-center space-x-3 mb-6 border-b border-gray-800 pb-4">
                            <h3 className="text-2xl font-semibold text-gray-200 tracking-wide">About Me</h3>
                        </div>
                        <div className="text-gray-300 space-y-4 leading-relaxed relative z-10 text-lg">
                            <p>
                                I am a passionate developer who loves translating complex problems into elegant, user-centric solutions. With a strong foundation in modern web technologies, I build scalable and performant applications that feel alive.
                            </p>
                            <p>
                                My mission is to push the boundaries of web development, merging creative design with technical excellence. Always exploring new tech, optimizing performance, and crafting immersive experiences.
                            </p>
                        </div>
                    </motion.div>

                    {/* Stats Grid */}
                    <motion.div variants={itemVariants} className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">

                        <div className="bg-black/30 backdrop-blur-sm border border-spaceBlue/30 rounded-2xl p-6 flex flex-col items-center justify-center hover:bg-spaceBlue/5 transition-colors group">
                            <FaRocket className="text-spaceBlue text-3xl mb-3 group-hover:-translate-y-1 transition-transform" />
                            <span className="text-3xl font-bold text-white mb-1"><span className="text-spaceBlue">3+</span></span>
                            <span className="text-sm text-gray-400 uppercase tracking-wider text-center">Years Orbited</span>
                        </div>

                        <div className="bg-black/30 backdrop-blur-sm border border-spaceCyan/30 rounded-2xl p-6 flex flex-col items-center justify-center hover:bg-spaceCyan/5 transition-colors group">
                            <FaCubes className="text-spaceCyan text-3xl mb-3 group-hover:rotate-12 transition-transform" />
                            <span className="text-3xl font-bold text-white mb-1"><span className="text-spaceCyan">50+</span></span>
                            <span className="text-sm text-gray-400 uppercase tracking-wider text-center">Missions Completed</span>
                        </div>

                        <div className="bg-black/30 backdrop-blur-sm border border-spacePurple/30 rounded-2xl p-6 flex flex-col items-center justify-center hover:bg-spacePurple/5 transition-colors group hidden lg:flex">
                            <FaLaptopCode className="text-spacePurple text-3xl mb-3 group-hover:scale-110 transition-transform" />
                            <span className="text-md font-bold text-white mb-1">Full Stack</span>
                            <span className="text-sm text-gray-400 uppercase tracking-wider text-center">Specialization</span>
                        </div>

                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
