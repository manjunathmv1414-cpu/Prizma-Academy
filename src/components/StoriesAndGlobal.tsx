import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, ArrowRight } from 'lucide-react';
import {
  ASSETS,
  LEARNER_SPOTLIGHTS,
  GLOBAL_OPPORTUNITIES,
} from '../data/prizmaData';
import { SafeImage } from './SafeImage';

interface StoriesAndGlobalProps {
  onOpenPreview: (chapterIndex?: number) => void;
  onBookDemo: () => void;
}

export function StoriesAndGlobal({
  onOpenPreview,
  onBookDemo,
}: StoriesAndGlobalProps) {
  const [selectedId, setSelectedId] = useState(LEARNER_SPOTLIGHTS[0].id);
  const activeSpotlight =
    LEARNER_SPOTLIGHTS.find((item) => item.id === selectedId) ?? LEARNER_SPOTLIGHTS[0];

  return (
    <>
      {/* SECTION 7: STUDENT EXPERIENCES & SUCCESS STORIES (Authentic, Zero Fabricated Reviews) */}
      <section
        id="stories"
        className="bg-[#FDF0D5] text-[#003049] py-20 lg:py-28 border-t border-[#003049]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-[#003049]/14">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#C1121F] mb-3">
                Student Experiences & Learning Stories
              </p>
              <h2
                className="font-display font-bold tracking-tight text-[#003049] leading-[1.12]"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 3rem)' }}
              >
                See How Every Learner Track Comes Alive Online
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#003049]/78 leading-relaxed">
                Explore how kids, university learners, working professionals, and
                relocation aspirants experience live German training at Prizma Academy—or
                experience a real session yourself in a live demo class.
              </p>
            </div>
          </div>

          {/* Interactive Track Selector Tabs */}
          <div
            role="tablist"
            aria-label="Learner Experience Tracks"
            className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#003049]/12 pb-6"
          >
            {LEARNER_SPOTLIGHTS.map((item) => {
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(item.id)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#003049] text-[#FDF0D5]'
                      : 'bg-[#FBF7EE] text-[#003049]/80 border border-[#003049]/15 hover:border-[#003049]/45 hover:text-[#003049]'
                  }`}
                >
                  {item.track}
                </button>
              );
            })}
          </div>

          {/* Editorial Experience Feature Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSpotlight.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
            >
              {/* Left: Photo + Interactive Video Review/Session Preview Trigger */}
              <div className="lg:col-span-7 relative overflow-hidden bg-[#003049] min-h-[320px] lg:min-h-[430px] group">
                <SafeImage
                  src={activeSpotlight.image}
                  alt={activeSpotlight.imageAlt}
                  fallbackLabel={activeSpotlight.track}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002133]/85 via-[#002133]/20 to-transparent" />

                <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex flex-wrap items-end justify-between gap-4">
                  <div className="max-w-md">
                    <p className="text-xs font-medium text-[#669BBC]">
                      {activeSpotlight.track} · Session Preview
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold text-[#FDF0D5]">
                      {activeSpotlight.milestonePath}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenPreview(activeSpotlight.previewChapterIndex)}
                    className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#C1121F] hover:bg-[#780000] text-[#FDF0D5] text-xs sm:text-sm font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span>Preview Class Dialogue</span>
                  </button>
                </div>
              </div>

              {/* Right: Learning Progression Summary & Authentic Proof Policy */}
              <div className="lg:col-span-5 bg-[#FBF7EE] border border-[#003049]/14 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#C1121F]">
                    {activeSpotlight.track}
                  </p>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#003049] leading-snug">
                    {activeSpotlight.headline}
                  </h3>
                  <p className="mt-4 text-base text-[#003049]/80 leading-relaxed">
                    {activeSpotlight.experienceSummary}
                  </p>

                  <dl className="mt-7 pt-6 border-t border-[#003049]/12 space-y-4 text-sm">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-[#003049]/55">
                        Primary Classroom Focus
                      </dt>
                      <dd className="mt-1 font-medium text-[#003049]">
                        {activeSpotlight.classroomFocus}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-[#003049]/55">
                        Structured Progression
                      </dt>
                      <dd className="mt-1 font-medium text-[#003049]">
                        {activeSpotlight.milestonePath}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Transparent Authentic Reviews Note + Live Demo CTA */}
                <div className="mt-8 pt-6 border-t border-[#003049]/14">
                  <p className="text-xs text-[#003049]/72 leading-relaxed">
                    We publish only verified, learner-authorised reviews supplied directly
                    to Prizma Academy. Want to evaluate our teaching quality firsthand?
                  </p>
                  <button
                    type="button"
                    onClick={onBookDemo}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#C1121F] hover:text-[#780000] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Book a Live Demo Session With a Trainer</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION 8: GERMAN LANGUAGE & GLOBAL OPPORTUNITIES */}
      <section className="relative bg-[#002133] text-[#FDF0D5] py-20 lg:py-28 overflow-hidden">
        {/* Background Architectural Photography */}
        <div className="absolute inset-0" aria-hidden="true">
          <SafeImage
            src={ASSETS.globalGermany}
            alt="Golden-hour view of a German university campus and European architectural street with students and professionals"
            fallbackLabel="German Universities and International Environments"
            className="w-full h-full object-cover opacity-32"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#002133]/92 via-[#003049]/84 to-[#002133]/96" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pb-14 border-b border-[#FDF0D5]/16">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#669BBC] mb-3">
                German Language & Global Opportunities
              </p>
              <h2
                className="font-display font-bold tracking-tight text-[#FDF0D5] leading-[1.08]"
                style={{ fontSize: 'clamp(2.1rem, 4vw, 3.6rem)' }}
              >
                One Language. Countless Possibilities.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#FDF0D5]/82 leading-relaxed">
                German is one of Europe’s most widely spoken languages across science,
                engineering, academia, and commerce. Building strong language command helps
                prepare you meaningfully for international study, cross-border work, and
                cultural exchange.
              </p>
            </div>
          </div>

          {/* 5 Global Opportunity Columns / Editorial Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {GLOBAL_OPPORTUNITIES.map((item, idx) => (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="pt-5 border-t border-[#FDF0D5]/22 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs tabular-nums font-semibold text-[#C1121F]">
                    {item.index}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#FDF0D5] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#FDF0D5]/78 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="mt-12 pt-6 border-t border-[#FDF0D5]/12 text-xs text-[#FDF0D5]/62 max-w-3xl">
            Prizma Academy provides dedicated German language education and proficiency
            preparation. Admissions, employment, and immigration outcomes remain subject to
            respective institutional and official eligibility requirements.
          </p>
        </div>
      </section>
    </>
  );
}
