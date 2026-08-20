import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight } from 'lucide-react';

export default function SwapButton({ onSwap, disabled }) {
  const [rotation, setRotation] = useState(0);

  const handleClick = () => {
    if (disabled) return;
    setRotation((r) => r + 360);
    onSwap();
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.08 }}
      whileTap={disabled ? {} : { scale: 0.92 }}
      className={`shrink-0 w-11 h-11 rounded-full flex items-center justify-center border transition-all ${
        disabled
          ? 'opacity-30 cursor-not-allowed border-white/5 bg-white/5'
          : 'border-white/10 bg-void-elevated hover:border-accent-cyan hover:shadow-glow-cyan'
      }`}
      title={disabled ? 'Cannot swap when Auto Detect is selected' : 'Swap languages'}
    >
      <motion.div
        animate={{ rotate: rotation }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <ArrowLeftRight className="w-5 h-5 text-accent-cyan" />
      </motion.div>
    </motion.button>
  );
}
