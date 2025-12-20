import React from 'react';
import { Project } from '../data/projects';

interface ProjectDetailProps {
  project: Project | null;
  onClose: () => void;
}

const difficultyColors = {
  Beginner: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300',
  Intermediate: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300',
  Advanced: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
};

export default function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 flex justify-between items-start">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{project.name}</h2>
            <p className="text-gray-600 dark:text-gray-400">{project.subject}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl leading-none"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-center gap-3">
            <span className={`px-4 py-2 rounded-full font-semibold ${difficultyColors[project.difficulty]}`}>
              {project.difficulty}
            </span>
            <span className="text-gray-600 dark:text-gray-400">Estimated time: {project.estimatedTime}</span>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Description</h3>
            <p className="text-gray-700 dark:text-gray-300">{project.description}</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Requirements</h3>
            <ul className="space-y-2">
              {project.requirements.map((req, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-blue-600 dark:text-blue-400 font-bold mt-0.5">✓</span>
                  <span className="text-gray-700 dark:text-gray-300">{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Instructions</h3>
            <ol className="space-y-3">
              {project.instructions.split('\n').map((line, idx) => {
                const match = line.match(/^\d+\./);
                if (match) {
                  return (
                    <li key={idx} className="flex gap-3">
                      <span className="text-blue-600 dark:text-blue-400 font-semibold whitespace-nowrap">{match[0]}</span>
                      <span className="text-gray-700 dark:text-gray-300">{line.replace(/^\d+\.\s?/, '')}</span>
                    </li>
                  );
                }
                return null;
              })}
            </ol>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <p className="text-sm text-blue-800 dark:text-blue-300">
              <span className="font-semibold">Ready to start?</span> Click &quot;Start Project&quot; to begin working on this project.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold py-3 px-4 rounded-lg transition duration-200"
            >
              Close
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200"
            >
              Start Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
