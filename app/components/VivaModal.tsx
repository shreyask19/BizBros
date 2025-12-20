'use client';

import { useState, useEffect } from 'react';
import { X, Upload, Send, CheckCircle, XCircle, Brain } from 'lucide-react';
import { clsx } from 'clsx';

interface VivaSession {
  id: string;
  projectInfo: {
    description: string;
    technologies: string[];
    files: string[];
  };
  questions: string[];
  answers: string[];
  results: Array<{
    passed: boolean;
    score: number;
    feedback: string;
    keywords: string[];
    isGeneric: boolean;
  }>;
  timestamp: string;
}

interface VivaModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectInfo: {
    description: string;
    technologies: string[];
    files: string[];
  };
}

export default function VivaModal({ isOpen, onClose, projectInfo }: VivaModalProps) {
  const [currentStep, setCurrentStep] = useState<'upload' | 'generating' | 'questioning' | 'complete'>('upload');
  const [questions, setQuestions] = useState<string[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [results, setResults] = useState<VivaSession['results']>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [, setSessionId] = useState<string | null>(null);
  const [showReport, setShowReport] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      resetState();
    }
  }, [isOpen]);

  const resetState = () => {
    setCurrentStep('upload');
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setCurrentAnswer('');
    setResults([]);
    setIsSubmitting(false);
    setSessionId(null);
    setShowReport(false);
  };

  const generateQuestions = async () => {
    setCurrentStep('generating');
    try {
      const response = await fetch('/api/viva/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(projectInfo),
      });

      if (!response.ok) {
        throw new Error('Failed to generate questions');
      }

      const data = await response.json();
      setQuestions(data.questions);
      setCurrentStep('questioning');
    } catch (error) {
      console.error('Error generating questions:', error);
      setCurrentStep('upload');
    }
  };

  const submitAnswer = async () => {
    if (!currentAnswer.trim()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/viva/evaluate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question: questions[currentQuestionIndex],
          answer: currentAnswer,
          projectContext: projectInfo,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to evaluate answer');
      }

      const evaluation = await response.json();
      const newAnswers = [...answers, currentAnswer];
      const newResults = [...results, evaluation];

      setAnswers(newAnswers);
      setResults(newResults);
      setCurrentAnswer('');

      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        await saveSession(newAnswers, newResults);
        setCurrentStep('complete');
      }
    } catch (error) {
      console.error('Error evaluating answer:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const saveSession = async (finalAnswers: string[], finalResults: VivaSession['results']) => {
    try {
      const response = await fetch('/api/viva/session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          projectInfo,
          questions,
          answers: finalAnswers,
          results: finalResults,
        }),
      });

      if (response.ok) {
      const data = await response.json();
      setSessionId(data.sessionId);
      }
    } catch (error) {
      console.error('Error saving session:', error);
    }
  };

  const getOverallStatus = () => {
    const passedCount = results.filter(r => r.passed).length;
    const totalQuestions = questions.length;
    return {
      passed: passedCount === totalQuestions,
      passedCount,
      totalQuestions,
      percentage: Math.round((passedCount / totalQuestions) * 100),
    };
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <Brain className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              AI Viva Chatbot
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {currentStep === 'upload' && (
            <div className="text-center py-8">
              <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                Ready to Start Viva Session
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                I will ask you 3 questions about your project to test your understanding.
              </p>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mb-6 text-left">
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">Project Details:</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                  <strong>Technologies:</strong> {projectInfo.technologies.join(', ')}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <strong>Files:</strong> {projectInfo.files.join(', ')}
                </p>
              </div>
              <button
                onClick={generateQuestions}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Start Viva Session
              </button>
            </div>
          )}

          {currentStep === 'generating' && (
            <div className="text-center py-8">
              <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                Generating Context-Aware Questions
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Analyzing your project to create personalized questions...
              </p>
            </div>
          )}

          {currentStep === 'questioning' && (
            <div>
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Question {currentQuestionIndex + 1} of {questions.length}
                  </span>
                  <div className="flex gap-1">
                    {questions.map((_, index) => (
                      <div
                        key={index}
                        className={clsx(
                          'w-2 h-2 rounded-full',
                          index < currentQuestionIndex ? 'bg-green-500' :
                          index === currentQuestionIndex ? 'bg-blue-500' :
                          'bg-gray-300 dark:bg-gray-600'
                        )}
                      />
                    ))}
                  </div>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <h3 className="text-lg font-medium text-blue-900 dark:text-blue-100 mb-2">
                    {questions[currentQuestionIndex]}
                  </h3>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Your Answer:
                </label>
                <textarea
                  value={currentAnswer}
                  onChange={(e) => setCurrentAnswer(e.target.value)}
                  placeholder="Provide a detailed answer explaining your understanding..."
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white resize-none"
                  rows={4}
                />
              </div>

              <button
                onClick={submitAnswer}
                disabled={!currentAnswer.trim() || isSubmitting}
                className={clsx(
                  'w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors',
                  !currentAnswer.trim() || isSubmitting
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                )}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
                    Evaluating...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Answer
                  </>
                )}
              </button>
            </div>
          )}

          {currentStep === 'complete' && (
            <div>
              <div className="text-center mb-6">
                <div className={clsx(
                  'inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4',
                  getOverallStatus().passed
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
                    : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
                )}>
                  {getOverallStatus().passed ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Viva Passed
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4" />
                      Viva Failed
                    </>
                  )}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Session Complete!
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  You answered {getOverallStatus().passedCount} out of {getOverallStatus().totalQuestions} questions correctly
                </p>
              </div>

              <div className="space-y-4 mb-6">
                {questions.map((question, index) => (
                  <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-gray-900 dark:text-white">Q{index + 1}: {question}</h4>
                      {results[index] && (
                        <div className={clsx(
                          'flex items-center gap-1 text-sm',
                          results[index].passed ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                        )}>
                          {results[index].passed ? (
                            <CheckCircle className="w-4 h-4" />
                          ) : (
                            <XCircle className="w-4 h-4" />
                          )}
                          {results[index].score}/100
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      <strong>Your Answer:</strong> {answers[index]}
                    </p>
                    {results[index] && (
                      <p className="text-sm text-gray-500 dark:text-gray-500">
                        <strong>Feedback:</strong> {results[index].feedback}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowReport(!showReport)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  {showReport ? 'Hide' : 'Show'} Detailed Report
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}