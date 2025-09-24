'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  GRID_SIZE, 
  CELL_SIZE, 
  Direction, 
  GameState, 
  Position, 
  SnakeSegment,
  initializeGame,
  moveSnake,
  handleInput,
  startGame,
  togglePause,
  resetGame
} from './logic';

const SnakeGame = () => {
  const [gameState, setGameState] = useState(initializeGame());
  const [isClient, setIsClient] = useState(false);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);
  
  // 确保只在客户端渲染
  useEffect(() => {
    setIsClient(true);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, []);

  // 游戏主循环
  const gameLoop = useCallback(() => {
    if (gameState.gameState === GameState.PLAYING) {
      setGameState(prev => moveSnake(prev));
    }
  }, [gameState.gameState]);

  // 启动游戏循环
  useEffect(() => {
    if (isClient) {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
      
      gameLoopRef.current = setInterval(() => {
        gameLoop();
      }, gameState.speed);
      
      return () => {
        if (gameLoopRef.current) clearInterval(gameLoopRef.current);
      };
    }
  }, [gameLoop, gameState.speed, isClient]);

  // 处理键盘事件
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', 'W', 'A', 'S', 'D'].includes(e.key)) {
      e.preventDefault();
      setGameState(prev => handleInput(prev, e.key));
    }
    
    // 空格键暂停/恢复
    if (e.key === ' ') {
      e.preventDefault();
      setGameState(prev => {
        if (prev.gameState === GameState.READY) {
          return startGame(prev);
        }
        return togglePause(prev);
      });
    }
    
    // Enter键重新开始
    if (e.key === 'Enter' && gameState.gameState === GameState.GAME_OVER) {
      setGameState(resetGame());
    }
  }, [gameState.gameState]);

  // 添加键盘事件监听
  useEffect(() => {
    if (isClient) {
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [handleKeyDown, isClient]);

  // 开始游戏
  const handleStart = () => {
    setGameState(prev => startGame(prev));
  };

  // 暂停/恢复游戏
  const handlePause = () => {
    setGameState(prev => togglePause(prev));
  };

  // 重新开始游戏
  const handleReset = () => {
    setGameState(resetGame());
  };

  // 渲染游戏网格
  const renderGrid = () => {
    const grid = [];
    
    for (let y = 0; y < GRID_SIZE; y++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        const isSnake = gameState.snake.some(segment => segment.x === x && segment.y === y);
        const isHead = gameState.snake[0].x === x && gameState.snake[0].y === y;
        const isFood = gameState.food.x === x && gameState.food.y === y;
        
        let cellClass = 'border border-gray-100';
        
        if (isHead) {
          cellClass += ' bg-green-600';
        } else if (isSnake) {
          cellClass += ' bg-green-400';
        } else if (isFood) {
          cellClass += ' bg-red-500 rounded-full';
        } else {
          cellClass += ' bg-gray-50';
        }
        
        grid.push(
          <div
            key={`${x}-${y}`}
            className={cellClass}
            style={{
              width: CELL_SIZE,
              height: CELL_SIZE,
            }}
          />
        );
      }
    }
    
    return grid;
  };

  // 如果不是客户端，不渲染游戏
  if (!isClient) {
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-4 text-gray-800">贪吃蛇游戏</h1>
        
        <div className="flex justify-between items-center mb-4">
          <div className="text-xl font-semibold text-gray-700">
            分数: <span className="text-green-600">{gameState.score}</span>
          </div>
          <div className="text-lg text-gray-700">
            速度: <span className="text-blue-600">{Math.round((150 - gameState.speed + 50) / 5)}</span>
          </div>
        </div>
        
        <div 
          className="grid mx-auto border-2 border-gray-300 rounded-lg overflow-hidden shadow-lg"
          style={{
            gridTemplateColumns: `repeat(${GRID_SIZE}, ${CELL_SIZE}px)`,
            width: GRID_SIZE * CELL_SIZE,
          }}
        >
          {renderGrid()}
        </div>
        
        <div className="mt-6 text-center">
          {gameState.gameState === GameState.READY && (
            <button
              onClick={handleStart}
              className="px-6 py-3 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75 transition"
            >
              开始游戏
            </button>
          )}
          
          {gameState.gameState === GameState.PLAYING && (
            <button
              onClick={handlePause}
              className="px-6 py-3 bg-yellow-500 text-white font-semibold rounded-lg shadow-md hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-opacity-75 transition"
            >
              暂停游戏
            </button>
          )}
          
          {gameState.gameState === GameState.PAUSED && (
            <button
              onClick={handlePause}
              className="px-6 py-3 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75 transition"
            >
              继续游戏
            </button>
          )}
          
          {(gameState.gameState === GameState.PLAYING || gameState.gameState === GameState.PAUSED) && (
            <button
              onClick={handleReset}
              className="ml-4 px-6 py-3 bg-red-500 text-white font-semibold rounded-lg shadow-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75 transition"
            >
              重新开始
            </button>
          )}
          
          {gameState.gameState === GameState.GAME_OVER && (
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600 mb-4">游戏结束!</div>
              <button
                onClick={handleReset}
                className="px-6 py-3 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75 transition"
              >
                再玩一次
              </button>
            </div>
          )}
        </div>
        
        <div className="mt-6 text-gray-600 text-sm">
          <p className="text-center">使用方向键或WASD控制蛇的移动</p>
          <p className="text-center mt-1">空格键暂停/继续，Enter键重新开始</p>
        </div>
      </div>
    </div>
  );
};

export default SnakeGame;