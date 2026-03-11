import { motion } from 'motion/react';
import { useGameStore } from '../stores/gameStore';
import { InflatableButton } from '../components/ui/InflatableButton';
import { Mascot } from '../components/game/Mascot';
import { audioController } from '../services/audioController';

export const HomeScreen = () => {
  const { setView, energy } = useGameStore();

  const handleStart = () => {
    audioController.play('pop');
    setView('map');
  };

  return (
    <div className="w-full max-w-md flex flex-col items-center justify-center h-full px-6">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex flex-col items-center w-full"
      >
        <div className="mb-8 scale-150">
          <Mascot />
        </div>

        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-white mb-2 drop-shadow-lg">BEM-VINDO!</h2>
          <p className="text-cyan-300 font-medium tracking-wide">Explore o universo das palavras</p>
        </div>

        <div className="flex flex-col gap-4 w-full">
          <InflatableButton
            variant="primary"
            className="w-full py-5 text-2xl"
            onClick={handleStart}
            disabled={energy <= 0}
          >
            {energy > 0 ? 'JOGAR AGORA' : 'SEM ENERGIA'}
          </InflatableButton>

          <InflatableButton
            variant="surface"
            className="w-full py-4 text-lg"
            onClick={() => audioController.play('pop')}
          >
            SALVAR PROGRESSO
          </InflatableButton>
        </div>

        {energy <= 0 && (
          <p className="mt-4 text-red-400 text-xs font-bold uppercase animate-pulse">
            Aguarde a regeneração de energia...
          </p>
        )}
      </motion.div>
    </div>
  );
};
