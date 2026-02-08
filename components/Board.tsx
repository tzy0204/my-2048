import React from 'react';
import { TileData } from '../types';
import Tile from './Tile';
import { GRID_SIZE } from '../constants';

interface BoardProps {
  tiles: TileData[];
  shake: boolean;
}

const Board: React.FC<BoardProps> = ({ tiles, shake }) => {
  // Create background grid cells
  const gridCells = Array.from({ length: GRID_SIZE * GRID_SIZE });

  return (
    <div className={`relative w-full max-w-[500px] aspect-square bg-[#bbada0] rounded-lg p-2 ${shake ? 'animate-shake' : ''}`}>
      {/* Background Grid Layer */}
      <div className="grid grid-cols-4 grid-rows-4 gap-4 w-full h-full">
        {gridCells.map((_, i) => (
          <div key={i} className="bg-[#cdc1b4] rounded w-full h-full" />
        ))}
      </div>

      {/* Foreground Tile Layer */}
      <div className="absolute top-0 left-0 w-full h-full p-2">
        {/* We wrap tiles in a container that matches the padding of the background */}
        <div className="relative w-full h-full">
            {tiles.map((tile) => (
            <Tile key={tile.id} tile={tile} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default Board;