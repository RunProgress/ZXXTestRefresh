import { create } from 'zustand';

// 游戏状态接口
export interface Mecha {
  position: { x: number; y: number };
  health: number;
  maxHealth: number;
  state: 'idle' | 'walking' | 'attacking' | 'defending' | 'hit' | 'dead';
  direction: 'left' | 'right';
  attackPower: number;
  defensePower: number;
  speed: number;
}

export interface Obstacle {
  position: { x: number; y: number };
  width: number;
  height: number;
}

export interface Scene {
  obstacles: Obstacle[];
  bounds: { width: number; height: number };
}

export interface GameState {
  player: Mecha;
  ai: Mecha;
  scene: Scene;
  isGameOver: boolean;
  winner: 'player' | 'ai' | null;
  gameTime: number;
  playerScore: number;
  aiScore: number;
  // 操作方法
  movePlayer: (direction: 'up' | 'down' | 'left' | 'right') => void;
  attackPlayer: () => void;
  defendPlayer: () => void;
  updateGame: () => void;
  resetGame: () => void;
  startGame: () => void;
}

// 初始游戏状态
const initialState: Omit<GameState, keyof Pick<GameState, 'movePlayer' | 'attackPlayer' | 'defendPlayer' | 'updateGame' | 'resetGame' | 'startGame'>> = {
  player: {
    position: { x: 100, y: 200 },
    health: 100,
    maxHealth: 100,
    state: 'idle',
    direction: 'right',
    attackPower: 10,
    defensePower: 5,
    speed: 5,
  },
  ai: {
    position: { x: 700, y: 200 },
    health: 100,
    maxHealth: 100,
    state: 'idle',
    direction: 'left',
    attackPower: 10,
    defensePower: 5,
    speed: 3,
  },
  scene: {
    obstacles: [
      { position: { x: 300, y: 150 }, width: 50, height: 50 },
      { position: { x: 500, y: 250 }, width: 50, height: 50 },
    ],
    bounds: { width: 800, height: 400 },
  },
  isGameOver: false,
  winner: null,
  gameTime: 0,
  playerScore: 0,
  aiScore: 0,
};

