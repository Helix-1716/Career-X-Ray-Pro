<div align="center">
  <img src="./public/logo.png" alt="Career X-Ray Pro Logo" width="120" />

  # Career X-Ray Pro
  **Advanced AI Career Intelligence & Strategic Evaluation Engine**

  <p align="center">
    A visually stunning, high-performance SaaS platform that brutally analyzes career profiles, identifies critical skill gaps, and architects a tactical 30-day upgrade plan.
  </p>

  [![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
  [![OpenAI](https://img.shields.io/badge/OpenAI-GPT4-412991?style=for-the-badge&logo=openai)](https://openai.com/)
</div>

<br />

## 🚀 Overview

**Career X-Ray Pro** is designed to feel like a consultation with a high-level technical recruiter. It moves away from generic motivational advice and instead provides structured, data-driven, and actionable career intelligence. 

Whether you need a polite constructive critique or want the **"Brutal Truth Mode"** activated, this engine will parse your background, benchmark you against the top 10% of candidates, and generate a hyper-specific tactical roadmap.

---

## ✨ Core Features

📊 **Career Readiness Index**: Custom scoring algorithm across Knowledge, Practical Skills, Market Competitiveness, and Soft Skills. Rendered via Recharts Radar.  
📈 **Competitive Benchmark**: Compare your specific metrics against average developers and the top 10% elite in your target role.  
🧠 **Skill Gap Matrix (Triage System)**: Gaps are ruthlessly categorized into Critical (Immediate action), Important (Upgrade soon), and Strengths.  
🗓️ **30-Day Tactical Upgrade Plan**: A concrete week-by-week architectural roadmap to completely eliminate your identified weaknesses.  
💰 **Salary Projection & ROI**: 5-Year visual growth projections based on the current market value of your skillset.  
🛡️ **Brutal Truth Mode**: Toggle between professional constructive feedback and highly direct, blunt reality checks.  
🎬 **$10M Premium UI**: Built with a deep, dark glassmorphic aesthetic. Animations powered by Anime.js for smooth stagger entries, glowing neural nodes, and spinning radars.

---

## 🏗️ Technology Stack

### Frontend
- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (Vanilla + Custom utilities)
- **Animations**: [Anime.js](https://animejs.com/) (Complex timeline/stagger animations)
- **Data Visualization**: [Recharts](https://recharts.org/) (Radar, Bar, Area Charts)
- **Icons**: [Lucide React](https://lucide.dev/)

### Backend
- **API**: Next.js Serverless Route Handlers
- **AI Processing**: [OpenAI API](https://openai.com/api/) (GPT-4 Structured JSON output)
- **Database / Auth**: [Supabase](https://supabase.com/) (PostgreSQL architecture planned/mocked)

---

## 🛠️ Getting Started Locally

### 1. Clone the repository
```bash
git clone https://github.com/Helix-1716/Career-X-Ray-Pro.git
cd Career-X-Ray-Pro
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env.local` file in the root directory and add the necessary API keys to enable real AI generation:
```env
OPENAI_API_KEY=your_openai_api_key_here
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_key_here
```
*(Note: If no keys are provided, the app will safely fall back to a rich **mock data** file state so you can still experience the UI and Data Viz flows).*

### 4. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 🎨 UI/UX Philosophy 
This project purposely avoids the "Generic SaaS" look. The interface uses absolute blacks (`#000000` to `#050510`), glowing cyan and indigo accents (`mix-blend-screen`), and precise UI typography. Loading states are intentionally engineered as "protocol initialization" sequences rather than basic spinners to enhance user immersion and perceived processing value.

---

## 📝 License
This project is open-source and available under the MIT License.

<div align="center">
  <i>Engineered for the ambitious. Architected for the future.</i>
</div>
