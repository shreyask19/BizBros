# Video Submission Feature

This document describes the video upload and recording feature for anti-cheat verification.

## Features

### 1. Browser-Based Video Recording
- **Webcam Recording**: Students can record directly using their webcam
- **Screen Sharing**: Students can record their screen for demonstrations
- **Live Preview**: Webcam preview available during recording
- **Real-time Timer**: Shows elapsed recording time with automatic stop at 2 minutes
- **Video Review**: Preview recorded video before submission

### 2. Pre-recorded Video Upload
- **Drag & Drop Support**: Drag video files directly onto the upload area
- **File Browser**: Traditional file selection dialog
- **Format Support**: MP4 and WebM files
- **Duration Validation**: Automatic validation during file selection
- **Preview**: Video preview before submission

### 3. Video Validation
- **Duration Requirements**:
  - Minimum: 1 minute 30 seconds (90,000 ms)
  - Maximum: 2 minutes 30 seconds (150,000 ms)
  - Recording automatically stops at 2 minutes
- **File Size Limits**: Maximum 500MB
- **Format Validation**: MP4 or WebM only

### 4. Video Storage
- Videos are stored in `public/uploads/videos/` directory
- Unique filenames using UUID and timestamp
- Metadata stored as JSON files alongside videos
- Automatic directory creation on first upload

### 5. Submission Records
Each video submission creates a record with:
- `submissionId`: Unique UUID identifier
- `projectId`: Optional link to project submission
- `videoPath`: URL path to the stored video file
- `duration`: Video duration in milliseconds
- `fileSize`: File size in bytes
- `uploadTimestamp`: ISO 8601 timestamp of upload
- `status`: Current status ("uploaded", "processing", "completed", "failed")

## Component Structure

### VideoRecorder Component
- Handles browser-based video recording using MediaRecorder API
- Supports webcam and screen sharing modes
- Real-time timer with automatic stop
- Video preview with play controls

### VideoUpload Component
- Handles pre-recorded video file uploads
- Drag & drop interface
- Automatic duration and file size validation
- Video preview before submission

### VideoSubmissionForm Component
- Orchestrates the complete submission flow
- Mode selection (record vs. upload)
- Error handling and user feedback
- Success confirmation with submission ID

## API Endpoints

### POST /api/video/upload
Uploads a video file and creates a submission record.

**Request:**
- `video`: Blob (required) - Video file
- `duration`: number (required) - Duration in milliseconds
- `projectId`: string (optional) - Associated project ID

**Response:**
```json
{
  "success": true,
  "submissionId": "uuid",
  "message": "Video uploaded successfully",
  "submission": {
    "submissionId": "uuid",
    "projectId": "optional-project-id",
    "videoPath": "/uploads/videos/filename.webm",
    "duration": 120000,
    "fileSize": 12345678,
    "uploadTimestamp": "2024-01-01T00:00:00Z",
    "status": "uploaded"
  }
}
```

### GET /api/video/upload
Retrieves submission information.

**Query Parameters:**
- `submissionId`: string (optional) - Get specific submission

**Response:**
```json
{
  "submission": { /* VideoSubmission object */ }
}
```

## Usage Example

```tsx
import VideoSubmissionForm from '@/app/components/VideoSubmissionForm';

export default function SubmissionPage() {
  return (
    <VideoSubmissionForm 
      projectId="project-123"
      onSubmitComplete={() => {
        console.log('Video submitted successfully');
      }}
    />
  );
}
```

## Configuration

All video constraints are defined in `app/lib/videoTypes.ts`:

```typescript
export const VIDEO_CONSTRAINTS = {
  MIN_DURATION_MS: 90000,      // 1:30
  MAX_DURATION_MS: 150000,     // 2:30
  RECORDING_LIMIT_MS: 120000,  // 2:00 (auto-stop)
  MAX_FILE_SIZE_BYTES: 500 * 1024 * 1024, // 500MB
  ALLOWED_MIME_TYPES: ['video/webm', 'video/mp4'],
};
```

## Error Handling

The component provides detailed error messages for:
- Invalid video duration (too short or too long)
- File size exceeds limit
- Invalid file format
- Browser compatibility issues
- Media access permission denied
- Upload failures

## Browser Compatibility

- **MediaRecorder API**: Supported in all modern browsers
- **getUserMedia**: Supported in all modern browsers
- **getDisplayMedia**: Supported in Chrome 72+, Firefox 66+, Edge 79+
- **File API**: Supported in all modern browsers

## Security Considerations

1. **File Validation**: All files are validated for:
   - Duration (server-side and client-side)
   - File size (server-side and client-side)
   - Format (MIME type validation)

2. **File Storage**: Videos are stored with:
   - UUID-based filenames (prevents enumeration)
   - Timestamp appended to prevent collisions
   - .gitignore configured to exclude uploads from version control

3. **Future Improvements**:
   - Database integration for persistent storage
   - Virus scanning of uploaded files
   - Server-side duration verification
   - Access control and authentication

## Testing

To test the feature:

1. Navigate to the home page
2. Choose between "Record Video" or "Upload Video"
3. For recording:
   - Allow camera/screen access when prompted
   - Record for at least 1:30 but not more than 2:30
   - Preview and submit
4. For upload:
   - Drag a valid MP4/WebM file or select one
   - Confirm duration and file size meet requirements
   - Preview and submit

## Limitations

- Videos are stored on the local filesystem (not cloud)
- In-memory submission map (not persistent across server restarts)
- No database integration (requires future implementation)
- No authentication/authorization (requires future implementation)

## Future Enhancements

- [ ] Database integration for persistent storage
- [ ] Cloud storage support (AWS S3, Google Cloud Storage, etc.)
- [ ] Video transcoding and compression
- [ ] Advanced video validation (codec verification)
- [ ] Video streaming optimization
- [ ] User authentication and access control
- [ ] Submission tracking and status updates
- [ ] Video processing pipeline integration
- [ ] Analytics and monitoring
