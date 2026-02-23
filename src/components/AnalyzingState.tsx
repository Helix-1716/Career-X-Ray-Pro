"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";

export default function AnalyzingState() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const [step, setStep] = useState(0);

    const steps = [
        "Establishing Neural Uplink...",
        "Parsing Career Geometry...",
        "Calculating Skill Density Metrics...",
        "Executing Predictive Market Algorithms...",
        "Finalizing X-Ray Verdict...",
    ];

    useEffect(() => {
        const gridElements = containerRef.current?.querySelectorAll(".grid-block");

        if (gridElements) {
            anime({
                targets: gridElements,
                scale: [
                    { value: 0.1, easing: "easeOutSine", duration: 500 },
                    { value: 1, easing: "easeInOutQuad", duration: 1200 },
                ],
                delay: anime.stagger(200, { grid: [10, 5], from: "center" }),
                loop: true,
                direction: "alternate",
                backgroundColor: ["rgba(6,182,212,0)", "rgba(6,182,212,0.8)", "rgba(6,182,212,0)"],
            });
        }

        const interval = setInterval(() => {
            setStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));

            if (textRef.current) {
                anime({
                    targets: textRef.current,
                    opacity: [0, 1],
                    translateY: [20, 0],
                    duration: 600,
                    easing: "easeOutSine",
                });
            }
        }, 800);

        return () => clearInterval(interval);
    }, [steps.length]);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-[#0a0a1a]">
            {/* Background Neural Grid Element */}
            <div
                ref={containerRef}
                className="absolute inset-0 z-0 grid grid-cols-10 grid-rows-5 gap-1 opacity-20 pointer-events-none"
            >
                {Array.from({ length: 50 }).map((_, i) => (
                    <div key={i} className="grid-block w-full h-full bg-cyan-500 rounded-sm"></div>
                ))}
            </div>

            <div className="z-10 bg-black/50 border border-cyan-500/20 px-12 py-16 rounded-3xl backdrop-blur-2xl text-center shadow-[0_0_80px_rgba(6,182,212,0.15)] w-full max-w-lg">

                {/* Radar Spinner */}
                <div className="relative w-24 h-24 mx-auto mb-8">
                    <div className="absolute inset-0 rounded-full border-2 border-cyan-500/10 border-t-cyan-500 animate-spin" style={{ animationDuration: '1s' }}></div>
                    <div className="absolute inset-2 rounded-full border-2 border-indigo-500/20 border-b-indigo-500 animate-[spin_1.5s_linear_reverse]"></div>
                    <div className="absolute inset-4 rounded-full border border-purple-500/30 border-l-purple-400 animate-[spin_2s_linear]"></div>
                    <div className="absolute inset-[38%] rounded-full bg-cyan-400 shadow-[0_0_20px_#22d3ee]"></div>
                </div>

                <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500 mb-2">
                    Initializing Protocol
                </h2>

                <div ref={textRef} className="text-cyan-400 font-mono text-sm tracking-widest uppercase mt-4 h-6">
                    {steps[step]}
                </div>

                {/* Progress Bar */}
                <div className="w-full h-1 bg-gray-800 rounded-full mt-8 overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 transition-all ease-linear"
                        style={{ width: `${((step + 1) / steps.length) * 100}%`, transitionDuration: '800ms' }}
                    ></div>
                </div>
            </div>
        </div>
    );
}
