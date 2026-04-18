import React, { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface Mech {
  id: string;
  name: string;
  health: number;
  maxHealth: number;
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  direction: string;
  isDefending: boolean;
  isAttacking: boolean;
  color: string;
  attackCooldown: number;
  defenseCooldown: number;
  lastAttack: number;
  lastDefense: number;
}

const GamePage: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const navigate = useNavigate();
  const [mechs, setMechs] = useState<Mech[]>([
    {
      id: 'mech1',
      name: '蓝色机甲',
      health: 100,
      maxHealth: 100,
      x: 100,
      y: 200,
      width: 60,
      height: 80,
      speed: 5,
      direction: 'right',
      isDefending: false,
      isAttacking: false,
      color: '#3B82F6',
      attackCooldown: 1000,
      defenseCooldown: 2000,
      lastAttack: 0,
      lastDefense: 0,
    },
    {
      id: 'mech2',
      name: '橙色机甲',
      health: 100,
      maxHealth: 100,
      x: 700,
      y: 200,
      width: 60,
      height: 80,
      speed: 5,
      direction: 'left',
      isDefending: false,
      isAttacking: false,
      color: '#F97316',
      attackCooldown: 1000,
      defenseCooldown: 2000,
      lastAttack: 0,
      lastDefense: 0,
    },
  ]);
  const [keys, setKeys] = useState<Record<string, boolean>>({});
  const gameLoopRef = useRef<number>();

  // 键盘事件处理
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setKeys(prev => ({ ...prev, [e.key.toLowerCase()]: true }));
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      setKeys(prev => ({ ...prev, [e.key.toLowerCase()]: false }));
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // 游戏主循环
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 设置画布尺寸
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // 绘制背景
    const drawBackground = () => {
      ctx.fillStyle = '#1E3A8A';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 绘制网格
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
    };

    // 绘制机甲
    const drawMech = (mech: Mech) => {
      ctx.save();
      
      // 绘制机甲主体
      ctx.fillStyle = mech.color;
      ctx.fillRect(mech.x, mech.y, mech.width, mech.height);

      // 绘制机甲头部
      ctx.fillStyle = mech.color === '#3B82F6' ? '#93C5FD' : '#FDBA74';
      ctx.fillRect(mech.x + mech.width * 0.3, mech.y - mech.height * 0.3, mech.width * 0.4, mech.height * 0.3);

      // 绘制机甲手臂
      ctx.fillStyle = mech.color === '#3B82F6' ? '#60A5FA' : '#FB923C';
      ctx.fillRect(mech.x - mech.width * 0.2, mech.y + mech.height * 0.2, mech.width * 0.2, mech.height * 0.3);
      ctx.fillRect(mech.x + mech.width, mech.y + mech.height * 0.2, mech.width * 0.2, mech.height * 0.3);

      // 绘制机甲腿部
      ctx.fillStyle = mech.color === '#3B82F6' ? '#60A5FA' : '#FB923C';
      ctx.fillRect(mech.x + mech.width * 0.2, mech.y + mech.height, mech.width * 0.2, mech.height * 0.4);
      ctx.fillRect(mech.x + mech.width * 0.6, mech.y + mech.height, mech.width * 0.2, mech.height * 0.4);

      // 绘制防御状态
      if (mech.isDefending) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.lineWidth = 3;
        ctx.strokeRect(mech.x - 5, mech.y - 5, mech.width + 10, mech.height + 30);
        ctx.stroke();
      }

      // 绘制攻击状态
      if (mech.isAttacking) {
        ctx.fillStyle = 'rgba(255, 0, 0, 0.5)';
        ctx.beginPath();
        ctx.arc(mech.direction === 'right' ? mech.x + mech.width + 20 : mech.x - 20, mech.y + mech.height / 2, 15, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    // 绘制生命值
    const drawHealth = (mech: Mech, index: number) => {
      const healthPercentage = mech.health / mech.maxHealth;
      const barWidth = 200;
      const barHeight = 20;
      const x = index === 0 ? 50 : canvas.width - barWidth - 50;
      const y = 50;

      // 背景条
      ctx.fillStyle = '#333333';
      ctx.fillRect(x, y, barWidth, barHeight);

      // 生命值条
      ctx.fillStyle = healthPercentage > 0.5 ? '#10B981' : healthPercentage > 0.2 ? '#F59E0B' : '#EF4444';
      ctx.fillRect(x, y, barWidth * healthPercentage, barHeight);

      // 文字
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '12px "Press Start 2P"';
      ctx.textAlign = 'center';
      ctx.fillText(`${mech.name}: ${mech.health}/${mech.maxHealth}`, x + barWidth / 2, y + barHeight - 4);
    };

    // 检查碰撞
    const checkCollision = (mech1: Mech, mech2: Mech) => {
      return (
        mech1.x < mech2.x + mech2.width &&
        mech1.x + mech1.width > mech2.x &&
        mech1.y < mech2.y + mech2.height &&
        mech1.y + mech1.height > mech2.y
      );
    };

    // 处理攻击
    const handleAttack = (attacker: Mech, defender: Mech) => {
      const now = Date.now();
      if (now - attacker.lastAttack < attacker.attackCooldown) return;

      if (checkCollision(attacker, defender)) {
        const damage = defender.isDefending ? 5 : 15;
        defender.health = Math.max(0, defender.health - damage);
        attacker.lastAttack = now;
        attacker.isAttacking = true;
        setTimeout(() => {
          setMechs(prev => prev.map(m => m.id === attacker.id ? { ...m, isAttacking: false } : m));
        }, 300);
      }
    };

    // 处理防御
    const handleDefense = (mech: Mech) => {
      const now = Date.now();
      if (now - mech.lastDefense < mech.defenseCooldown) return;

      mech.isDefending = true;
      mech.lastDefense = now;
      setTimeout(() => {
        setMechs(prev => prev.map(m => m.id === mech.id ? { ...m, isDefending: false } : m));
      }, 1000);
    };

    // 更新游戏状态
    const updateGame = () => {
      setMechs(prevMechs => {
        const newMechs = prevMechs.map(mech => {
          let newX = mech.x;
          let newY = mech.y;
          let newDirection = mech.direction;

          // 玩家 1 控制
          if (mech.id === 'mech1') {
            if (keys['w']) newY -= mech.speed;
            if (keys['s']) newY += mech.speed;
            if (keys['a']) {
              newX -= mech.speed;
              newDirection = 'left';
            }
            if (keys['d']) {
              newX += mech.speed;
              newDirection = 'right';
            }
            if (keys['q']) {
              handleAttack(mech, prevMechs.find(m => m.id === 'mech2')!);
            }
            if (keys['e']) {
              handleDefense(mech);
            }
          }

          // 玩家 2 控制
          if (mech.id === 'mech2') {
            if (keys['arrowup']) newY -= mech.speed;
            if (keys['arrowdown']) newY += mech.speed;
            if (keys['arrowleft']) {
              newX -= mech.speed;
              newDirection = 'left';
            }
            if (keys['arrowright']) {
              newX += mech.speed;
              newDirection = 'right';
            }
            if (keys['1']) {
              handleAttack(mech, prevMechs.find(m => m.id === 'mech1')!);
            }
            if (keys['2']) {
              handleDefense(mech);
            }
          }

          // 边界检查
          newX = Math.max(0, Math.min(canvas.width - mech.width, newX));
          newY = Math.max(0, Math.min(canvas.height - mech.height - 30, newY));

          return {
            ...mech,
            x: newX,
            y: newY,
            direction: newDirection,
          };
        });

        // 检查游戏结束
        if (newMechs[0].health <= 0) {
          navigate('/gameover', { state: { winner: newMechs[1].name } });
        } else if (newMechs[1].health <= 0) {
          navigate('/gameover', { state: { winner: newMechs[0].name } });
        }

        return newMechs;
      });
    };

    // 游戏主循环
    const gameLoop = () => {
      updateGame();
      drawBackground();
      mechs.forEach((mech, index) => {
        drawMech(mech);
        drawHealth(mech, index);
      });
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [mechs, keys, navigate]);

  return (
    <div className="h-full w-full">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
};

export default GamePage;