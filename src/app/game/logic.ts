// 游戏常量
export const GRID_SIZE = 20;
export const CELL_SIZE = 20;
export const INITIAL_SPEED = 150;

// 方向枚举
export enum Direction {
  UP = 'UP',
  DOWN = 'DOWN',
  LEFT = 'LEFT',
  RIGHT = 'RIGHT',
}

// 游戏状态枚举
export enum GameState {
  READY = 'READY',
  PLAYING = 'PLAYING',
  PAUSED = 'PAUSED',
  GAME_OVER = 'GAME_OVER',
}

// 位置接口
export interface Position {
  x: number;
  y: number;
}

// 蛇的节点
export type SnakeSegment = Position;

// 游戏状态接口
export interface GameStatus {
  snake: SnakeSegment[];
  food: Position;
  direction: Direction;
  nextDirection: Direction;
  score: number;
  speed: number;
  gameState: GameState;
}

// 初始化游戏状态
export const initializeGame = (): GameStatus => {
  const snake: SnakeSegment[] = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ];

  return {
    snake,
    food: generateFood(snake),
    direction: Direction.RIGHT,
    nextDirection: Direction.RIGHT,
    score: 0,
    speed: INITIAL_SPEED,
    gameState: GameState.READY,
  };
};

// 生成食物位置
export const generateFood = (snake: SnakeSegment[]): Position => {
  let newFood: Position;
  let isOnSnake: boolean;

  do {
    isOnSnake = false;
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };

    // 检查食物是否在蛇身上
    for (const segment of snake) {
      if (segment.x === newFood.x && segment.y === newFood.y) {
        isOnSnake = true;
        break;
      }
    }
  } while (isOnSnake);

  return newFood;
};

// 更新蛇的位置
export const moveSnake = (gameStatus: GameStatus): GameStatus => {
  // 更新方向
  gameStatus.direction = gameStatus.nextDirection;
  
  // 创建新蛇头位置
  const head = { ...gameStatus.snake[0] };
  
  switch (gameStatus.direction) {
    case Direction.UP:
      head.y -= 1;
      break;
    case Direction.DOWN:
      head.y += 1;
      break;
    case Direction.LEFT:
      head.x -= 1;
      break;
    case Direction.RIGHT:
      head.x += 1;
      break;
  }

  // 检查是否撞墙
  if (
    head.x < 0 ||
    head.x >= GRID_SIZE ||
    head.y < 0 ||
    head.y >= GRID_SIZE
  ) {
    return { ...gameStatus, gameState: GameState.GAME_OVER };
  }

  // 检查是否撞到自己
  for (const segment of gameStatus.snake) {
    if (segment.x === head.x && segment.y === head.y) {
      return { ...gameStatus, gameState: GameState.GAME_OVER };
    }
  }

  // 创建新蛇身
  const newSnake = [head, ...gameStatus.snake];

  // 检查是否吃到食物
  if (head.x === gameStatus.food.x && head.y === gameStatus.food.y) {
    // 增加分数
    const newScore = gameStatus.score + 10;
    
    // 每50分增加速度
    const newSpeed = gameStatus.speed - (Math.floor(newScore / 50) * 5);
    
    return {
      ...gameStatus,
      snake: newSnake,
      food: generateFood(newSnake),
      score: newScore,
      speed: Math.max(newSpeed, 50), // 最小速度限制
    };
  } else {
    // 移除尾部
    newSnake.pop();
    return { ...gameStatus, snake: newSnake };
  }
};

// 处理键盘输入
export const handleInput = (gameStatus: GameStatus, key: string): GameStatus => {
  let newDirection: Direction | null = null;

  switch (key) {
    case 'ArrowUp':
    case 'w':
    case 'W':
      if (gameStatus.direction !== Direction.DOWN) newDirection = Direction.UP;
      break;
    case 'ArrowDown':
    case 's':
    case 'S':
      if (gameStatus.direction !== Direction.UP) newDirection = Direction.DOWN;
      break;
    case 'ArrowLeft':
    case 'a':
    case 'A':
      if (gameStatus.direction !== Direction.RIGHT) newDirection = Direction.LEFT;
      break;
    case 'ArrowRight':
    case 'd':
    case 'D':
      if (gameStatus.direction !== Direction.LEFT) newDirection = Direction.RIGHT;
      break;
    default:
      return gameStatus;
  }

  if (newDirection) {
    return { ...gameStatus, nextDirection: newDirection };
  }

  return gameStatus;
};

// 开始游戏
export const startGame = (gameStatus: GameStatus): GameStatus => {
  return { ...gameStatus, gameState: GameState.PLAYING };
};

// 暂停/恢复游戏
export const togglePause = (gameStatus: GameStatus): GameStatus => {
  return {
    ...gameStatus,
    gameState: gameStatus.gameState === GameState.PLAYING ? GameState.PAUSED : GameState.PLAYING,
  };
};

// 重新开始游戏
export const resetGame = (): GameStatus => {
  return initializeGame();
};