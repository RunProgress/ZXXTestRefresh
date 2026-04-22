import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';

const ResultPage: React.FC = () => {
  const navigate = useNavigate();
  const { winner, playerScore, aiScore, resetGame, startGame } = useGameStore();

  const handleRestartGame = () => {
    resetGame();
    navigate('/game');
  };

  const handleBackToHome = () => {
    startGame();
    navigate('/');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#1A2B3C] text-white font-pixel">
      <div className="text-center">
        <h1 className={`text-5xl font-bold mb-8 ${winner === 'player' ? 'text-green-500' : 'text-red-500'}`}>
          {winner === 'player' ? '胜利！' : '失败！'}
        </h1>
        
        <div className="bg-black bg-opacity-70 p-8 rounded-md mb-12">
          <h2 className="text-2xl font-bold mb-4">游戏统计</h2>
          <div className="grid grid-cols-2 gap-4 text-xl">
            <div>玩家分数: {playerScore}</div>
            <div>AI分数: {aiScore}</div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4">
          <button 
            onClick={handleRestartGame}
            className="bg-[#FF6B35] hover:bg-[#FF8E62] text-white font-bold py-4 px-8 rounded-md text-xl transform transition-transform hover:scale-110 active:scale-95"
          >
            重新开始
          </button>
          <button 
            onClick={handleBackToHome}
            className="bg-[#4CAF50] hover:bg-[#66BB6A] text-white font-bold py-4 px-8 rounded-md text-xl transform transition-transform hover:scale-110 active:scale-95"
          >
            返回主页
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;
