'use client';

import { useState, useRef } from 'react';
import { Upload, FileVideo, X, CheckCircle } from 'lucide-react';
import { clsx } from 'clsx';

interface VideoUploadProps {
  onUploadComplete: (projectInfo: {
    description: string;
    technologies: string[];
    files: string[];
  }) => void;
}

export default function VideoUpload({ onUploadComplete }: VideoUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [projectInfo, setProjectInfo] = useState({
    description: '',
    technologies: '',
    files: '',
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    const videoFile = files.find(file => file.type.startsWith('video/'));
    
    if (videoFile) {
      handleFileSelect(videoFile);
    }
  };

  const handleFileSelect = (file: File) => {
    if (file.type.startsWith('video/')) {
      setUploadedFile(file);
    }
  };

  const simulateUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);
    
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleUpload = () => {
    if (!uploadedFile || !projectInfo.description || !projectInfo.technologies || !projectInfo.files) {
      return;
    }

    simulateUpload();
    
    setTimeout(() => {
      const info = {
        description: projectInfo.description,
        technologies: projectInfo.technologies.split(',').map(t => t.trim()).filter(t => t),
        files: projectInfo.files.split(',').map(f => f.trim()).filter(f => f),
      };
      
      onUploadComplete(info);
    }, 2000);
  };

  const resetUpload = () => {
    setUploadedFile(null);
    setProjectInfo({ description: '', technologies: '', files: '' });
    setUploadProgress(0);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
          Submit Your Project
        </h2>
        
        {/* Video Upload Area */}
        <div
          className={clsx(
            'border-2 border-dashed rounded-lg p-8 text-center transition-colors',
            isDragging
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
              : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
          )}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {uploadedFile ? (
            <div className="space-y-4">
              <div className="flex items-center justify-center">
                <FileVideo className="w-12 h-12 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {uploadedFile.name}
                  </span>
                </div>
                <button
                  onClick={resetUpload}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              {isUploading && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                    <span>Uploading...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-center">
                <Upload className="w-12 h-12 text-gray-400" />
              </div>
              <div>
                <p className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  Upload your project video
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Drag and drop your video file here, or click to browse
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileSelect(file);
                  }}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  Choose Video File
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Project Information */}
        {uploadedFile && (
          <div className="mt-8 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Project Description *
              </label>
              <textarea
                value={projectInfo.description}
                onChange={(e) => setProjectInfo({ ...projectInfo, description: e.target.value })}
                placeholder="Describe your project, its purpose, and main features..."
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white resize-none"
                rows={4}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Technologies Used * (comma-separated)
              </label>
              <input
                type="text"
                value={projectInfo.technologies}
                onChange={(e) => setProjectInfo({ ...projectInfo, technologies: e.target.value })}
                placeholder="React, Node.js, MongoDB, Tailwind CSS"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Key Files/Components * (comma-separated)
              </label>
              <input
                type="text"
                value={projectInfo.files}
                onChange={(e) => setProjectInfo({ ...projectInfo, files: e.target.value })}
                placeholder="App.tsx, Database.js, AuthMiddleware, UserSchema"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white"
              />
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleUpload}
                disabled={!projectInfo.description || !projectInfo.technologies || !projectInfo.files || isUploading}
                className={clsx(
                  'flex-1 px-6 py-3 rounded-lg font-medium transition-colors',
                  !projectInfo.description || !projectInfo.technologies || !projectInfo.files || isUploading
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                )}
              >
                {isUploading ? 'Uploading...' : 'Submit Project'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}