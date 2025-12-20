import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate incoming data
    const requiredFields = [
      'userId', 'projectId', 'fileId', 'storedFilename', 
      'originalFilename', 'fileSize', 'fileType', 'uploadPath'
    ];
    
    const missingFields = requiredFields.filter(field => body[field] === undefined);
    
    if (missingFields.length > 0) {
      return NextResponse.json(
        { error: `Missing required fields: ${missingFields.join(', ')}` },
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

    // Create submission record in database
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
    console.error('Submission error:', error);
    return NextResponse.json(
      { error: 'Failed to create submission record' },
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
        { error: 'userId and projectId required' },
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
    console.error('Fetch submissions error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch submissions' },
      { status: 500 }
    );
  }
}