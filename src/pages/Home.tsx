import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const startGame = () => {
    navigate("/game");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#222222] text-white font-['Press_Start_2P']">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 text-yellow-400">像素风机甲对战</h1>
      
      <button 
        onClick={startGame}
        className="bg-green-600 hover:bg-green-700 text-white font-['Press_Start_2P'] text-xl px-8 py-4 rounded-md shadow-lg transform hover:scale-105 transition-transform"
      >
        开始游戏
      </button>

      <div className="mt-16 bg-gray-800 p-6 rounded-md shadow-lg w-full max-w-2xl">
        <h2 className="text-xl text-center mb-6 text-yellow-300">控制说明</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg mb-4 text-blue-400">玩家1 (蓝色)</h3>
            <ul className="space-y-3">
              <li>移动: A / D</li>
              <li>攻击: W</li>
              <li>防御: S</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg mb-4 text-red-400">玩家2 (红色)</h3>
            <ul className="space-y-3">
              <li>移动: 左箭头 / 右箭头</li>
              <li>攻击: 上箭头</li>
              <li>防御: 下箭头</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}