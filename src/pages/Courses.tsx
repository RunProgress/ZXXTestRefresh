import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Filter, Star, Clock, Users } from 'lucide-react';

const Courses = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');

  const languages = [
    { code: 'all', name: 'All Languages' },
    { code: 'en', name: 'English 🇺🇸' },
    { code: 'ja', name: 'Japanese 🇯🇵' },
    { code: 'ko', name: 'Korean 🇰🇷' },
  ];

  const levels = [
    { code: 'all', name: 'All Levels' },
    { code: 'beginner', name: 'Beginner' },
    { code: 'intermediate', name: 'Intermediate' },
    { code: 'advanced', name: 'Advanced' },
  ];

  const courses = [
    {
      id: 1,
      title: 'English for Beginners',
      language: 'en',
      level: 'beginner',
      duration: '4 weeks',
      students: 1240,
      rating: 4.8,
      description: 'Learn the basics of English with our comprehensive beginner course.',
      is_premium: false,
    },
    {
      id: 2,
      title: 'Japanese Hiragana Mastery',
      language: 'ja',
      level: 'beginner',
      duration: '2 weeks',
      students: 890,
      rating: 4.9,
      description: 'Master Japanese hiragana characters in just 2 weeks.',
      is_premium: false,
    },
    {
      id: 3,
      title: 'Korean Conversation Basics',
      language: 'ko',
      level: 'intermediate',
      duration: '3 weeks',
      students: 650,
      rating: 4.7,
      description: 'Learn essential Korean conversation skills for everyday use.',
      is_premium: false,
    },
    {
      id: 4,
      title: 'Business English',
      language: 'en',
      level: 'intermediate',
      duration: '6 weeks',
      students: 430,
      rating: 4.6,
      description: 'Improve your English for professional settings and business meetings.',
      is_premium: true,
    },
    {
      id: 5,
      title: 'Japanese Kanji Essentials',
      language: 'ja',
      level: 'intermediate',
      duration: '8 weeks',
      students: 320,
      rating: 4.8,
      description: 'Learn the most common Japanese kanji characters.',
      is_premium: true,
    },
    {
      id: 6,
      title: 'Advanced Korean Grammar',
      language: 'ko',
      level: 'advanced',
      duration: '10 weeks',
      students: 180,
      rating: 4.9,
      description: 'Master complex Korean grammar structures and expressions.',
      is_premium: true,
    },
  ];

  const filteredCourses = courses.filter((course) => {
    return (
      (selectedLanguage === 'all' || course.language === selectedLanguage) &&
      (selectedLevel === 'all' || course.level === selectedLevel)
    );
  });

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center">Explore Courses</h1>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Level</label>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {levels.map((level) => (
                <option key={level.code} value={level.code}>
                  {level.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div key={course.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold">{course.title}</h3>
                  {course.is_premium && (
                    <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-medium">
                      Premium
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-3 mb-3">
                  <span className="text-sm text-gray-600">
                    {languages.find(l => l.code === course.language)?.name}
                  </span>
                  <span className="text-sm text-gray-600">•</span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm font-medium">
                    {course.level.charAt(0).toUpperCase() + course.level.slice(1)}
                  </span>
                </div>
                <p className="text-gray-600 mb-4 line-clamp-2">{course.description}</p>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{course.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{course.students} students</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-amber-400" />
                    <span className="text-sm font-medium">{course.rating}</span>
                  </div>
                </div>
                <Link
                  to={`/courses/${course.id}`}
                  className="block w-full py-2 bg-blue-600 text-white rounded-md text-center font-medium hover:bg-blue-700 transition-colors"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No courses found</h3>
            <p className="text-gray-600">Try adjusting your filters to find courses.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;