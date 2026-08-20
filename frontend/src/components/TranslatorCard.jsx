import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import LanguageSelector from './LanguageSelector';
import SwapButton from './SwapButton';
import InputPanel from './InputPanel';
import OutputPanel from './OutputPanel';
import TranslateButton from './TranslateButton';

export default function TranslatorCard({
  inputText,
  setInputText,
  outputText,
  sourceLang,
  setSourceLang,
  targetLang,
  setTargetLang,
  languages,
  isLoading,
  error,
  confidence,
  detectedLanguage,
  onTranslate,
  onSwap,
  onClear,
}) {
  const handleTranslate = () => {
    if (!inputText.trim()) {
      toast.error('Please enter text to translate');
      return;
    }
    onTranslate();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="max-w-5xl mx-auto px-4"
    >
      <div className="rounded-3xl bg-white/[0.03] backdrop-blur-2xl border border-white/10 shadow-card-cyan hover:shadow-[0_0_50px_rgba(6,182,212,0.12)] transition-shadow duration-500 p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-4">
          <LanguageSelector
            value={sourceLang}
            onChange={setSourceLang}
            languages={languages}
          />
          <SwapButton
            onSwap={onSwap}
            disabled={sourceLang === 'Auto Detect'}
          />
          <LanguageSelector
            value={targetLang}
            onChange={setTargetLang}
            languages={languages}
            excludeAuto
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="rounded-2xl bg-void-surface/50 border border-white/5 overflow-hidden">
            <InputPanel
              value={inputText}
              onChange={setInputText}
              onClear={onClear}
            />
          </div>
          <div className="rounded-2xl bg-void-surface/50 border border-white/5 overflow-hidden">
            <OutputPanel
              text={outputText}
              isLoading={isLoading}
              confidence={confidence}
              detectedLanguage={detectedLanguage}
              targetLang={targetLang}
            />
          </div>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mb-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm"
          >
            {error}
          </motion.div>
        )}

        <TranslateButton
          onClick={handleTranslate}
          disabled={!inputText.trim()}
          isLoading={isLoading}
        />
      </div>
    </motion.div>
  );
}
