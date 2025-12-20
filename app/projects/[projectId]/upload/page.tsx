'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import FileUpload from '@/components/FileUpload';

export default function UploadPage() {
  const params = useParams();
  const projectId = params?.projectId as string;
  
  // In a real app, this would come from authentication
  const userId = 'demo-user-' + Math.random().toString(36).substring(7);
  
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
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Upload Project Files
          </h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Project ID: {projectId}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
          <FileUpload
            userId={userId}
            projectId={projectId}
            onUploadComplete={handleUploadComplete}
          />
        </div>

        {uploadResult && (
          <div className="mt-6 bg-green-50 dark:bg-green-900 border border-green-200 dark:border-green-700 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-green-800 dark:text-green-200">
              ✅ Upload Successful!
            </h2>
            <div className="mt-4 space-y-2 text-sm">
              <p className="text-green-700 dark:text-green-300">
                <strong className="font-medium">Submission ID:</strong> {uploadResult.submissionId}
              </p>
              <p className="text-green-700 dark:text-green-300">
                <strong className="font-medium">File:</strong> {uploadResult.fileName}
              </p>
              <p className="text-green-700 dark:text-green-300">
                <strong className="font-medium">Submitted:</strong> 
                {new Date(uploadResult.uploadTimestamp).toLocaleString()}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}