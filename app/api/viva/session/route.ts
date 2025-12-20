import { NextRequest, NextResponse } from 'next/server';

// In-memory storage for demo purposes
// In production, this would be a database
interface VivaSession {
  id: string;
  projectInfo: {
    description: string;
    technologies: string[];
    files: string[];
  };
  questions: string[];
  answers: string[];
  results: Array<{
    passed: boolean;
    score: number;
    feedback: string;
    keywords: string[];
    isGeneric: boolean;
  }>;
  timestamp: string;
}

const vivaSessions: VivaSession[] = [];

export async function POST(request: NextRequest) {
  try {
    const sessionData: Omit<VivaSession, 'id' | 'timestamp'> = await request.json();
    
    const session = {
      id: Date.now().toString(),
      ...sessionData,
      timestamp: new Date().toISOString(),
    };

    vivaSessions.push(session);

    return NextResponse.json({ 
      success: true, 
      sessionId: session.id,
      overallPassed: session.results.every((r) => r.passed)
    });
  } catch (error) {
    console.error('Error storing viva session:', error);
    return NextResponse.json(
      { error: 'Failed to store viva session' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    return NextResponse.json({ sessions: vivaSessions });
  } catch (error) {
    console.error('Error fetching viva sessions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch viva sessions' },
      { status: 500 }
    );
  }
}