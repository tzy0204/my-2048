export const GRID_SIZE = 4;
export const CELL_GAP = 16; // px, purely for logic reference if needed, mostly handled by Tailwind gap
export const ANIMATION_DURATION = 100; // ms

// Map tile values to background colors and text colors
export const TILE_STYLES: Record<number, string> = {
  2: 'bg-[#eee4da] text-[#776e65]',
  4: 'bg-[#ede0c8] text-[#776e65]',
  8: 'bg-[#f2b179] text-white',
  16: 'bg-[#f59563] text-white',
  32: 'bg-[#f67c5f] text-white',
  64: 'bg-[#f65e3b] text-white',
  128: 'bg-[#edcf72] text-white text-3xl',
  256: 'bg-[#edcc61] text-white text-3xl',
  512: 'bg-[#edc850] text-white text-3xl',
  1024: 'bg-[#edc53f] text-white text-2xl',
  2048: 'bg-[#edc22e] text-white text-2xl shadow-[0_0_30px_10px_rgba(243,215,116,0.3)]',
};

export const SUPER_TILE_STYLE = 'bg-[#3c3a32] text-[#f9f6f2] text-xl';