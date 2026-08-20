import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Type, Clock } from 'lucide-react';

export default function StatsBar({ stats, visible }) {
  if (!stats) return null;

  const pills = [
    { icon: FileText, label: `${stats.words} Words` },
    { icon: Type, label: `${stats.chars} Characters` },
    { icon: Clock, label: `${stats.timeMs} ms` },
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mt-6 px-4"
        >
          {pills.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-void-surface border border-white/10 text-sm text-text-secondary"
            >
              <Icon className="w-4 h-4 text-accent-cyan" />
              {label}
            </div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
