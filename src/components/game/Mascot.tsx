import { motion, AnimatePresence } from 'motion/react';
import { useGameStore } from '../../stores/gameStore';

export const Mascot = () => {
  const { mascotState } = useGameStore();

  return (
    <div className="relative w-24 h-24 flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={mascotState}
          initial={{ y: 20, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -20, opacity: 0, scale: 0.8 }}
          transition={{ type: 'spring', damping: 12, stiffness: 200 }}
          className="relative w-full h-full"
        >
          {/* Mascot Body - A cute space robot */}
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-xl">
            {/* Floating Animation */}
            <motion.g
              animate={mascotState === 'idle' ? {
                y: [0, -10, 0],
              } : mascotState === 'celebrate' ? {
                y: [0, -30, 0],
                rotate: [0, 10, -10, 10, 0],
                scale: [1, 1.2, 1],
              } : {
                rotate: [0, -5, 5, -5, 0],
              }}
              transition={{
                duration: mascotState === 'idle' ? 3 : 0.5,
                repeat: mascotState === 'idle' ? Infinity : 0,
                ease: "easeInOut"
              }}
            >
              {/* Body */}
              <rect x="25" y="35" width="50" height="45" rx="15" fill="#5C2FD4" stroke="#FFFFFF" strokeWidth="3" />
              
              {/* Screen/Face */}
              <rect x="32" y="42" width="36" height="25" rx="8" fill="#1A054D" />

              {/* Eyes */}
              <AnimatePresence mode="wait">
                {mascotState === 'idle' && (
                  <motion.g key="idle-eyes">
                    <circle cx="42" cy="54" r="3" fill="#40D5FF" />
                    <circle cx="58" cy="54" r="3" fill="#40D5FF" />
                  </motion.g>
                )}
                {mascotState === 'hint' && (
                  <motion.g key="hint-eyes">
                    <path d="M38 54 Q42 50 46 54" fill="none" stroke="#40D5FF" strokeWidth="2" />
                    <path d="M54 54 Q58 50 62 54" fill="none" stroke="#40D5FF" strokeWidth="2" />
                  </motion.g>
                )}
                {mascotState === 'celebrate' && (
                  <motion.g key="celebrate-eyes">
                    <path d="M38 56 L42 52 L46 56" fill="none" stroke="#40D5FF" strokeWidth="3" />
                    <path d="M54 56 L58 52 L62 56" fill="none" stroke="#40D5FF" strokeWidth="3" />
                  </motion.g>
                )}
              </AnimatePresence>

              {/* Antenna */}
              <line x1="50" y1="35" x2="50" y2="20" stroke="#FFFFFF" strokeWidth="3" />
              <motion.circle 
                cx="50" 
                cy="18" 
                r="4" 
                fill={mascotState === 'hint' ? '#FFC928' : '#40D5FF'} 
                animate={mascotState === 'hint' ? { scale: [1, 1.5, 1] } : {}}
                transition={{ repeat: Infinity, duration: 1 }}
              />

              {/* Arms */}
              <motion.path 
                d="M25 55 Q15 55 15 65" 
                fill="none" 
                stroke="#FFFFFF" 
                strokeWidth="3" 
                animate={mascotState === 'celebrate' ? { rotate: [0, -40, 0] } : {}}
              />
              <motion.path 
                d="M75 55 Q85 55 85 65" 
                fill="none" 
                stroke="#FFFFFF" 
                strokeWidth="3" 
                animate={mascotState === 'celebrate' ? { rotate: [0, 40, 0] } : {}}
              />
            </motion.g>
          </svg>

          {/* Speech Bubble / Hint Icon */}
          <AnimatePresence>
            {mascotState === 'hint' && (
              <motion.div
                initial={{ scale: 0, x: 20 }}
                animate={{ scale: 1, x: 40 }}
                exit={{ scale: 0, x: 20 }}
                className="absolute top-0 right-0 bg-yellow-400 p-2 rounded-full border-2 border-white shadow-lg"
              >
                <span className="text-xl">💡</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
