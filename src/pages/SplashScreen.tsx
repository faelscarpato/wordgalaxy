import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useGameStore } from '../stores/gameStore';

export const SplashScreen = () => {
  const [progress, setProgress] = useState(0);
  const { setView } = useGameStore();

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setView('home'), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
    return () => clearInterval(timer);
  }, [setView]);

  return (
    <div className="fixed inset-0 bg-[#261765] flex flex-col items-center justify-center z-[100] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-gradient-radial from-cyan-400/10 to-transparent opacity-50" />
      
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="flex flex-col items-center z-10"
      >
        {/* Logo Branding */}
        <div className="relative mb-12 text-center">
          <motion.div
            animate={{ 
              y: [0, -10, 0],
              scale: [1, 1.02, 1]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="text-6xl sm:text-7xl font-black tracking-tighter italic text-white drop-shadow-[0_10px_0_rgba(0,0,0,0.3)]"
          >
            WORD GALAXY
          </motion.div>
          <div className="absolute -top-6 -right-6 bg-cyan-400 text-purple-900 text-[10px] font-black px-3 py-1 rounded-full rotate-12 shadow-xl border-2 border-white/20">
            v1.1.0
          </div>
        </div>

        {/* Loading Bar */}
        <div className="w-64 h-4 bg-purple-900/40 rounded-full border-2 border-white/10 p-1 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full shadow-[0_0_15px_rgba(64,213,255,0.5)]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
        
        <motion.p
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-4 text-cyan-400 font-black text-xs uppercase tracking-[0.3em]"
        >
          Sincronizando Galáxia...
        </motion.p>
      </motion.div>

      <div className="absolute bottom-8 text-white/20 text-[10px] font-medium uppercase tracking-widest">
        Powered by Fanatee Spirit
      </div>
    </div>
  );
};
