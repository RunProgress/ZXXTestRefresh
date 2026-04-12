import React from 'react';
import { Menu } from 'lucide-react';

const TopNavigation: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50 px-4 py-3 flex items-center justify-between">
      <div className="font-bold text-lg text-blue-600">SOLO</div>
      <button className="p-2">
        <Menu size={24} className="text-gray-700" />
      </button>
    </nav>
  );
};

export default TopNavigation;