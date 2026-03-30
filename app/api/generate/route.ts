import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { childAge, sportInterest, physicalDevelopment, priorExperience, goals, trainingDays } = await req.json();

    if (!childAge || !sportInterest || !goals) {
      return NextResponse.json({ error: "Child's age, sport interest, and goals are required." }, { status: 400 });
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = "You are an expert in youth sports development, pediatric exercise science, and long-term athlete development (LTAD). Create age-appropriate, evidence-based development plans for young athletes.";

    const userPrompt = `Create a comprehensive youth sports development plan for:

- Child's Age: ${childAge} years old
- Sport Interest: ${sportInterest}
- Physical Development Stage: ${physicalDevelopment || "General for age"}
- Prior Sports Experience: ${priorExperience || "None specified"}
- Training Days per Week: ${trainingDays}
- Development Goals: ${goals}

Please provide:

1. **Developmental Stage Assessment** — Based on age ${childAge} and stage ${physicalDevelopment || "general"}, what are the critical windows of adaptation for motor skills, strength, speed, and flexibility? What should be prioritized vs. avoided?
2. **Sample Weekly Training Schedule** — For ${trainingDays} training days per week:
   - ${sportInterest} skill development sessions (sport-specific)
   - Cross-training and fundamental movement skill work
   - Rest and active recovery days
3. **Long-Term Athlete Development Framework** — Based on the child's age ${childAge}, what phase of LTAD are they in? What should the 1-2 year development focus be?
4. **Skill Development Progression** — For ${sportInterest}, what fundamental skills should be developed at this age, in what order of priority?
5. **Cross-Training Recommendations** — What other sports or activities are recommended to develop overall athleticism and prevent ${sportInterest} specialization injuries?
6. **Age-Appropriate Training Guidelines** — For a ${childAge}-year-old:
   - Recommended session length
   - Volume guidelines (hours per week total)
   - Intensity guidance
   - Special considerations for growth plates and injury risk
7. **Strength Training for Youth** — If age ${childAge} is appropriate, what bodyweight or light resistance exercises build a foundation for future strength? What to avoid?
8. **Mental & Social Development** — How to keep a ${childAge}-year-old motivated, enjoying sport, and developing teamwork skills vs. early specialization pressure.
9. **Rest & Recovery for Youth Athletes** — Why adequate sleep, rest days, and sport多样化 (sport diversification) are critical at this age.
10. **Parent/Coach Guidance** — What adults overseeing this young athlete should prioritize: fun, skill development, and long-term development over winning.

Format with clear sections. Be appropriate for a parent or youth coach to implement.`;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    });

    const output = completion.choices[0]?.message?.content || "No response generated.";

    return NextResponse.json({ output });
  } catch (error: any) {
    console.error("DeepSeek API error:", error?.message || error);
    return NextResponse.json(
      { error: "Failed to generate youth sports plan. Please try again." },
      { status: 500 }
    );
  }
}
