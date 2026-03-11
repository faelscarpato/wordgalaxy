import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { useGameStore } from '../../stores/gameStore';
import { User, Rocket, Check } from 'lucide-react';
import { audioController } from '../../services/audioController';

export const ProfileModal = () => {
  const { profile, setProfile } = useGameStore();
  const [name, setName] = useState('');
  const [isOpen, setIsOpen] = useState(!profile);

  const handleSave = () => {
    if (name.trim().length < 3) return;
    audioController.play('triumph');
    setProfile(name, 'default');
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[200] flex items-center justify-center p-6">
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            className="bg-[#4E2E9A] w-full max-w-sm rounded-[3rem] p-8 border-4 border-white/10 shadow-2xl relative overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-cyan-400/20 rounded-full blur-3xl" />
            
            <div className="relative z-10 flex flex-col items-center gap-6">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl border-4 border-cyan-400">
                <User size={48} className="text-[#4E2E9A]" />
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-black text-white italic tracking-tighter">BEM-VINDO, EXPLORADOR!</h3>
                <p className="text-cyan-400 text-xs font-black uppercase tracking-widest mt-1">Como devemos te chamar?</p>
              </div>

              <div className="w-full space-y-4">
                <input 
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome estelar..."
                  className="w-full bg-white/10 border-2 border-white/20 rounded-2xl px-6 py-4 text-white font-black placeholder:text-white/30 focus:outline-none focus:border-cyan-400 transition-colors"
                />
                
                <button
                  onClick={handleSave}
                  disabled={name.trim().length < 3}
                  className={`w-full py-4 rounded-2xl font-black text-lg shadow-[0_6px_0_rgba(0,0,0,0.3)] flex items-center justify-center gap-2 transition-all active:translate-y-1 active:shadow-none ${
                    name.trim().length >= 3 
                      ? 'bg-cyan-400 text-[#4E2E9A]' 
                      : 'bg-gray-600 text-gray-400 grayscale'
                  }`}
                >
                  <Rocket size={20} />
                  INICIAR JORNADA
                </button>
              </div>

              <p className="text-white/40 text-[10px] font-black uppercase tracking-widest text-center">
                Seu perfil será salvo localmente no seu dispositivo.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
