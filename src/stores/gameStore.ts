import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PuzzleData } from '../workers/puzzle.worker';

interface LevelStats {
  stars: number;
  bestTime: number;
  completed: boolean;
}

interface Mission {
  id: number;
  name: string;
  theme: string;
  levels: Record<number, LevelStats>;
}

interface GameState {
  // Stats
  coins: number;
  lives: number;
  energy: number;
  maxEnergy: number;
  lastEnergyUpdate: number;
  currentWorld: number;
  currentMission: number;
  currentLevel: number; // 1-10 within a mission
  unlockedMissions: number;
  missions: Record<number, Mission>;
  
  // Scoring State
  levelStartTime: number;
  levelErrors: number;
  lastStarsEarned: number;
  
  // Puzzle State
  view: 'splash' | 'home' | 'map' | 'puzzle' | 'shop' | 'ranking' | 'settings';
  mascotState: 'idle' | 'hint' | 'celebrate';
  showVictoryModal: boolean;
  showGroupModal: boolean;
  puzzle: PuzzleData | null;
  userGrid: string[][]; // User inputs
  revealedCells: boolean[][];
  focusedCell: { x: number, y: number } | null;

  // Profile & Settings
  profile: { name: string; avatar: string } | null;
  settings: { soundEnabled: boolean };
  
  // Actions
  setView: (view: GameState['view']) => void;
  setMascotState: (state: 'idle' | 'hint' | 'celebrate') => void;
  setShowVictoryModal: (show: boolean) => void;
  setShowGroupModal: (show: boolean) => void;
  addCoins: (amount: number) => void;
  useEnergy: () => boolean;
  regenerateEnergy: () => void;
  setPuzzle: (puzzle: PuzzleData) => void;
  updateCell: (x: number, y: number, char: string) => void;
  revealCell: (x: number, y: number) => void;
  setFocus: (x: number | null, y: number | null) => void;
  checkWord: (wordId: number) => boolean;
  useHint: () => boolean;
  completeLevel: () => void;
  startLevel: (missionId: number, levelId: number) => void;
  incrementErrors: () => void;
  
  // New Actions
  nextWord: () => void;
  prevWord: () => void;
  setProfile: (name: string, avatar: string) => void;
  toggleSound: () => void;
  clearHistory: () => void;
  rechargeCoins: () => void;
  rechargeEnergy: () => void;
  rechargeLives: () => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      coins: 100,
      lives: 10,
      energy: 10,
      maxEnergy: 10,
      lastEnergyUpdate: Date.now(),
      currentWorld: 1,
      currentMission: 1,
      currentLevel: 1,
      unlockedMissions: 1,
      missions: {
        1: { id: 1, name: 'Universo', theme: 'Universo', levels: {} },
        2: { id: 2, name: 'Natureza', theme: 'Natureza', levels: {} },
        3: { id: 3, name: 'Tecnologia', theme: 'Tecnologia', levels: {} },
        4: { id: 4, name: 'História', theme: 'História', levels: {} },
        5: { id: 5, name: 'Culinária', theme: 'Culinária', levels: {} }
      },
      
      levelStartTime: 0,
      levelErrors: 0,
      lastStarsEarned: 0,

      view: 'splash',
      mascotState: 'idle',
      showVictoryModal: false,
      showGroupModal: false,
      puzzle: null,
      userGrid: [],
      revealedCells: [],
      focusedCell: null,

      profile: null,
      settings: { soundEnabled: true },

      setView: (view) => {
        if (view === 'puzzle' && get().energy <= 0) return;
        set({ view });
      },

      setProfile: (name, avatar) => set({ profile: { name, avatar } }),
      toggleSound: () => set((state) => ({ settings: { ...state.settings, soundEnabled: !state.settings.soundEnabled } })),
      rechargeCoins: () => set({ coins: 1000 }),
      rechargeEnergy: () => set({ energy: 10 }),
      rechargeLives: () => set({ lives: 10 }),
      clearHistory: () => set({
        coins: 100,
        lives: 10,
        energy: 10,
        unlockedMissions: 1,
        currentMission: 1,
        currentLevel: 1,
        missions: {
          1: { id: 1, name: 'Universo', theme: 'Universo', levels: {} },
          2: { id: 2, name: 'Natureza', theme: 'Natureza', levels: {} },
          3: { id: 3, name: 'Tecnologia', theme: 'Tecnologia', levels: {} },
          4: { id: 4, name: 'História', theme: 'História', levels: {} },
          5: { id: 5, name: 'Culinária', theme: 'Culinária', levels: {} }
        }
      }),

