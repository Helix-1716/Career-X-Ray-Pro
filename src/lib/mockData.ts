export const mockReport = {
    readinessIndex: {
        overall: 78,
        breakdown: [
            { category: "Knowledge", score: 85, explanation: "Strong theoretical foundation in core technologies. Demonstrates clear understanding of standard architectures." },
            { category: "Practical Skills", score: 72, explanation: "Adequate coding proficiency, but lacks experience in advanced deployment and scaling scenarios." },
            { category: "Market Competitiveness", score: 70, explanation: "Solid profile, but missing key trendy skills like AI integration or cloud-native patterns." },
            { category: "Communication & Soft Skills", score: 85, explanation: "Excellent articulation of technical concepts and good team collaboration potential." },
        ]
    },
    benchmarks: [
        { metric: "Algorithm Design", user: 75, average: 60, top10: 90 },
        { metric: "System Architecture", user: 65, average: 55, top10: 85 },
        { metric: "Modern Frameworks", user: 80, average: 65, top10: 95 },
        { metric: "DevOps & Cloud", user: 50, average: 40, top10: 80 }
    ],
    benchmarkAnalysis: {
        belowAverage: "System Architecture and Advanced DevOps. You are competing with candidates who have deployed enterprise-grade scalable systems.",
        competitive: "Modern Frameworks (Next.js, React). You are well above the median here and highly employable for frontend-heavy roles.",
        topTierDifferentiator: "Top 10% candidates combine your frontend expertise with robust backend scaling knowledge and cloud deployment automations."
    },
    skillGaps: {
        critical: [
            { name: "CI/CD & Deployment", importance: "Crucial for mid/senior roles to lead feature rollouts.", action: "Build a GitHub Actions pipeline deploying to AWS/Vercel with automated testing." },
            { name: "Advanced State Management", importance: "Large apps require complex state coordination.", action: "Implement Zustand or Redux Toolkit in a side project." }
        ],
        important: [
            { name: "TypeScript Advanced", importance: "Improves code safety and is heavily tested in interviews.", action: "Refactor any 'any' types in recent projects using generics & utility types." }
        ],
        strengths: [
            { name: "UI/UX & Animations", importance: "Creates premium products that stand out to stakeholders.", action: "Highlight this in your portfolio and during product-focused interviews." }
        ]
    },
    marketIntelligence: {
        demandLevel: "High",
        entryBarrier: "Moderate",
        preparationTimeline: "4-6 weeks of focused upskilling",
        rejectionReasons: ["Lack of scalable system design knowledge", "Inability to optimize rendering performance", "Poor testing coverage in portfolios"],
        riskLevel: "Low"
    },
    tacticalPlan: [
        { week: "Week 1", phase: "Foundation Upgrade", steps: ["Review TypeScript Generics", "Set up a full-stack Next.js app with strict typing"], goal: "Eliminate basic typing errors and strengthen core JS knowledge." },
        { week: "Week 2", phase: "Practical Skill Building", steps: ["Implement a custom CI/CD pipeline", "Deploy a containerized DB using Docker"], goal: "Understand the deployment ecosystem beyond basic hosting." },
        { week: "Week 3", phase: "Project Strengthening", steps: ["Add automated Jest/Playwright tests", "Refactor an old portfolio project to use Server Components"], goal: "Showcase enterprise-ready code quality." },
        { week: "Week 4", phase: "Interview Optimization", steps: ["Mock interviews focusing on System Design", "Refine resume bullet points with metrics"], goal: "Convert technical skills into persuasive interview answers." }
    ],
    interviewPrediction: {
        probability: "Moderate",
        riskFactors: ["Struggling on deep backend architecture questions", "Under-indexing on testing strategies"],
        recommendation: "Pivot conversations towards your strong UI/UX background while demonstrating proactive learning in DevOps."
    },
    roleComparison: {
        role1: { name: "Full Stack Engineer", readiness: 78, growth: "High", competition: "Very High", stability: "High", risk: "Medium", scalability: "Excellent" },
        role2: { name: "Frontend Specialist", readiness: 88, growth: "Moderate", competition: "High", stability: "High", risk: "Low", scalability: "Good" },
        recommendation: "While you are closer to a pure Frontend Specialist role currently, the Full Stack Engineer path offers significantly higher long-term scalability and income ceiling. Proceed with Full Stack if willing to invest 4-6 weeks in backend upskilling."
    },
    salaryProjection: {
        entry: "$90,000",
        year3: "$130,000",
        year5: "$160,000+",
        investmentRequired: "High (Time), Low (Cost)",
        roi: "High",
        chartData: [
            { year: "Year 1", salary: 90000 },
            { year: "Year 2", salary: 110000 },
            { year: "Year 3", salary: 130000 },
            { year: "Year 4", salary: 145000 },
            { year: "Year 5", salary: 165000 }
        ]
    },
    optimization: {
        resume: [
            "Optimized rendering performance by 40% through Next.js Server Components, reducing TTI by 1.2s.",
            "Engineered an interactive dashboard using Recharts and Tailwind, increasing user engagement by 25%.",
            "Integrated OpenAI API into a full-stack workflow, reducing manual processing time by 15 hours/week."
        ],
        keywords: ["Server-Side Rendering", "CI/CD", "TypeScript Generics", "System Architecture", "Performance Profiling"],
        headline: "Full-Stack Software Engineer | Next.js & UI Architecture | Building High-Performance SaaS User Experiences",
        positioning: "Position yourself not just as a coder, but as a product-minded engineer who bridges the gap between beautiful design and scalable backend logic."
    },
    verdict: {
        status: "Strategic to Proceed",
        summary: "You possess a powerful foundation in modern frontend technologies. By systematically aggressively closing your DevOps and system design gaps over the next 30 days, you will transition from a strong frontend developer to a highly sought-after Full Stack Engineer."
    }
};
