'use client';

import { useState } from 'react';
import VideoSubmissionForm from '@/app/components/VideoSubmissionForm';

export default function SubmissionPage() {
  const [projectId, setProjectId] = useState<string>('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitComplete = () => {
    setSubmitted(true);
    setTimeout(() => {
      setProjectId('');
      setSubmitted(false);
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-12 px-4 sm:px-8">
      <main className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-black dark:text-white mb-2">
            Video Submission
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            Submit a 2-minute video recording for anti-cheat verification
          </p>
        </div>

        {projectId && !submitted && (
          <div className="mb-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              Project ID: <span className="font-mono font-semibold">{projectId}</span>
            </p>
          </div>
        )}

        <VideoSubmissionForm
          projectId={projectId || undefined}
          onSubmitComplete={handleSubmitComplete}
        />

        {projectId && (
          <button
            onClick={() => setProjectId('')}
            className="mt-6 px-4 py-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white border border-zinc-300 dark:border-zinc-700 rounded-lg transition"
          >
            Clear Project ID
          </button>
        )}

        <div className="mt-12 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-8">
          <h2 className="text-xl font-semibold text-black dark:text-white mb-4">
            Instructions
          </h2>
          <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
            <li className="flex gap-3">
              <span className="font-semibold text-blue-600 dark:text-blue-400">1.</span>
              <span>Choose between recording a new video or uploading an existing one</span>
            </li>
            <li className="flex gap-3">
              <span className="font-semibold text-blue-600 dark:text-blue-400">2.</span>
              <span>
                For recording: Allow camera/screen access and record for 1:30 to 2:30 minutes
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-semibold text-blue-600 dark:text-blue-400">3.</span>
              <span>
                For uploading: Select an MP4 or WebM file (1:30-2:30 min, max 500MB)
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-semibold text-blue-600 dark:text-blue-400">4.</span>
              <span>Review your video in the preview</span>
            </li>
            <li className="flex gap-3">
              <span className="font-semibold text-blue-600 dark:text-blue-400">5.</span>
              <span>Click Submit to upload your video</span>
            </li>
            <li className="flex gap-3">
              <span className="font-semibold text-blue-600 dark:text-blue-400">6.</span>
              <span>You will receive a submission ID for tracking</span>
            </li>
          </ul>
        </div>

        <div className="mt-8 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-6">
          <h3 className="font-semibold text-amber-900 dark:text-amber-100 mb-2">
            ⚠️ Requirements
          </h3>
          <ul className="text-sm text-amber-800 dark:text-amber-200 space-y-1">
            <li>✓ Video duration: 1 minute 30 seconds to 2 minutes 30 seconds</li>
            <li>✓ File format: MP4 or WebM</li>
            <li>✓ Maximum file size: 500MB</li>
            <li>✓ Audio will be recorded if available</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
