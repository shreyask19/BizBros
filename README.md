# AI Viva Chatbot System

An automated questioning system to verify student understanding of their submitted projects using AI-powered viva examinations.

## Features

- **Video Upload System**: Students can upload project videos with detailed project information
- **AI-Powered Questions**: Generates 3 context-aware questions using OpenAI GPT-4
- **Interactive Chatbot**: Questions displayed one at a time in a modal interface
- **Answer Evaluation**: Automatic evaluation with pass/fail determination
- **Session Storage**: Records all questions, answers, and evaluation results
- **Comprehensive Reports**: Detailed feedback and scoring for each question

## Question Types

The system generates three types of context-aware questions:

1. **Technology Choice**: "Why did you choose [specific technology/approach] for [component]?"
2. **Impact Analysis**: "What happens if I [modify/delete/change] this specific [file/feature]?"
3. **Concept Explanation**: "Explain the [key concept] in your solution"

## Evaluation Criteria

- **Relevance**: Answer relevance to the question
- **Technical Accuracy**: Correctness of technical information
- **Depth of Understanding**: Comprehensive explanation
- **Keyword Detection**: Identification of relevant technical terms
- **Generic Response Detection**: Flags suspicious or copied answers

## Tech Stack

- **Frontend**: Next.js 16 with React 19, TypeScript, Tailwind CSS v4
- **Backend**: Next.js API Routes
- **AI Integration**: OpenAI GPT-4 API
- **UI Components**: Lucide React icons
- **Styling**: Tailwind CSS with dark mode support

## Getting Started

### Prerequisites

- Node.js 18+ 
- OpenAI API key

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ai-viva-chatbot
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Add your OpenAI API key to `.env.local`:
```
OPENAI_API_KEY=your_openai_api_key_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Upload Project**: Upload a video file and provide project details (description, technologies, files)
2. **Start Viva**: After upload, the AI viva modal automatically opens
3. **Answer Questions**: Respond to each of the 3 AI-generated questions
4. **View Results**: See your evaluation report with pass/fail status and feedback
5. **Retake Option**: Can retake the viva session if needed

## API Endpoints

### POST `/api/viva/generate`
Generates context-aware questions based on project information.

**Request Body:**
```json
{
  "projectDescription": "string",
  "technologies": ["string"],
  "files": ["string"]
}
```

### POST `/api/viva/evaluate`
Evaluates student answers using AI.

**Request Body:**
```json
{
  "question": "string",
  "answer": "string",
  "projectContext": {
    "description": "string",
    "technologies": ["string"],
    "files": ["string"]
  }
}
```

### POST `/api/viva/session`
Stores viva session results.

**Request Body:**
```json
{
  "projectInfo": {...},
  "questions": ["string"],
  "answers": ["string"],
  "results": [{
    "passed": boolean,
    "score": number,
    "feedback": "string",
    "keywords": ["string"],
    "isGeneric": boolean
  }]
}
```

## Project Structure

```
app/
├── api/viva/           # API routes for viva functionality
│   ├── generate/       # Generate questions
│   ├── evaluate/       # Evaluate answers
│   └── session/        # Store sessions
├── components/         # React components
│   ├── VivaModal.tsx   # Main chatbot modal
│   └── VideoUpload.tsx # Video upload interface
├── layout.tsx          # Root layout
├── page.tsx           # Main page
└── globals.css        # Global styles
```

## Deployment

### Environment Variables

Make sure to set the following environment variables in your deployment environment:

- `OPENAI_API_KEY`: Your OpenAI API key

### Deploy on Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add the `OPENAI_API_KEY` environment variable in Vercel dashboard
4. Deploy

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
