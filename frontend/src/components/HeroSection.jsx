import { motion } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function HeroSection() {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="text-center pt-28 pb-10 px-4 max-w-3xl mx-auto"
    >
      <motion.div variants={item}>
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium text-accent-cyan border border-accent-cyan/30 bg-accent-cyan/10 animate-pulseGlow mb-6">
          ✦ AI Translation Agent
        </span>
      </motion.div>

      <motion.h2
        variants={item}
        className="font-syne font-extrabold text-4xl sm:text-5xl md:text-6xl text-white leading-tight mb-4"
      >
        Break Every{' '}
        <span className="bg-gradient-to-r from-accent-cyan to-accent-violet bg-clip-text text-transparent">
          Language
        </span>{' '}
        Barrier
      </motion.h2>

      <motion.p
        variants={item}
        className="text-text-secondary text-base sm:text-lg max-w-xl mx-auto"
      >
        AI-powered translations with LangGraph intelligence. 40 languages.
        Zero cost.
      </motion.p>
    </motion.section>
  );
}
