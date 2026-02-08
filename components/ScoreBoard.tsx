import React from 'react';

interface ScoreBoardProps {
  score: number;
  bestScore: number;
  onNewGame: () => void;
}

const ScoreBoard: React.FC<ScoreBoardProps> = ({ score, bestScore, onNewGame }) => {
  return (
    <div className="flex flex-row justify-between items-center w-full max-w-[500px] mb-6">
      <div className="flex flex-col">
        <h1 className="text-6xl font-bold text-[#776e65]">2048</h1>
        <p className="text-[#776e65] text-lg">Join the numbers to get 2048!</p>
      </div>
      
      <div className="flex flex-col items-end gap-2">
        <div className="flex gap-2">
          <div className="bg-[#bbada0] p-2 rounded min-w-[80px] text-center">
            <div className="text-[#eee4da] text-xs font-bold uppercase tracking-wider">Score</div>
            <div className="text-white font-bold text-xl">{score}</div>
          </div>
          <div className="bg-[#bbada0] p-2 rounded min-w-[80px] text-center">
            <div className="text-[#eee4da] text-xs font-bold uppercase tracking-wider">Best</div>
            <div className="text-white font-bold text-xl">{bestScore}</div>
          </div>
        </div>
        <button
          onClick={onNewGame}
          className="bg-[#8f7a66] hover:bg-[#9c8978] text-white font-bold py-2 px-4 rounded text-sm transition-colors"
        >
          New Game
        </button>
      </div>
    </div>
  );
};

export default ScoreBoard;