      setMascotState: (state) => {
        set({ mascotState: state });
        if (state !== 'idle') {
          setTimeout(() => set({ mascotState: 'idle' }), 3000);
        }
      },

      setShowVictoryModal: (show) => set({ showVictoryModal: show }),
      setShowGroupModal: (show) => set({ showGroupModal: show }),

      addCoins: (amount) => set((state) => ({ coins: state.coins + amount })),
      
      useEnergy: () => {
        const { energy } = get();
        if (energy > 0) {
          set({ energy: energy - 1, lastEnergyUpdate: Date.now() });
          return true;
        }
        return false;
      },

      regenerateEnergy: () => {
        const { energy, maxEnergy, lastEnergyUpdate } = get();
        if (energy >= maxEnergy) return;

        const now = Date.now();
        const elapsed = now - lastEnergyUpdate;
        const regenRate = 2 * 60 * 1000; // 5 minutes

        if (elapsed >= regenRate) {
          const pointsToAdd = Math.floor(elapsed / regenRate);
          const newEnergy = Math.min(maxEnergy, energy + pointsToAdd);
          const newLastUpdate = lastEnergyUpdate + (pointsToAdd * regenRate);
          set({ energy: newEnergy, lastEnergyUpdate: newLastUpdate });
        }
      },

      setPuzzle: (puzzle) => {
        const height = puzzle.grid.length;
        const width = puzzle.grid[0].length;
        set({
          puzzle,
          userGrid: Array.from({ length: height }, () => Array(width).fill('')),
          revealedCells: Array.from({ length: height }, () => Array(width).fill(false)),
          focusedCell: { x: Math.floor(width / 2), y: 1 },
          levelStartTime: Date.now(),
          levelErrors: 0
        });
      },

      updateCell: (x, y, char) => set((state) => {
        if (state.revealedCells[y][x]) return state;
        const newUserGrid = [...state.userGrid];
        newUserGrid[y] = [...newUserGrid[y]];
        newUserGrid[y][x] = char.toUpperCase();
        return { userGrid: newUserGrid };
      }),

      revealCell: (x, y) => set((state) => {
        const newRevealed = [...state.revealedCells];
        newRevealed[y] = [...newRevealed[y]];
        newRevealed[y][x] = true;
        return { revealedCells: newRevealed };
      }),

      setFocus: (x, y) => set({ 
        focusedCell: x !== null && y !== null ? { x, y } : null 
      }),

      incrementErrors: () => set((state) => ({ levelErrors: state.levelErrors + 1 })),

      nextWord: () => {
        const { puzzle, focusedCell, setFocus } = get();
        if (!puzzle || !focusedCell) return;
        const currentCell = puzzle.grid[focusedCell.y][focusedCell.x];
        if (!currentCell) return;
        
        const currentIndex = puzzle.words.findIndex(w => w.id === currentCell.wordId);
        const nextIndex = (currentIndex + 1) % puzzle.words.length;
        const nextWord = puzzle.words[nextIndex];
        setFocus(nextWord.startX, nextWord.startY);
      },

      prevWord: () => {
        const { puzzle, focusedCell, setFocus } = get();
        if (!puzzle || !focusedCell) return;
        const currentCell = puzzle.grid[focusedCell.y][focusedCell.x];
        if (!currentCell) return;
        
        const currentIndex = puzzle.words.findIndex(w => w.id === currentCell.wordId);
        const prevIndex = (currentIndex - 1 + puzzle.words.length) % puzzle.words.length;
        const prevWord = puzzle.words[prevIndex];
        setFocus(prevWord.startX, prevWord.startY);
      },

