import React from 'react';
import { Home, Search, Bell, User } from 'lucide-react';

const BottomNavigation: React.FC = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-sm z-50 px-4 py-3 flex items-center justify-around">
      <button className="flex flex-col items-center">
        <Home size={24} className="text-blue-600" />
        <span className="text-xs mt-1 text-blue-600">首页</span>
      </button>
      <button className="flex flex-col items-center">
        <Search size={24} className="text-gray-500" />
        <span className="text-xs mt-1 text-gray-500">搜索</span>
      </button>
      <button className="flex flex-col items-center">
        <Bell size={24} className="text-gray-500" />
        <span className="text-xs mt-1 text-gray-500">通知</span>
      </button>
      <button className="flex flex-col items-center">
        <User size={24} className="text-gray-500" />
        <span className="text-xs mt-1 text-gray-500">我的</span>
      </button>
    </nav>
  );
};

export default BottomNavigation;