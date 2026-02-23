"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { MoveRight, Zap, Target, Crosshair } from "lucide-react";

interface HeroStateProps {
    onAnalyze: (profile: string, role1: string, role2: string, brutalMode: boolean) => void;
}

export default function HeroState({ onAnalyze }: HeroStateProps) {
    const [profile, setProfile] = useState("");
    const [role1, setRole1] = useState("");
    const [role2, setRole2] = useState("");
    const [brutalMode, setBrutalMode] = useState(false);

    const heroRef = useRef<HTMLDivElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Premium entry animation
        anime({
            targets: ".stagger-entry",
            translateY: [40, 0],
            opacity: [0, 1],
            duration: 1200,
            delay: anime.stagger(150, { start: 200 }),
            easing: "easeOutExpo",
        });

        // Suble bg pulse
        anime({
            targets: glowRef.current,
            scale: [1, 1.1],
            opacity: [0.3, 0.6],
            duration: 4000,
            direction: "alternate",
            loop: true,
            easing: "easeInOutSine",
        });
    }, []);

    return (
        <div
            ref={heroRef}
            className="min-h-screen flex flex-col justify-center items-center px-4 py-20 relative"
        >
            <div
                ref={glowRef}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-600/20 blur-[120px] rounded-full point-events-none"
            ></div>

            <div className="max-w-4xl w-full z-10 flex flex-col items-center text-center space-y-8 stagger-entry">
                <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-sm font-medium text-cyan-400 backdrop-blur-md">
                    <Zap size={16} />
                    <span>Advanced AI Career Intelligence</span>
                </div>

                <div className="flex flex-col items-center justify-center space-y-4 mb-4">
                    <img src="/logo.png" alt="Career X-Ray Pro Logo" className="w-28 h-28 object-contain mix-blend-screen drop-shadow-[0_0_30px_rgba(6,182,212,0.4)]" />
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-cyan-500 pb-2">
                        Career X-Ray Pro
                    </h1>
                </div>
                <p className="text-gray-400 text-lg md:text-xl max-w-2xl font-light">
                    A strategic evaluation engine that brutally analyzes your profile, identifies critical skill gaps, and architects a tactical upgrade plan.
                </p>
            </div>

            <div className="w-full max-w-2xl mt-12 bg-white/[0.03] border border-white/10 p-8 rounded-3xl backdrop-blur-xl shadow-2xl stagger-entry">
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Paste Your Career Profile (Resume/LinkedIn)</label>
                        <textarea
                            className="w-full h-40 bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all resize-none placeholder-gray-600 font-light"
                            placeholder="E.g., 3 years as a Frontend Dev using React, looking to move into full-stack SaaS roles..."
                            value={profile}
                            onChange={(e) => setProfile(e.target.value)}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Target Role</label>
                            <div className="relative">
                                <Target size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    type="text"
                                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all placeholder-gray-600"
                                    placeholder="e.g. Senior Full Stack"
                                    value={role1}
                                    onChange={(e) => setRole1(e.target.value)}
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Secondary Role (Optional)</label>
                            <div className="relative">
                                <Crosshair size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    type="text"
                                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all placeholder-gray-600"
                                    placeholder="e.g. Lead Frontend"
                                    value={role2}
                                    onChange={(e) => setRole2(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                        <div className="flex items-center space-x-3">
                            <button
                                onClick={() => setBrutalMode(!brutalMode)}
                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none ${brutalMode ? "bg-red-500" : "bg-gray-700"
                                    }`}
                            >
                                <span
                                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${brutalMode ? "translate-x-6" : "translate-x-1"
                                        }`}
                                />
                            </button>
                            <span className={`text-sm font-medium transition-colors ${brutalMode ? "text-red-400 font-bold" : "text-gray-400"}`}>
                                Brutal Truth Mode: {brutalMode ? "ACTIVATE" : "OFF"}
                            </span>
                        </div>

                        <button
                            onClick={() => onAnalyze(profile, role1, role2, brutalMode)}
                            disabled={!profile || !role1}
                            className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold py-3 px-8 rounded-xl flex items-center space-x-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]"
                        >
                            <span>Initialize X-Ray</span>
                            <MoveRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
