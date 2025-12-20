import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = process.env.OPENAI_API_KEY ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
}) : null;

export async function POST(request: NextRequest) {
  try {
    const { question, answer, projectContext } = await request.json();

    // Fallback evaluation if no API key is configured
    if (!openai) {
      const wordCount = answer.split(' ').length;
      const hasTechnicalTerms = /\b(api|component|function|database|algorithm|architecture|framework|library|react|node|javascript|typescript)\b/i.test(answer);
      
      const evaluation = {
        passed: wordCount > 10 && hasTechnicalTerms,
        score: hasTechnicalTerms ? 75 : 45,
        feedback: hasTechnicalTerms ? "Good technical explanation provided" : "Answer needs more technical detail",
        keywords: hasTechnicalTerms ? answer.toLowerCase().match(/\b(api|component|function|database|algorithm|architecture|framework|library|react|node|javascript|typescript)\b/g) || [] : [],
        isGeneric: wordCount < 10
      };

      return NextResponse.json(evaluation);
    }

    const prompt = `
You are evaluating a student's answer to a viva question about their programming project.

Question: "${question}"
Student's Answer: "${answer}"
Project Context: ${JSON.stringify(projectContext)}

Evaluate the answer based on:
1. Relevance to the question
2. Technical accuracy
3. Depth of understanding
4. Use of appropriate terminology

Return a JSON object with:
{
  "passed": boolean,
  "score": number (0-100),
  "feedback": "brief feedback on the answer",
  "keywords": ["list", "of", "relevant", "keywords", "found"],
  "isGeneric": boolean (true if the answer seems generic or copied)
}

Be fair but thorough. Generic answers like "I used it because it's good" should fail.
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are an educational evaluator that assesses student understanding of their own projects. Be objective and thorough."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 300,
    });

    const response = completion.choices[0].message.content;
    let evaluation;

    try {
      evaluation = JSON.parse(response || '{}');
    } catch {
      // Fallback evaluation
      const wordCount = answer.split(' ').length;
      const hasTechnicalTerms = /\b(api|component|function|database|algorithm|architecture|framework|library)\b/i.test(answer);
      
      evaluation = {
        passed: wordCount > 10 && hasTechnicalTerms,
        score: hasTechnicalTerms ? 70 : 40,
        feedback: "Answer could be more detailed and technical",
        keywords: hasTechnicalTerms ? ["technical"] : [],
        isGeneric: wordCount < 10
      };
    }

    return NextResponse.json(evaluation);
  } catch (error) {
    console.error('Error evaluating answer:', error);
    return NextResponse.json(
      { error: 'Failed to evaluate answer' },
      { status: 500 }
    );
  }
}