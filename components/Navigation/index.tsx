import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="bg-white dark:bg-gray-800 shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link
              href="/"
              className="flex-shrink-0 flex items-center space-x-2"
            >
              <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                ProjectHub
              </span>
            </Link>
          </div>
          <div className="flex items-center space-x-8">
            <Link
              href="/demo/project-123"
              className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium"
            >
              Demo Upload
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}