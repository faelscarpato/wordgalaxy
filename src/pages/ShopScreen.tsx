import { motion } from 'motion/react';
import { useGameStore } from '../stores/gameStore';
import { Coins, Heart, Zap, RefreshCw } from 'lucide-react';
import { audioController } from '../services/audioController';

export const ShopScreen = () => {
  const { rechargeCoins, rechargeEnergy, rechargeLives } = useGameStore();

  const handleRecharge = (type: 'coins' | 'energy' | 'lives') => {
    audioController.play('pop');
    if (type === 'coins') rechargeCoins();
    if (type === 'energy') rechargeEnergy();
    if (type === 'lives') rechargeLives();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md flex flex-col items-center gap-6 p-6"
    >
      <h2 className="text-3xl font-black text-white italic tracking-tighter drop-shadow-lg">LOJA ESTELAR</h2>
      
      <div className="grid grid-cols-1 gap-4 w-full">
        {/* Coins Recharge */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border-2 border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#FEE615] rounded-2xl flex items-center justify-center shadow-lg">
              <Coins className="w-8 h-8 text-[#4F3390]" />
            </div>
            <div>
              <p className="text-white font-black text-lg">Moedas</p>
              <p className="text-white/60 text-xs">Recarregar 1000 moedas</p>
            </div>
          </div>
          <button 
            onClick={() => handleRecharge('coins')}
            className="bg-[#FEE615] text-[#4F3390] font-black px-4 py-2 rounded-xl shadow-[0_4px_0_rgba(0,0,0,0.2)] active:scale-95 transition-transform"
          >
            GRÁTIS
          </button>
        </div>

        {/* Energy Recharge */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border-2 border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-cyan-400 rounded-2xl flex items-center justify-center shadow-lg">
              <Zap className="w-8 h-8 text-[#4F3390]" />
            </div>
            <div>
              <p className="text-white font-black text-lg">Energia</p>
              <p className="text-white/60 text-xs">Recarregar energia total</p>
            </div>
          </div>
          <button 
            onClick={() => handleRecharge('energy')}
            className="bg-cyan-400 text-[#4F3390] font-black px-4 py-2 rounded-xl shadow-[0_4px_0_rgba(0,0,0,0.2)] active:scale-95 transition-transform"
          >
            GRÁTIS
          </button>
        </div>

        {/* Lives Recharge */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border-2 border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#DB2C39] rounded-2xl flex items-center justify-center shadow-lg">
              <Heart className="w-8 h-8 text-white fill-white" />
            </div>
            <div>
              <p className="text-white font-black text-lg">Vidas</p>
              <p className="text-white/60 text-xs">Recarregar 10 vidas</p>
            </div>
          </div>
          <button 
            onClick={() => handleRecharge('lives')}
            className="bg-[#DB2C39] text-white font-black px-4 py-2 rounded-xl shadow-[0_4px_0_rgba(0,0,0,0.2)] active:scale-95 transition-transform"
          >
            GRÁTIS
          </button>
        </div>
      </div>

      <p className="text-white/40 text-[10px] font-black uppercase tracking-widest text-center">
        Sistema de pagamento desativado para esta versão demo.
      </p>
    </motion.div>
  );
};
