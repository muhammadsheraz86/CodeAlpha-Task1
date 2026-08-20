import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, X } from 'lucide-react';

const MAX_CHARS = 1000;

export default function InputPanel({ value, onChange, onClear }) {
  const textareaRef = useRef(null);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  const charCount = value.length;
  const counterColor =
    charCount >= 950
      ? 'text-red-400'
      : charCount >= 800
        ? 'text-accent-amber'
        : 'text-text-secondary';
  const shouldShake = charCount >= 950;

  const autoResize = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const next = Math.min(Math.max(el.scrollHeight, 140), 240);
    el.style.height = `${next}px`;
  }, []);

  useEffect(() => {
    autoResize();
  }, [value, autoResize]);

  const handleChange = (e) => {
    const next = e.target.value.slice(0, MAX_CHARS);
    onChange(next);
  };

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      const combined = (value + ' ' + transcript).trim().slice(0, MAX_CHARS);
      onChange(combined);
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  };

  return (
    <div className="flex flex-col h-full min-h-[200px]">
      <textarea
        ref={textareaRef}
        value={value}
        onChange={handleChange}
        placeholder="Type or paste your text here..."
        className="flex-1 w-full min-h-[140px] max-h-[240px] resize-none bg-transparent text-text-primary placeholder:text-text-muted text-base leading-relaxed outline-none focus:ring-0 border-0 p-4 rounded-xl border border-transparent focus:border-accent-cyan/50 focus:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all duration-300"
        style={{ fontFamily: 'DM Sans, sans-serif' }}
      />

      <div className="flex items-center justify-between px-3 pb-3 pt-1 border-t border-white/5">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={startListening}
            className={`p-2 rounded-lg transition-colors ${
              isListening
                ? 'bg-red-500/20 text-red-400'
                : 'hover:bg-white/10 text-text-secondary hover:text-accent-cyan'
            }`}
            title={isListening ? 'Stop listening' : 'Voice input'}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          <AnimatePresence>
            {value && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                type="button"
                onClick={onClear}
                className="p-2 rounded-lg hover:bg-white/10 text-text-secondary hover:text-white transition-colors"
                title="Clear"
              >
                <X className="w-4 h-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <motion.span
          animate={shouldShake ? { x: [0, -4, 4, -4, 4, 0] } : {}}
          className={`text-xs font-medium ${counterColor}`}
        >
          {charCount} / {MAX_CHARS}
        </motion.span>
      </div>
    </div>
  );
}
