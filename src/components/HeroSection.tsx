import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play, Volume2 } from 'lucide-react';
import { ASSETS } from '../data/prizmaData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onEnrolClick: () => void;
  onExploreCourses: () => void;
  onOpenPreview: (chapterIndex?: number) => void;
}

const LIVE_PHRASES = [
  {
    level: 'A1 Dialogue',
    german: 'Guten Tag! Ich lerne Deutsch online.',
    english: 'Good day! I am learning German online.',
  },
  {
    level: 'B1 Conversation',
    german: 'Wie bereiten wir uns auf das Gespräch vor?',
    english: 'How do we prepare for the conversation?',
  },
  {
    level: 'B2 Workplace',
    german: 'Vielen Dank für die klare Zusammenarbeit.',
    english: 'Thank you very much for the clear collaboration.',
  },
];

export function HeroSection({
  onEnrolClick,
  onExploreCourses,
  onOpenPreview,
}: HeroSectionProps) {
  const [phraseIdx, setPhraseIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % LIVE_PHRASES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const currentPhrase = LIVE_PHRASES[phraseIdx];

  const speakPhrase = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.92;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <section
      id="top"
      className="relative min-h-[88vh] lg:min-h-[92vh] bg-[#003049] text-[#FDF0D5] overflow-hidden flex items-center pt-20 pb-16 lg:pt-28 lg:pb-24"
    >
      {/* Animated Cinematic Video-Style Visual Layer */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <SafeImage
          src={ASSETS.heroClassroom}
          alt="Indian German language trainer conducting a live interactive online German lesson from a modern study studio"
          loading="eager"
          className="w-full h-full object-cover object-center animate-ken-burns opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#002133]/96 via-[#003049]/84 to-[#003049]/48" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#002133] via-transparent to-[#002133]/40" />
      </div>

      {/* Subtle German Tri-Colour Architectural Hairline */}
      <div
        className="absolute top-16 lg:top-[72px] inset-x-0 h-[2px] flex z-20"
        aria-hidden="true"
      >
        <div className="w-1/3 bg-[#111827]/90" />
        <div className="w-1/3 bg-[#C1121F]" />
        <div className="w-1/3 bg-[#E9B44C]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Primary Editorial Copy */}
          <div className="lg:col-span-7 xl:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm font-medium tracking-wide text-[#669BBC] mb-5"
            >
              Prizma Academy · Language House
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold tracking-tight text-[#FDF0D5] leading-[1.06] max-w-2xl"
              style={{ fontSize: 'clamp(2.35rem, 4.6vw, 4.1rem)' }}
            >
              Learn German. Unlock a World of Opportunities.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-base sm:text-lg text-[#FDF0D5]/88 leading-relaxed max-w-xl"
            >
              Build your German language skills with expert guidance, interactive online
              classes and personalised learning programmes designed around your goals.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={onEnrolClick}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-semibold tracking-wide text-[#FDF0D5] bg-[#C1121F] hover:bg-[#780000] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>ENROL NOW</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreCourses}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-semibold tracking-wide text-[#FDF0D5] border border-[#FDF0D5]/45 hover:border-[#FDF0D5] hover:bg-[#FDF0D5]/10 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>EXPLORE GERMAN COURSES</span>
              </button>
            </motion.div>

            {/* Compact Unboxed Trust Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-10 pt-6 border-t border-[#FDF0D5]/15 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-[#FDF0D5]/80"
            >
              <span>German Learning Programmes</span>
              <span className="text-[#C1121F]" aria-hidden="true">
                |
              </span>
              <span>Online Training</span>
              <span className="text-[#C1121F]" aria-hidden="true">
                |
              </span>
              <span>Personalised Guidance</span>
            </motion.div>
          </div>

          {/* Interactive Live Classroom Film & German Phrase Rail */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 xl:col-span-5"
          >
            <div className="bg-[#002133]/88 backdrop-blur-md border border-[#FDF0D5]/16 p-6 sm:p-7 rounded-sm">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#FDF0D5]/12">
                <div>
                  <p className="text-xs font-medium text-[#669BBC] tracking-wide">
                    Inside the Live Classroom
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-[#FDF0D5]">
                    Interactive Trainer-Led German Session
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenPreview(1)}
                  aria-label="Play online classroom video preview"
                  className="inline-flex items-center justify-center w-12 h-12 rounded-sm bg-[#C1121F] hover:bg-[#780000] text-[#FDF0D5] transition-colors shrink-0 cursor-pointer"
                >
                  <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                </button>
              </div>

              {/* Rotating Live Classroom German Phrase */}
              <div className="pt-5">
                <div className="flex items-center justify-between gap-3 text-xs text-[#FDF0D5]/65">
                  <span>{currentPhrase.level} · CEFR Progression</span>
                  <button
                    type="button"
                    onClick={() => speakPhrase(currentPhrase.german)}
                    className="inline-flex items-center gap-1.5 text-[#669BBC] hover:text-[#FDF0D5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Listen</span>
                  </button>
                </div>

                <p className="mt-3 font-display text-lg sm:text-xl font-semibold text-[#FDF0D5] leading-snug">
                  “{currentPhrase.german}”
                </p>
                <p className="mt-1.5 text-sm text-[#FDF0D5]/72">
                  {currentPhrase.english}
                </p>

                <div className="mt-6 flex items-center justify-between gap-4 pt-4 border-t border-[#FDF0D5]/12">
                  <div className="flex items-center gap-2" role="tablist" aria-label="Sample German dialogues">
                    {LIVE_PHRASES.map((item, idx) => (
                      <button
                        key={item.level}
                        type="button"
                        role="tab"
                        aria-selected={idx === phraseIdx}
                        aria-label={`Show ${item.level}`}
                        onClick={() => setPhraseIdx(idx)}
                        className={`h-1.5 transition-all duration-200 cursor-pointer ${
                          idx === phraseIdx
                            ? 'w-8 bg-[#C1121F]'
                            : 'w-4 bg-[#FDF0D5]/25 hover:bg-[#FDF0D5]/50'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenPreview(1)}
                    className="text-xs font-semibold tracking-wide text-[#FDF0D5] hover:text-[#669BBC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Watch Classroom Tour →
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
