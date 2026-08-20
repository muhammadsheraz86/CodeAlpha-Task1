import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TranslatorCard from './components/TranslatorCard';
import StatsBar from './components/StatsBar';
import ToastConfig from './components/ToastConfig';
import { useTranslation } from './hooks/useTranslation';

export default function App() {
  const {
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
    stats,
    hasTranslated,
    translate,
    swapLanguages,
    clearInput,
  } = useTranslation();

  return (
    <>
      <ParticleBackground />
      <div className="orb-container">
        <div className="orb orb-cyan" />
        <div className="orb orb-violet" />
        <div className="orb orb-amber" />
      </div>

      <Navbar />

      <main className="relative z-10 pb-20">
        <HeroSection />
        <TranslatorCard
          inputText={inputText}
          setInputText={setInputText}
          outputText={outputText}
          sourceLang={sourceLang}
          setSourceLang={setSourceLang}
          targetLang={targetLang}
          setTargetLang={setTargetLang}
          languages={languages}
          isLoading={isLoading}
          error={error}
          confidence={confidence}
          detectedLanguage={detectedLanguage}
          onTranslate={translate}
          onSwap={swapLanguages}
          onClear={clearInput}
        />
        <StatsBar stats={stats} visible={hasTranslated && !!stats} />
      </main>

      <ToastConfig />
    </>
  );
}
