import { motion, AnimatePresence } from 'motion/react';
import { useGameStore } from '../stores/gameStore';
import { Star, Lock, ChevronLeft, ChevronRight, Rocket } from 'lucide-react';
import { audioController } from '../services/audioController';
import { useState } from 'react';
import { clsx } from 'clsx';

export const WorldMap = () => {
  const { currentMission, unlockedMissions, missions, startLevel, setShowGroupModal } = useGameStore();
  const [activeMissionIndex, setActiveMissionIndex] = useState(currentMission - 1);
  const [activeLevelIndex, setActiveLevelIndex] = useState(0);

  const missionIds = Object.keys(missions).map(Number).sort((a, b) => a - b);
  const mission = missions[missionIds[activeMissionIndex]] || missions[1];
  const levels = Array.from({ length: 10 }, (_, i) => i + 1);

  const handleNextMission = () => {
    if (activeMissionIndex < missionIds.length - 1) {
      audioController.play('pop');
      setActiveMissionIndex(activeMissionIndex + 1);
      setActiveLevelIndex(0);
    }
  };

  const handlePrevMission = () => {
    if (activeMissionIndex > 0) {
      audioController.play('pop');
      setActiveMissionIndex(activeMissionIndex - 1);
      setActiveLevelIndex(0);
    }
  };

  return (
    <div className="w-full max-w-md flex flex-col items-center py-4 h-full relative overflow-hidden">
      {/* Galaxy Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full animate-pulse" />
        <div className="absolute top-3/4 right-1/4 w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse delay-700" />
        <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-purple-400 rounded-full animate-pulse delay-1000" />
      </div>

      {/* Mission Selector (Planets) */}
      <div className="w-full flex items-center justify-between px-6 mb-8 z-20">
        <button 
          onClick={handlePrevMission}
          disabled={activeMissionIndex === 0}
          className={`w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white transition-opacity ${activeMissionIndex === 0 ? 'opacity-0' : 'opacity-100'}`}
        >
          <ChevronLeft size={20} />
        </button>

        <div className="flex flex-col items-center">
          <motion.div
            key={mission.id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 shadow-[0_0_30px_rgba(64,213,255,0.3)] flex items-center justify-center border-4 border-white/20 relative mb-2"
          >
            <Rocket className="text-white" size={32} />
            {mission.id > unlockedMissions && (
              <div className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center">
                <Lock size={24} className="text-white/60" />
              </div>
            )}
          </motion.div>
          <h2 className="text-xl font-black text-white italic tracking-tighter">{mission.name.toUpperCase()}</h2>
          <p className="text-cyan-400 text-[8px] font-black uppercase tracking-widest">{mission.theme}</p>
        </div>

        <button 
          onClick={handleNextMission}
          disabled={activeMissionIndex === missionIds.length - 1}
          className={`w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white transition-opacity ${activeMissionIndex === missionIds.length - 1 ? 'opacity-0' : 'opacity-100'}`}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Levels Grid (The "Path") */}
      <div className="flex-1 w-full px-6 overflow-y-auto custom-scrollbar pb-20">
        <div className="grid grid-cols-2 gap-4">
          {levels.map((level) => {
            const isMissionLocked = mission.id > unlockedMissions;
            const isLevelLocked = isMissionLocked || (mission.id === unlockedMissions && level > (Object.keys(mission.levels).length + 1));
            const stats = mission.levels[level];
            const isCompleted = stats?.completed;

            return (
              <motion.button
                key={level}
                whileTap={!isLevelLocked ? { scale: 0.95 } : {}}
                onClick={() => {
                  if (!isLevelLocked) {
                    audioController.play('pop');
                    startLevel(mission.id, level);
                  }
                }}
                className={clsx(
                  'aspect-square rounded-3xl flex flex-col items-center justify-center p-4 border-b-4 transition-all relative overflow-hidden',
                  isLevelLocked 
                    ? 'bg-purple-900/40 border-purple-950 text-white/20 grayscale' 
                    : isCompleted
                      ? 'bg-emerald-500 border-emerald-700 text-white'
                      : 'bg-white border-gray-300 text-purple-900 shadow-lg'
                )}
              >
                <div className="text-2xl font-black italic mb-1">
                  {level.toString().padStart(2, '0')}
                </div>

                {!isLevelLocked && (
                  <div className="flex gap-0.5">
                    {[1, 2, 3].map((i) => (
                      <Star 
                        key={i} 
                        size={10} 
                        className={clsx(
                          i <= (stats?.stars || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-black/10'
                        )} 
                      />
                    ))}
                  </div>
                )}

                {isLevelLocked && <Lock size={20} />}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

