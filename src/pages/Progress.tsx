import React from 'react';
import { Clock, Flame, Trophy, BookOpen, Calendar } from 'lucide-react';
import { useAppStore } from '../store';
import ProgressCard from '../components/ProgressCard';

const Progress: React.FC = () => {
  const { courses, progress, achievements } = useAppStore();

  const getCourseProgress = (courseId: string) => {
    return progress?.courseProgress.find(p => p.courseId === courseId);
  };

  const coursesInProgress = courses.filter(course => {
    const cp = getCourseProgress(course.id);
    return cp && cp.progress > 0 && cp.progress < 100;
  });

  const unlockedAchievements = achievements.filter(a => a.unlocked);
  const lockedAchievements = achievements.filter(a => !a.unlocked);

  const getDayName = (date: Date) => {
    const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    return days[date.getDay()];
  };

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    return date;
  }).reverse();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold font-serif mb-4">学习进度</h1>
            <p className="text-xl text-blue-100">查看你的学习记录和成就</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <ProgressCard
            icon={Clock}
            title="总学习时长"
            value={`${Math.floor((progress?.totalTimeSpent || 0) / 60)}h`}
            subtitle={`${(progress?.totalTimeSpent || 0) % 60} 分钟`}
            color="blue"
          />
          <ProgressCard
            icon={Flame}
            title="连续打卡"
            value={`${progress?.streakDays || 0} 天`}
            subtitle="继续保持！"
            color="yellow"
          />
          <ProgressCard
            icon={Trophy}
            title="成就解锁"
            value={unlockedAchievements.length}
            subtitle={`/${achievements.length}`}
            color="purple"
          />
          <ProgressCard
            icon={BookOpen}
            title="词汇量"
            value={progress?.vocabLearned || 0}
            subtitle="单词"
            color="green"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Weekly Activity */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Calendar className="h-6 w-6 text-blue-600" />
            本周学习记录
          </h2>
          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="flex justify-between items-end h-48 gap-4">
              {last7Days.map((date, index) => {
                const dayProgress = progress?.dailyProgress.find(d => d.date === date.toISOString().split('T')[0]);
                const height = Math.max(10, (dayProgress?.modulesCompleted || 0) * 20);

                return (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <span className="text-sm font-medium text-gray-600">{getDayName(date)}</span>
                    <div className="w-full bg-gray-100 rounded-t-lg relative" style={{ height: '160px' }}>
                      <div
                        className="absolute bottom-0 w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg transition-all duration-500"
                        style={{ height: `${height}px` }}
                      />
                    </div>
                    <span className="text-sm text-gray-500">
                      {dayProgress?.modulesCompleted || 0}节
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Courses in Progress */}
        {coursesInProgress.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-blue-600" />
              进行中的课程
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coursesInProgress.map(course => {
                const courseProgress = getCourseProgress(course.id);

                return (
                  <div
                    key={course.id}
                    className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-36 object-cover"
                    />
                    <div className="p-6">
                      <h3 className="font-bold text-gray-900 mb-2">{course.title}</h3>
                      <div className="mb-4">
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                          <span>学习进度</span>
                          <span className="font-bold text-blue-600">{courseProgress?.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${courseProgress?.progress}%` }}
                          />
                        </div>
                      </div>
                      {courseProgress?.lastStudied && (
                        <p className="text-sm text-gray-500">
                          最后学习: {courseProgress.lastStudied.toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Achievements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Unlocked Achievements */}
          {unlockedAchievements.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Trophy className="h-6 w-6 text-yellow-500" />
                已解锁成就
              </h2>
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="grid grid-cols-2 gap-4">
                  {unlockedAchievements.map(achievement => {
                    const iconMap: Record<string, React.ElementType> = {
                      star: Trophy,
                      fire: Flame,
                      book: BookOpen,
                      globe: Calendar,
                    };
                    const Icon = iconMap[achievement.icon] || Trophy;

                    return (
                      <div
                        key={achievement.id}
                        className="flex items-center gap-4 p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl"
                      >
                        <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900">{achievement.name}</h3>
                          <p className="text-sm text-gray-600">{achievement.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Locked Achievements */}
          {lockedAchievements.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Trophy className="h-6 w-6 text-gray-400" />
                待解锁成就
              </h2>
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="grid grid-cols-2 gap-4">
                  {lockedAchievements.map(achievement => {
                    const iconMap: Record<string, React.ElementType> = {
                      star: Trophy,
                      fire: Flame,
                      book: BookOpen,
                      globe: Calendar,
                    };
                    const Icon = iconMap[achievement.icon] || Trophy;

                    return (
                      <div
                        key={achievement.id}
                        className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl opacity-60"
                      >
                        <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                          <Icon className="h-6 w-6 text-gray-500" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-700">{achievement.name}</h3>
                          <p className="text-sm text-gray-500">{achievement.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Progress;
