import React from 'react';
import { User, Settings, Trophy, BookOpen, LogOut, Calendar, Clock } from 'lucide-react';
import { useAppStore } from '../store';
import { useNavigate } from 'react-router-dom';
import AchievementBadge from '../components/AchievementBadge';

const Profile: React.FC = () => {
  const { user, achievements, progress, logout } = useAppStore();
  const navigate = useNavigate();

  const unlockedAchievements = achievements.filter(a => a.unlocked);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.username}
                  className="w-32 h-32 rounded-full border-4 border-yellow-400 object-cover shadow-xl"
                />
              ) : (
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center border-4 border-yellow-400 shadow-xl">
                  <User className="h-16 w-16 text-white" />
                </div>
              )}
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                <Trophy className="h-5 w-5 text-white" />
              </div>
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-3xl font-bold font-serif mb-2">{user?.username}</h1>
              <p className="text-blue-200 text-lg mb-4">语言学习爱好者</p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <div className="text-center">
                  <p className="text-2xl font-bold">{unlockedAchievements.length}</p>
                  <p className="text-sm text-blue-200">成就</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">{progress?.streakDays || 0}</p>
                  <p className="text-sm text-blue-200">连续打卡</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">{progress?.vocabLearned || 0}</p>
                  <p className="text-sm text-blue-200">词汇量</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Settings */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5 text-blue-600" />
                账户设置
              </h2>
              <div className="space-y-4">
                <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-3 text-gray-700">
                  <User className="h-5 w-5" />
                  编辑个人资料
                </button>
                <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-3 text-gray-700">
                  <Calendar className="h-5 w-5" />
                  学习提醒设置
                </button>
                <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-3 text-gray-700">
                  <Settings className="h-5 w-5" />
                  偏好设置
                </button>
                <hr className="my-4" />
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-3 rounded-lg hover:bg-red-50 transition-colors flex items-center gap-3 text-red-600"
                >
                  <LogOut className="h-5 w-5" />
                  退出登录
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-600" />
                学习统计
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                  <span className="text-gray-700">总学习时长</span>
                  <span className="font-bold text-blue-600">
                    {Math.floor((progress?.totalTimeSpent || 0) / 60)}h {progress?.totalTimeSpent || 0 % 60}m
                  </span>
                </div>
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                  <span className="text-gray-700">已完成课程</span>
                  <span className="font-bold text-green-600">{progress?.coursesCompleted || 0}</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg">
                  <span className="text-gray-700">连续打卡</span>
                  <span className="font-bold text-purple-600">{progress?.streakDays || 0}天</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Achievements */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-md p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <Trophy className="h-6 w-6 text-yellow-500" />
                  我的成就
                </h2>
                <span className="text-gray-500">
                  {unlockedAchievements.length}/{achievements.length}已解锁
                </span>
              </div>

              {/* Progress Bar */}
              <div className="mb-8">
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-yellow-400 to-orange-500 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${(unlockedAchievements.length / achievements.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Unlocked Achievements */}
              {unlockedAchievements.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">已解锁</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {unlockedAchievements.map(achievement => (
                      <AchievementBadge
                        key={achievement.id}
                        achievement={achievement}
                        size="md"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Locked Achievements */}
              {achievements.filter(a => !a.unlocked).length > 0 && (
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4 text-gray-500">待解锁</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 opacity-60">
                    {achievements.filter(a => !a.unlocked).map(achievement => (
                      <AchievementBadge
                        key={achievement.id}
                        achievement={achievement}
                        size="md"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Learning Goals */}
            <div className="bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <BookOpen className="h-6 w-6 text-blue-600" />
                我的学习目标
              </h2>
              <div className="space-y-4">
                <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border-l-4 border-blue-500">
                  <h4 className="font-bold text-gray-900 mb-2">每日学习目标</h4>
                  <p className="text-gray-600">每天学习至少30分钟</p>
                  <div className="mt-2 text-sm text-blue-600 font-medium">
                    当前进度: 连续{progress?.streakDays || 0}天
                  </div>
                </div>
                <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border-l-4 border-green-500">
                  <h4 className="font-bold text-gray-900 mb-2">词汇量目标</h4>
                  <p className="text-gray-600">掌握1000个新单词</p>
                  <div className="mt-2 text-sm text-green-600 font-medium">
                    当前进度: {progress?.vocabLearned || 0}/1000
                  </div>
                </div>
                <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border-l-4 border-yellow-500">
                  <h4 className="font-bold text-gray-900 mb-2">课程完成目标</h4>
                  <p className="text-gray-600">完成10门语言课程</p>
                  <div className="mt-2 text-sm text-yellow-600 font-medium">
                    当前进度: {progress?.coursesCompleted || 0}/10
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
