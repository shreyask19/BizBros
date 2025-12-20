import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir, stat } from 'fs/promises';
import { join } from 'path';
import { v4 as uuidv4 } from 'uuid';

// Configuration
const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
const ALLOWED_MIME_TYPES = [
  'application/zip',
  'application/x-zip-compressed',
  'application/pdf',
  'text/plain',
  'text/javascript',
  'text/css',
  'text/html',
  'text/markdown',
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/gif',
  'image/svg+xml',
  'application/json',
  'application/javascript',
];

const UPLOAD_DIR = join(process.cwd(), 'uploads');

// Ensure uploads directory exists
async function ensureUploadDir() {
  try {
    await stat(UPLOAD_DIR);
  } catch {
    await mkdir(UPLOAD_DIR, { recursive: true });
  }
}

// Validate file type
function isValidFileType(mimeType: string): boolean {
  return ALLOWED_MIME_TYPES.includes(mimeType);
}

// Extract file from form data
async function extractFileFromRequest(request: NextRequest): Promise<{ 
  file: Buffer, 
  filename: string, 
  mimetype: string,
  size: number 
} | null> {
  const contentType = request.headers.get('content-type') || '';
  
  if (!contentType.includes('multipart/form-data')) {
    return null;
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return null;
    }

    const bytes = await file.arrayBuffer();
    
    return {
      file: Buffer.from(bytes),
      filename: file.name,
      mimetype: file.type,
      size: bytes.byteLength
    };
  } catch (error) {
    console.error('Error extracting file from request:', error);
    return null;
  }
}

export async function POST(request: NextRequest) {
  try {
    await ensureUploadDir();

    const extracted = await extractFileFromRequest(request);
    
    if (!extracted) {
      return NextResponse.json(
        { error: 'No file provided or invalid request format' },
        { status: 400 }
      );
    }

    const { file, filename, mimetype, size } = extracted;

    // Validate file size
    if (size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: `File size exceeds maximum limit of ${MAX_FILE_SIZE / 1024 / 1024}MB` },
        { status: 400 }
      );
    }

    // Validate file type
    if (!isValidFileType(mimetype)) {
      return NextResponse.json(
        { error: 'File type not allowed. Allowed types: .zip, .pdf, images, code files' },
        { status: 400 }
      );
    }

    // Generate unique filename
    const fileId = uuidv4();
    const fileExtension = filename.includes('.') ? 
      filename.substring(filename.lastIndexOf('.')) : '';
    const storedFilename = `${fileId}${fileExtension}`;
    const filepath = join(UPLOAD_DIR, storedFilename);

    // Save file to disk
    await writeFile(filepath, file);

    return NextResponse.json({
      success: true,
      fileId,
      storedFilename,
      originalFilename: filename,
      size,
      mimetype,
      uploadPath: filepath
    });

  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Internal server error during upload' },
      { status: 500 }
    );
  }
}