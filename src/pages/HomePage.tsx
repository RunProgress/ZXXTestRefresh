import React from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const handleStartGame = () => {
    navigate('/game');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#1A2B3C] text-white font-pixel">
      <div className="text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-[#FF6B35] mb-8 animate-pulse">
          像素风机甲对战
        </h1>
        
        <button 
          onClick={handleStartGame}
          className="bg-[#FF6B35] hover:bg-[#FF8E62] text-white font-bold py-4 px-8 rounded-md text-xl mb-12 transform transition-transform hover:scale-110 active:scale-95"
        >
          开始游戏
        </button>
        
        <div className="bg-black bg-opacity-70 p-6 rounded-md max-w-md mx-auto">
          <h2 className="text-2xl font-bold mb-4 text-[#4CAF50]">游戏规则</h2>
          <ul className="text-left space-y-3">
            <li>📱 移动：WASD 或方向键</li>
            <li>⚔️ 攻击：空格键</li>
            <li>🛡️ 防御：Shift 键</li>
            <li>🎯 目标：将对方机甲的血量降至0</li>
            <li>🏆 胜利条件：击败对方机甲</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
