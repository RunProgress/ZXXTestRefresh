import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle, Volume2, Mic, ChevronRight, Trophy } from 'lucide-react';
import { useAppStore } from '../store';

type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: number;
};

const mockVocabulary: QuizQuestion[] = [
  {
    question: '"Hello"的意思是？',
    options: ['再见', '你好', '谢谢', '对不起'],
    correctAnswer: 1,
  },
  {
    question: '"Thank you"的意思是？',
    options: ['请', '对不起', '谢谢', '你好'],
    correctAnswer: 2,
  },
  {
    question: '"Goodbye"的意思是？',
    options: ['你好', '早上好', '再见', '谢谢'],
    correctAnswer: 2,
  },
];

const mockGrammar: QuizQuestion[] = [
  {
    question: 'I ___ a student.',
    options: ['is', 'am', 'are', 'be'],
    correctAnswer: 1,
  },
  {
    question: 'She ___ to school every day.',
    options: ['go', 'goes', 'going', 'went'],
    correctAnswer: 1,
  },
];

const Learn: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const { courses, updateProgress } = useAppStore();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  // Find the lesson
  let lesson = null;
  let courseId = null;
  for (const course of courses) {
    const found = course.lessons.find(l => l.id === lessonId);
    if (found) {
      lesson = found;
      courseId = course.id;
      break;
    }
  }

  const questions = lesson?.type === 'vocabulary' ? mockVocabulary : mockGrammar;
  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswerSelect = (index: number) => {
    setSelectedAnswer(index);
  };

  const handleNext = () => {
    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };

  const handleComplete = () => {
    if (courseId) {
      updateProgress(courseId, 15);
    }
    setIsCompleted(true);
  };

  if (!lesson) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">课程未找到</h2>
          <button
            onClick={() => navigate('/courses')}
            className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-2 mx-auto"
          >
            <ArrowLeft className="h-4 w-4" />
            返回课程列表
          </button>
        </div>
      </div>
    );
  }

  const getModuleTitle = () => {
    switch (lesson.type) {
      case 'vocabulary':
        return '词汇学习';
      case 'grammar':
        return '语法练习';
      case 'speaking':
        return '口语跟读';
      case 'listening':
        return '听力训练';
      default:
        return '学习';
    }
  };

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white rounded-2xl shadow-xl p-12 max-w-md">
          <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="h-12 w-12 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">太棒了！</h2>
          <p className="text-xl text-gray-600 mb-2">你完成了这节课</p>
          <p className="text-4xl font-bold text-blue-600 mb-8">
            {score}/{questions.length} 正确
          </p>
          <div className="space-y-4">
            <button
              onClick={() => navigate('/courses')}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-all"
            >
              继续学习其他课程
            </button>
            <button
              onClick={() => navigate('/')}
              className="w-full text-gray-600 hover:text-gray-800 font-medium"
            >
              返回首页
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="h-5 w-5" />
              返回
            </button>
            <div className="text-center">
              <h1 className="text-lg font-bold text-gray-900">{getModuleTitle()}</h1>
              <p className="text-sm text-gray-500">{lesson.title}</p>
            </div>
            <div className="text-sm font-medium text-blue-600">
              {currentQuestionIndex + 1}/{questions.length}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Quiz Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!showResult ? (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">{currentQuestion.question}</h2>

            <div className="space-y-4">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    selectedAnswer === index
                      ? selectedAnswer === currentQuestion.correctAnswer
                        ? 'border-green-500 bg-green-50'
                        : 'border-red-500 bg-red-50'
                      : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">{option}</span>
                    {selectedAnswer === index && (
                      selectedAnswer === currentQuestion.correctAnswer ? (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-500" />
                      )
                    )}
                  </div>
                </button>
              ))}
            </div>

            {selectedAnswer !== null && (
              <button
                onClick={handleNext}
                className="mt-8 w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-xl text-lg transition-all flex items-center justify-center gap-2"
              >
                {currentQuestionIndex < questions.length - 1 ? (
                  <>
                    下一题 <ChevronRight className="h-5 w-5" />
                  </>
                ) : (
                  '查看结果'
                )}
              </button>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trophy className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">练习完成！</h2>
            <p className="text-xl text-gray-600 mb-2">你的得分</p>
            <p className="text-5xl font-bold text-blue-600 mb-2">
              {score}/{questions.length}
            </p>
            <p className="text-lg text-gray-500 mb-8">
              {score === questions.length
                ? '完美！全部正确！'
                : score >= questions.length / 2
                ? '不错！继续加油！'
                : '继续练习，你可以的！'}
            </p>
            <button
              onClick={handleComplete}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-xl text-lg transition-all"
            >
              完成学习
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Learn;
