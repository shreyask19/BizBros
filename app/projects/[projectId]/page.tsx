import Link from 'next/link';

interface Project {
  id: string;
  title: string;
  description: string;
  status: string;
}

interface Submission {
  id: string;
  fileName: string;
  uploadTimestamp: string;
  status: string;
}

async function getProjectDetails(projectId: string): Promise<Project> {
  // In a real app, this would fetch from a database
  return {
    id: projectId,
    title: `Project ${projectId}`,
    description: 'Development project submissions and uploads',
    status: 'active',
  };

}

async function getSubmissions(projectId: string): Promise<Submission[]> {
  // Using demo user ID - in real app would come from auth
  const userId = 'demo-user';
  
  try {
    const response = await fetch(
      `http://localhost:3000/api/submissions?userId=${userId}&projectId=${projectId}`,
      {
        cache: 'no-store',
      }
    );

    if (!response.ok) {
      return [];
    }

    const data = await response.json();
    return data.submissions || [];
  } catch (error) {
    console.error('Error fetching submissions:', error);
    return [];
  }
}

export default async function ProjectDetailPage({ 
  params 
}: { 
  params: { projectId: string } 
}) {
  const projectId = params.projectId;
  const project = await getProjectDetails(projectId);
  const submissions = await getSubmissions(projectId);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg">
          {/* Project Header */}
          <div className="px-6 py-8 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {project.title}
                </h1>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  {project.description}
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                  project.status === 'active' 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                }`}>
                  {project.status}
                </span>
                <Link
                  href={`/projects/${projectId}/upload`}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Upload Files
                </Link>
              </div>
            </div>
          </div>

          {/* Submissions */}
          <div className="px-6 py-8">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Recent Submissions
            </h2>
            
            {submissions.length > 0 ? (
              <div className="space-y-4">
                {submissions.map((submission) => (
                  <div
                    key={submission.id}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded flex items-center justify-center">
                          <span className="text-blue-600 dark:text-blue-400 text-xs">
                            📄
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {submission.fileName}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Submitted {new Date(submission.uploadTimestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      submission.status === 'uploaded'
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                    }`}>
                      {submission.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="text-gray-400 text-lg mb-2">No submissions yet</div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  Upload your first file to get started
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}