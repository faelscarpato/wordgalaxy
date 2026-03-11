import { motion } from 'motion/react';
import { useGameStore } from '../stores/gameStore';
import { Volume2, VolumeX, Trash2, User, ChevronRight } from 'lucide-react';
import { audioController } from '../services/audioController';

export const SettingsScreen = () => {
  const { settings, toggleSound, clearHistory, profile, setView } = useGameStore();

  const handleToggleSound = () => {
    audioController.play('pop');
    toggleSound();
  };

  const handleClearHistory = () => {
    if (confirm('Tem certeza que deseja apagar todo o seu progresso? Esta ação não pode ser desfeita.')) {
      audioController.play('pop');
      clearHistory();
      setView('splash');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-full max-w-md flex flex-col items-center gap-6 p-6"
    >
      <h2 className="text-3xl font-black text-white italic tracking-tighter drop-shadow-lg">CONFIGURAÇÕES</h2>

      <div className="w-full flex flex-col gap-4">
        {/* Profile Section */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border-2 border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-500 rounded-2xl flex items-center justify-center shadow-lg text-white">
              <User size={24} />
            </div>
            <div>
              <p className="text-white font-black text-lg">{profile?.name || 'Explorador'}</p>
              <p className="text-white/60 text-xs">Editar Perfil</p>
            </div>
          </div>
          <ChevronRight className="text-white/40" />
        </div>

        {/* Sound Toggle */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border-2 border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-colors ${settings.soundEnabled ? 'bg-emerald-500' : 'bg-gray-600'}`}>
              {settings.soundEnabled ? <Volume2 className="text-white" /> : <VolumeX className="text-white" />}
            </div>
            <div>
              <p className="text-white font-black text-lg">Efeitos Sonoros</p>
              <p className="text-white/60 text-xs">{settings.soundEnabled ? 'Ativado' : 'Desativado'}</p>
            </div>
          </div>
          <button 
            onClick={handleToggleSound}
            className={`w-14 h-8 rounded-full relative transition-colors ${settings.soundEnabled ? 'bg-emerald-500' : 'bg-gray-700'}`}
          >
            <motion.div 
              animate={{ x: settings.soundEnabled ? 24 : 4 }}
              className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-md"
            />
          </button>
        </div>

        {/* Clear History */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border-2 border-white/10 flex items-center justify-between mt-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#DB2C39] rounded-2xl flex items-center justify-center shadow-lg">
              <Trash2 className="text-white" />
            </div>
            <div>
              <p className="text-white font-black text-lg">Resetar Jogo</p>
              <p className="text-white/60 text-xs text-[#DB2C39]">Apagar histórico</p>
            </div>
          </div>
          <button 
            onClick={handleClearHistory}
            className="bg-[#DB2C39] text-white font-black px-4 py-2 rounded-xl shadow-[0_4px_0_rgba(0,0,0,0.2)] active:scale-95 transition-transform"
          >
            APAGAR
          </button>
        </div>
      </div>

      <p className="text-white/20 text-[10px] font-black uppercase tracking-widest text-center mt-auto">
        Word Galaxy v1.0.26 • Fanatee Spirit
      </p>
    </motion.div>
  );
};
