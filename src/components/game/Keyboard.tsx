import { useEffect } from 'react';
import { motion } from 'motion/react';
import { useGameStore } from '../../stores/gameStore';
import { audioController } from '../../services/audioController';

const ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M', '⌫']
];

export const Keyboard = () => {
  const { focusedCell, updateCell, setFocus, puzzle, checkWord } = useGameStore();

  const handleInput = (key: string) => {
    if (!focusedCell || !puzzle) return;

    audioController.play('typing');

    if (key === '⌫') {
      updateCell(focusedCell.x, focusedCell.y, '');
      return;
    }

    updateCell(focusedCell.x, focusedCell.y, key);

    // Auto-advance logic
    const cell = puzzle.grid[focusedCell.y][focusedCell.x];
    if (cell) {
      if (checkWord(cell.wordId)) {
        audioController.play('triumph');
      }
      
      const word = puzzle.words.find(w => w.id === cell.wordId);
      if (word) {
        const isHorizontal = word.direction === 'horizontal';
        const nextX = isHorizontal ? focusedCell.x + 1 : focusedCell.x;
        const nextY = isHorizontal ? focusedCell.y : focusedCell.y + 1;

        const nextCell = puzzle.grid[nextY]?.[nextX];
        if (nextCell && nextCell.wordId === cell.wordId) {
          setFocus(nextX, nextY);
        }
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toUpperCase();
      if (/^[A-Z]$/.test(key)) {
        handleInput(key);
      } else if (e.key === 'Backspace') {
        handleInput('⌫');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusedCell, puzzle]);

  return (
    <div className="flex flex-col gap-2 items-center w-full px-1 sm:px-1">
      {ROWS.map((row, i) => (
        <div key={i} className="flex gap-1 sm:gap-1.2 justify-center w-full">
          {row.map((key) => {
            const isSpecial = key === '⌫';
            return (
              <motion.button
                key={key}
                whileTap={{ scale: 0.97, y: 1 }}
                transition={{ duration: 0.09 }}
                onClick={() => handleInput(key)}
                className={clsx(
                  'h-10 sm:h-14 rounded-lg font-black text-sm sm:text-lg flex items-center justify-center transition-all shadow-[0_4px_0_rgba(0,0,0,0.3),inset_0_1px_1px_rgba(255,255,255,0.4)]',
                  isSpecial 
                    ? 'w-11 sm:w-14 bg-[#4E2E9A] text-white' 
                    : 'flex-1 min-w-[1.6rem] max-w-[2.5rem] bg-[#F5DDD8] text-[#4F3390]'
                )}
              >
                {key}
              </motion.button>
            );
          })}
        </div>
      ))}
    </div>
  );
};

function clsx(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
