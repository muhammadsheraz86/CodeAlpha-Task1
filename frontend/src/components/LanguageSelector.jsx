import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search } from 'lucide-react';
import { getFlag } from '../utils/languages';

export default function LanguageSelector({
  value,
  onChange,
  languages,
  disabled = false,
  excludeAuto = false,
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef(null);

  const filtered = languages.filter((lang) => {
    if (excludeAuto && lang === 'Auto Detect') return false;
    return lang.toLowerCase().includes(search.toLowerCase());
  });

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
        setSearch('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative flex-1 min-w-0">
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setOpen((o) => !o)}
        className={`w-full flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-void-elevated/80 border transition-all duration-200 text-left ${
          open
            ? 'border-accent-cyan shadow-glow-cyan'
            : 'border-white/10 hover:border-white/20'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <span className="flex items-center gap-2 truncate text-sm sm:text-base">
          <span>{getFlag(value)}</span>
          <span className="truncate">{value}</span>
        </span>
        <ChevronDown
          className={`w-4 h-4 text-text-secondary shrink-0 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            className="absolute z-50 top-full mt-2 left-0 right-0 rounded-xl border border-accent-cyan/40 bg-void-surface/95 backdrop-blur-xl shadow-glow-cyan overflow-hidden"
          >
            <div className="p-2 border-b border-white/10">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5">
                <Search className="w-4 h-4 text-text-muted" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search languages..."
                  className="flex-1 bg-transparent text-sm outline-none text-text-primary placeholder:text-text-muted"
                  autoFocus
                />
              </div>
            </div>
            <ul className="max-h-56 overflow-y-auto py-1">
              {filtered.map((lang) => (
                <li key={lang}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(lang);
                      setOpen(false);
                      setSearch('');
                    }}
                    className={`w-full flex items-center gap-2 px-4 py-2.5 text-sm text-left transition-colors ${
                      lang === value
                        ? 'bg-accent-cyan/10 border-l-2 border-accent-cyan text-white'
                        : 'hover:bg-white/5 border-l-2 border-transparent'
                    }`}
                  >
                    <span>{getFlag(lang)}</span>
                    {lang}
                  </button>
                </li>
              ))}
              {filtered.length === 0 && (
                <li className="px-4 py-3 text-sm text-text-muted text-center">
                  No languages found
                </li>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
