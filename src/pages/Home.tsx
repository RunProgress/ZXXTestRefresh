import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Flame, Star, Users, Award, PlayCircle, Clock, Trophy } from 'lucide-react';
import { useAppStore } from '../store';
import CourseCard from '../components/CourseCard';
import ProgressCard from '../components/ProgressCard';
import AchievementBadge from '../components/AchievementBadge';

const Home: React.FC = () => {
  const { courses, progress, achievements, selectedLanguage } = useAppStore();

  const filteredCourses = courses.filter(course => course.language === selectedLanguage);
  const inProgressCourses = courses.filter(course => 
    progress?.courseProgress.some(p => p.courseId === course.id && p.progress > 0 && p.progress < 100)
  );
  const recentAchievements = achievements.filter(a => a.unlocked).slice(-4);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold font-serif mb-6">
              开启你的语言学习之旅
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              沉浸式学习英语、日语、韩语，掌握新语言，探索新世界
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/courses"
                className="bg-yellow-500 hover:bg-yellow-400 text-blue-900 px-8 py-3 rounded-lg font-bold text-lg transition-all duration-200 hover:scale-105 shadow-lg"
              >
                开始学习
              </Link>
              <Link
                to="/progress"
                className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-lg font-medium transition-all duration-200 border-2 border-blue-400"
              >
                查看进度
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      {progress && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <ProgressCard
              icon={Clock}
              title="学习时长"
              value={`${Math.floor(progress.totalTimeSpent / 60)}h`}
              subtitle={`${progress.totalTimeSpent % 60}分钟`}
              color="blue"
            />
            <ProgressCard
              icon={Flame}
              title="连续打卡"
              value={`${progress.streakDays}天`}
              subtitle="继续保持！"
              color="yellow"
            />
            <ProgressCard
              icon={Star}
              title="单词掌握"
              value={progress.vocabLearned}
              subtitle="个单词"
              color="purple"
            />
            <ProgressCard
              icon={Award}
              title="成就解锁"
              value={achievements.filter(a => a.unlocked).length}
              subtitle={`/${achievements.length}`}
              color="green"
            />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Continue Learning */}
        {inProgressCourses.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <PlayCircle className="h-6 w-6 text-blue-600" />
                继续学习
              </h2>
              <Link to="/courses" className="text-blue-600 hover:text-blue-700 font-medium">
                查看全部 →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {inProgressCourses.map(course => {
                const courseProgress = progress?.courseProgress.find(p => p.courseId === course.id);
                return (
                  <CourseCard
                    key={course.id}
                    course={course}
                    progress={courseProgress?.progress}
                  />
                );
              })}
            </div>
          </section>
        )}

        {/* Recommended Courses */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-blue-600" />
              推荐课程
            </h2>
            <Link to="/courses" className="text-blue-600 hover:text-blue-700 font-medium">
              查看全部 →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.slice(0, 3).map(course => {
              const courseProgress = progress?.courseProgress.find(p => p.courseId === course.id);
              return (
                <CourseCard
                  key={course.id}
                  course={course}
                  progress={courseProgress?.progress}
                />
              );
            })}
          </div>
        </section>

        {/* Recent Achievements */}
        {recentAchievements.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Trophy className="h-6 w-6 text-yellow-500" />
                最近成就
              </h2>
              <Link to="/profile" className="text-blue-600 hover:text-blue-700 font-medium">
                查看全部 →
              </Link>
            </div>
            <div className="bg-white rounded-xl shadow-md p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {recentAchievements.map(achievement => (
                  <AchievementBadge
                    key={achievement.id}
                    achievement={achievement}
                    size="lg"
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Community Highlights */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Users className="h-6 w-6 text-blue-600" />
              社区动态
            </h2>
            <Link to="/community" className="text-blue-600 hover:text-blue-700 font-medium">
              加入讨论 →
            </Link>
          </div>
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8 text-center">
            <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">和全球学习者一起进步</h3>
            <p className="text-gray-600 mb-6">分享学习心得，互相鼓励，共同成长</p>
            <Link
              to="/community"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
            >
              探索社区
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
