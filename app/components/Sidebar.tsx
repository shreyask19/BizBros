import React from 'react';

interface SidebarProps {
  subjects: string[];
  selectedSubject: string;
  onSelectSubject: (subject: string) => void;
  onLogout: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({
  subjects,
  selectedSubject,
  onSelectSubject,
  onLogout,
  isOpen,
  onClose
}: SidebarProps) {
  const handleSubjectSelect = (subject: string) => {
    onSelectSubject(subject);
    onClose();
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex md:flex-col w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Dashboard</h2>
        </div>

        <nav className="flex-1 p-6 space-y-2">
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
            Filter by Subject
          </p>
          {subjects.map(subject => (
            <button
              key={subject}
              onClick={() => onSelectSubject(subject)}
              className={`w-full text-left px-4 py-2 rounded-lg transition duration-200 ${
                selectedSubject === subject
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {subject}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={onLogout}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed left-0 top-0 w-64 h-full bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 z-50 transform transition-transform duration-300 md:hidden ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Dashboard</h2>
          <button
            onClick={onClose}
            className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
          >
            ✕
          </button>
        </div>

        <nav className="flex-1 p-6 space-y-2">
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
            Filter by Subject
          </p>
          {subjects.map(subject => (
            <button
              key={subject}
              onClick={() => handleSubjectSelect(subject)}
              className={`w-full text-left px-4 py-2 rounded-lg transition duration-200 ${
                selectedSubject === subject
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {subject}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={onLogout}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
          >
            Logout
          </button>
        </div>
      </div>
    </>
  );
}
