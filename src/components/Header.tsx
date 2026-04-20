import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Home, Trophy, Users, User, LogOut } from 'lucide-react';
import { useAppStore } from '../store';

const Header: React.FC = () => {
  const { user, isAuthenticated, logout, selectedLanguage, setLanguage } = useAppStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <BookOpen className="h-8 w-8 text-yellow-400" />
            <span className="text-xl font-bold font-serif">LanguageHub</span>
          </Link>

          {isAuthenticated && (
            <>
              <nav className="hidden md:flex items-center space-x-8">
                <Link to="/" className="hover:text-yellow-300 transition-colors flex items-center space-x-1">
                  <Home className="h-4 w-4" />
                  <span>首页</span>
                </Link>
                <Link to="/courses" className="hover:text-yellow-300 transition-colors flex items-center space-x-1">
                  <BookOpen className="h-4 w-4" />
                  <span>课程</span>
                </Link>
                <Link to="/progress" className="hover:text-yellow-300 transition-colors flex items-center space-x-1">
                  <Trophy className="h-4 w-4" />
                  <span>进度</span>
                </Link>
                <Link to="/community" className="hover:text-yellow-300 transition-colors flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>社区</span>
                </Link>
              </nav>

              <div className="flex items-center space-x-4">
                <select
                  value={selectedLanguage}
                  onChange={(e) => setLanguage(e.target.value as any)}
                  className="bg-blue-600 text-white border border-blue-500 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                >
                  <option value="en">🇬🇧 English</option>
                  <option value="ja">🇯🇵 日本語</option>
                  <option value="ko">🇰🇷 한국어</option>
                </select>

                <div className="flex items-center space-x-3">
                  <Link to="/profile" className="flex items-center space-x-2 hover:text-yellow-300 transition-colors">
                    {user?.avatar ? (
                      <img src={user.avatar} alt={user.username} className="h-8 w-8 rounded-full border-2 border-yellow-400" />
                    ) : (
                      <div className="h-8 w-8 rounded-full bg-yellow-500 flex items-center justify-center">
                        <User className="h-4 w-4" />
                      </div>
                    )}
                    <span className="hidden sm:inline font-medium">{user?.username}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 text-sm hover:text-yellow-300 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    <span className="hidden sm:inline">退出</span>
                  </button>
                </div>
              </div>
            </>
          )}

          {!isAuthenticated && (
            <div className="flex items-center space-x-4">
              <Link to="/login" className="hover:text-yellow-300 transition-colors">登录</Link>
              <Link
                to="/register"
                className="bg-yellow-500 hover:bg-yellow-400 text-blue-900 px-4 py-2 rounded-lg font-medium transition-colors"
              >
                注册
              </Link>
            </div>
          )}
        </div>
      </div>

      {isAuthenticated && (
        <nav className="md:hidden bg-blue-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-around">
            <Link to="/" className="flex flex-col items-center space-y-1 text-sm hover:text-yellow-300">
              <Home className="h-5 w-5" />
              <span>首页</span>
            </Link>
            <Link to="/courses" className="flex flex-col items-center space-y-1 text-sm hover:text-yellow-300">
              <BookOpen className="h-5 w-5" />
              <span>课程</span>
            </Link>
            <Link to="/progress" className="flex flex-col items-center space-y-1 text-sm hover:text-yellow-300">
              <Trophy className="h-5 w-5" />
              <span>进度</span>
            </Link>
            <Link to="/community" className="flex flex-col items-center space-y-1 text-sm hover:text-yellow-300">
              <Users className="h-5 w-5" />
              <span>社区</span>
            </Link>
            <Link to="/profile" className="flex flex-col items-center space-y-1 text-sm hover:text-yellow-300">
              <User className="h-5 w-5" />
              <span>我的</span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
