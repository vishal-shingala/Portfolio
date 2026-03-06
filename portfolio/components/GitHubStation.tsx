"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaStar, FaCodeBranch, FaCircle } from "react-icons/fa";

interface Repo {
    id: number;
    name: string;
    description: string;
    html_url: string;
    stargazers_count: number;
    forks_count: number;
    language: string;
}

// Fallback data in case of API rate limit or error
const fallbackRepos: Repo[] = [
    { id: 1, name: "nextjs-portfolio", description: "3D Space-Themed Developer Portfolio built with Next.js, Three.js, and Framer Motion.", html_url: "#", stargazers_count: 120, forks_count: 15, language: "TypeScript" },
    { id: 2, name: "orbit-ui", description: "A cosmic design system and UI library for stellar applications.", html_url: "#", stargazers_count: 45, forks_count: 8, language: "React" },
    { id: 3, name: "nebula-backend", description: "Scalable microservices architecture running on AWS.", html_url: "#", stargazers_count: 89, forks_count: 22, language: "Go" },
    { id: 4, name: "galaxy-cli", description: "Command-line interface to manage all your cosmic deployments.", html_url: "#", stargazers_count: 34, forks_count: 5, language: "Rust" },
];

const LanguageColors: Record<string, string> = {
    TypeScript: "#3178C6",
    JavaScript: "#F7DF1E",
    React: "#61DAFB",
    Go: "#00ADD8",
    Rust: "#DEA584",
    Python: "#3572A5",
    CSS: "#563D7C",
    HTML: "#E34C26",
};

export default function GitHubStation() {
    const [repos, setRepos] = useState<Repo[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // You can replace 'octocat' with your actual GitHub username
        fetch("https://api.github.com/users/vishal-shingala/repos?sort=updated&per_page=4")
            .then((res) => {
                if (!res.ok) throw new Error("API rate limit exceeded or error");
                return res.json();
            })
            .then((data) => {
                setRepos(data);
                setLoading(false);
            })
            .catch((err) => {
                console.warn(err);
                // Use fallback data if API fails
                setRepos(fallbackRepos);
                setLoading(false);
            });
    }, []);

    return (
        <section id="github" className="min-h-screen w-full flex items-center justify-center py-24 relative z-10 px-4 md:px-8">
            <div className="max-w-6xl w-full">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col md:flex-row items-center justify-between mb-16 border-b border-gray-800 pb-8 gap-6"
                >
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-2 flex items-center gap-4">
                            <FaGithub className="text-white" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-spaceCyan to-spacePurple">Open Source</span>
                        </h2>
                        <p className="text-gray-400 text-lg">
                            Transmitting the latest code modules from the shipyard.
                        </p>
                    </div>
                    <a
                        href="https://github.com/vishal-shingala"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 rounded-full border border-spaceCyan/50 text-spaceCyan hover:bg-spaceCyan/10 transition-colors flex items-center gap-2 whitespace-nowrap"
                    >
                        Visit GitHub Profile <span className="animate-pulse">_</span>
                    </a>
                </motion.div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="w-16 h-16 border-4 border-spaceCyan/20 border-t-spaceCyan rounded-full animate-spin"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {repos.map((repo, index) => (
                            <motion.a
                                href={repo.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                key={repo.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="block p-6 rounded-2xl bg-black/40 backdrop-blur-md border border-gray-800 hover:border-spaceBlue/50 transition-colors shadow-lg group relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-32 bg-spaceBlue/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-spaceBlue/10 transition-colors"></div>

                                <h3 className="text-xl font-bold text-spaceBlue group-hover:text-spaceCyan mb-3 transition-colors flex items-center gap-2">
                                    {repo.name}
                                </h3>
                                <p className="text-gray-400 text-sm mb-6 h-10 line-clamp-2">
                                    {repo.description || "No description provided."}
                                </p>

                                <div className="flex items-center gap-6 text-sm text-gray-500">
                                    {repo.language && (
                                        <div className="flex items-center gap-2">
                                            <FaCircle style={{ color: LanguageColors[repo.language] || "#ccc" }} size={10} />
                                            <span>{repo.language}</span>
                                        </div>
                                    )}
                                    <div className="flex items-center gap-1.5 hover:text-gray-300 transition-colors">
                                        <FaStar />
                                        <span>{repo.stargazers_count}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 hover:text-gray-300 transition-colors">
                                        <FaCodeBranch />
                                        <span>{repo.forks_count}</span>
                                    </div>
                                </div>
                            </motion.a>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
