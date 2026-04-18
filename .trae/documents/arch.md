## 1. Architecture Design
贪吃蛇游戏采用纯前端架构，使用 HTML5 Canvas 绘制游戏界面，JavaScript 处理游戏逻辑。

```mermaid
graph LR
    A[HTML页面] --> B[Canvas画布]
    A --> C[CSS样式]
    A --> D[JavaScript逻辑]
    D --> E[游戏状态管理]
    D --> F[用户输入处理]
    D --> G[碰撞检测]
    D --> H[渲染循环]
```

## 2. Technology Description
- 前端：纯 HTML5 + CSS3 + JavaScript (ES2020)
- 游戏渲染：HTML5 Canvas API
- 无需后端服务和数据库

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 贪吃蛇游戏主页面 |

## 4. Core Game Logic

### 4.1 Game State
```javascript
const gameState = {
    snake: [{ x: 10, y: 10 }],
    food: { x: 15, y: 15 },
    direction: 'right',
    nextDirection: 'right',
    score: 0,
    isGameOver: false,
    isPaused: true
};
```

### 4.2 Game Constants
```javascript
const GRID_SIZE = 20;
const TILE_COUNT = 20;
const GAME_SPEED = 150; // milliseconds per frame
```

### 4.3 Key Functions
- `initGame()`: 初始化游戏状态
- `update()`: 游戏逻辑更新（蛇移动、碰撞检测）
- `render()`: 游戏画面渲染
- `handleKeyPress(event)`: 处理用户输入
- `checkCollision()`: 检测碰撞（墙或自身）
- `generateFood()`: 随机生成食物位置
