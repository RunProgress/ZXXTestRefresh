## 1. Architecture Design
```mermaid
graph TD
  A["前端应用"] --> B["游戏引擎"]
  B --> C["渲染系统"]
  B --> D["物理系统"]
  B --> E["输入系统"]
  B --> F["AI系统"]
  B --> G["碰撞检测"]
  C --> H["Canvas渲染"]
  E --> I["键盘输入"]
  E --> J["虚拟按钮输入"]
```

## 2. Technology Description
- 前端：React@18 + TypeScript + Tailwind CSS + Vite
- 游戏渲染：HTML5 Canvas API
- 状态管理：Zustand
- 动画：requestAnimationFrame
- 碰撞检测：自定义算法
- AI：简单的状态机AI

## 3. Route Definitions
| 路由 | 用途 |
|------|------|
| / | 游戏主页面 |
| /game | 游戏对战页面 |
| /result | 游戏结束页面 |

## 4. API Definitions
无需后端API，所有游戏逻辑在前端实现

## 5. Server Architecture Diagram
无需后端服务器，纯前端实现

## 6. Data Model
### 6.1 Data Model Definition
```mermaid
graph TD
  A["游戏状态"] --> B["玩家机甲"]
  A --> C["AI机甲"]
  A --> D["游戏场景"]
  B --> E["位置"]
  B --> F["血量"]
  B --> G["状态"]
  B --> H["攻击力"]
  B --> I["防御力"]
  C --> J["位置"]
  C --> K["血量"]
  C --> L["状态"]
  C --> M["攻击力"]
  C --> N["防御力"]
  D --> O["障碍物"]
  D --> P["边界"]
```

### 6.2 Data Definition Language
```typescript
// 游戏状态接口
interface GameState {
  player: Mecha;
  ai: Mecha;
  scene: Scene;
  isGameOver: boolean;
  winner: 'player' | 'ai' | null;
}

// 机甲接口
interface Mecha {
  position: { x: number; y: number };
  health: number;
  maxHealth: number;
  state: 'idle' | 'walking' | 'attacking' | 'defending' | 'hit' | 'dead';
  direction: 'left' | 'right';
  attackPower: number;
  defensePower: number;
  speed: number;
}

// 场景接口
interface Scene {
  obstacles: Obstacle[];
  bounds: { width: number; height: number };
}

// 障碍物接口
interface Obstacle {
  position: { x: number; y: number };
  width: number;
  height: number;
}
```