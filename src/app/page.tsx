"use client";

import { useState } from "react";
import HeroState from "../components/HeroState";
import AnalyzingState from "../components/AnalyzingState";
import ReportDashboard from "../components/ReportDashboard";
import { mockReport } from "../lib/mockData";

export default function Home() {
    const [appState, setAppState] = useState<"input" | "analyzing" | "report">("input");
    const [reportData, setReportData] = useState<any>(null);

    const handleAnalyze = (profile: string, role1: string, role2: string, brutualMode: boolean) => {
        setAppState("analyzing");

        // Simulate API Call
        setTimeout(() => {
            setReportData(mockReport);
            setAppState("report");
        }, 4000);
    };

    return (
        <main className="min-h-screen bg-[#050510] relative text-white selection:bg-cyan-500/30 font-sans overflow-hidden">
            {/* Dynamic Background Effect */}
            <div className="absolute inset-0 z-0 opacity-40 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/40 via-transparent to-transparent"></div>

            <div className="relative z-10">
                {appState === "input" && (
                    <HeroState onAnalyze={handleAnalyze} />
                )}
                {appState === "analyzing" && (
                    <AnalyzingState />
                )}
                {appState === "report" && (
                    <ReportDashboard data={reportData} />
                )}
            </div>
        </main>
    );
}
