import React from 'react';
import { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  onClick: (project: Project) => void;
}

const difficultyColors = {
  Beginner: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300',
  Intermediate: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300',
  Advanced: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
};

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  return (
    <div
      onClick={() => onClick(project)}
      className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition-shadow duration-200 p-6 cursor-pointer border border-gray-200 dark:border-gray-700"
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex-1">{project.name}</h3>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ml-2 ${difficultyColors[project.difficulty]}`}>
          {project.difficulty}
        </span>
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{project.subject}</p>

      <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 line-clamp-2">{project.description}</p>

      <div className="flex justify-between items-center">
        <span className="text-xs text-gray-500 dark:text-gray-400">Est. {project.estimatedTime}</span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClick(project);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 px-4 rounded transition duration-200"
        >
          Start Project
        </button>
      </div>
    </div>
  );
}
