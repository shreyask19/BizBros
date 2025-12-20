export interface VideoSubmission {
  submissionId: string;
  projectId?: string;
  videoPath: string;
  duration: number;
  fileSize: number;
  uploadTimestamp: string;
  status: 'uploaded' | 'processing' | 'completed' | 'failed';
}

export interface VideoUploadResponse {
  success: boolean;
  submissionId: string;
  message: string;
  submission: VideoSubmission;
}

export interface VideoUploadError {
  error: string;
}

export const VIDEO_CONSTRAINTS = {
  MIN_DURATION_MS: 90000, // 1:30
  MAX_DURATION_MS: 150000, // 2:30
  RECORDING_LIMIT_MS: 120000, // 2:00
  MAX_FILE_SIZE_BYTES: 500 * 1024 * 1024, // 500MB
  ALLOWED_MIME_TYPES: ['video/webm', 'video/mp4'],
};

export function formatDuration(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

export function isValidVideoDuration(durationMs: number): boolean {
  return (
    durationMs >= VIDEO_CONSTRAINTS.MIN_DURATION_MS &&
    durationMs <= VIDEO_CONSTRAINTS.MAX_DURATION_MS
  );
}

export function isValidFileSize(bytes: number): boolean {
  return bytes <= VIDEO_CONSTRAINTS.MAX_FILE_SIZE_BYTES;
}

export function isValidMimeType(mimeType: string): boolean {
  return VIDEO_CONSTRAINTS.ALLOWED_MIME_TYPES.includes(mimeType);
}
