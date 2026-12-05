import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Volume2 } from 'lucide-react';
import { CEFR_LEVELS, type CefrLevel } from '../data/prizmaData';

interface LearningRoadmapProps {
  onSelectLevel: (levelCode: CefrLevel['code']) => void;
}

export function LearningRoadmap({ onSelectLevel }: LearningRoadmapProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const activeLevel = CEFR_LEVELS[activeIndex];
  const progressPercent = ((activeIndex + 1) / CEFR_LEVELS.length) * 100;

  const handleSpeak = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.92;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <section
      id="learn-german"
      className="bg-[#FDF0D5] text-[#003049] py-20 lg:py-28 border-t border-[#003049]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#C1121F] mb-3">
              Your German Learning Roadmap
            </p>
            <h2
              className="font-display font-bold tracking-tight text-[#003049] leading-[1.12]"
              style={{ fontSize: 'clamp(1.85rem, 3.4vw, 3rem)' }}
            >
              From First Greetings to Advanced Fluency: A1 to C2
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#003049]/80 leading-relaxed">
              Every Prizma Academy course follows the internationally recognised CEFR
              progression. Select any milestone below to inspect what you will master at
              each stage.
            </p>
          </div>
        </div>

        {/* Interactive Animated CEFR Milestone Pathway */}
        <div className="mt-12 lg:mt-14">
          <div className="relative">
            {/* Progress Track Line (Desktop) */}
            <div
              className="hidden md:block absolute top-7 left-0 right-0 h-[2px] bg-[#003049]/15"
              aria-hidden="true"
            >
              <motion.div
                className="h-full bg-[#C1121F] origin-left"
                animate={{ scaleX: progressPercent / 100 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            <div
              role="tablist"
              aria-label="German CEFR Proficiency Levels"
              className="grid grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4 relative z-10"
            >
              {CEFR_LEVELS.map((level, idx) => {
                const isActive = idx === activeIndex;
                const isReached = idx <= activeIndex;

                return (
                  <button
                    key={level.code}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`group text-left p-4 rounded-sm transition-all duration-150 cursor-pointer border ${
                      isActive
                        ? 'bg-[#003049] text-[#FDF0D5] border-[#003049]'
                        : 'bg-[#FBF7EE] text-[#003049] border-[#003049]/14 hover:border-[#003049]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-display text-xl sm:text-2xl font-bold tabular-nums ${
                          isActive ? 'text-[#FDF0D5]' : 'text-[#003049]'
                        }`}
                      >
                        {level.code}
                      </span>
                      <span
                        className={`w-2.5 h-2.5 rounded-full transition-colors ${
                          isActive
                            ? 'bg-[#C1121F]'
                            : isReached
                              ? 'bg-[#669BBC]'
                              : 'bg-[#003049]/20'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <p
                      className={`mt-2 text-xs font-semibold truncate ${
                        isActive ? 'text-[#669BBC]' : 'text-[#C1121F]'
                      }`}
                    >
                      {level.stage}
                    </p>
                    <p
                      className={`mt-0.5 text-xs truncate ${
                        isActive ? 'text-[#FDF0D5]/72' : 'text-[#003049]/65'
                      }`}
                    >
                      {level.germanTitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Milestone Dossier Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLevel.code}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              role="tabpanel"
              aria-label={`CEFR Level ${activeLevel.code} details`}
              className="mt-8 bg-[#FBF7EE] border border-[#003049]/14 grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left Detail Column */}
              <div className="lg:col-span-7 p-8 sm:p-10 lg:border-r border-[#003049]/12">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs font-medium text-[#003049]/65">
                  <span className="text-[#C1121F] font-semibold">
                    CEFR Level {activeLevel.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeLevel.stage} Stage</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeLevel.germanTitle}</span>
                </div>

                <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#003049]">
                  Level {activeLevel.code}: {activeLevel.stage} German
                </h3>

                <p className="mt-3 text-base text-[#003049]/82 leading-relaxed max-w-2xl">
                  {activeLevel.summary}
                </p>

                <div className="mt-7 pt-6 border-t border-[#003049]/12">
                  <p className="text-xs font-semibold tracking-wide text-[#003049]/60 uppercase">
                    Key Learning Milestones
                  </p>
                  <ul className="mt-4 space-y-3 text-sm sm:text-base text-[#003049]/88">
                    {activeLevel.canDo.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span
                          className="mt-2 w-1.5 h-1.5 bg-[#C1121F] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-[#003049]/12 text-sm text-[#003049]/75">
                  <span className="font-semibold text-[#003049]">Best suited for: </span>
                  {activeLevel.idealFor}
                </div>
              </div>

              {/* Right Interactive Language Sample & Conversion Column */}
              <div className="lg:col-span-5 bg-[#003049] text-[#FDF0D5] p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#FDF0D5]/15">
                    <span className="text-xs font-medium text-[#669BBC]">
                      Sample {activeLevel.code} Expression · {activeLevel.contextLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSpeak(activeLevel.sampleGerman)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FDF0D5] hover:text-[#669BBC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                      <span>{isSpeaking ? 'Playing...' : 'Hear German'}</span>
                    </button>
                  </div>

                  <p className="mt-6 font-display text-xl sm:text-2xl font-semibold text-[#FDF0D5] leading-snug">
                    “{activeLevel.sampleGerman}”
                  </p>
                  <p className="mt-3 text-sm text-[#FDF0D5]/75 leading-relaxed">
                    {activeLevel.sampleEnglish}
                  </p>
                </div>

                <div className="mt-10 pt-6 border-t border-[#FDF0D5]/15">
                  <div className="flex items-center justify-between text-xs text-[#FDF0D5]/70 mb-4 tabular-nums">
                    <span>Progression Step {activeIndex + 1} of 6</span>
                    <span>{Math.round(progressPercent)}% Along A1–C2 Path</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectLevel(activeLevel.code)}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm font-semibold text-[#FDF0D5] bg-[#C1121F] hover:bg-[#780000] rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    <span>Explore German Proficiency Levels</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
