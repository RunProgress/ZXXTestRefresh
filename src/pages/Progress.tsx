import { useState } from 'react';
import { BarChart3, Award, Calendar, Flame, TrendingUp, Clock, BookOpen, Trophy, CheckCircle } from 'lucide-react';

const Progress = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  const periods = [
    { id: 'week', name: 'Week' },
    { id: 'month', name: 'Month' },
    { id: 'year', name: 'Year' },
  ];

  const learningStats = {
    week: {
      totalTime: 8.5,
      wordsLearned: 45,
      lessonsCompleted: 12,
      accuracy: 85,
    },
    month: {
      totalTime: 32,
      wordsLearned: 180,
      lessonsCompleted: 48,
      accuracy: 82,
    },
    year: {
      totalTime: 365,
      wordsLearned: 2160,
      lessonsCompleted: 576,
      accuracy: 80,
    },
  };

  const achievements = [
    { id: 1, name: 'First Lesson', description: 'Complete your first lesson', icon: '🎉', earned: true },
    { id: 2, name: 'Language Explorer', description: 'Start learning a new language', icon: '🌍', earned: true },
    { id: 3, name: 'Streak Master', description: 'Study for 7 days in a row', icon: '🔥', earned: true },
    { id: 4, name: 'Vocabulary Pro', description: 'Learn 100 words', icon: '📚', earned: false },
    { id: 5, name: 'Community Helper', description: 'Answer 10 community questions', icon: '🤝', earned: false },
    { id: 6, name: 'Grammar Guru', description: 'Complete 50 grammar exercises', icon: '📝', earned: false },
  ];

  const currentStats = learningStats[selectedPeriod as keyof typeof learningStats];

  const weeklyData = [
    { day: 'Mon', time: 1.5 },
    { day: 'Tue', time: 2.0 },
    { day: 'Wed', time: 1.0 },
    { day: 'Thu', time: 1.5 },
    { day: 'Fri', time: 2.0 },
    { day: 'Sat', time: 0.5 },
    { day: 'Sun', time: 0.0 },
  ];

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center">Your Learning Progress</h1>

        {/* Period Selector */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-md shadow-sm">
            {periods.map((period) => (
              <button
                key={period.id}
                onClick={() => setSelectedPeriod(period.id)}
                className={`px-4 py-2 text-sm font-medium ${selectedPeriod === period.id ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'} ${period.id === 'week' ? 'rounded-l-md' : period.id === 'year' ? 'rounded-r-md' : ''}`}
              >
                {period.name}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold">Total Time</h3>
            </div>
            <p className="text-3xl font-bold">{currentStats.totalTime}h</p>
            <p className="text-gray-600">Time spent learning</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold">Words Learned</h3>
            </div>
            <p className="text-3xl font-bold">{currentStats.wordsLearned}</p>
            <p className="text-gray-600">New vocabulary</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold">Lessons</h3>
            </div>
            <p className="text-3xl font-bold">{currentStats.lessonsCompleted}</p>
            <p className="text-gray-600">Completed lessons</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold">Accuracy</h3>
            </div>
            <p className="text-3xl font-bold">{currentStats.accuracy}%</p>
            <p className="text-gray-600">Correct answers</p>
          </div>
        </div>

        {/* Learning Activity Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-12">
          <h2 className="text-xl font-semibold mb-6">Learning Activity</h2>
          <div className="h-64">
            <div className="flex justify-between items-end h-full">
              {weeklyData.map((item, index) => (
                <div key={index} className="flex flex-col items-center flex-1">
                  <div
                    className="w-8 bg-blue-600 rounded-t-md transition-all"
                    style={{ height: `${(item.time / 2) * 100}%` }}
                  ></div>
                  <span className="mt-2 text-sm text-gray-600">{item.day}</span>
                  <span className="text-xs text-gray-500">{item.time}h</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-6">Achievements</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`p-4 rounded-lg border transition-all ${achievement.earned ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-gray-50'}`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl ${achievement.earned ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                    {achievement.icon}
                  </div>
                  <div>
                    <h3 className="font-medium">{achievement.name}</h3>
                    <p className="text-sm text-gray-600">{achievement.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;