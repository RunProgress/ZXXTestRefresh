import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight, Flame, Calendar, Award } from 'lucide-react';

const Home = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸', color: 'bg-blue-500' },
    { code: 'ja', name: 'Japanese', flag: '🇯🇵', color: 'bg-red-500' },
    { code: 'ko', name: 'Korean', flag: '🇰🇷', color: 'bg-blue-600' },
  ];

  const featuredCourses = [
    { id: 1, title: 'English for Beginners', level: 'Beginner', duration: '4 weeks', progress: 30 },
    { id: 2, title: 'Japanese Hiragana Mastery', level: 'Beginner', duration: '2 weeks', progress: 75 },
    { id: 3, title: 'Korean Conversation Basics', level: 'Intermediate', duration: '3 weeks', progress: 15 },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Learn Languages the Fun Way
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                Immersive language learning with interactive modules, personalized paths, and community support.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/courses"
                  className="px-6 py-3 bg-white text-blue-700 rounded-md font-medium hover:bg-gray-100 transition-colors flex items-center space-x-2"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/learn"
                  className="px-6 py-3 bg-transparent border-2 border-white rounded-md font-medium hover:bg-white/10 transition-colors"
                >
                  Start Learning
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold mb-4">Language Selection</h3>
                  <div className="flex flex-wrap gap-3">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => setSelectedLanguage(lang.code)}
                        className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all ${selectedLanguage === lang.code ? `${lang.color} text-white` : 'bg-white/20 hover:bg-white/30'}`}
                      >
                        <span className="text-xl">{lang.flag}</span>
                        <span>{lang.name}</span>
                      </button>
                    ))}
                  </div>
                  <div className="mt-6 p-4 bg-white/5 rounded-lg">
                    <h4 className="font-medium mb-2">Current Learning</h4>
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                        <BookOpen className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="font-medium">{languages.find(l => l.code === selectedLanguage)?.name} Course</p>
                        <div className="w-full bg-white/20 rounded-full h-2 mt-1">
                          <div className="bg-white h-2 rounded-full" style={{ width: '65%' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Progress Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Your Learning Progress</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <Flame className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold">Streak</h3>
              </div>
              <p className="text-4xl font-bold mb-2">7 days</p>
              <p className="text-gray-600">Keep it up!</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold">Weekly Goal</h3>
              </div>
              <p className="text-4xl font-bold mb-2">8/10 hours</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '80%' }}></div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                  <Award className="h-6 w-6 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold">Achievements</h3>
              </div>
              <p className="text-4xl font-bold mb-2">12</p>
              <p className="text-gray-600">New badge unlocked!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Featured Courses</h2>
            <Link
              to="/courses"
              className="text-blue-600 hover:text-blue-800 font-medium flex items-center space-x-1"
            >
              <span>View All</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
              <div key={course.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-semibold">{course.title}</h3>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      {course.level}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">Duration: {course.duration}</p>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${course.progress}%` }}></div>
                    </div>
                  </div>
                  <Link
                    to={`/courses/${course.id}`}
                    className="block w-full py-2 bg-blue-600 text-white rounded-md text-center font-medium hover:bg-blue-700 transition-colors"
                  >
                    Continue Learning
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Language Journey?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join our community of language learners and discover the joy of speaking a new language.
          </p>
          <Link
            to="/auth"
            className="inline-block px-8 py-3 bg-white text-indigo-700 rounded-md font-medium hover:bg-gray-100 transition-colors"
          >
            Get Started Free
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;