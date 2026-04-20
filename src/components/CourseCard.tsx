import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, Star } from 'lucide-react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
  progress?: number;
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

const getLevelColor = (level: string) => {
  const colors: Record<string, string> = {
    beginner: 'bg-green-100 text-green-800',
    elementary: 'bg-blue-100 text-blue-800',
    intermediate: 'bg-yellow-100 text-yellow-800',
    advanced: 'bg-red-100 text-red-800',
  };
  return colors[level] || 'bg-gray-100 text-gray-800';
};

const getLanguageLabel = (language: string) => {
  const labels: Record<string, string> = {
    en: '英语',
    ja: '日语',
    ko: '韩语',
  };
  return labels[language] || language;
};

const CourseCard: React.FC<CourseCardProps> = ({ course, progress }) => {
  return (
    <Link
      to={`/courses/${course.id}`}
      className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
    >
      <div className="relative">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getLevelColor(course.level)}`}>
            {getLevelLabel(course.level)}
          </span>
          <span className="bg-blue-600 px-3 py-1 rounded-full text-xs text-white">
            {getLanguageLabel(course.language)}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
          {course.title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {course.description}
        </p>

        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center gap-1">
            <BookOpen className="h-4 w-4" />
            <span>{course.lessonsCount} 课时</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 text-yellow-500" />
            <span>4.8</span>
          </div>
        </div>

        {progress !== undefined && (
          <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>学习进度</span>
            <span className="font-medium text-blue-600">{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
        )}

        <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium py-2.5 rounded-lg transition-all duration-200">
          {progress !== undefined && progress > 0 ? '继续学习' : '开始学习'}
        </button>
      </div>
    </Link>
  );
};

export default CourseCard;
