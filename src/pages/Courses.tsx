import React, { useState } from 'react';
import { BookOpen, Search, Filter, ChevronDown } from 'lucide-react';
import { useAppStore } from '../store';
import CourseCard from '../components/CourseCard';
import { Course, Language, Level } from '../types';

type FilterOptions = {
  language: Language | 'all';
  level: Level | 'all';
};

const Courses: React.FC = () => {
  const { courses, progress, selectedLanguage, setLanguage } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({
    language: selectedLanguage,
    level: 'all',
  });
  const [showFilters, setShowFilters] = useState(false);

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLanguage = filters.language === 'all' || course.language === filters.language;
    const matchesLevel = filters.level === 'all' || course.level === filters.level;
    return matchesSearch && matchesLanguage && matchesLevel;
  });

  const getCourseProgress = (courseId: string) => {
    return progress?.courseProgress.find(p => p.courseId === courseId)?.progress;
  };

  const languages: { value: Language | 'all'; label: string; flag: string }[] = [
    { value: 'all', label: '全部语言', flag: '🌍' },
    { value: 'en', label: '英语', flag: '🇬🇧' },
    { value: 'ja', label: '日语', flag: '🇯🇵' },
    { value: 'ko', label: '韩语', flag: '🇰🇷' },
  ];

  const levels: { value: Level | 'all'; label: string }[] = [
    { value: 'all', label: '全部难度' },
    { value: 'beginner', label: '入门级' },
    { value: 'elementary', label: '初级' },
    { value: 'intermediate', label: '中级' },
    { value: 'advanced', label: '高级' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold font-serif mb-4">探索课程</h1>
            <p className="text-xl text-blue-100">发现适合你的语言学习课程</p>
          </div>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="搜索课程..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
          />
        </div>

        {/* Quick Language Filter */}
        <div className="flex flex-wrap gap-3 mb-6">
          {languages.map(lang => (
            <button
              key={lang.value}
              onClick={() => {
                setFilters(prev => ({ ...prev, language: lang.value }));
                if (lang.value !== 'all') {
                  setLanguage(lang.value);
                }
              }}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filters.language === lang.value
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {lang.flag} {lang.label}
            </button>
          ))}
        </div>

        {/* Advanced Filter Toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
        >
          <Filter className="h-5 w-5" />
          高级筛选
          <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
        </button>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="mt-4 bg-white p-6 rounded-xl shadow-md">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">难度等级</label>
                <div className="flex flex-wrap gap-2">
                  {levels.map(level => (
                    <button
                      key={level.value}
                      onClick={() => setFilters(prev => ({ ...prev, level: level.value }))}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                        filters.level === level.value
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {level.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Courses Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">
            找到 <span className="font-bold text-gray-900">{filteredCourses.length}</span> 门课程
          </p>
        </div>

        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map(course => (
              <CourseCard
                key={course.id}
                course={course}
                progress={getCourseProgress(course.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl shadow-md">
            <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">没有找到课程</h3>
            <p className="text-gray-600">尝试调整筛选条件或搜索其他关键词</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;
