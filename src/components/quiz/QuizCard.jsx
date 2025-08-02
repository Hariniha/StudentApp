import React from 'react';
import { Clock, CheckCircle, Circle } from 'lucide-react';

const categoryColors = {
  'CSE': 'from-blue-500 to-blue-600',
  'AERO': 'from-purple-500 to-purple-600',
  'MECH': 'from-teal-500 to-teal-600',
  'ECE': 'from-green-500 to-green-600',
  'EEE': 'from-yellow-500 to-yellow-600',  // changed to yellow for differentiation
};



export const QuizCard = () => {
  // Mock quiz data
  const mockQuizzes = [
    {
      title: 'CSE Fundamentals',
      description: 'Test your knowledge in core computer science concepts.',
      category: 'CSE',
      questions: Array(10),
      completedAt: '2025-07-30',
      score: 85,
    },
    {
      title: 'Aerospace Basics',
      description: 'Evaluate your understanding of aerospace engineering.',
      category: 'AERO',
      questions: Array(8),
      completedAt: undefined,
      score: null,
    },
    {
      title: 'Mechanical Design',
      description: 'Quiz on mechanical design and analysis.',
      category: 'MECH',
      questions: Array(12),
      completedAt: '2025-07-28',
      score: 62,
    },
    {
      title: 'Electronics',
      description: 'Assess your electronics and circuit knowledge.',
      category: 'ECE',
      questions: Array(9),
      completedAt: undefined,
      score: null,
    },
    {
      title: 'Electrical Machines',
      description: 'Quiz on electrical machines and power systems.',
      category: 'EEE',
      questions: Array(7),
      completedAt: '2025-07-25',
      score: 78,
    },
  ];

  const handleStart = (quiz) => {
    alert(`Starting quiz: ${quiz.title} (Mock)`);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {mockQuizzes.map((quiz, idx) => {
        const isCompleted = quiz.completedAt !== undefined;
        return (
          <div key={idx} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all p-6 border border-gray-100">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-lg bg-gradient-to-r ${categoryColors[quiz.category]}`}>
                {isCompleted ? (
                  <CheckCircle className="w-6 h-6 text-white" />
                ) : (
                  <Circle className="w-6 h-6 text-white" />
                )}
              </div>
              {isCompleted && quiz.score != null && (
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                  quiz.score >= 80 ? 'bg-green-100 text-green-800' :
                  quiz.score >= 60 ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {quiz.score}%
                </div>
              )}
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-2">{quiz.title}</h3>
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{quiz.description}</p>

            <div className="flex items-center justify-between">
              <div className="flex items-center text-sm text-gray-500">
                <Clock className="w-4 h-4 mr-1" />
                <span>{quiz.questions.length} questions</span>
              </div>

              <button
                onClick={() => handleStart(quiz)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isCompleted
                    ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    : `bg-gradient-to-r ${categoryColors[quiz.category]} text-white hover:shadow-lg transform hover:scale-105`
                }`}
              >
                {isCompleted ? 'Review' : 'Start Quiz'}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
