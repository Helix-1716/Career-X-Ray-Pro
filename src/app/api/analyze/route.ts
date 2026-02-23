import { NextResponse } from 'next/server';
import { mockReport } from '../../../lib/mockData';
// import { OpenAI } from 'openai';
// import { createClient } from '@supabase/supabase-js';

// const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
// const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

export async function POST(req: Request) {
  try {
    const { profile, role1, role2, brutalMode } = await req.json();

    // ---------------------------------------------------------
    // REAL AI IMPLEMENTATION (Uncomment when API keys are added)
    // ---------------------------------------------------------

    /*
    const systemPrompt = `
      You are Career X-Ray Pro, an advanced AI Career Intelligence & Strategic Evaluation Engine.
      Your task is to analyze a user's career profile and generate a structured, professional, data-driven Career Intelligence Report.
      The report must feel like it was created by a high-level career consultant.
      Be analytical, realistic, and strategic. Avoid generic motivation.
 
      Brutal Truth Mode: ${brutalMode ? 'ON (Be direct and blunt)' : 'OFF (Be professional and constructive)'}
 
      Target Role: ${role1}
      ${role2 ? `Secondary Role: ${role2}` : ''}
 
      RETURN THE RESPONSE EXACTLY AS A VALID JSON OBJECT MATCHING THIS SCHEMA:
      {
        "readinessIndex": { "overall": 0, "breakdown": [{ "category": "", "score": 0, "explanation": "" }] },
        "benchmarks": [{ "metric": "", "user": 0, "average": 0, "top10": 0 }],
        "benchmarkAnalysis": { "belowAverage": "", "competitive": "", "topTierDifferentiator": "" },
        "skillGaps": { 
          "critical": [{ "name": "", "importance": "", "action": "" }],
          "important": [{ "name": "", "importance": "", "action": "" }],
          "strengths": [{ "name": "", "importance": "", "action": "" }]
        },
        "marketIntelligence": { "demandLevel": "", "entryBarrier": "", "preparationTimeline": "", "rejectionReasons": [""], "riskLevel": "" },
        "tacticalPlan": [{ "week": "", "phase": "", "steps": [""], "goal": "" }],
        "interviewPrediction": { "probability": "", "riskFactors": [""], "recommendation": "" },
        "roleComparison": { ... },
        "salaryProjection": { "entry": "", "year3": "", "year5": "", "investmentRequired": "", "roi": "", "chartData": [{ "year": "", "salary": 0 }] },
        "optimization": { "resume": [""], "keywords": [""], "headline": "", "positioning": "" },
        "verdict": { "status": "", "summary": "" }
      }
    `;
 
    const response = await openai.chat.completions.create({
      model: "gpt-4-turbo",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Here is my profile: ${profile}` }
      ]
    });
 
    const reportData = JSON.parse(response.choices[0].message.content);
 
    // SUPABASE SAVING LOGIC
    // await supabase.from('reports').insert({ profile, role1, role2, brutalMode, report_data: reportData });
 
    return NextResponse.json(reportData);
    */

    // ---------------------------------------------------------
    // MOCK RESPONSE (Used for UI development without keys)
    // ---------------------------------------------------------

    // Simulating network delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    return NextResponse.json(mockReport);

  } catch (error) {
    console.error("Analysis Error:", error);
    return NextResponse.json({ error: "Failed to run analysis" }, { status: 500 });
  }
}
