export enum Direction {
  Up = 'UP',
  Down = 'DOWN',
  Left = 'LEFT',
  Right = 'RIGHT',
}

export interface TileData {
  id: string;
  value: number;
  x: number; // 0-3
  y: number; // 0-3
  isNew?: boolean;
  isMerged?: boolean;
}

export interface GameState {
  tiles: TileData[];
  score: number;
  bestScore: number;
  won: boolean;
  over: boolean;
}

export interface Vector {
  x: number;
  y: number;
}