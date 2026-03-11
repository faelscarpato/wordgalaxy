import { motion, AnimatePresence } from 'motion/react';
import { useGameStore } from '../../stores/gameStore';
import { audioController } from '../../services/audioController';
import { X, Lock, Star, Trophy, Play } from 'lucide-react';
import { clsx } from 'clsx';
import { InflatableButton } from '../ui/InflatableButton';

export const GroupModal = () => {
  const { 
    showGroupModal, setShowGroupModal, currentMission, missions, 
    unlockedMissions, startLevel 
  } = useGameStore();

  if (!showGroupModal) return null;

  const mission = missions[currentMission] || { id: currentMission, name: '...', theme: '...', levels: {} };
  const levels = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-xl"
          onClick={() => setShowGroupModal(false)}
        />

        {/* Modal Content */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-md bg-white/10 backdrop-blur-2xl rounded-[2.5rem] border-2 border-white/20 p-6 flex flex-col shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-black text-white italic tracking-tight">MISSÕES</h2>
              <p className="text-cyan-400 text-[10px] font-black uppercase tracking-widest">Selecione uma Subfase</p>
            </div>
            <button 
              onClick={() => {
                audioController.play('pop');
                setShowGroupModal(false);
              }}
              className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Mission Info Card */}
          <div className="bg-purple-600/30 rounded-3xl p-4 border-2 border-white/10 mb-6 flex items-center gap-4">
            <div className="w-16 h-16 bg-cyan-400 rounded-2xl flex items-center justify-center text-purple-900 shadow-lg">
              <Trophy size={32} />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-black text-white italic">{mission.name.toUpperCase()}</h3>
              <p className="text-white/60 text-[10px] font-bold uppercase tracking-wider">{mission.theme}</p>
            </div>
          </div>

          {/* Levels Grid */}
          <div className="grid grid-cols-5 gap-3 overflow-y-auto max-h-[40vh] pr-2 custom-scrollbar">
            {levels.map((level) => {
              const isLocked = currentMission > unlockedMissions || (currentMission === unlockedMissions && level > (Object.keys(mission.levels).length + 1));
              const stats = mission.levels[level];
              const isCompleted = stats?.completed;

              return (
                <motion.button
                  key={level}
                  whileTap={!isLocked ? { scale: 0.9 } : {}}
                  onClick={() => {
                    if (!isLocked) {
                      audioController.play('pop');
                      startLevel(currentMission, level);
                    }
                  }}
                  className={clsx(
                    'aspect-square rounded-2xl flex flex-col items-center justify-center relative border-b-4 transition-all',
                    isLocked 
                      ? 'bg-purple-900/40 border-purple-950 text-white/20 grayscale' 
                      : isCompleted
                        ? 'bg-emerald-500 border-emerald-700 text-white'
                        : 'bg-white border-gray-300 text-purple-900'
                  )}
                >
                  {isLocked ? (
                    <Lock size={16} />
                  ) : (
                    <>
                      <span className="text-lg font-black italic">{level}</span>
                      <div className="flex gap-0.5 mt-1">
                        {[1, 2, 3].map((i) => (
                          <Star 
                            key={i} 
                            size={8} 
                            className={clsx(
                              i <= (stats?.stars || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-black/10'
                            )} 
                          />
                        ))}
                      </div>
                    </>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Footer Info */}
          <div className="mt-6 pt-6 border-t border-white/10">
            <InflatableButton
              variant="primary"
              className="w-full py-4 text-lg"
              onClick={() => setShowGroupModal(false)}
            >
              VOLTAR AO MAPA
            </InflatableButton>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
