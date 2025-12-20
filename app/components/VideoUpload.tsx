'use client';

import { useRef, useState } from 'react';
import {
  VIDEO_CONSTRAINTS,
  formatDuration,
  formatFileSize,
  isValidVideoDuration,
  isValidFileSize,
  isValidMimeType,
} from '@/app/lib/videoTypes';

interface VideoUploadProps {
  onFileSelected: (blob: Blob, duration: number) => void;
  onError: (error: string) => void;
}

export default function VideoUpload({ onFileSelected, onError }: VideoUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [videoDuration, setVideoDuration] = useState<number | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateVideo = (file: File) => {
    // Check file type
    if (!isValidMimeType(file.type)) {
      onError('Please upload an MP4 or WebM video file');
      return;
    }

    // Check file size
    if (!isValidFileSize(file.size)) {
      onError(
        `File size must be less than 500MB. Your file: ${formatFileSize(file.size)}`
      );
      return;
    }

    setSelectedFile(file);
    validateDuration(file);
  };

  const validateDuration = (file: File) => {
    setIsValidating(true);
    const url = URL.createObjectURL(file);

    const video = document.createElement('video');
    video.addEventListener(
      'loadedmetadata',
      () => {
        const durationMs = video.duration * 1000;
        setVideoDuration(durationMs);

        if (!isValidVideoDuration(durationMs)) {
          onError(
            `Video duration must be between 1:30 and 2:30 minutes. Your video: ${formatDuration(durationMs)}`
          );
          setSelectedFile(null);
        }

        URL.revokeObjectURL(url);
        setIsValidating(false);
      },
      { once: true }
    );

    video.addEventListener(
      'error',
      () => {
        onError('Failed to load video file');
        setSelectedFile(null);
        URL.revokeObjectURL(url);
        setIsValidating(false);
      },
      { once: true }
    );

    video.src = url;
  };

  const handleFileSelect = (file: File | null) => {
    if (!file) return;
    validateVideo(file);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    handleFileSelect(file || null);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFileSelect(file || null);
  };

  const handleSubmit = () => {
    if (!selectedFile || videoDuration === null) return;

    if (!isValidVideoDuration(videoDuration)) {
      onError(`Invalid video duration: ${formatDuration(videoDuration)}`);
      return;
    }

    onFileSelected(selectedFile, videoDuration);
  };

  const clearSelection = () => {
    setSelectedFile(null);
    setVideoDuration(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  if (selectedFile && videoDuration !== null) {
    return (
      <div className="w-full max-w-2xl mx-auto p-6 border border-zinc-300 dark:border-zinc-700 rounded-lg">
        <h2 className="text-xl font-semibold mb-4 text-black dark:text-white">
          Video Upload (Pre-recorded)
        </h2>

        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4 rounded-lg mb-4">
          <p className="text-sm font-medium text-green-800 dark:text-green-200">
            File: {selectedFile.name}
          </p>
          <p className="text-xs text-green-600 dark:text-green-300 mt-1">
            Duration: {formatDuration(videoDuration)} | Size: {formatFileSize(selectedFile.size)}
          </p>
        </div>

        <video
          controls
          className="w-full bg-black rounded-lg aspect-video mb-4"
          src={URL.createObjectURL(selectedFile)}
        />

        <div className="flex gap-3">
          <button
            onClick={handleSubmit}
            className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
          >
            Submit Video
          </button>
          <button
            onClick={clearSelection}
            className="flex-1 px-4 py-2 bg-zinc-600 text-white rounded-lg hover:bg-zinc-700 transition font-medium"
          >
            Choose Different File
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-6 border border-zinc-300 dark:border-zinc-700 rounded-lg">
      <h2 className="text-xl font-semibold mb-4 text-black dark:text-white">
        Video Upload (Pre-recorded)
      </h2>

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-8 text-center transition ${
          isDragging
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
            : 'border-zinc-300 dark:border-zinc-600 hover:border-zinc-400 dark:hover:border-zinc-500'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="video/mp4,video/webm,.mp4,.webm"
          onChange={handleInputChange}
          className="hidden"
          disabled={isValidating}
        />

        <div className="space-y-3">
          <p className="text-2xl">📹</p>
          <p className="text-sm font-medium text-black dark:text-white">
            Drag & drop your video file here
          </p>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            or
          </p>
          <button
            onClick={() => inputRef.current?.click()}
            disabled={isValidating}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium disabled:opacity-50"
          >
            {isValidating ? 'Validating...' : 'Select File'}
          </button>
        </div>

        <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-4">
          MP4 or WebM • 1:30–2:30 minutes • Max {formatFileSize(VIDEO_CONSTRAINTS.MAX_FILE_SIZE_BYTES)}
        </p>
      </div>
    </div>
  );
}
