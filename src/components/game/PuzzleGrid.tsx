import { motion, AnimatePresence } from 'motion/react';
import { useGameStore } from '../../stores/gameStore';
import { clsx } from 'clsx';

export const PuzzleGrid = () => {
  const { puzzle, userGrid, revealedCells, focusedCell, setFocus } = useGameStore();

  if (!puzzle) return null;

  return (
    <div 
      className="relative p-2 bg-[#261765]/30 rounded-2xl border-1 border-white/5 shadow-2xl w-full max-w-[95vw] sm:max-w-sm mx-auto overflow-hidden"
      style={{ perspective: '1000px' }}
    >
      <div className="grid gap-1 sm:gap-1.0">
        {puzzle.grid.map((row, y) => (
          <div key={y} className="flex gap-1 sm:gap-1.0 justify-center">
            {row.map((cell, x) => {
              if (!cell) return <div key={`${x}-${y}`} className="w-7 h-7 sm:w-10 sm:h-10 bg-transparent" />;

              const isFocused = focusedCell?.x === x && focusedCell?.y === y;
              const isRevealed = revealedCells[y][x];
              const userInput = userGrid[y][x];
              const hasContent = isRevealed || userInput;

              return (
                <motion.div
                  key={`${x}-${y}`}
                  initial={false}
                  animate={{
                    scale: isFocused ? 1.05 : 1,
                    z: isFocused ? 10 : 0,
                    y: isFocused ? -1 : 0,
                  }}
                  transition={{ 
                    type: 'spring', 
                    stiffness: 400, 
                    damping: 30
                  }}
                  onClick={() => setFocus(x, y)}
                  className={clsx(
                    'w-7 h-7 sm:w-10 sm:h-10 rounded-md flex items-center justify-center text-base sm:text-xl font-black cursor-pointer transition-all relative',
                    hasContent 
                      ? isRevealed
                        ? 'bg-[#86EFAC] text-white shadow-[0_4px_0_#4ADE80]'
                        : 'bg-[#FFFFFF] text-[#4F3390] shadow-[0_4px_0_#BCAAA4,inset_0_1px_2px_rgba(255,255,255,1)]'
                      : isFocused
                        ? 'bg-[#FFF9F2] text-[#4F3390] ring-2 ring-yellow-400/50 shadow-[0_4px_0_#E0D5C5]'
                        : cell.isSpine
                          ? 'bg-[#FFF2CC] border border-[#FFE599] shadow-[0_3px_0_#EEDDCC]'
                          : 'bg-[#FDF5E6] border border-[#EEDDCC] shadow-[0_3px_0_#EEDDCC]'
                  )}
                >
                  <AnimatePresence mode="popLayout">
                    {hasContent && (
                      <motion.span
                        key={isRevealed ? 'rev' : 'user'}
                        initial={{ scale: 0.5, y: 10, opacity: 0 }}
                        animate={{ scale: 1, y: 0, opacity: 1 }}
                        transition={{ type: 'spring', bounce: 0.6 }}
                        className="relative z-10"
                      >
                        {isRevealed ? cell.char : userInput}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  
                  {/* Spine Indicator */}
                  {cell.isSpine && !isRevealed && (
                    <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-yellow-400 rounded-full border-2 border-purple-900 animate-pulse shadow-[0_0_8px_rgba(250,204,21,0.5)]" />
                  )}
                </motion.div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
