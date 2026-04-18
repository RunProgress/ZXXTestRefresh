import { useLocation, useNavigate } from "react-router-dom";

export default function GameOver() {
  const location = useLocation();
  const navigate = useNavigate();
  const winner = location.state?.winner as string;

  const getWinnerText = () => {
    if (winner === "player1") {
      return "蓝色机甲胜利！";
    } else if (winner === "player2") {
      return "红色机甲胜利！";
    } else {
      return "游戏结束";
    }
  };

  const getWinnerColor = () => {
    if (winner === "player1") {
      return "text-blue-400";
    } else if (winner === "player2") {
      return "text-red-400";
    } else {
      return "text-yellow-400";
    }
  };

  const restartGame = () => {
    navigate("/game");
  };

  const backToHome = () => {
    navigate("/");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#222222] text-white font-['Press_Start_2P']">
      <h1 className={`text-4xl md:text-5xl font-bold text-center mb-12 ${getWinnerColor()}`}>
        {getWinnerText()}
      </h1>

      <div className="flex flex-col space-y-6">
        <button 
          onClick={restartGame}
          className="bg-yellow-500 hover:bg-yellow-600 text-black font-['Press_Start_2P'] text-xl px-8 py-4 rounded-md shadow-lg transform hover:scale-105 transition-transform"
        >
          重新开始
        </button>

        <button 
          onClick={backToHome}
          className="bg-gray-600 hover:bg-gray-700 text-white font-['Press_Start_2P'] text-xl px-8 py-4 rounded-md shadow-lg transform hover:scale-105 transition-transform"
        >
          返回主菜单
        </button>
      </div>
    </div>
  );
}