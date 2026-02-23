"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { MoveLeft, TrendingUp, AlertTriangle, ShieldCheck, Cpu, Code2, LineChart as ChartIcon, DollarSign, Target } from "lucide-react";
import {
    Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
    LineChart, Line, AreaChart, Area
} from "recharts";

export default function ReportDashboard({ data }: { data: any }) {
    const dashboardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        anime({
            targets: ".report-section",
            translateY: [50, 0],
            opacity: [0, 1],
            delay: anime.stagger(150, { start: 300 }),
            duration: 1000,
            easing: "easeOutSine"
        });
    }, []);

    const radarData = data.readinessIndex.breakdown.map((item: any) => ({
        subject: item.category,
        A: item.score,
        fullMark: 100,
    }));

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-black/80 border border-cyan-500/30 p-3 rounded-lg backdrop-blur-md shadow-[0_0_15px_#22d3ee80]">
                    <p className="text-gray-300 font-medium">{label}</p>
                    {payload.map((p: any) => (
                        <p key={p.name} className="text-cyan-400 font-bold">{p.name}: {p.value}</p>
                    ))}
                </div>
            );
        }
        return null;
    };

    return (
        <div ref={dashboardRef} className="min-h-screen bg-[#020617] p-4 md:p-8 font-sans">

            {/* Top Bar */}
            <div className="max-w-7xl mx-auto flex items-center justify-between py-6 report-section border-b border-white/5 mb-10">
                <div className="flex items-center space-x-3">
                    <img src="/logo.png" alt="Logo" className="w-10 h-10 object-contain mix-blend-screen drop-shadow-[0_0_15px_rgba(6,182,212,0.6)]" />
                    <h1 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 tracking-tight">
                        Career X-Ray Pro
                    </h1>
                </div>
                <button onClick={() => window.location.reload()} className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors text-sm font-medium bg-white/5 px-4 py-2 rounded-full border border-white/10 hover:border-white/30">
                    <MoveLeft size={16} />
                    <span>New Scan</span>
                </button>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Column: Overall Index & Radar */}
                <div className="lg:col-span-1 space-y-8">

                    <div className="bg-gradient-to-br from-indigo-900/40 to-black border border-indigo-500/20 rounded-3xl p-8 shadow-[0_4px_40px_-5px_#4f46e530] report-section relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-[60px] rounded-full"></div>
                        <h2 className="text-lg text-gray-400 font-medium mb-1">Overall Readiness Score</h2>
                        <div className="flex items-baseline space-x-2 mb-6">
                            <span className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-indigo-400 to-cyan-400">
                                {data.readinessIndex.overall}
                            </span>
                            <span className="text-gray-500 text-xl font-medium">/ 100</span>
                        </div>

                        <div className="h-64 w-full -ml-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                                    <PolarGrid stroke="#334155" />
                                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                    <Radar name="User" dataKey="A" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.3} dot={{ stroke: '#22d3ee', strokeWidth: 2, r: 4 }} />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="space-y-4 mt-6">
                            {data.readinessIndex.breakdown.map((item: any, i: number) => (
                                <div key={i} className="flex justify-between items-center text-sm">
                                    <span className="text-gray-300">{item.category}</span>
                                    <span className="font-mono text-cyan-400 font-bold">{item.score}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-black/40 border border-white/5 rounded-3xl p-8 report-section backdrop-blur-sm">
                        <h3 className="flex items-center space-x-2 text-xl font-bold mb-6 text-white">
                            <ShieldCheck className="text-emerald-400" />
                            <span>Final Strategic Verdict</span>
                        </h3>
                        <div className="mb-4 inline-flex items-center space-x-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md font-semibold text-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            <span>{data.verdict.status}</span>
                        </div>
                        <p className="text-gray-400 leading-relaxed font-light">
                            {data.verdict.summary}
                        </p>
                    </div>

                </div>

                {/* Right Column: Deep Insights */}
                <div className="lg:col-span-2 space-y-8">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                        {/* Benchmark Analysis */}
                        <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-8 report-section">
                            <h3 className="flex items-center space-x-2 text-xl font-bold mb-6 text-white">
                                <ChartIcon className="text-purple-400" />
                                <span>Competitive Benchmarking</span>
                            </h3>
                            <div className="h-64 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={data.benchmarks} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                        <XAxis dataKey="metric" stroke="#64748b" fontSize={11} tickMargin={10} />
                                        <YAxis stroke="#64748b" fontSize={11} />
                                        <Tooltip content={<CustomTooltip />} cursor={{ fill: '#1e293b' }} />
                                        <Legend iconType="circle" wrapperStyle={{ fontSize: 12, color: '#94a3b8' }} />
                                        <Bar dataKey="user" name="You" fill="#22d3ee" radius={[4, 4, 0, 0]} barSize={20} />
                                        <Bar dataKey="average" name="Average" fill="#475569" radius={[4, 4, 0, 0]} barSize={20} />
                                        <Bar dataKey="top10" name="Top 10%" fill="#a855f7" radius={[4, 4, 0, 0]} barSize={20} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="mt-6 space-y-4">
                                <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
                                    <span className="text-xs font-bold text-red-500 uppercase tracking-wider mb-1 block">Below Average</span>
                                    <p className="text-sm text-gray-300 font-light">{data.benchmarkAnalysis.belowAverage}</p>
                                </div>
                                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4">
                                    <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider mb-1 block">Competitive Edge</span>
                                    <p className="text-sm text-gray-300 font-light">{data.benchmarkAnalysis.competitive}</p>
                                </div>
                            </div>
                        </div>

                        {/* Salary Projection */}
                        <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-8 report-section">
                            <h3 className="flex items-center space-x-2 text-xl font-bold mb-6 text-white">
                                <DollarSign className="text-green-400" />
                                <span>Salary Projection & ROI</span>
                            </h3>
                            <div className="h-48 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={data.salaryProjection.chartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="colorSalary" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#4ade80" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#4ade80" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                        <XAxis dataKey="year" stroke="#64748b" fontSize={11} tickMargin={10} />
                                        <Tooltip content={<CustomTooltip />} />
                                        <Area type="monotone" dataKey="salary" stroke="#4ade80" strokeWidth={3} fillOpacity={1} fill="url(#colorSalary)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="mt-6 grid grid-cols-2 gap-4">
                                <div className="bg-black/50 p-4 rounded-xl border border-white/5">
                                    <span className="block text-xs font-medium text-gray-500 uppercase">Entry Salary</span>
                                    <span className="block text-2xl font-bold text-gray-200 mt-1">{data.salaryProjection.entry}</span>
                                </div>
                                <div className="bg-black/50 p-4 rounded-xl border border-white/5">
                                    <span className="block text-xs font-medium text-gray-500 uppercase">Year 5 Potential</span>
                                    <span className="block text-2xl font-bold text-green-400 mt-1">{data.salaryProjection.year5}</span>
                                </div>
                                <div className="bg-black/50 p-4 rounded-xl border border-white/5 col-span-2 flex justify-between items-center">
                                    <span className="text-sm font-medium text-gray-400">Projected ROI</span>
                                    <span className="text-emerald-400 font-bold px-3 py-1 bg-emerald-500/10 rounded-full text-sm">High</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Skill Gap Matrix */}
                    <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-8 report-section overflow-hidden relative">
                        <h3 className="flex items-center space-x-2 text-2xl font-bold mb-6 text-white relative z-10">
                            <Code2 className="text-amber-400" />
                            <span>Skill Gap Matrix</span>
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">

                            <div className="space-y-4">
                                <h4 className="flex items-center text-red-500 font-bold text-sm tracking-wide uppercase border-b border-red-500/20 pb-2">
                                    <AlertTriangle size={16} className="mr-2" />
                                    Critical Gaps
                                </h4>
                                {data.skillGaps.critical.map((gap: any, i: number) => (
                                    <div key={i} className="bg-red-500/5 border border-red-500/10 p-4 rounded-xl">
                                        <span className="block text-white font-semibold mb-1">{gap.name}</span>
                                        <span className="block text-xs text-gray-400 mb-2">{gap.importance}</span>
                                        <span className="block text-xs text-red-300 font-medium bg-red-500/10 p-2 rounded-lg">Fix: {gap.action}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-4">
                                <h4 className="flex items-center text-amber-500 font-bold text-sm tracking-wide uppercase border-b border-amber-500/20 pb-2">
                                    <span className="text-xl leading-none mr-2">•</span>
                                    Important Gaps
                                </h4>
                                {data.skillGaps.important.map((gap: any, i: number) => (
                                    <div key={i} className="bg-amber-500/5 border border-amber-500/10 p-4 rounded-xl">
                                        <span className="block text-white font-semibold mb-1">{gap.name}</span>
                                        <span className="block text-xs text-gray-400 mb-2">{gap.importance}</span>
                                        <span className="block text-xs text-amber-300 font-medium bg-amber-500/10 p-2 rounded-lg">Fix: {gap.action}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-4">
                                <h4 className="flex items-center text-cyan-500 font-bold text-sm tracking-wide uppercase border-b border-cyan-500/20 pb-2">
                                    <ShieldCheck size={16} className="mr-2" />
                                    Strengths
                                </h4>
                                {data.skillGaps.strengths.map((gap: any, i: number) => (
                                    <div key={i} className="bg-cyan-500/5 border border-cyan-500/10 p-4 rounded-xl">
                                        <span className="block text-white font-semibold mb-1">{gap.name}</span>
                                        <span className="block text-xs text-gray-400 mb-2">{gap.importance}</span>
                                        <span className="block text-xs text-cyan-300 font-medium bg-cyan-500/10 p-2 rounded-lg">Action: {gap.action}</span>
                                    </div>
                                ))}
                            </div>

                        </div>
                    </div>

                    {/* Tactical Plan */}
                    <div className="bg-gradient-to-tr from-cyan-900/30 to-black border border-cyan-500/20 rounded-3xl p-8 report-section relative">
                        <div className="absolute top-0 right-0 p-8 opacity-20"><TrendingUp size={100} className="text-cyan-500" /></div>
                        <h3 className="flex items-center space-x-2 text-2xl font-bold mb-8 text-white relative z-10">
                            <TrendingUp className="text-cyan-400" />
                            <span>30-Day Tactical Upgrade Plan</span>
                        </h3>

                        <div className="relative border-l-2 border-cyan-500/30 ml-4 space-y-10 py-2">
                            {data.tacticalPlan.map((week: any, i: number) => (
                                <div key={i} className="relative pl-8">
                                    <div className="absolute w-4 h-4 bg-black border-2 border-cyan-400 rounded-full -left-[9px] top-1 shadow-[0_0_10px_#22d3ee]"></div>
                                    <div className="flex flex-col mb-1">
                                        <span className="text-cyan-400 font-bold text-sm tracking-widest uppercase">{week.week}</span>
                                        <span className="text-white text-xl font-bold">{week.phase}</span>
                                    </div>
                                    <ul className="text-gray-400 mt-2 space-y-1 mb-3 font-light text-sm list-disc pl-4">
                                        {week.steps.map((step: string, j: number) => (
                                            <li key={j}>{step}</li>
                                        ))}
                                    </ul>
                                    <div className="inline-flex items-center bg-cyan-500/10 text-cyan-300 text-xs px-3 py-1.5 rounded-md border border-cyan-500/20">
                                        <Target className="w-3 h-3 mr-2" /> Goal: {week.goal}
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
}
