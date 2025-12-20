'use client';

import { useEffect, useRef, useState } from 'react';
import {
  VIDEO_CONSTRAINTS,
  formatDuration,
} from '@/app/lib/videoTypes';

interface VideoRecorderProps {
  onRecordingComplete: (blob: Blob, duration: number) => void;
  onRecordingError: (error: string) => void;
}

export default function VideoRecorder({
  onRecordingComplete,
  onRecordingError,
}: VideoRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [mode, setMode] = useState<'webcam' | 'screen' | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  const startRecording = async (recordMode: 'webcam' | 'screen') => {
    try {
      chunksRef.current = [];
      setRecordedBlob(null);
      let stream: MediaStream;

      if (recordMode === 'webcam') {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 1280, height: 720 },
          audio: true,
        });
      } else {
        stream = await navigator.mediaDevices.getDisplayMedia({
          video: true,
          audio: false,
        } as DisplayMediaStreamOptions);
      }

      streamRef.current = stream;
      setMode(recordMode);

      // Display preview for webcam
      if (videoRef.current && recordMode === 'webcam') {
        videoRef.current.srcObject = stream;
      }

      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'video/webm',
      });

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        setRecordedBlob(blob);
        setIsRecording(false);

        // Stop all tracks
        streamRef.current?.getTracks().forEach((track) => track.stop());
        streamRef.current = null;

        // Clear preview
        if (videoRef.current) {
          videoRef.current.srcObject = null;
        }
      };

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start();
      setIsRecording(true);

      setTimeout(() => {
        // Start timer after recording begins
        startTimeRef.current = Date.now();
        timerIntervalRef.current = setInterval(() => {
          const elapsed = Date.now() - startTimeRef.current;
          setRecordingTime(elapsed);

          if (elapsed >= VIDEO_CONSTRAINTS.RECORDING_LIMIT_MS) {
            stopRecording();
          }
        }, 100);
      }, 0);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Failed to start recording';
      onRecordingError(errorMessage);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);

      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
    }
  };

  const discardRecording = () => {
    setRecordedBlob(null);
    setRecordingTime(0);
    setMode(null);
  };

  const submitRecording = () => {
    if (!recordedBlob) return;

    const duration = recordingTime;
    if (
      duration < VIDEO_CONSTRAINTS.MIN_DURATION_MS ||
      duration > VIDEO_CONSTRAINTS.MAX_DURATION_MS
    ) {
      onRecordingError(
        `Video duration must be between 1:30 and 2:30 minutes. Current: ${formatDuration(duration)}`
      );
      return;
    }

    onRecordingComplete(recordedBlob, duration);
  };

  useEffect(() => {
    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto p-6 border border-zinc-300 dark:border-zinc-700 rounded-lg">
      <h2 className="text-xl font-semibold mb-4 text-black dark:text-white">
        Video Recording
      </h2>

      {!isRecording && !recordedBlob && (
        <div className="space-y-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Record your submission video (2 minutes required)
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => startRecording('webcam')}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Record Webcam
            </button>
            <button
              onClick={() => startRecording('screen')}
              className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-medium"
            >
              Record Screen
            </button>
          </div>
        </div>
      )}

      {isRecording && (
        <div className="space-y-4">
          {mode === 'webcam' && (
            <video
              ref={videoRef}
              className="w-full bg-black rounded-lg aspect-video"
              autoPlay
              muted
            />
          )}
          <div className="flex items-center justify-between bg-zinc-100 dark:bg-zinc-900 p-4 rounded-lg">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-black dark:text-white">
                Recording: {formatDuration(recordingTime)}
              </span>
            </div>
            <button
              onClick={stopRecording}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium"
            >
              Stop Recording
            </button>
          </div>
          {recordingTime >= VIDEO_CONSTRAINTS.RECORDING_LIMIT_MS && (
            <p className="text-sm text-amber-600 dark:text-amber-400">
              Maximum recording time reached
            </p>
          )}
        </div>
      )}

      {recordedBlob && !isRecording && (
        <div className="space-y-4">
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4 rounded-lg">
            <p className="text-sm font-medium text-green-800 dark:text-green-200">
              Recording complete: {formatDuration(recordingTime)}
            </p>
            <p className="text-xs text-green-600 dark:text-green-300 mt-1">
              File size: {(recordedBlob.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>

          <video
            controls
            className="w-full bg-black rounded-lg aspect-video"
            src={URL.createObjectURL(recordedBlob)}
          />

          <div className="flex gap-3">
            <button
              onClick={submitRecording}
              className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
            >
              Submit Video
            </button>
            <button
              onClick={discardRecording}
              className="flex-1 px-4 py-2 bg-zinc-600 text-white rounded-lg hover:bg-zinc-700 transition font-medium"
            >
              Discard & Retry
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
