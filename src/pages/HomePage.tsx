import React from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const startGame = () => {
    navigate('/game');
  };

  return (
    <div className="flex flex-col items-center justify-center h-full bg-gradient-to-b from-[#1E3A8A] to-[#3B82F6]">
      <div className="text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-12 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] animate-pulse">
          像素风机甲对战
        </h1>
        
        <button 
          onClick={startGame}
          className="bg-[#F97316] text-white px-8 py-4 text-xl font-bold rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.5)] hover:translate-y-1 transition-all duration-200 mb-12"
        >
          开始游戏
        </button>
        
        <div className="bg-[#333333] p-6 rounded-lg shadow-lg">
          <h2 className="text-xl mb-4 text-[#F97316]">操作说明</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg mb-2 text-white">玩家 1 (蓝色机甲)</h3>
              <ul className="text-sm space-y-2 text-gray-300">
                <li>W: 向上移动</li>
                <li>S: 向下移动</li>
                <li>A: 向左移动</li>
                <li>D: 向右移动</li>
                <li>Q: 攻击</li>
                <li>E: 防御</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg mb-2 text-white">玩家 2 (橙色机甲)</h3>
              <ul className="text-sm space-y-2 text-gray-300">
                <li>↑: 向上移动</li>
                <li>↓: 向下移动</li>
                <li>←: 向左移动</li>
                <li>→: 向右移动</li>
                <li>1: 攻击</li>
                <li>2: 防御</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;