      checkWord: (wordId) => {
        const { puzzle, userGrid, revealedCells, incrementErrors } = get();
        if (!puzzle) return false;
        
        const word = puzzle.words.find(w => w.id === wordId);
        if (!word) return false;

        let isCorrect = true;
        let hasInput = false;
        for (let i = 0; i < word.answer.length; i++) {
          const x = word.direction === 'horizontal' ? word.startX + i : word.startX;
          const y = word.direction === 'horizontal' ? word.startY : word.startY + i;
          
          if (userGrid[y][x] !== '') hasInput = true;
          if (userGrid[y][x] !== word.answer[i] && !revealedCells[y][x]) {
            isCorrect = false;
          }
        }

        if (isCorrect) {
          for (let i = 0; i < word.answer.length; i++) {
            const x = word.direction === 'horizontal' ? word.startX + i : word.startX;
            const y = word.direction === 'horizontal' ? word.startY : word.startY + i;
            get().revealCell(x, y);
          }
          get().setMascotState('celebrate');

          const allRevealed = get().revealedCells.flat().filter((_, i) => get().puzzle?.grid.flat()[i] !== null).every(v => v);
          if (allRevealed) {
            get().completeLevel();
          }
          return true;
        } else if (hasInput) {
          incrementErrors();
        }
        return false;
      },

      useHint: () => {
        const { coins, puzzle, focusedCell, revealedCells, revealCell, setMascotState } = get();
        const hintCost = 25;
        if (coins < hintCost || !puzzle || !focusedCell) return false;

        const cell = puzzle.grid[focusedCell.y][focusedCell.x];
        if (!cell) return false;
        const word = puzzle.words.find(w => w.id === cell.wordId);
        if (!word) return false;

        const unrevealed = [];
        for (let i = 0; i < word.answer.length; i++) {
          const x = word.direction === 'horizontal' ? word.startX + i : word.startX;
          const y = word.direction === 'horizontal' ? word.startY : word.startY + i;
          if (!revealedCells[y][x]) {
            unrevealed.push({ x, y });
          }
        }

        if (unrevealed.length === 0) return false;

        const randomCell = unrevealed[Math.floor(Math.random() * unrevealed.length)];
        set({ coins: coins - hintCost });
        revealCell(randomCell.x, randomCell.y);
        setMascotState('hint');
        return true;
      },

      completeLevel: () => {
        const { currentMission, currentLevel, levelStartTime, levelErrors, missions, unlockedMissions } = get();
        const timeTaken = (Date.now() - levelStartTime) / 1000;
        
        // Star Logic
        let stars = 1;
        if (timeTaken < 120 && levelErrors === 0) stars = 3;
        else if (timeTaken < 240 && levelErrors < 3) stars = 2;

        const newMissions = { ...missions };
        if (!newMissions[currentMission]) {
          newMissions[currentMission] = { id: currentMission, name: 'Nova Missão', theme: 'Descoberta', levels: {} };
        }
        
        const currentLevelStats = newMissions[currentMission].levels[currentLevel] || { stars: 0, bestTime: Infinity, completed: false };
        newMissions[currentMission].levels[currentLevel] = {
          stars: Math.max(currentLevelStats.stars, stars),
          bestTime: Math.min(currentLevelStats.bestTime, timeTaken),
          completed: true
        };

        let nextLevel = currentLevel + 1;
        let nextMission = currentMission;
        let newUnlockedMissions = unlockedMissions;

        if (nextLevel > 10) {
          nextLevel = 1;
          nextMission = currentMission + 1;
          newUnlockedMissions = Math.max(unlockedMissions, nextMission);
          if (!newMissions[nextMission]) {
            newMissions[nextMission] = { id: nextMission, name: `Missão ${nextMission}`, theme: 'Exploração', levels: {} };
          }
        }

        set({ 
          missions: newMissions,
          unlockedMissions: newUnlockedMissions,
          lastStarsEarned: stars,
          showVictoryModal: true,
          mascotState: 'celebrate'
        });
      },

      startLevel: (missionId, levelId) => {
        const { energy, useEnergy } = get();
        if (energy > 0) {
          useEnergy();
          set({ 
            currentMission: missionId, 
            currentLevel: levelId, 
            view: 'puzzle', 
            showGroupModal: false 
          });
        }
      }
    }),
    {
      name: 'word-galaxy-storage',
      partialize: (state) => ({
        coins: state.coins,
        lives: state.lives,
        energy: state.energy,
        lastEnergyUpdate: state.lastEnergyUpdate,
        currentWorld: state.currentWorld,
        currentMission: state.currentMission,
        currentLevel: state.currentLevel,
        unlockedMissions: state.unlockedMissions,
        missions: state.missions,
        profile: state.profile,
        settings: state.settings,
      }),
    }
  )
);
