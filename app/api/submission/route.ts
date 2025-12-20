import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface CreateSubmissionRequest {
  userId: string;
  projectId: string;
  fileId: string;
  storedFilename: string;
  originalFilename: string;
  fileSize: number;
  fileType: string;
  uploadPath: string;
}

function validateSubmissionData(data: any): data is CreateSubmissionRequest {
  const requiredFields = [
    'userId', 'projectId', 'fileId', 'storedFilename', 
    'originalFilename', 'fileSize', 'fileType', 'uploadPath'
  ];
  
  return requiredFields.every(field => data[field] !== undefined);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    if (!validateSubmissionData(body)) {
      return NextResponse.json(
        { error: 'Missing required fields in submission data' },
        { status: 400 }
      );
    }

    const {
      userId,
      projectId,
      fileId,
      storedFilename,
      originalFilename,
      fileSize,
      fileType,
      uploadPath
    } = body;

    // Create submission record
    const submission = await prisma.submission.create({
      data: {
        userId,
        projectId,
        filePath: uploadPath,
        fileName: originalFilename,
        fileSize,
        fileType,
        status: 'uploaded',
      },
    });

    return NextResponse.json({
      success: true,
      submission: {
        id: submission.id,
        userId: submission.userId,
        projectId: submission.projectId,
        fileName: submission.fileName,
        uploadTimestamp: submission.uploadTimestamp,
        status: submission.status,
      }
    });

  } catch (error) {
    console.error('Submission creation error:', error);
    return NextResponse.json(
      { error: 'Internal server error during submission creation' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const userId = url.searchParams.get('userId');
    const projectId = url.searchParams.get('projectId');

    if (!userId || !projectId) {
      return NextResponse.json(
        { error: 'userId and projectId are required as query parameters' },
        { status: 400 }
      );
    }

    const submissions = await prisma.submission.findMany({
      where: {
        userId,
        projectId,
      },
      orderBy: {
        uploadTimestamp: 'desc',
      },
    });

    return NextResponse.json({
      success: true,
      submissions,
    });

  } catch (error) {
    console.error('Submissions fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error fetching submissions' },
      { status: 500 }
    );
  }
}