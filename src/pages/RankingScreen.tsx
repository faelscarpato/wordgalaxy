import { motion } from 'motion/react';
import { useGameStore } from '../stores/gameStore';
import { Trophy, Star, User } from 'lucide-react';

export const RankingScreen = () => {
  const { profile, currentMission, currentLevel, missions } = useGameStore();

  // Mock ranking data including the current user
  const rankingData = [
    { name: 'AstroPlayer', level: 'M5-L10', stars: 150, isUser: false },
    { name: 'CosmoQueen', level: 'M4-L08', stars: 132, isUser: false },
    { name: profile?.name || 'Você', level: `M${currentMission}-L${currentLevel}`, stars: Object.values(missions).reduce((acc, m) => acc + Object.values(m.levels).reduce((s, l) => s + l.stars, 0), 0), isUser: true },
    { name: 'StarGazer', level: 'M2-L05', stars: 45, isUser: false },
    { name: 'NebulaBoy', level: 'M1-L03', stars: 12, isUser: false },
  ].sort((a, b) => b.stars - a.stars);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-md flex flex-col items-center gap-6 p-6"
    >
      <h2 className="text-3xl font-black text-white italic tracking-tighter drop-shadow-lg">RANKING GERAL</h2>

      <div className="w-full flex flex-col gap-3">
        {rankingData.map((player, index) => (
          <div 
            key={index}
            className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
              player.isUser 
                ? 'bg-cyan-400 border-white text-[#4F3390] scale-105 shadow-xl' 
                : 'bg-white/10 border-white/10 text-white'
            }`}
          >
            <div className="flex items-center gap-4">
              <span className="font-black text-xl w-6">{index + 1}º</span>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${player.isUser ? 'bg-[#4F3390] text-white' : 'bg-white/20'}`}>
                <User size={20} />
              </div>
              <div>
                <p className="font-black text-sm uppercase">{player.name}</p>
                <p className={`text-[10px] font-bold ${player.isUser ? 'text-[#4F3390]/60' : 'text-white/60'}`}>FASE: {player.level}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Star size={16} className={player.isUser ? 'fill-[#4F3390]' : 'fill-yellow-400 text-yellow-400'} />
              <span className="font-black text-lg">{player.stars}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white/5 rounded-2xl p-4 w-full text-center">
        <p className="text-white/40 text-[10px] font-black uppercase tracking-widest">
          Sua posição é baseada no total de estrelas conquistadas em todas as missões.
        </p>
      </div>
    </motion.div>
  );
};
