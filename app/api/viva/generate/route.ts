import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = process.env.OPENAI_API_KEY ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
}) : null;

export async function POST(request: NextRequest) {
  try {
    if (!openai) {
      // Return demo questions if no API key is configured
      return NextResponse.json({ 
        questions: [
          "Why did you choose the main technology stack for this project?",
          "What would happen if we removed the core functionality from your application?",
          "Explain the key architectural decisions in your solution."
        ]
      });
    }

    const { projectDescription, technologies, files } = await request.json();

    const prompt = `
You are an educational AI assistant conducting a viva (oral examination) for a student's programming project.
Based on the following project information, generate exactly 3 context-aware questions to test the student's understanding:

Project Description: ${projectDescription}
Technologies Used: ${technologies.join(', ')}
Files/Components: ${files.join(', ')}

Generate 3 questions following these patterns:
1. "Why did you choose [specific technology/approach] for [component]?"
2. "What happens if I [modify/delete/change] this specific [file/feature]?"
3. "Explain the [key concept] in your solution"

Make the questions specific to this project. Return ONLY a JSON array of questions, like:
["Question 1 here", "Question 2 here", "Question 3 here"]
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are an educational AI assistant that generates specific, context-aware questions for student project vivas."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const response = completion.choices[0].message.content;
    let questions;

    try {
      questions = JSON.parse(response || '[]');
    } catch {
      // Fallback if JSON parsing fails
      questions = [
        "Why did you choose the main technology stack for this project?",
        "What would happen if we removed the core functionality from your application?",
        "Explain the key architectural decisions in your solution."
      ];
    }

    return NextResponse.json({ questions });
  } catch (error) {
    console.error('Error generating questions:', error);
    return NextResponse.json(
      { error: 'Failed to generate questions' },
      { status: 500 }
    );
  }
}