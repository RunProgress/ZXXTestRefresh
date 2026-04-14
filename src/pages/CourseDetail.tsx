import { useParams, Link } from 'react-router-dom';
import { BookOpen, Clock, Users, Star, ChevronRight, Play, CheckCircle } from 'lucide-react';

const CourseDetail = () => {
  const { id } = useParams<{ id: string }>();

  const course = {
    id: 1,
    title: 'English for Beginners',
    language: 'English 🇺🇸',
    level: 'beginner',
    duration: '4 weeks',
    students: 1240,
    rating: 4.8,
    description: 'Learn the basics of English with our comprehensive beginner course. This course covers essential vocabulary, grammar, and conversation skills to help you start speaking English confidently.',
    is_premium: false,
    lessons: [
      { id: 1, title: 'Introduction to English', duration: '30 min', completed: true },
      { id: 2, title: 'Basic Greetings', duration: '25 min', completed: true },
      { id: 3, title: 'Numbers and Counting', duration: '35 min', completed: false },
      { id: 4, title: 'Days and Months', duration: '20 min', completed: false },
      { id: 5, title: 'Basic Conversation', duration: '40 min', completed: false },
      { id: 6, title: 'Food and Dining', duration: '30 min', completed: false },
      { id: 7, title: 'Shopping', duration: '25 min', completed: false },
      { id: 8, title: 'Transportation', duration: '30 min', completed: false },
    ],
  };

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center space-x-2 mb-6">
          <Link to="/courses" className="text-blue-600 hover:text-blue-800 flex items-center">
            <ChevronRight className="h-4 w-4 rotate-180" />
            <span>Back to Courses</span>
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {/* Course Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6 md:p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold mb-2">{course.title}</h1>
                <div className="flex items-center space-x-4 mb-4">
                  <span>{course.language}</span>
                  <span>•</span>
                  <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
                    {course.level.charAt(0).toUpperCase() + course.level.slice(1)}
                  </span>
                </div>
                <p className="text-blue-100 max-w-2xl">{course.description}</p>
              </div>
              <div className="mt-4 md:mt-0">
                <Link
                  to="/learn"
                  className="px-6 py-3 bg-white text-blue-700 rounded-md font-medium hover:bg-gray-100 transition-colors flex items-center space-x-2"
                >
                  <Play className="h-4 w-4" />
                  <span>Start Learning</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Course Details */}
          <div className="p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="flex items-center space-x-3">
                <Clock className="h-6 w-6 text-blue-600" />
                <div>
                  <h3 className="font-medium">Duration</h3>
                  <p className="text-gray-600">{course.duration}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="h-6 w-6 text-blue-600" />
                <div>
                  <h3 className="font-medium">Students</h3>
                  <p className="text-gray-600">{course.students}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Star className="h-6 w-6 text-amber-400" />
                <div>
                  <h3 className="font-medium">Rating</h3>
                  <p className="text-gray-600">{course.rating} (5.0)</p>
                </div>
              </div>
            </div>

            {/* Course Curriculum */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Course Curriculum</h2>
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                {course.lessons.map((lesson, index) => (
                  <div
                    key={lesson.id}
                    className={`flex items-center justify-between p-4 border-b border-gray-200 ${index === course.lessons.length - 1 ? 'border-b-0' : ''} ${lesson.completed ? 'bg-green-50' : ''}`}
                  >
                    <div className="flex items-center space-x-3">
                      {lesson.completed ? (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center text-sm">
                          {index + 1}
                        </div>
                      )}
                      <span>{lesson.title}</span>
                    </div>
                    <span className="text-gray-600 text-sm">{lesson.duration}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Course Benefits */}
            <div>
              <h2 className="text-xl font-semibold mb-4">What You'll Learn</h2>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Essential English vocabulary and phrases</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Basic English grammar rules and structures</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Conversation skills for everyday situations</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Pronunciation practice with audio examples</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Listening comprehension skills</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;