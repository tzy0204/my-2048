import React, { useEffect, useState } from 'react';
import { TileData } from '../types';
import { TILE_STYLES, SUPER_TILE_STYLE } from '../constants';

interface TileProps {
  tile: TileData;
}

const Tile: React.FC<TileProps> = ({ tile }) => {
  const { x, y, value, isNew, isMerged } = tile;
  
  // Dynamic positioning: x * 25% for left, y * 25% for top
  // We use inline styles for the transform to ensure smooth sliding transitions
  const positionStyle: React.CSSProperties = {
    transform: `translate(${x * 100}%, ${y * 100}%)`,
  };

  const colorClass = TILE_STYLES[value] || SUPER_TILE_STYLE;
  
  // Animation classes
  const animationClass = isNew 
    ? 'animate-pop' 
    : isMerged 
      ? 'animate-merge' 
      : '';

  return (
    <div
      className={`absolute top-0 left-0 w-1/4 h-1/4 p-2 transition-transform duration-100 ease-in-out z-10`}
      style={positionStyle}
    >
      <div
        className={`w-full h-full rounded flex items-center justify-center font-bold text-4xl select-none shadow-sm ${colorClass} ${animationClass}`}
      >
        {value}
      </div>
    </div>
  );
};

export default Tile;