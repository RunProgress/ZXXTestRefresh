import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const GameOverPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const winner = (location.state as { winner: string })?.winner || '未知';

  const restartGame = () => {
    navigate('/game');
  };

  const backToHome = () => {
    navigate('/');
  };

  return (
    <div className="flex flex-col items-center justify-center h-full bg-gradient-to-b from-[#1E3A8A] to-[#3B82F6]">
      <div className="text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-12 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] animate-pulse">
          游戏结束
        </h1>
        
        <div className="bg-[#333333] p-8 rounded-lg shadow-lg mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#F97316]">
            获胜者
          </h2>
          <p className="text-3xl md:text-4xl font-bold text-white mb-8 animate-bounce">
            {winner}
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={restartGame}
            className="bg-[#F97316] text-white px-8 py-4 text-xl font-bold rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.5)] hover:translate-y-1 transition-all duration-200"
          >
            重新开始
          </button>
          <button 
            onClick={backToHome}
            className="bg-[#3B82F6] text-white px-8 py-4 text-xl font-bold rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.5)] hover:translate-y-1 transition-all duration-200"
          >
            返回主页
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameOverPage;