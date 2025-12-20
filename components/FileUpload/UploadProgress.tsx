import { useEffect, useState } from 'react';
import type { FC } from 'react';

interface UploadProgressData {
  loaded: number;
  total: number;
  percentage: number;
}

interface UploadProgressProps {
  progress: UploadProgressData;
}

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

const UploadProgress: FC<UploadProgressProps> = ({ progress }) => {
  const [statusText, setStatusText] = useState('Uploading...');

  useEffect(() => {
    if (progress.percentage === 100) {
      setStatusText('Processing...');
      setTimeout(() => {
        setStatusText('Complete!');
      }, 1000);
    }
  }, [progress.percentage]);

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
        <span>{statusText}</span>
        <span>
          {formatFileSize(progress.loaded)} / {formatFileSize(progress.total)}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
        <div
          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress.percentage}%` }}
        />
      </div>
      <div className="text-xs text-center text-gray-500 dark:text-gray-400">
        {Math.round(progress.percentage)}% complete
      </div>
    </div>
  );
};

export default UploadProgress;