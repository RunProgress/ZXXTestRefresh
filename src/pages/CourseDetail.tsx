import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Clock, PlayCircle, CheckCircle, ChevronRight } from 'lucide-react';
import { useAppStore } from '../store';

const CourseDetail: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const { courses, progress, updateProgress } = useAppStore();

  const course = courses.find(c => c.id === courseId);
  const courseProgress = progress?.courseProgress.find(p => p.courseId === courseId);

  if (!course) {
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

  const getLevelLabel = (level: string) => {
    const labels: Record<string, string> = {
      beginner: '入门',
      elementary: '初级',
      intermediate: '中级',
      advanced: '高级',
    };
    return labels[level] || level;
  };

  const getLanguageLabel = (language: string) => {
    const labels: Record<string, string> = {
      en: '英语',
      ja: '日语',
      ko: '韩语',
    };
    return labels[language] || language;
  };

  const handleStartLesson = (lessonId: string) => {
    updateProgress(courseId, 10);
    navigate(`/learn/${lessonId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Course Header */}
      <div className="relative">
        <div className="h-72 bg-gradient-to-br from-blue-900 to-purple-900">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative -mt-40 pb-8">
          <button
            onClick={() => navigate('/courses')}
            className="flex items-center gap-2 text-white hover:text-blue-200 mb-6"
          >
            <ArrowLeft className="h-5 w-5" />
            返回课程列表
          </button>

          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-shrink-0">
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full lg:w-80 h-48 lg:h-56 object-cover rounded-xl shadow-2xl"
              />
            </div>

            <div className="flex-1 text-white">
              <div className="flex flex-wrap gap-3 mb-4">
                <span className="px-3 py-1 bg-blue-600 rounded-full text-sm font-medium">
                  {getLanguageLabel(course.language)}
                </span>
                <span className="px-3 py-1 bg-green-600 rounded-full text-sm font-medium">
                  {getLevelLabel(course.level)}
                </span>
              </div>

              <h1 className="text-3xl lg:text-4xl font-bold font-serif mb-4">{course.title}</h1>
              <p className="text-blue-100 text-lg mb-6">{course.description}</p>

              <div className="flex flex-wrap items-center gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-yellow-400" />
                  <span>{course.lessonsCount} 课时</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-yellow-400" />
                  <span>约 10 小时</span>
                </div>
                {courseProgress && (
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-yellow-400" />
                    <span>{courseProgress.progress}% 完成</span>
                  </div>
                )}
              </div>

              <button
                onClick={() => handleStartLesson(course.lessons[0].id)}
                className="bg-yellow-500 hover:bg-yellow-400 text-blue-900 px-8 py-3 rounded-lg font-bold text-lg transition-all duration-200 hover:scale-105 shadow-lg flex items-center gap-2"
              >
                <PlayCircle className="h-5 w-5" />
                {courseProgress && courseProgress.progress > 0 ? '继续学习' : '开始学习'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      {courseProgress && (
        <div className="bg-white shadow-sm border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">学习进度</span>
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${courseProgress.progress}%` }}
                />
              </div>
              <span className="text-sm font-bold text-blue-600">{courseProgress.progress}%</span>
            </div>
          </div>
        </div>
      )}

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">课程内容</h2>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          {course.lessons.map((lesson, index) => {
            const isCompleted = courseProgress && courseProgress.progress >= ((index + 1) / course.lessons.length) * 100;

            return (
              <button
                key={lesson.id}
                onClick={() => handleStartLesson(lesson.id)}
                className="w-full p-6 flex items-center gap-4 border-b border-gray-100 hover:bg-gray-50 transition-colors text-left"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  isCompleted
                    ? 'bg-green-500 text-white'
                    : 'bg-blue-100 text-blue-600'
                }`}>
                  {isCompleted ? <CheckCircle className="h-5 w-5" /> : index + 1}
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{lesson.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {lesson.type === 'vocabulary' && '词汇学习'}
                    {lesson.type === 'grammar' && '语法练习'}
                    {lesson.type === 'speaking' && '口语跟读'}
                    {lesson.type === 'listening' && '听力训练'}
                  </p>
                </div>

                <ChevronRight className="h-5 w-5 text-gray-400" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
