'use client';

import { useState } from 'react';
import VideoRecorder from './VideoRecorder';
import VideoUpload from './VideoUpload';

interface VideoSubmissionFormProps {
  projectId?: string;
  onSubmitComplete?: () => void;
}

export default function VideoSubmissionForm({
  projectId,
  onSubmitComplete,
}: VideoSubmissionFormProps) {
  const [currentMode, setCurrentMode] = useState<'choice' | 'record' | 'upload'>('choice');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [submissionId, setSubmissionId] = useState<string | null>(null);

  const handleRecordingComplete = async (blob: Blob, duration: number) => {
    await submitVideo(blob, duration);
  };

  const handleFileSelected = async (blob: Blob, duration: number) => {
    await submitVideo(blob, duration);
  };

  const submitVideo = async (blob: Blob, duration: number) => {
    setIsUploading(true);
    setUploadError(null);

    try {
      const formData = new FormData();
      formData.append('video', blob);
      formData.append('duration', duration.toString());
      if (projectId) {
        formData.append('projectId', projectId);
      }

      const response = await fetch('/api/video/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to upload video');
      }

      setUploadSuccess(true);
      setSubmissionId(data.submissionId);
      setCurrentMode('choice');

      setTimeout(() => {
        setUploadSuccess(false);
        onSubmitComplete?.();
      }, 3000);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Upload failed';
      setUploadError(errorMessage);
    } finally {
      setIsUploading(false);
    }
  };

  if (uploadSuccess) {
    return (
      <div className="w-full max-w-2xl mx-auto p-6">
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-2">
            ✓ Video Submitted Successfully
          </h3>
          <p className="text-sm text-green-700 dark:text-green-300">
            Your video has been uploaded and linked to your submission.
          </p>
          {submissionId && (
            <p className="text-xs text-green-600 dark:text-green-400 mt-2">
              Submission ID: {submissionId}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      {currentMode === 'choice' && (
        <div className="space-y-4">
          <div className="border border-zinc-300 dark:border-zinc-700 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-2 text-black dark:text-white">
              Video Submission
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
              Submit a 2-minute video for anti-cheat verification
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={() => setCurrentMode('record')}
                disabled={isUploading}
                className="p-6 border-2 border-zinc-300 dark:border-zinc-700 rounded-lg hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition disabled:opacity-50"
              >
                <div className="text-4xl mb-3">🎥</div>
                <h3 className="font-semibold text-black dark:text-white">
                  Record Video
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
                  Record directly in your browser using webcam or screen
                </p>
              </button>

              <button
                onClick={() => setCurrentMode('upload')}
                disabled={isUploading}
                className="p-6 border-2 border-zinc-300 dark:border-zinc-700 rounded-lg hover:border-purple-500 dark:hover:border-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition disabled:opacity-50"
              >
                <div className="text-4xl mb-3">📁</div>
                <h3 className="font-semibold text-black dark:text-white">
                  Upload Video
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
                  Upload a pre-recorded MP4 or WebM file
                </p>
              </button>
            </div>
          </div>
        </div>
      )}

      {currentMode === 'record' && (
        <div className="space-y-4">
          <button
            onClick={() => setCurrentMode('choice')}
            className="px-4 py-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
          >
            ← Back
          </button>
          <VideoRecorder
            onRecordingComplete={handleRecordingComplete}
            onRecordingError={setUploadError}
          />
          {uploadError && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <p className="text-sm text-red-800 dark:text-red-200">
                Error: {uploadError}
              </p>
            </div>
          )}
          {isUploading && (
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                Uploading video...
              </p>
            </div>
          )}
        </div>
      )}

      {currentMode === 'upload' && (
        <div className="space-y-4">
          <button
            onClick={() => setCurrentMode('choice')}
            className="px-4 py-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
          >
            ← Back
          </button>
          <VideoUpload
            onFileSelected={handleFileSelected}
            onError={setUploadError}
          />
          {uploadError && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <p className="text-sm text-red-800 dark:text-red-200">
                Error: {uploadError}
              </p>
            </div>
          )}
          {isUploading && (
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                Uploading video...
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
