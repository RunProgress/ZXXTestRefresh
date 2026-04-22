import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';

const GamePage: React.FC = () => {
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const {
    player,
    ai,
    scene,
    isGameOver,
    winner,
    gameTime,
    playerScore,
    aiScore,
    movePlayer,
    attackPlayer,
    defendPlayer,
    updateGame,
    resetGame
  } = useGameStore();

  // 键盘事件监听
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'w':
        case 'ArrowUp':
          movePlayer('up');
          break;
        case 's':
        case 'ArrowDown':
          movePlayer('down');
          break;
        case 'a':
        case 'ArrowLeft':
          movePlayer('left');
          break;
        case 'd':
        case 'ArrowRight':
          movePlayer('right');
          break;
        case ' ': // 空格键攻击
          attackPlayer();
          break;
        case 'Shift': // Shift键防御
          defendPlayer();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [movePlayer, attackPlayer, defendPlayer]);

  // 游戏循环
  useEffect(() => {
    const gameLoop = setInterval(() => {
      updateGame();
    }, 100);

    return () => clearInterval(gameLoop);
  }, [updateGame]);

  // 游戏结束导航
  useEffect(() => {
    if (isGameOver) {
      setTimeout(() => {
        navigate('/result');
      }, 2000);
    }
  }, [isGameOver, winner, navigate]);

  // 渲染游戏
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 清空画布
    ctx.fillStyle = '#1A2B3C';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 绘制网格背景
    ctx.strokeStyle = '#2A3B4C';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 20) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // 绘制障碍物
    ctx.fillStyle = '#4CAF50';
    scene.obstacles.forEach(obstacle => {
      ctx.fillRect(obstacle.position.x, obstacle.position.y, obstacle.width, obstacle.height);
    });

    // 绘制玩家机甲
    drawMecha(ctx, player, '#FF6B35');

    // 绘制AI机甲
    drawMecha(ctx, ai, '#4CAF50');

  }, [player, ai, scene]);

  // 绘制机甲
  const drawMecha = (ctx: CanvasRenderingContext2D, mecha: any, color: string) => {
    const { position, direction, state } = mecha;
    
    // 绘制机甲主体
    ctx.fillStyle = color;
    ctx.fillRect(position.x, position.y, 32, 32);

    // 绘制机甲头部
    ctx.fillStyle = '#333';
    ctx.fillRect(position.x + 8, position.y + 4, 16, 8);

    // 绘制眼睛
    ctx.fillStyle = 'white';
    ctx.fillRect(position.x + 12, position.y + 6, 4, 4);
    ctx.fillRect(position.x + 16, position.y + 6, 4, 4);

    // 根据状态绘制不同的效果
    switch (state) {
      case 'attacking':
        // 绘制攻击效果
        ctx.fillStyle = 'yellow';
        if (direction === 'right') {
          ctx.fillRect(position.x + 32, position.y + 8, 16, 16);
        } else {
          ctx.fillRect(position.x - 16, position.y + 8, 16, 16);
        }
        break;
      case 'defending':
        // 绘制防御效果
        ctx.strokeStyle = 'blue';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(position.x + 16, position.y + 16, 20, 0, Math.PI * 2);
        ctx.stroke();
        break;
      case 'hit':
        // 绘制受伤效果
        ctx.fillStyle = 'red';
        ctx.fillRect(position.x, position.y, 32, 32);
        break;
      case 'dead':
        // 绘制死亡效果
        ctx.fillStyle = 'gray';
        ctx.fillRect(position.x, position.y, 32, 32);
        break;
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-[#1A2B3C] text-white font-pixel">
      {/* 顶部信息栏 */}
      <div className="w-full max-w-4xl p-4 flex justify-between items-center">
        <div className="flex items-center">
          <div className="mr-8">
            <h2 className="text-xl font-bold mb-1">玩家</h2>
            <div className="w-48 h-4 bg-gray-700 rounded">
              <div 
                className="h-full bg-red-500 rounded" 
                style={{ width: `${(player.health / player.maxHealth) * 100}%` }}
              ></div>
            </div>
            <span className="text-sm">{player.health}/{player.maxHealth}</span>
          </div>
          <div>
            <h2 className="text-xl font-bold mb-1">AI</h2>
            <div className="w-48 h-4 bg-gray-700 rounded">
              <div 
                className="h-full bg-green-500 rounded" 
                style={{ width: `${(ai.health / ai.maxHealth) * 100}%` }}
              ></div>
            </div>
            <span className="text-sm">{ai.health}/{ai.maxHealth}</span>
          </div>
        </div>
        <div className="text-center">
          <div className="text-xl">时间: {Math.floor(gameTime / 10)}</div>
          <div className="text-xl">分数: {playerScore} - {aiScore}</div>
        </div>
      </div>

      {/* 游戏画布 */}
      <canvas 
        ref={canvasRef} 
        width={800} 
        height={400} 
        className="border-2 border-white bg-[#1A2B3C]"
      ></canvas>

      {/* 移动设备虚拟按钮 */}
      <div className="mt-8 grid grid-cols-3 gap-4 w-64 md:hidden">
        <button onClick={() => movePlayer('up')} className="bg-[#FF6B35] py-3 rounded-md">↑</button>
        <div></div>
        <div></div>
        <button onClick={() => movePlayer('left')} className="bg-[#FF6B35] py-3 rounded-md">←</button>
        <button onClick={() => movePlayer('down')} className="bg-[#FF6B35] py-3 rounded-md">↓</button>
        <button onClick={() => movePlayer('right')} className="bg-[#FF6B35] py-3 rounded-md">→</button>
      </div>
      <div className="mt-4 flex gap-4 md:hidden">
        <button onClick={attackPlayer} className="bg-[#FF6B35] py-3 px-6 rounded-md">攻击</button>
        <button onClick={defendPlayer} className="bg-[#FF6B35] py-3 px-6 rounded-md">防御</button>
      </div>

      {/* 游戏结束提示 */}
      {isGameOver && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70">
          <div className="text-center">
            <h2 className={`text-4xl font-bold mb-4 ${winner === 'player' ? 'text-green-500' : 'text-red-500'}`}>
              {winner === 'player' ? '胜利！' : '失败！'}
            </h2>
            <p className="text-xl mb-8">游戏将在2秒后跳转到结果页面</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default GamePage;
