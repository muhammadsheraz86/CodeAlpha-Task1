import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { DEFAULT_LANGUAGES } from '../utils/languages';

const API_BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

export function useTranslation() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [sourceLang, setSourceLang] = useState('Auto Detect');
  const [targetLang, setTargetLang] = useState('Spanish');
  const [languages, setLanguages] = useState(DEFAULT_LANGUAGES);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [confidence, setConfidence] = useState(null);
  const [detectedLanguage, setDetectedLanguage] = useState(null);
  const [stats, setStats] = useState(null);
  const [hasTranslated, setHasTranslated] = useState(false);

  useEffect(() => {
    axios
      .get(`${API_BASE}/languages`)
      .then((res) => {
        if (res.data?.languages?.length) {
          setLanguages(res.data.languages);
        }
      })
      .catch(() => {});
  }, []);

  const translate = useCallback(async () => {
    const text = inputText.trim();
    if (!text || isLoading) return;

    setIsLoading(true);
    setError(null);
    setOutputText('');

    try {
      const { data } = await axios.post(`${API_BASE}/translate`, {
        text,
        source_language: sourceLang,
        target_language: targetLang,
      });

      setOutputText(data.translated_text);
      setConfidence(data.confidence);
      setDetectedLanguage(
        sourceLang === 'Auto Detect' ? data.detected_language : null
      );
      setStats({
        words: data.word_count,
        chars: data.char_count,
        timeMs: data.translation_time_ms,
      });
      setHasTranslated(true);
    } catch (err) {
      let message = err.message || 'Translation failed. Please try again.';
      const detail = err.response?.data?.detail;
      if (typeof detail === 'string') {
        message = detail;
      } else if (Array.isArray(detail)) {
        message = detail.map((d) => d.msg || d.message || String(d)).join(', ');
      }
      setError(message);
      setOutputText('');
      setStats(null);
    } finally {
      setIsLoading(false);
    }
  }, [inputText, sourceLang, targetLang, isLoading]);

  const swapLanguages = useCallback(() => {
    if (sourceLang === 'Auto Detect') return;

    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText(outputText);
    setOutputText(inputText);
    setDetectedLanguage(null);
    setConfidence(null);
    setStats(null);
    setError(null);
  }, [sourceLang, targetLang, inputText, outputText]);

  const clearInput = useCallback(() => {
    setInputText('');
    setError(null);
  }, []);

  return {
    inputText,
    setInputText,
    outputText,
    setOutputText,
    sourceLang,
    setSourceLang,
    targetLang,
    setTargetLang,
    languages,
    isLoading,
    error,
    setError,
    confidence,
    detectedLanguage,
    stats,
    hasTranslated,
    translate,
    swapLanguages,
    clearInput,
  };
}
