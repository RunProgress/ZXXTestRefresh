import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

interface Player {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  health: number;
  maxHealth: number;
  direction: "left" | "right";
  isAttacking: boolean;
  isDefending: boolean;
  attackPower: number;
  defensePower: number;
  color: string;
}

interface GameState {
  player1: Player;
  player2: Player;
  gameOver: boolean;
  winner: string | null;
}

export default function Game() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const navigate = useNavigate();
  const [gameState, setGameState] = useState<GameState>({
    player1: {
      id: "player1",
      x: 100,
      y: 400,
      width: 60,
      height: 80,
      health: 100,
      maxHealth: 100,
      direction: "right",
      isAttacking: false,
      isDefending: false,
      attackPower: 10,
      defensePower: 5,
      color: "#1a2b3c"
    },
    player2: {
      id: "player2",
      x: 700,
      y: 400,
      width: 60,
      height: 80,
      health: 100,
      maxHealth: 100,
      direction: "left",
      isAttacking: false,
      isDefending: false,
      attackPower: 10,
      defensePower: 5,
      color: "#ff3333"
    },
    gameOver: false,
    winner: null
  });

  const keysPressed = useRef<Record<string, boolean>>({});

  // 处理键盘输入
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current[e.key] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key] = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  // 游戏循环
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // 设置画布尺寸
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    let animationFrameId: number;

    const gameLoop = () => {
      // 更新游戏状态
      setGameState(prevState => {
        let newState = { ...prevState };

        // 移动玩家1
        if (keysPressed.current["a"]) {
          newState.player1.x = Math.max(0, newState.player1.x - 5);
          newState.player1.direction = "left";
        }
        if (keysPressed.current["d"]) {
          newState.player1.x = Math.min(canvas.width - newState.player1.width, newState.player1.x + 5);
          newState.player1.direction = "right";
        }

        // 移动玩家2
        if (keysPressed.current["ArrowLeft"]) {
          newState.player2.x = Math.max(0, newState.player2.x - 5);
          newState.player2.direction = "left";
        }
        if (keysPressed.current["ArrowRight"]) {
          newState.player2.x = Math.min(canvas.width - newState.player2.width, newState.player2.x + 5);
          newState.player2.direction = "right";
        }

        // 玩家1攻击
        if (keysPressed.current["w"]) {
          newState.player1.isAttacking = true;
          // 检测攻击是否命中
          if (
            Math.abs(newState.player1.x - newState.player2.x) < newState.player1.width + 20 &&
            !newState.player2.isDefending
          ) {
            newState.player2.health = Math.max(0, newState.player2.health - newState.player1.attackPower);
          }
        } else {
          newState.player1.isAttacking = false;
        }

        // 玩家1防御
        if (keysPressed.current["s"]) {
          newState.player1.isDefending = true;
        } else {
          newState.player1.isDefending = false;
        }

        // 玩家2攻击
        if (keysPressed.current["ArrowUp"]) {
          newState.player2.isAttacking = true;
          // 检测攻击是否命中
          if (
            Math.abs(newState.player2.x - newState.player1.x) < newState.player2.width + 20 &&
            !newState.player1.isDefending
          ) {
            newState.player1.health = Math.max(0, newState.player1.health - newState.player2.attackPower);
          }
        } else {
          newState.player2.isAttacking = false;
        }

        // 玩家2防御
        if (keysPressed.current["ArrowDown"]) {
          newState.player2.isDefending = true;
        } else {
          newState.player2.isDefending = false;
        }

        // 检查游戏结束条件
        if (newState.player1.health <= 0) {
          newState.gameOver = true;
          newState.winner = "player2";
        } else if (newState.player2.health <= 0) {
          newState.gameOver = true;
          newState.winner = "player1";
        }

        return newState;
      });

      // 渲染游戏
      renderGame(ctx, gameState, canvas.width, canvas.height);

      // 检查游戏是否结束
      if (gameState.gameOver) {
        clearTimeout(animationFrameId);
        setTimeout(() => {
          navigate("/gameover", { state: { winner: gameState.winner } });
        }, 2000);
        return;
      }

      animationFrameId = requestAnimationFrame(gameLoop);
    };

    animationFrameId = requestAnimationFrame(gameLoop);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [navigate, gameState.gameOver, gameState.winner]);

  // 渲染游戏
  const renderGame = (ctx: CanvasRenderingContext2D, state: GameState, width: number, height: number) => {
    // 清空画布
    ctx.fillStyle = "#222222";
    ctx.fillRect(0, 0, width, height);

    // 绘制地面
    ctx.fillStyle = "#333333";
    ctx.fillRect(0, height - 50, width, 50);

    // 绘制玩家1
    drawPlayer(ctx, state.player1);

    // 绘制玩家2
    drawPlayer(ctx, state.player2);

    // 绘制血量条
    drawHealthBar(ctx, state.player1, 50, 30);
    drawHealthBar(ctx, state.player2, width - 250, 30);

    // 绘制游戏状态
    ctx.fillStyle = "#ffffff";
    ctx.font = "20px 'Press Start 2P'";
    ctx.textAlign = "center";
    ctx.fillText("像素风机甲对战", width / 2, 40);
  };

  // 绘制玩家
  const drawPlayer = (ctx: CanvasRenderingContext2D, player: Player) => {
    // 绘制机甲主体
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // 绘制机甲头部
    ctx.fillStyle = "#cccccc";
    ctx.fillRect(player.x + player.width / 3, player.y - 20, player.width / 3, 20);

    // 绘制机甲手臂
    if (player.isAttacking) {
      // 攻击动画
      if (player.direction === "right") {
        ctx.fillStyle = "#999999";
        ctx.fillRect(player.x + player.width, player.y + 20, 30, 10);
      } else {
        ctx.fillStyle = "#999999";
        ctx.fillRect(player.x - 30, player.y + 20, 30, 10);
      }
    } else if (player.isDefending) {
      // 防御动画
      ctx.fillStyle = "#666666";
      ctx.fillRect(player.x - 10, player.y, player.width + 20, player.height);
    } else {
      // 普通状态
      ctx.fillStyle = "#999999";
      ctx.fillRect(player.x - 10, player.y + 20, 10, 30);
      ctx.fillRect(player.x + player.width, player.y + 20, 10, 30);
    }

    // 绘制机甲腿部
    ctx.fillStyle = "#666666";
    ctx.fillRect(player.x + player.width / 4, player.y + player.height, 10, 20);
    ctx.fillRect(player.x + player.width * 3 / 4 - 10, player.y + player.height, 10, 20);
  };

  // 绘制血量条
  const drawHealthBar = (ctx: CanvasRenderingContext2D, player: Player, x: number, y: number) => {
    // 背景
    ctx.fillStyle = "#ff0000";
    ctx.fillRect(x, y, 200, 20);

    // 血量
    const healthPercentage = player.health / player.maxHealth;
    ctx.fillStyle = "#00ff00";
    ctx.fillRect(x, y, 200 * healthPercentage, 20);

    // 边框
    ctx.strokeStyle = "#ffffff";
    ctx.strokeRect(x, y, 200, 20);

    // 文字
    ctx.fillStyle = "#ffffff";
    ctx.font = "12px 'Press Start 2P'";
    ctx.textAlign = "left";
    ctx.fillText(`${player.id}: ${player.health}`, x + 10, y + 15);
  };

  return (
    <div className="w-full h-screen overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}