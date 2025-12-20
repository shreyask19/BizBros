export interface Project {
  id: string;
  name: string;
  subject: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  requirements: string[];
  instructions: string;
  estimatedTime: string;
}

export const projects: Project[] = [
  {
    id: '1',
    name: 'Build a Todo App',
    subject: 'Web Development',
    description: 'Create a simple todo application with add, delete, and mark complete functionality.',
    difficulty: 'Beginner',
    requirements: [
      'HTML/CSS for structure and styling',
      'JavaScript for interactivity',
      'Local storage for persistence',
      'Responsive design for mobile and desktop'
    ],
    instructions: `
1. Create an HTML file with a form to add todos
2. Style the page with CSS for a clean look
3. Write JavaScript to handle add/delete/complete actions
4. Use localStorage to save todos between sessions
5. Make it responsive using CSS media queries
    `.trim(),
    estimatedTime: '4 hours'
  },
  {
    id: '2',
    name: 'Weather App with API',
    subject: 'Web Development',
    description: 'Build a weather application that fetches data from a public API and displays current conditions.',
    difficulty: 'Intermediate',
    requirements: [
      'JavaScript/React knowledge',
      'API integration skills',
      'Understanding of async/await',
      'CSS for styling weather cards'
    ],
    instructions: `
1. Set up a React project
2. Create a search component for city names
3. Integrate with a weather API (OpenWeatherMap or similar)
4. Display current temperature, conditions, and forecast
5. Add error handling for invalid cities
6. Style weather cards with icons and colors
    `.trim(),
    estimatedTime: '6 hours'
  },
  {
    id: '3',
    name: 'E-commerce Product Page',
    subject: 'Web Development',
    description: 'Design and build a product page for an e-commerce site with product details and checkout.',
    difficulty: 'Intermediate',
    requirements: [
      'React or Vue.js',
      'State management',
      'Image handling',
      'Form validation'
    ],
    instructions: `
1. Create a product detail component
2. Display product images, prices, and specifications
3. Implement add to cart functionality
4. Create a cart summary
5. Add quantity selector and variations
6. Implement checkout form
    `.trim(),
    estimatedTime: '8 hours'
  },
  {
    id: '4',
    name: 'Data Visualization Dashboard',
    subject: 'Data Analysis',
    description: 'Create an interactive dashboard to visualize data with charts and graphs.',
    difficulty: 'Advanced',
    requirements: [
      'React knowledge',
      'Data visualization library (Chart.js or D3.js)',
      'Data manipulation skills',
      'API integration'
    ],
    instructions: `
1. Set up a React project with a charting library
2. Create sample datasets
3. Build different chart types (line, bar, pie)
4. Add filters to drill down into data
5. Create an interactive legend
6. Implement data export functionality
    `.trim(),
    estimatedTime: '12 hours'
  },
  {
    id: '5',
    name: 'Python Web Scraper',
    subject: 'Python',
    description: 'Build a web scraper to extract data from a website and store it in a database.',
    difficulty: 'Intermediate',
    requirements: [
      'Python basics',
      'BeautifulSoup or Scrapy',
      'Database knowledge (SQL)',
      'Understanding of web requests'
    ],
    instructions: `
1. Install required libraries (BeautifulSoup, Requests, SQLAlchemy)
2. Identify target website and data structure
3. Create a scraper script with BeautifulSoup
4. Parse HTML and extract relevant data
5. Implement database storage
6. Add error handling and logging
    `.trim(),
    estimatedTime: '6 hours'
  },
  {
    id: '6',
    name: 'Mobile App: Expense Tracker',
    subject: 'Mobile Development',
    description: 'Develop a mobile app to track daily expenses with categories and reports.',
    difficulty: 'Intermediate',
    requirements: [
      'React Native or Flutter',
      'Local database (SQLite)',
      'Chart library for reports',
      'Navigation stack'
    ],
    instructions: `
1. Set up React Native/Flutter project
2. Create expense entry form
3. Implement category system
4. Build expense list view
5. Create reports/charts page
6. Add local data persistence
7. Test on emulator/device
    `.trim(),
    estimatedTime: '10 hours'
  }
];

export const subjects = ['All', ...new Set(projects.map(p => p.subject))];
