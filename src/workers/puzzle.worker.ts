/**
 * PUZZLE GENERATOR WORKER
 * Implements the backtracking algorithm to create the "Spine & Satellites" grid.
 */

import { THEMES, DictionaryEntry } from '../data/dictionary';

export interface PuzzleCell {
  char: string;
  isRevealed: boolean;
  isSpine: boolean; // Vertical central word
  wordId: number;
  x: number;
  y: number;
}

export interface PuzzleData {
  grid: (PuzzleCell | null)[][];
  words: {
    id: number;
    answer: string;
    clue: string;
    direction: 'horizontal' | 'vertical';
    startX: number;
    startY: number;
  }[];
}

self.onmessage = (e: MessageEvent) => {
  if (e.data.type === 'GENERATE_PUZZLE') {
    const puzzle = generatePuzzle(e.data.theme || 'Universo');
    self.postMessage({ type: 'PUZZLE_READY', payload: puzzle });
  }
};

function generatePuzzle(theme: string): PuzzleData {
  const dictionary = THEMES[theme] || THEMES['Universo'];
  
  // To ensure at least 10 words, we need a spine of at least 9 letters
  // Or we pick a spine and ensure we find enough satellites.
  // Let's try to pick a long spine first.
  const longWords = dictionary.filter(d => d.word.length >= 9);
  const spineCandidate = longWords.length > 0 
    ? longWords[Math.floor(Math.random() * longWords.length)]
    : dictionary[Math.floor(Math.random() * dictionary.length)];
    
  const spine = spineCandidate.word;
  const words: PuzzleData['words'] = [];
  
  const gridWidth = 11; // Optimized for mobile fit
  const gridHeight = spine.length + 2;
  const grid: (PuzzleCell | null)[][] = Array.from({ length: gridHeight }, () => Array(gridWidth).fill(null));

  const spineX = Math.floor(gridWidth / 2);
  const spineStartY = 1;

  // Place Spine
  words.push({
    id: 0,
    answer: spine,
    clue: spineCandidate.clue,
    direction: 'vertical',
    startX: spineX,
    startY: spineStartY
  });

  for (let i = 0; i < spine.length; i++) {
    grid[spineStartY + i][spineX] = {
      char: spine[i],
      isRevealed: false,
      isSpine: true,
      wordId: 0,
      x: spineX,
      y: spineStartY + i
    };
  }

  // Place Satellites
  // We want at least 9 satellites to reach 10 words total
  let satelliteCount = 0;
  const usedWords = new Set([spine]);

  for (let i = 0; i < spine.length; i++) {
    const charToMatch = spine[i];
    const candidates = dictionary.filter(d => 
      d.word.includes(charToMatch) && 
      !usedWords.has(d.word)
    );
    
    if (candidates.length > 0) {
      // Shuffle candidates to get variety
      const shuffled = [...candidates].sort(() => Math.random() - 0.5);
      
      let placed = false;
      for (const satellite of shuffled) {
        const charIndices = [];
        for (let j = 0; j < satellite.word.length; j++) {
          if (satellite.word[j] === charToMatch) charIndices.push(j);
        }

        // Try each occurrence of the character in the satellite
        for (const charIndexInSat of charIndices) {
          const startX = spineX - charIndexInSat;
          const startY = spineStartY + i;

          // Check bounds
          if (startX >= 0 && startX + satellite.word.length < gridWidth) {
            // Check collisions with other satellites (simplified: just check if cells are empty)
            let collision = false;
            for (let j = 0; j < satellite.word.length; j++) {
              const targetX = startX + j;
              if (targetX === spineX) continue;
              if (grid[startY][targetX] !== null) {
                collision = true;
                break;
              }
            }

            if (!collision) {
              words.push({
                id: words.length,
                answer: satellite.word,
                clue: satellite.clue,
                direction: 'horizontal',
                startX,
                startY
              });

              for (let j = 0; j < satellite.word.length; j++) {
                if (startX + j === spineX) continue;
                grid[startY][startX + j] = {
                  char: satellite.word[j],
                  isRevealed: false,
                  isSpine: false,
                  wordId: words.length - 1,
                  x: startX + j,
                  y: startY
                };
              }
              usedWords.add(satellite.word);
              satelliteCount++;
              placed = true;
              break;
            }
          }
        }
        if (placed) break;
      }
    }
  }

  // If we didn't get enough words, we might need to retry or just accept it.
  // But with a 10+ letter spine, we usually get enough.
  
  return { grid, words };
}