// 创建游戏状态存储
export const useGameStore = create<GameState>((set, get) => ({
  ...initialState,
  
  movePlayer: (direction) => {
    const { player, scene } = get();
    if (player.state === 'attacking' || player.state === 'defending' || player.state === 'dead') return;
    
    let newX = player.position.x;
    let newY = player.position.y;
    
    switch (direction) {
      case 'up':
        newY -= player.speed;
        break;
      case 'down':
        newY += player.speed;
        break;
      case 'left':
        newX -= player.speed;
        set({ player: { ...player, direction: 'left' } });
        break;
      case 'right':
        newX += player.speed;
        set({ player: { ...player, direction: 'right' } });
        break;
    }
    
    // 边界检查
    newX = Math.max(0, Math.min(newX, scene.bounds.width - 32));
    newY = Math.max(0, Math.min(newY, scene.bounds.height - 32));
    
    // 碰撞检测
    const collision = scene.obstacles.some(obstacle => {
      return (
        newX < obstacle.position.x + obstacle.width &&
        newX + 32 > obstacle.position.x &&
        newY < obstacle.position.y + obstacle.height &&
        newY + 32 > obstacle.position.y
      );
    });
    
    if (!collision) {
      set({ 
        player: { 
          ...player, 
          position: { x: newX, y: newY },
          state: 'walking'
        } 
      });
      
      // 1秒后恢复 idle 状态
      setTimeout(() => {
        const currentPlayer = get().player;
        if (currentPlayer.state === 'walking') {
          set({ player: { ...currentPlayer, state: 'idle' } });
        }
      }, 1000);
    }
  },
  
  attackPlayer: () => {
    const { player, ai } = get();
    if (player.state === 'attacking' || player.state === 'defending' || player.state === 'dead') return;
    
    set({ player: { ...player, state: 'attacking' } });
    
    // 检测是否击中AI
    const distance = Math.sqrt(
      Math.pow(player.position.x - ai.position.x, 2) +
      Math.pow(player.position.y - ai.position.y, 2)
    );
    
    if (distance < 50 && ai.state !== 'defending' && ai.state !== 'dead') {
      const damage = player.attackPower - ai.defensePower / 2;
      const newHealth = Math.max(0, ai.health - damage);
      const isDead = newHealth === 0;
      
      set({ 
        ai: { 
          ...ai, 
          health: newHealth,
          state: isDead ? 'dead' : 'hit'
        }
      });
      
      if (isDead) {
        set({ 
          isGameOver: true,
          winner: 'player',
          playerScore: get().playerScore + 1
        });
      } else {
        // AI被击中后恢复
        setTimeout(() => {
          const currentAi = get().ai;
          if (currentAi.state === 'hit') {
            set({ ai: { ...currentAi, state: 'idle' } });
          }
        }, 1000);
      }
    }
    
    // 攻击结束后恢复
    setTimeout(() => {
      const currentPlayer = get().player;
      if (currentPlayer.state === 'attacking') {
        set({ player: { ...currentPlayer, state: 'idle' } });
      }
    }, 1000);
  },
  
  defendPlayer: () => {
    const { player } = get();
    if (player.state === 'attacking' || player.state === 'defending' || player.state === 'dead') return;
    
    set({ player: { ...player, state: 'defending' } });
    
    // 防御结束后恢复
    setTimeout(() => {
      const currentPlayer = get().player;
      if (currentPlayer.state === 'defending') {
        set({ player: { ...currentPlayer, state: 'idle' } });
      }
    }, 2000);
  },
  
  updateGame: () => {
    const { ai, player, scene, isGameOver } = get();
    if (isGameOver || ai.state === 'dead') return;
    
    // AI逻辑
    const distance = Math.sqrt(
      Math.pow(ai.position.x - player.position.x, 2) +
      Math.pow(ai.position.y - player.position.y, 2)
    );
    
    if (distance < 50) {
      // 攻击
      if (ai.state !== 'attacking' && ai.state !== 'defending') {
        set({ ai: { ...ai, state: 'attacking' } });
        
        // 检测是否击中玩家
        if (player.state !== 'defending' && player.state !== 'dead') {
          const damage = ai.attackPower - player.defensePower / 2;
          const newHealth = Math.max(0, player.health - damage);
          const isDead = newHealth === 0;
          
          set({ 
            player: { 
              ...player, 
              health: newHealth,
              state: isDead ? 'dead' : 'hit'
            }
          });
          
          if (isDead) {
            set({ 
              isGameOver: true,
              winner: 'ai',
              aiScore: get().aiScore + 1
            });
          } else {
            // 玩家被击中后恢复
            setTimeout(() => {
              const currentPlayer = get().player;
              if (currentPlayer.state === 'hit') {
                set({ player: { ...currentPlayer, state: 'idle' } });
              }
            }, 1000);
          }
        }
        
        // 攻击结束后恢复
        setTimeout(() => {
          const currentAi = get().ai;
          if (currentAi.state === 'attacking') {
            set({ ai: { ...currentAi, state: 'idle' } });
          }
        }, 1000);
      }
    } else {
      // 移动靠近玩家
      if (ai.state !== 'attacking' && ai.state !== 'defending') {
        let newX = ai.position.x;
        let newY = ai.position.y;
        
        if (player.position.x < ai.position.x) {
          newX -= ai.speed;
          set({ ai: { ...ai, direction: 'left' } });
        } else {
          newX += ai.speed;
          set({ ai: { ...ai, direction: 'right' } });
        }
        
        if (player.position.y < ai.position.y) {
          newY -= ai.speed;
        } else {
          newY += ai.speed;
        }
        
        // 边界检查
        newX = Math.max(0, Math.min(newX, scene.bounds.width - 32));
        newY = Math.max(0, Math.min(newY, scene.bounds.height - 32));
        
        // 碰撞检测
        const collision = scene.obstacles.some(obstacle => {
          return (
            newX < obstacle.position.x + obstacle.width &&
            newX + 32 > obstacle.position.x &&
            newY < obstacle.position.y + obstacle.height &&
            newY + 32 > obstacle.position.y
          );
        });
        
        if (!collision) {
          set({ 
            ai: { 
              ...ai, 
              position: { x: newX, y: newY },
              state: 'walking'
            } 
          });
          
          // 1秒后恢复 idle 状态
          setTimeout(() => {
            const currentAi = get().ai;
            if (currentAi.state === 'walking') {
              set({ ai: { ...currentAi, state: 'idle' } });
            }
          }, 1000);
        }
      }
    }
    
    // 更新游戏时间
    set({ gameTime: get().gameTime + 1 });
  },
  
  resetGame: () => {
    set({
      ...initialState,
      playerScore: get().playerScore,
      aiScore: get().aiScore,
    });
  },
  
  startGame: () => {
    set(initialState);
  },
}));
