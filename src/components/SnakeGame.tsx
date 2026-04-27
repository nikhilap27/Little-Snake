import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCcw, Pause, Play } from 'lucide-react';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED } from '../constants';

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
}

const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreChange }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  
  const lastUpdate = useRef(0);
  const directionRef = useRef(direction);
  const snakeRef = useRef(snake);

  // Sync score to parent
  useEffect(() => {
    onScoreChange(score);
  }, [score, onScoreChange]);

  const resetGame = () => {
    const freshSnake = INITIAL_SNAKE;
    setSnake(freshSnake);
    snakeRef.current = freshSnake;
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setFood({ x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) });
    setScore(0);
    setIsGameOver(false);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp':
        if (directionRef.current.y === 0) setDirection({ x: 0, y: -1 });
        break;
      case 'ArrowDown':
        if (directionRef.current.y === 0) setDirection({ x: 0, y: 1 });
        break;
      case 'ArrowLeft':
        if (directionRef.current.x === 0) setDirection({ x: -1, y: 0 });
        break;
      case 'ArrowRight':
        if (directionRef.current.x === 0) setDirection({ x: 1, y: 0 });
        break;
      case ' ':
        setIsPaused(prev => !prev);
        break;
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    const currentSnake = snakeRef.current;
    const head = { 
      x: currentSnake[0].x + directionRef.current.x, 
      y: currentSnake[0].y + directionRef.current.y 
    };

    // Wall collision
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
      setIsGameOver(true);
      return;
    }

    // Self collision
    if (currentSnake.some((segment) => segment.x === head.x && segment.y === head.y)) {
      setIsGameOver(true);
      return;
    }

    // New snake state
    let newSnake = [head, ...currentSnake];

    // Food collision
    if (head.x === food.x && head.y === food.y) {
      setScore(s => s + 10);
      setFood({
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      });
    } else {
      newSnake.pop();
    }

    snakeRef.current = newSnake;
    setSnake(newSnake);
  }, [food, isGameOver, isPaused]);

  useEffect(() => {
    const loop = (time: number) => {
      if (time - lastUpdate.current > GAME_SPEED) {
        moveSnake();
        lastUpdate.current = time;
      }
      requestAnimationFrame(loop);
    };

    const requestId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(requestId);
  }, [moveSnake]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const blockSize = canvas.width / GRID_SIZE;

    // Clear canvas
    ctx.fillStyle = '#0f172a'; // slate-900
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid lines (subtle)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * blockSize, 0);
      ctx.lineTo(i * blockSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * blockSize);
      ctx.lineTo(canvas.width, i * blockSize);
      ctx.stroke();
    }

    // Food
    ctx.fillStyle = '#f43f5e'; // rose-500
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#f43f5e';
    ctx.beginPath();
    ctx.arc(
      food.x * blockSize + blockSize / 2,
      food.y * blockSize + blockSize / 2,
      blockSize / 2.5,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;

    // Snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#22d3ee' : '#0891b2'; // cyan-400 : cyan-600
      ctx.shadowBlur = isHead ? 10 : 0;
      ctx.shadowColor = '#22d3ee';
      
      const padding = 1;
      ctx.fillRect(
        segment.x * blockSize + padding,
        segment.y * blockSize + padding,
        blockSize - padding * 2,
        blockSize - padding * 2
      );
    });

  }, [snake, food]);

  return (
    <div className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-rose-500 rounded-lg blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
      <div className="relative flex flex-col items-center bg-slate-900 rounded-lg p-4 border border-slate-800">
        <div className="flex justify-between w-full mb-4 px-2">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xl">
            <Trophy size={20} />
            <span className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">{score}</span>
          </div>
          <button 
            onClick={() => setIsPaused(p => !p)}
            className="text-slate-400 hover:text-white transition-colors"
          >
            {isPaused ? <Play size={20} /> : <Pause size={20} />}
          </button>
        </div>

        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="rounded-md shadow-2xl bg-slate-950 max-w-full h-auto"
        />

        <AnimatePresence>
          {isGameOver && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-sm rounded-lg"
            >
              <h2 className="text-4xl font-bold text-rose-500 mb-6 drop-shadow-[0_0_15px_rgba(244,63,94,0.8)] uppercase italic tracking-widest">
                Game Over
              </h2>
              <button
                onClick={resetGame}
                className="flex items-center gap-2 px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-full transition-all group overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <RefreshCcw size={20} className="relative z-10" />
                <span className="relative z-10 font-bold uppercase tracking-wider">Restart</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-4 text-slate-500 font-mono text-xs uppercase tracking-tighter">
          Use Arrow Keys to Move • Space to Pause
        </div>
      </div>
    </div>
  );
};

export default SnakeGame;
