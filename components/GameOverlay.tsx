import React from 'react';

interface GameOverlayProps {
  won: boolean;
  over: boolean;
  onKeepPlaying: () => void;
  onTryAgain: () => void;
}

const GameOverlay: React.FC<GameOverlayProps> = ({ won, over, onKeepPlaying, onTryAgain }) => {
  if (!won && !over) return null;

  // If won, we allow dismissing to keep playing (unless it's truly over later, but usually 2048 allows infinite play)
  // For this simple version, if you win, you can keep playing. If you lose, you must restart.

  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#eee4da]/70 rounded-lg animate-fade-in text-center">
      <h2 className="text-6xl font-bold text-[#776e65] mb-8">
        {won ? 'You Win!' : 'Game Over!'}
      </h2>
      <div className="flex gap-4">
        {won && (
          <button
            onClick={onKeepPlaying}
            className="bg-[#8f7a66] hover:bg-[#9c8978] text-white font-bold py-3 px-6 rounded shadow-lg transition-transform hover:scale-105"
          >
            Keep Playing
          </button>
        )}
        <button
          onClick={onTryAgain}
          className="bg-[#8f7a66] hover:bg-[#9c8978] text-white font-bold py-3 px-6 rounded shadow-lg transition-transform hover:scale-105"
        >
          {won ? 'New Game' : 'Try Again'}
        </button>
      </div>
    </div>
  );
};

export default GameOverlay;