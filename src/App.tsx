/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { useGameStore } from './stores/gameStore';
import { PuzzleGrid } from './components/game/PuzzleGrid';
import { Keyboard } from './components/game/Keyboard';
import { Mascot } from './components/game/Mascot';
import { WorldMap } from './pages/WorldMap';
import { SplashScreen } from './pages/SplashScreen';
import { HomeScreen } from './pages/HomeScreen';
import { ShopScreen } from './pages/ShopScreen';
import { RankingScreen } from './pages/RankingScreen';
import { SettingsScreen } from './pages/SettingsScreen';
import { ChestModal } from './components/modals/ChestModal';
import { VictoryModal } from './components/modals/VictoryModal';
import { GroupModal } from './components/modals/GroupModal';
import { ProfileModal } from './components/modals/ProfileModal';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Trophy, Map as MapIcon, Gift, Lightbulb, Heart, Coins, Settings } from 'lucide-react';
import { audioController } from './services/audioController';

export default function App() {
  const { 
    setPuzzle, puzzle, view, setView, coins, energy, lives,
    focusedCell, regenerateEnergy, useHint,
    showVictoryModal, showGroupModal,
    missions, currentMission, nextWord, prevWord
  } = useGameStore();
  const [isChestOpen, setIsChestOpen] = useState(false);

  // Energy Regeneration Loop
  useEffect(() => {
    const interval = setInterval(() => {
      regenerateEnergy();
    }, 10000); // Check every 10 seconds
    return () => clearInterval(interval);
  }, [regenerateEnergy]);

  // Find current clue
  const currentClue = puzzle && focusedCell 
    ? puzzle.words.find(w => w.id === puzzle.grid[focusedCell.y]?.[focusedCell.x]?.wordId)?.clue 
    : 'Selecione uma célula';

  useEffect(() => {
    const worker = new Worker(new URL('./workers/puzzle.worker.ts', import.meta.url), {
      type: 'module'
    });

    worker.onmessage = (e) => {
      if (e.data.type === 'PUZZLE_READY') {
        setPuzzle(e.data.payload);
      }
    };

    const theme = missions[currentMission]?.theme || 'Universo';
    worker.postMessage({ type: 'GENERATE_PUZZLE', theme });

    return () => worker.terminate();
  }, [setPuzzle, missions, currentMission]);

  const handleHint = () => {
    if (useHint()) {
      audioController.play('hint');
    }
  };

  if (view === 'splash') return <SplashScreen />;

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-[#261765] to-[#4E2E9A] flex flex-col items-center justify-center p-4 overflow-hidden font-sans">
      {/* Background Clouds/Puffs */}
      <div className="absolute bottom-[-10%] left-0 right-0 h-[30%] opacity-40 pointer-events-none">
        <div className="absolute bottom-0 left-[10%] w-32 h-32 bg-[#9B63DB] rounded-full blur-2xl" />
        <div className="absolute bottom-[-20px] left-[30%] w-48 h-48 bg-[#9B63DB] rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-[20%] w-40 h-40 bg-[#9B63DB] rounded-full blur-2xl" />
        <div className="absolute bottom-[-10px] right-[-5%] w-32 h-32 bg-white/10 rounded-full blur-xl" />
      </div>

      <header className="w-full max-w-md flex justify-between items-center mb-4 z-10 px-2">
        <div className="flex flex-col">
          <h1 className="text-white font-black italic text-xl tracking-tighter drop-shadow-md leading-none">WORD GALAXY</h1>
          <div className="flex gap-2 mt-2">
            {/* Heart Pill */}
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="bg-[#DB2C39] px-2 py-1 rounded-full shadow-[0_4px_0_rgba(0,0,0,0.3),inset_0_2px_2px_rgba(255,255,255,0.3)] flex items-center gap-1"
            >
              <Heart className="w-3 h-3 text-white fill-white" />
              <span className="font-black text-white text-[10px]">{lives}</span>
            </motion.div>
            {/* Coin Pill */}
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              onClick={() => {
                audioController.play('pop');
                setView('shop');
              }}
              className="bg-[#FEE615] px-2 py-1 rounded-full shadow-[0_4px_0_rgba(0,0,0,0.3),inset_0_2px_2px_rgba(255,255,255,0.5)] flex items-center gap-1 cursor-pointer active:scale-95 transition-transform"
            >
              <Coins className="w-3 h-3 text-[#4F3390] fill-[#4F3390]" />
              <span className="font-black text-[#4F3390] text-[10px]">{coins}</span>
            </motion.div>
          </div>
        </div>
        
        <div className="flex gap-2">
          {/* Gear */}
          <motion.button 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            onClick={() => setView('settings')}
            className="w-10 h-10 bg-[#4E2E9A] rounded-full shadow-[0_5px_0_rgba(0,0,0,0.3),inset_0_2px_2px_rgba(255,255,255,0.2)] flex items-center justify-center text-white active:scale-95 transition-transform"
          >
            <Settings className="w-5 h-5" />
          </motion.button>
          {/* Menu */}
          <motion.button 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            onClick={() => {
              audioController.play('pop');
              setView(view === 'puzzle' ? 'map' : 'home');
            }}
            className="bg-[#9B63DB] px-4 py-2 rounded-full shadow-[0_5px_0_rgba(0,0,0,0.3),inset_0_2px_2px_rgba(255,255,255,0.2)] font-black text-white text-sm active:scale-95 transition-transform"
          >
            MENU
          </motion.button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-md flex flex-col items-center justify-center z-10 overflow-hidden py-1 px-1">
        <AnimatePresence mode="wait">
          {view === 'home' ? (
            <HomeScreen />
          ) : view === 'shop' ? (
            <ShopScreen />
          ) : view === 'ranking' ? (
            <RankingScreen />
          ) : view === 'settings' ? (
            <SettingsScreen />
          ) : view === 'map' ? (
            <motion.div
              key="map"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 100, opacity: 0 }}
              className="w-full h-full flex flex-col items-center justify-center"
            >
              <WorldMap />
            </motion.div>
          ) : !puzzle ? (
            <motion.div 
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center"
            >
              <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-lg font-bold uppercase tracking-widest text-cyan-400">Iniciando Missão...</p>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full h-full flex flex-col items-center justify-center gap-4"
            >
              <div className="flex-1 flex items-center justify-center w-full">
                <PuzzleGrid />
              </div>
              
              {/* Clue & Hint Row */}
              <div className="w-full max-w-[95%] flex items-center gap-2 px-1 mb-2">
                {/* Clue Panel */}
                <div className="flex-1 bg-[#9B63DB] rounded-xl py-3 px-4 shadow-[0_4px_0_rgba(0,0,0,0.3)] flex items-center justify-between gap-2">
                  <button 
                    onClick={() => { audioController.play('pop'); prevWord(); }}
                    className="text-white hover:scale-110 active:scale-90 transition-transform"
                  >
                    <ChevronLeft className="w-6 h-6 shrink-0" />
                  </button>
                  <div className="flex-1 text-center px-2">
                    <p className="text-white/60 text-[8px] uppercase font-black tracking-widest mb-1">Dica Atual</p>
                    <span className="text-white font-black tracking-widest text-xs sm:text-sm uppercase leading-tight block">
                      {currentClue}
                    </span>
                  </div>
                  <button 
                    onClick={() => { audioController.play('pop'); nextWord(); }}
                    className="text-white hover:scale-110 active:scale-90 transition-transform"
                  >
                    <ChevronRight className="w-6 h-6 shrink-0" />
                  </button>
                </div>

                {/* Hint Button */}
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={handleHint}
                  disabled={coins < 25}
                  className={`w-12 h-12 shrink-0 rounded-xl shadow-[0_4px_0_rgba(0,0,0,0.3)] flex items-center justify-center transition-all ${
                    coins >= 25 
                      ? 'bg-yellow-400 text-purple-900' 
                      : 'bg-gray-600 text-gray-400'
                  }`}
                >
                  <Lightbulb size={24} />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {view === 'puzzle' && (
        <motion.footer 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="w-full max-w-md bg-transparent p-4 z-10"
        >
          <Keyboard />
        </motion.footer>
      )}

      {(view === 'map' || view === 'shop' || view === 'ranking') && (
        <footer className="w-full max-w-md flex justify-around p-4 z-10">
          <div 
            onClick={() => setView('ranking')}
            className={`flex flex-col items-center gap-1 cursor-pointer transition-opacity ${view === 'ranking' ? 'text-cyan-400 opacity-100' : 'opacity-50'}`}
          >
            <Trophy size={24} />
            <span className="text-[10px] font-black uppercase">Ranking</span>
          </div>
          <div 
            onClick={() => setView('map')}
            className={`flex flex-col items-center gap-1 cursor-pointer transition-all ${view === 'map' ? 'text-cyan-400 opacity-100' : 'opacity-50'}`}
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(64,213,255,0.4)] ${view === 'map' ? 'bg-cyan-400 text-purple-900' : 'bg-white/10 text-white'}`}>
              <MapIcon size={24} />
            </div>
            <span className="text-[10px] font-black uppercase">Mapa</span>
          </div>
          <div 
            onClick={() => setView('shop')}
            className={`flex flex-col items-center gap-1 cursor-pointer transition-opacity ${view === 'shop' ? 'text-cyan-400 opacity-100' : 'opacity-50'}`}
          >
            <Gift size={24} />
            <span className="text-[10px] font-black uppercase">Loja</span>
          </div>
        </footer>
      )}

      <ChestModal isOpen={isChestOpen} onClose={() => setIsChestOpen(false)} />
      <VictoryModal />
      <GroupModal />
      <ProfileModal />
    </div>
  );
}



