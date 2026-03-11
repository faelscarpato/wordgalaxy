import { motion, AnimatePresence } from 'motion/react';
import { useGameStore } from '../../stores/gameStore';
import { InflatableButton } from '../ui/InflatableButton';
import { audioController } from '../../services/audioController';
import { Star, Trophy, ArrowRight, Coins, Home } from 'lucide-react';
import { useEffect, useState } from 'react';
import { clsx } from 'clsx';
import { Mascot } from '../game/Mascot';

export const VictoryModal = () => {
  const { 
    showVictoryModal, 
    setShowVictoryModal, 
    currentLevel, 
    currentMission,
    setView, 
    addCoins, 
    lastStarsEarned,
    startLevel,
    setMascotState
  } = useGameStore();
  const [showStars, setShowStars] = useState(false);

  useEffect(() => {
    if (showVictoryModal) {
      const timer = setTimeout(() => setShowStars(true), 500);
      audioController.play('triumph');
      setMascotState('celebrate');
      return () => clearTimeout(timer);
    } else {
      setShowStars(false);
    }
  }, [showVictoryModal, setMascotState]);

  if (!showVictoryModal) return null;

  const handleNextLevel = () => {
    audioController.play('pop');
    addCoins(50);
    setShowVictoryModal(false);
    
    const nextLevel = currentLevel + 1;
    if (nextLevel <= 10) {
      startLevel(currentMission, nextLevel);
    } else {
      const nextMission = currentMission + 1;
      startLevel(nextMission, 1);
    }
  };

  const handleHome = () => {
    audioController.play('pop');
    setShowVictoryModal(false);
    setView('home');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-purple-950/90 backdrop-blur-xl"
        />

        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 100 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 100 }}
          className="relative w-full max-w-sm bg-surface-primary rounded-[3rem] border-4 border-white/10 p-8 flex flex-col items-center shadow-2xl overflow-hidden"
        >
          {/* Mascot Section */}
          <div className="mb-4 scale-110 relative z-10">
            <Mascot />
          </div>

          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-center mb-6 relative z-10"
          >
            <h2 className="text-4xl font-black text-white italic tracking-tighter">VITÓRIA!</h2>
            <p className="text-cyan-400 text-xs font-black uppercase tracking-widest">Missão {currentMission} • Nível {currentLevel}</p>
          </motion.div>

          {/* Heavy Stars Animation */}
          <div className="flex gap-4 mb-8 relative z-10">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, y: -100, rotate: -45 }}
                animate={showStars && i <= lastStarsEarned ? { 
                  scale: 1, 
                  y: 0, 
                  rotate: 0 
                } : { scale: 0 }}
                transition={{ 
                  type: 'spring', 
                  stiffness: 200, 
                  damping: 12, 
                  delay: 0.5 + i * 0.2,
                  mass: 2 
                }}
              >
                <Star 
                  size={40} 
                  className={clsx(
                    'drop-shadow-lg',
                    i <= lastStarsEarned ? 'fill-yellow-400 text-yellow-400' : 'text-white/10'
                  )} 
                />
              </motion.div>
            ))}
          </div>

          <div className="w-full bg-black/20 rounded-3xl p-4 mb-6 flex justify-around items-center border-2 border-white/5 relative z-10">
            <div className="text-center">
              <p className="text-[10px] font-black text-white/40 uppercase mb-1">Moedas</p>
              <div className="flex items-center gap-2 text-xl font-black text-yellow-400">
                <Coins size={20} />
                <span>+50</span>
              </div>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="text-center">
              <p className="text-[10px] font-black text-white/40 uppercase mb-1">XP Ganho</p>
              <div className="flex items-center gap-2 text-xl font-black text-cyan-400">
                <Star size={20} />
                <span>+120</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 w-full relative z-10">
            <InflatableButton
              variant="success"
              className="w-full py-4 text-lg flex items-center justify-center gap-2"
              onClick={handleNextLevel}
            >
              PRÓXIMA FASE
              <ArrowRight size={24} />
            </InflatableButton>

            <InflatableButton
              variant="primary"
              className="w-full py-4 text-lg flex items-center justify-center gap-2"
              onClick={handleHome}
            >
              <Home size={24} />
              TELA INICIAL
            </InflatableButton>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
