import { Direction, TileData, Vector } from '../types';
import { GRID_SIZE } from '../constants';

export const getVector = (direction: Direction): Vector => {
  switch (direction) {
    case Direction.Up: return { x: 0, y: -1 };
    case Direction.Down: return { x: 0, y: 1 };
    case Direction.Left: return { x: -1, y: 0 };
    case Direction.Right: return { x: 1, y: 0 };
  }
};

export const generateId = (): string => {
  return crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
};

export const createRandomTile = (tiles: TileData[]): TileData | null => {
  const occupiedCoords = new Set(tiles.map(t => `${t.x},${t.y}`));
  const emptyCells: { x: number; y: number }[] = [];

  for (let x = 0; x < GRID_SIZE; x++) {
    for (let y = 0; y < GRID_SIZE; y++) {
      if (!occupiedCoords.has(`${x},${y}`)) {
        emptyCells.push({ x, y });
      }
    }
  }

  if (emptyCells.length === 0) return null;

  const randomIndex = Math.floor(Math.random() * emptyCells.length);
  const cell = emptyCells[randomIndex];

  return {
    id: generateId(),
    x: cell.x,
    y: cell.y,
    value: Math.random() < 0.9 ? 2 : 4,
    isNew: true,
    isMerged: false,
  };
};

export const moveTiles = (
  tiles: TileData[],
  direction: Direction
): { tiles: TileData[]; scoreIncrease: number; moved: boolean } => {
  const vector = getVector(direction);
  let moved = false;
  let scoreIncrease = 0;
  
  // Clone tiles to avoid mutation during process
  // Also reset merge/new flags for the existing tiles before processing this move
  let newTiles: TileData[] = tiles.map(t => ({ ...t, isMerged: false, isNew: false }));

  // Build a grid map for easy access
  const grid: (TileData | null)[][] = Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(null));
  newTiles.forEach(tile => {
    grid[tile.x][tile.y] = tile;
  });

  // Determine traversal order
  // If moving Right (x=1), we want to process x=3, then 2, then 1, then 0.
  // If moving Down (y=1), we want y=3, 2, 1, 0.
  const traverseX = [];
  const traverseY = [];
  for (let i = 0; i < GRID_SIZE; i++) {
    traverseX.push(i);
    traverseY.push(i);
  }

  if (vector.x === 1) traverseX.reverse();
  if (vector.y === 1) traverseY.reverse();

  // Traverse and move
  for (const x of traverseX) {
    for (const y of traverseY) {
      const tile = grid[x][y];
      if (tile) {
        // Compute furthest position
        let nextX = x;
        let nextY = y;
        
        while (true) {
          const testX = nextX + vector.x;
          const testY = nextY + vector.y;
          
          if (testX < 0 || testX >= GRID_SIZE || testY < 0 || testY >= GRID_SIZE) {
            // Out of bounds
            break;
          }

          const targetTile = grid[testX][testY];

          if (!targetTile) {
            // Empty, we can move here
            nextX = testX;
            nextY = testY;
          } else if (targetTile.value === tile.value && !targetTile.isMerged) {
             // Merge!
             // 1. Remove the current tile (it's being absorbed)
             newTiles = newTiles.filter(t => t.id !== tile.id);
             grid[x][y] = null; // Removed from old pos

             // 2. Remove the target tile (it's being replaced)
             newTiles = newTiles.filter(t => t.id !== targetTile.id);

             // 3. Create the merged tile
             const newValue = tile.value * 2;
             scoreIncrease += newValue;
             const mergedTile: TileData = {
               id: generateId(), // New ID for the fresh merged block
               x: testX,
               y: testY,
               value: newValue,
               isMerged: true,
               isNew: false
             };
             
             newTiles.push(mergedTile);
             grid[testX][testY] = mergedTile; // Update grid
             
             moved = true;
             break; // Done processing this tile
          } else {
            // Blocked by different value or already merged
            break;
          }
        }

        // If we didn't merge but moved to an empty spot
        if ((nextX !== x || nextY !== y) && grid[x][y] === tile) {
           tile.x = nextX;
           tile.y = nextY;
           grid[x][y] = null;
           grid[nextX][nextY] = tile;
           moved = true;
        }
      }
    }
  }

  return { tiles: newTiles, scoreIncrease, moved };
};

export const checkGameOver = (tiles: TileData[]): boolean => {
  if (tiles.length < GRID_SIZE * GRID_SIZE) return false; // Has empty space

  // Check for any possible merges
  const grid: (number | null)[][] = Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(null));
  tiles.forEach(t => grid[t.x][t.y] = t.value);

  for (let x = 0; x < GRID_SIZE; x++) {
    for (let y = 0; y < GRID_SIZE; y++) {
      const current = grid[x][y];
      if (!current) continue;
      
      // Check right and down neighbors
      const right = x + 1 < GRID_SIZE ? grid[x + 1][y] : null;
      const down = y + 1 < GRID_SIZE ? grid[x][y + 1] : null;

      if (right === current || down === current) return false;
    }
  }

  return true;
};

export const hasWon = (tiles: TileData[]): boolean => {
  return tiles.some(t => t.value === 2048);
};