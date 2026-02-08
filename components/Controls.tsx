import React, { useEffect } from 'react';
import { Direction } from '../types';

interface ControlsProps {
  onMove: (direction: Direction) => void;
}

const Controls: React.FC<ControlsProps> = ({ onMove }) => {
  // SVG Icons for directions
  const ArrowUp = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
    </svg>
  );
  const ArrowDown = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
    </svg>
  );
  const ArrowLeft = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
    </svg>
  );
  const ArrowRight = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
    </svg>
  );

  return (
    <div className="mt-8 grid grid-cols-3 gap-2 w-[200px] sm:hidden">
      <div />
      <button 
        className="bg-[#bbada0] text-white p-4 rounded active:bg-[#9c8978] transition-colors flex justify-center items-center"
        onClick={() => onMove(Direction.Up)}
        aria-label="Up"
      >
        <ArrowUp />
      </button>
      <div />
      
      <button 
        className="bg-[#bbada0] text-white p-4 rounded active:bg-[#9c8978] transition-colors flex justify-center items-center"
        onClick={() => onMove(Direction.Left)}
        aria-label="Left"
      >
        <ArrowLeft />
      </button>
      <button 
        className="bg-[#bbada0] text-white p-4 rounded active:bg-[#9c8978] transition-colors flex justify-center items-center"
        onClick={() => onMove(Direction.Down)}
        aria-label="Down"
      >
        <ArrowDown />
      </button>
      <button 
        className="bg-[#bbada0] text-white p-4 rounded active:bg-[#9c8978] transition-colors flex justify-center items-center"
        onClick={() => onMove(Direction.Right)}
        aria-label="Right"
      >
        <ArrowRight />
      </button>
    </div>
  );
};

export default Controls;