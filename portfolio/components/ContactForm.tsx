"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPaperPlane, FaTerminal, FaCheckCircle } from "react-icons/fa";

export default function ContactForm() {
    const [status, setStatus] = useState<"idle" | "transmitting" | "success">("idle");
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("transmitting");

        // Simulate network delay and transmission
        setTimeout(() => {
            setStatus("success");
            setFormData({ name: "", email: "", message: "" });

            // Reset after a while
            setTimeout(() => {
                setStatus("idle");
            }, 5000);
        }, 2000);
    };

    return (
        <section id="contact" className="min-h-screen w-full flex items-center justify-center py-24 relative z-10 px-4 md:px-8">
            <div className="max-w-4xl w-full">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 flex justify-center items-center gap-4">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-spaceCyan to-spacePurple">Let's Connect</span>
                    </h2>
                    <p className="text-gray-400 text-lg">
                        Send a message and I'll get back to you across the universe.
                    </p>
                </motion.div>

                <div className="relative bg-black/40 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 md:p-12 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden">
                    {/* Signal wave effects in background when transmitting */}
                    <AnimatePresence>
                        {status === "transmitting" && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden z-0"
                            >
                                {[1, 2, 3].map((i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ scale: 0, opacity: 0.8 }}
                                        animate={{ scale: 4, opacity: 0 }}
                                        transition={{
                                            repeat: Infinity,
                                            duration: 2,
                                            delay: i * 0.6,
                                            ease: "easeOut"
                                        }}
                                        className="absolute w-32 h-32 rounded-full border-2 border-spaceCyan/50"
                                    />
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <AnimatePresence mode="wait">
                        {status === "success" ? (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex flex-col items-center justify-center py-16 text-center z-10 relative"
                            >
                                <FaCheckCircle className="text-6xl text-spaceCyan mb-6 drop-shadow-[0_0_15px_rgba(0,255,255,0.5)]" />
                                <h3 className="text-3xl font-bold text-white mb-2">Transmission Received</h3>
                                <p className="text-gray-400">Your message has safely arrived at its destination.</p>
                            </motion.div>
                        ) : (
                            <motion.form
                                key="form"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onSubmit={handleSubmit}
                                className="space-y-6 relative z-10"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-400 uppercase tracking-wider block">Name</label>
                                        <input
                                            type="text"
                                            required
                                            disabled={status === "transmitting"}
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-spaceCyan focus:ring-1 focus:ring-spaceCyan transition-all disabled:opacity-50"
                                            placeholder="Your Name"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-400 uppercase tracking-wider block">Email</label>
                                        <input
                                            type="email"
                                            required
                                            disabled={status === "transmitting"}
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-spaceCyan focus:ring-1 focus:ring-spaceCyan transition-all disabled:opacity-50"
                                            placeholder="your.email@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-400 uppercase tracking-wider block">Message</label>
                                    <textarea
                                        required
                                        disabled={status === "transmitting"}
                                        rows={5}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-spaceCyan focus:ring-1 focus:ring-spaceCyan transition-all disabled:opacity-50 resize-none"
                                        placeholder="How can I help you?"
                                    ></textarea>
                                </div>

                                <div className=" pt-4 flex justify-end">
                                    <button
                                        type="submit"
                                        disabled={status === "transmitting"}
                                        className="px-8 py-4 rounded-full bg-gradient-to-r from-spacePurple to-spaceBlue hover:from-spaceCyan hover:to-spaceBlue text-white font-bold tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(106,13,173,0.4)] hover:shadow-[0_0_30px_rgba(0,255,255,0.6)] disabled:opacity-70 disabled:hover:from-spacePurple flex items-center gap-3 disabled:cursor-not-allowed group w-full sm:w-auto justify-center"
                                    >
                                        <span>{status === "transmitting" ? "Transmitting..." : "Send Transmission"}</span>
                                        <FaPaperPlane className={status === "transmitting" ? "animate-bounce" : "group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"} />
                                    </button>
                                </div>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
