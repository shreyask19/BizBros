'use client';

import { useState } from 'react';
import FileUpload from '@/components/FileUpload';

export default function DemoPage() {
  // Demo project and user IDs
  const demoUserId = 'demo-user-id-' + Math.random().toString(36).substring(7);
  const demoProjectId = 'demo-project-id-' + Math.random().toString(36).substring(7);
  
  const [uploadResult, setUploadResult] = useState<{
    submissionId: string;
    fileName: string;
    uploadTimestamp: string;
  } | null>(null);

  const handleUploadComplete = (submission: any) => {
    setUploadResult({
      submissionId: submission.id,
      fileName: submission.fileName,
      uploadTimestamp: submission.uploadTimestamp,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Demo Project Upload System
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Test the complete upload workflow: drag-and-drop files, validation, 
            progress tracking, and submission recording.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
          {/* Demo Info */}
          <div className="px-6 py-4 bg-blue-50 dark:bg-blue-900 border-b border-blue-200 dark:border-blue-700">
            <h2 className="text-lg font-semibold text-blue-800 dark:text-blue-200">
              Demo Configuration
            </h2>
            <p className="text-sm text-blue-600 dark:text-blue-300 mt-1">
              You're testing with a demo project. All features are enabled.
            </p>
          </div>

          <div className="p-6">
            {/* Project Details */}
            <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <h3 className="text-md font-medium text-gray-900 dark:text-white mb-2">
                Project Details (Demo)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-400">
                <div>
                  <span className="font-medium">User ID:</span> {demoUserId}
                </div>
                <div>
                  <span className="font-medium">Project ID:</span> {demoProjectId}
                </div>
                <div className="col-span-1 md:col-span-2 text-gray-500 italic">
                  <span className="font-medium">Note:</span> In production, user ID comes from authentication
                </div>
              </div>
            </div>

            {/* Upload Component */}
            <FileUpload
              userId={demoUserId}
              projectId={demoProjectId}
              onUploadComplete={handleUploadComplete}
            />
          </div>
        </div>

        {/* Upload Result */}
        {uploadResult && (
          <div className="mt-6 bg-green-50 dark:bg-green-900 border border-green-200 dark:border-green-700 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-3">
              🎆 Submission Confirmed!
            </h3>
            <div className="space-y-2 text-sm">
              <p className="text-green-700 dark:text-green-300">
                <strong className="font-medium">Submission ID:</strong> {uploadResult.submissionId}
              </p>
              <p className="text-green-700 dark:text-green-300">
                <strong className="font-medium">File:</strong> {uploadResult.fileName}
              </p>
              <p className="text-green-700 dark:text-green-300">
                <strong className="font-medium">Submitted:</strong> {new Date(uploadResult.uploadTimestamp).toLocaleString()}
              </p>
            </div>
          </div>
        )}

        {/* Features Demo */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <div className="text-2xl mb-2">📱</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              File Types Supported
            </h3>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>📄 PDF Documents</li>
              <li>📅 ZIP Archives</li>
              <li>📝 Code Files (JS, CSS, HTML)</li>
              <li>🖼️ Images (JPG, PNG, GIF, SVG)</li>
            </ul>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <div className="text-2xl mb-2">🏓</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Validation Features
            </h3>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>✅ Size validation (50MB max)</li>
              <li>✅ File type validation</li>
              <li>✅ Upload progress tracking</li>
              <li>✅ Database storage</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}