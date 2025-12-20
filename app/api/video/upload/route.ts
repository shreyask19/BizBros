import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { randomUUID } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';

const UPLOAD_DIR = join(process.cwd(), 'public', 'uploads', 'videos');
const MAX_FILE_SIZE = 500 * 1024 * 1024; // 500MB
const MIN_DURATION = 90000; // 1:30 in ms
const MAX_DURATION = 150000; // 2:30 in ms

// Store submissions in memory (in production, use database)
const submissions = new Map<
  string,
  {
    submissionId: string;
    projectId?: string;
    videoPath: string;
    duration: number;
    fileSize: number;
    uploadTimestamp: string;
    status: string;
  }
>();

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const videoBlob = formData.get('video') as Blob | null;
    const durationStr = formData.get('duration') as string | null;
    const projectId = formData.get('projectId') as string | null;

    if (!videoBlob) {
      return NextResponse.json(
        { error: 'No video file provided' },
        { status: 400 }
      );
    }

    if (!durationStr) {
      return NextResponse.json(
        { error: 'No duration provided' },
        { status: 400 }
      );
    }

    const duration = parseInt(durationStr, 10);

    // Validate duration
    if (duration < MIN_DURATION || duration > MAX_DURATION) {
      return NextResponse.json(
        {
          error: `Video duration must be between 1:30 and 2:30 minutes. Provided: ${(duration / 1000 / 60).toFixed(1)} minutes`,
        },
        { status: 400 }
      );
    }

    // Validate file size
    const arrayBuffer = await videoBlob.arrayBuffer();
    const fileSize = arrayBuffer.byteLength;

    if (fileSize > MAX_FILE_SIZE) {
      return NextResponse.json(
        {
          error: `File size exceeds 500MB limit. File size: ${(fileSize / 1024 / 1024).toFixed(2)}MB`,
        },
        { status: 400 }
      );
    }

    // Create uploads directory if it doesn't exist
    try {
      await mkdir(UPLOAD_DIR, { recursive: true });
    } catch {
      // Directory might already exist or be created by another request
    }

    // Generate unique filename
    const submissionId = randomUUID();
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `${submissionId}-${timestamp}.webm`;
    const filepath = join(UPLOAD_DIR, filename);

    // Save file to disk
    const buffer = Buffer.from(arrayBuffer);
    await writeFile(filepath, buffer);

    // Create submission record
    const submission: {
      submissionId: string;
      projectId?: string;
      videoPath: string;
      duration: number;
      fileSize: number;
      uploadTimestamp: string;
      status: 'uploaded';
    } = {
      submissionId,
      videoPath: `/uploads/videos/${filename}`,
      duration,
      fileSize,
      uploadTimestamp: new Date().toISOString(),
      status: 'uploaded',
    };

    if (projectId) {
      submission.projectId = projectId;
    }

    submissions.set(submissionId, submission);

    // Also try to save submission metadata to a file
    try {
      const metadataPath = join(UPLOAD_DIR, `${submissionId}-metadata.json`);
      await writeFile(metadataPath, JSON.stringify(submission, null, 2));
    } catch (error) {
      console.error('Failed to save metadata:', error);
      // Continue anyway, metadata file is optional
    }

    return NextResponse.json(
      {
        success: true,
        submissionId,
        message: 'Video uploaded successfully',
        submission,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Video upload error:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error occurred';
    return NextResponse.json(
      { error: `Upload failed: ${errorMessage}` },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const submissionId = request.nextUrl.searchParams.get('submissionId');

    if (!submissionId) {
      return NextResponse.json(
        { submissions: Array.from(submissions.values()) },
        { status: 200 }
      );
    }

    const submission = submissions.get(submissionId);

    if (!submission) {
      return NextResponse.json(
        { error: 'Submission not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ submission }, { status: 200 });
  } catch (error) {
    console.error('Get submission error:', error);
    return NextResponse.json(
      { error: 'Failed to retrieve submission' },
      { status: 500 }
    );
  }
}
