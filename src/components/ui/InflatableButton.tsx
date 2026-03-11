import { motion } from 'motion/react';
import { ReactNode } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface InflatableButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'success' | 'surface';
  disabled?: boolean;
}

export const InflatableButton = ({ 
  children, 
  onClick, 
  className, 
  variant = 'primary',
  disabled = false 
}: InflatableButtonProps) => {
  const variants = {
    primary: 'bg-cta-primary border-cta-stroke shadow-[0_6px_0_#D88900] active:shadow-[0_2px_0_#D88900]',
    success: 'bg-success-action border-green-700 shadow-[0_6px_0_#1B8D51] active:shadow-[0_2px_0_#1B8D51]',
    surface: 'bg-surface-primary border-purple-800 shadow-[0_6px_0_#3D1BA0] active:shadow-[0_2px_0_#3D1BA0]',
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95, translateY: 4 }}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'relative px-6 py-3 rounded-2xl font-black text-white uppercase tracking-wider transition-all border-b-2',
        variants[variant],
        disabled && 'opacity-50 grayscale cursor-not-allowed',
        className
      )}
    >
      <span className="relative z-10 drop-shadow-[0_2px_0_rgba(0,0,0,0.3)]">
        {children}
      </span>
    </motion.button>
  );
};
