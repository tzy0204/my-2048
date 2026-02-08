import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameState, Direction, TileData } from './types';
import { createRandomTile, moveTiles, checkGameOver, hasWon } from './utils/gameLogic';
import Board from './components/Board';
import ScoreBoard from './components/ScoreBoard';
import Controls from './components/Controls';
import GameOverlay from './components/GameOverlay';

const App: React.FC = () => {
  // --- State ---
  const [tiles, setTiles] = useState<TileData[]>([]);
  const [score, setScore] = useState<number>(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    const saved = localStorage.getItem('2048-best-score');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [won, setWon] = useState<boolean>(false);
  const [over, setOver] = useState<boolean>(false);
  const [hasContinued, setHasContinued] = useState<boolean>(false); // Tracks if user chose "Keep Playing"
  const [shakeBoard, setShakeBoard] = useState<boolean>(false);

  // Use refs to prevent stale closures in event listeners if needed, 
  // though useCallback with dependency array is sufficient here.
  const isMoving = useRef(false);

  // --- Initialization ---
  const initGame = useCallback(() => {
    setScore(0);
    setWon(false);
    setOver(false);
    setHasContinued(false);

    const startTiles: TileData[] = [];
    const t1 = createRandomTile([]);
    if (t1) startTiles.push(t1);
    const t2 = createRandomTile(startTiles);
    if (t2) startTiles.push(t2);

    setTiles(startTiles);
  }, []);

  useEffect(() => {
    initGame();
  }, [initGame]);

  useEffect(() => {
    if (score > bestScore) {
      setBestScore(score);
      localStorage.setItem('2048-best-score', score.toString());
    }
  }, [score, bestScore]);

  // --- Game Loop / Actions ---
  const handleMove = useCallback((direction: Direction) => {
    if (over) return;
    // If won and hasn't clicked continue, block moves? 
    // Usually standard 2048 blocks until you click keep playing.
    if (won && !hasContinued) return;

    if (isMoving.current) return;
    isMoving.current = true;

    const { tiles: nextTiles, scoreIncrease, moved } = moveTiles(tiles, direction);

    if (moved) {
      const nextScore = score + scoreIncrease;
      const newTile = createRandomTile(nextTiles);

      const finalTiles = newTile ? [...nextTiles, newTile] : nextTiles;

      setTiles(finalTiles);
      setScore(nextScore);

      // Check Status
      if (!hasContinued && hasWon(finalTiles)) {
        setWon(true);
      } else if (checkGameOver(finalTiles)) {
        setOver(true);
      }
    } else {
      // Invalid move shake animation
      setShakeBoard(true);
      setTimeout(() => setShakeBoard(false), 300);
    }

    // Small delay to allow rapid firing but prevent logic overlap if animations were heavier
    setTimeout(() => {
      isMoving.current = false;
    }, 100);
  }, [tiles, score, over, won, hasContinued]);

  // --- Swipe / Touch Handling ---
  const touchStartPos = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length > 1) return; // Ignore multi-touch
    touchStartPos.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY
    };
  }, []);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    if (!touchStartPos.current) return;

    const touchEndPos = {
      x: e.changedTouches[0].clientX,
      y: e.changedTouches[0].clientY
    };

    const dx = touchEndPos.x - touchStartPos.current.x;
    const dy = touchEndPos.y - touchStartPos.current.y;
    const absDx = Math.abs(dx);
    const absDy = Math.abs(dy);

    // Threshold to prevent accidental moves
    if (Math.max(absDx, absDy) > 30) {
      if (absDx > absDy) {
        handleMove(dx > 0 ? Direction.Right : Direction.Left);
      } else {
        handleMove(dy > 0 ? Direction.Down : Direction.Up);
      }
    }

    touchStartPos.current = null;
  }, [handleMove]);

  // --- Event Listeners ---
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent scrolling with arrows
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
      }

      switch (e.key) {
        case 'ArrowUp': handleMove(Direction.Up); break;
        case 'ArrowDown': handleMove(Direction.Down); break;
        case 'ArrowLeft': handleMove(Direction.Left); break;
        case 'ArrowRight': handleMove(Direction.Right); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleMove]);

  // --- Handlers ---
  const handleKeepPlaying = () => {
    setHasContinued(true);
    setWon(false); // Hide overlay
  };

  const handleNewGame = () => {
    initGame();
  };

  return (
    <div
      className="min-h-screen bg-[#faf8ef] flex flex-col items-center justify-center p-4 no-select"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="w-full max-w-[500px]">

        <ScoreBoard score={score} bestScore={bestScore} onNewGame={handleNewGame} />

        <div className="relative">
          <Board tiles={tiles} shake={shakeBoard} />
          <GameOverlay
            won={won}
            over={over}
            onKeepPlaying={handleKeepPlaying}
            onTryAgain={handleNewGame}
          />
        </div>

        <Controls onMove={handleMove} />

        <div className="mt-12 text-[#776e65] text-center">
          <p className="mb-2">
            <strong>How to play:</strong> Use your <strong>arrow keys</strong> or swipe to move the tiles. Tiles with the same number merge into one!
          </p>
          <p className="text-sm">
            <a href="https://github.com/your-repo" target="_blank" rel="noreferrer" className="underline font-bold">
              View Source on GitHub
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;