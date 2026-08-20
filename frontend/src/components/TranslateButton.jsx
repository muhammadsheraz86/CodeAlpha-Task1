import { motion } from 'framer-motion';
import { Sparkles, Loader2 } from 'lucide-react';

export default function TranslateButton({ onClick, disabled, isLoading }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled || isLoading}
      whileHover={!disabled && !isLoading ? { y: -2 } : {}}
      whileTap={!disabled && !isLoading ? { scale: 0.98 } : {}}
      className={`relative w-full h-14 rounded-2xl font-dmsans font-medium text-white overflow-hidden transition-all duration-300 ${
        disabled || isLoading
          ? 'opacity-40 cursor-not-allowed'
          : 'opacity-100 cursor-pointer hover:shadow-glow-cyan'
      }`}
    >
      <span
        className={`absolute inset-0 ${
          isLoading
            ? 'bg-gradient-to-r from-gray-600 to-gray-700'
            : 'shimmer-btn'
        }`}
      />
      <span className="relative flex items-center justify-center gap-2 text-base">
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Translating...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            ✦ Translate →
          </>
        )}
      </span>
    </motion.button>
  );
}
