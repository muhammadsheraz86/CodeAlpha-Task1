import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Volume2, Star, Languages } from 'lucide-react';
import toast from 'react-hot-toast';
import { getFlag } from '../utils/languages';
import { useClipboard } from '../hooks/useClipboard';
import { useSpeech } from '../hooks/useSpeech';

export default function OutputPanel({
  text,
  isLoading,
  confidence,
  detectedLanguage,
  targetLang,
}) {
  const { copy, copied } = useClipboard();
  const { speak, isSpeaking, supported: ttsSupported } = useSpeech();
  const [displayText, setDisplayText] = useState('');
  const [typingDone, setTypingDone] = useState(false);

  useEffect(() => {
    if (isLoading || !text) {
      setDisplayText('');
      setTypingDone(false);
      return;
    }

    setDisplayText('');
    setTypingDone(false);
    let index = 0;
    const interval = setInterval(() => {
      index += 1;
      setDisplayText(text.slice(0, index));
      if (index >= text.length) {
        clearInterval(interval);
        setTypingDone(true);
      }
    }, 15);

    return () => clearInterval(interval);
  }, [text, isLoading]);

  const handleCopy = async () => {
    const ok = await copy(text);
    if (ok) toast.success('Copied!');
    else toast.error('Failed to copy');
  };

  const handleSpeak = () => {
    if (isSpeaking) return;
    speak(text, targetLang);
  };

  return (
    <div className="flex flex-col h-full min-h-[200px] relative">
      <AnimatePresence>
        {detectedLanguage && text && !isLoading && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute top-2 left-3 z-10"
          >
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan">
              Detected: {getFlag(detectedLanguage)} {detectedLanguage}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className={`flex-1 min-h-[140px] max-h-[240px] overflow-y-auto p-4 pt-10 ${
          !text && !isLoading
            ? 'border-2 border-dashed border-white/10 rounded-xl flex items-center justify-center'
            : ''
        }`}
      >
        {isLoading && (
          <div className="w-full space-y-3 py-2">
            <div className="h-4 rounded skeleton-shimmer w-full" />
            <div className="h-4 rounded skeleton-shimmer w-4/5" />
            <div className="h-4 rounded skeleton-shimmer w-3/5" />
          </div>
        )}

        {!isLoading && !text && (
          <div className="text-center text-text-muted">
            <Languages className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p className="text-sm">Translation will appear here</p>
          </div>
        )}

        {!isLoading && text && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-text-primary text-base leading-relaxed whitespace-pre-wrap"
          >
            {displayText}
            {!typingDone && (
              <span className="inline-block w-0.5 h-4 bg-accent-cyan ml-0.5 animate-pulse" />
            )}
          </motion.p>
        )}
      </div>

      {text && !isLoading && typingDone && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-end gap-1 px-3 pb-3 pt-1 border-t border-white/5"
        >
          <button
            type="button"
            onClick={handleCopy}
            className="p-2 rounded-lg hover:bg-white/10 text-text-secondary hover:text-accent-cyan transition-colors"
            title="Copy translation"
          >
            {copied ? (
              <Check className="w-4 h-4 text-green-400" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>

          {ttsSupported && (
            <button
              type="button"
              onClick={handleSpeak}
              disabled={isSpeaking}
              className="p-2 rounded-lg hover:bg-white/10 text-text-secondary hover:text-accent-cyan transition-colors flex items-center gap-1"
              title="Listen"
            >
              {isSpeaking ? (
                <span className="sound-wave flex items-end h-4">
                  <span />
                  <span />
                  <span />
                  <span />
                </span>
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
          )}

          {confidence != null && (
            <span
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-accent-amber/10 border border-accent-amber/30 text-accent-amber text-xs font-medium ml-1"
              title="AI Translation Confidence"
            >
              <Star className="w-3 h-3 fill-current" />
              {confidence}/10
            </span>
          )}
        </motion.div>
      )}
    </div>
  );
}
