import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { useGameStore } from '../../stores/gameStore';
import { InflatableButton } from '../ui/InflatableButton';
import { audioController } from '../../services/audioController';
import { Gift, Sparkles } from 'lucide-react';
import { clsx } from 'clsx';

interface ChestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ChestModal = ({ isOpen, onClose }: ChestModalProps) => {
  const [isOpening, setIsOpening] = useState(false);
  const [reward, setReward] = useState<number | null>(null);
  const { addCoins } = useGameStore();

  const handleOpen = () => {
    if (isOpening || reward) return;
    setIsOpening(true);
    audioController.play('pop');
    
    setTimeout(() => {
      const amount = Math.floor(Math.random() * 100) + 50;
      setReward(amount);
      addCoins(amount);
      setIsOpening(false);
      audioController.play('triumph');
    }, 1500);
  };

  const handleClose = () => {
    setReward(null);
    setIsOpening(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-purple-950/90 backdrop-blur-md"
            onClick={handleClose}
          />

          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            className="relative w-full max-w-sm bg-surface-primary rounded-[3rem] border-4 border-white/10 p-8 flex flex-col items-center shadow-2xl overflow-hidden"
          >
            {/* Cinematic Halo */}
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.4, 0.2]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-20 w-64 h-64 bg-cyan-400/20 blur-[80px] rounded-full" 
            />

            <h2 className="text-3xl font-black text-white italic mb-8 drop-shadow-lg">BAÚ MÁGICO</h2>

            <div className="relative w-48 h-48 flex items-center justify-center mb-8">
              {/* Orbital Particles Ritual */}
              <AnimatePresence>
                {isOpening && (
                  <div className="absolute inset-0">
                    {[...Array(12)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{
                          opacity: [0, 1, 0],
                          scale: [0, 1.5, 0],
                          rotate: 360,
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "linear",
                          delay: i * 0.125
                        }}
                        className="absolute w-3 h-3 bg-cyan-400 rounded-full blur-[2px]"
                        style={{
                          top: '50%',
                          left: '50%',
                          transformOrigin: `${70 + Math.sin(i) * 20}px center`,
                        }}
                      />
                    ))}
                    
                    {/* Intensifying Glow */}
                    <motion.div 
                      animate={{ 
                        scale: [1, 2, 1],
                        opacity: [0.3, 0.8, 0.3]
                      }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                      className="absolute inset-0 bg-cyan-400/40 blur-[40px] rounded-full"
                    />
                  </div>
                )}
              </AnimatePresence>

              <motion.div
                animate={isOpening ? {
                  rotate: [0, -10, 10, -10, 10, 0],
                  scale: [1, 1.2, 1],
                  y: [0, -10, 0]
                } : reward ? {
                  scale: [1, 1.3, 1],
                } : {}}
                transition={{ 
                  duration: isOpening ? 0.2 : 0.5, 
                  repeat: isOpening ? Infinity : 0 
                }}
                className="relative z-10"
              >
                <div className={clsx(
                  "p-6 rounded-full border-b-8 shadow-2xl transition-all duration-500",
                  isOpening ? "bg-cyan-400 border-cyan-600" : "bg-yellow-400 border-yellow-600"
                )}>
                  <Gift size={64} className={isOpening ? "text-white" : "text-purple-900"} />
                </div>
                {reward && <Sparkles className="absolute -top-4 -right-4 text-cyan-300 animate-bounce" size={32} />}
              </motion.div>

              {reward && (
                <motion.div
                  initial={{ scale: 0, y: 20 }}
                  animate={{ scale: 1, y: -80 }}
                  className="absolute bg-yellow-400 text-purple-900 font-black px-4 py-2 rounded-full shadow-xl flex items-center gap-2 z-20"
                >
                  <span className="text-xl">💰</span>
                  <span className="text-2xl">+{reward}</span>
                </motion.div>
              )}
            </div>

            <div className="w-full flex flex-col gap-3">
              {!reward ? (
                <InflatableButton
                  variant="primary"
                  className="w-full py-4 text-xl"
                  onClick={handleOpen}
                  disabled={isOpening}
                >
                  {isOpening ? 'ABRINDO...' : 'ABRIR AGORA'}
                </InflatableButton>
              ) : (
                <InflatableButton
                  variant="success"
                  className="w-full py-4 text-xl"
                  onClick={handleClose}
                >
                  COLETAR
                </InflatableButton>
              )}
            </div>
            
            <p className="mt-4 text-white/40 text-[10px] font-black uppercase tracking-widest">
              Recompensa Diária Disponível
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
