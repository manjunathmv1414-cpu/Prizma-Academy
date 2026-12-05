import { motion } from 'motion/react';
import { Play, ArrowUpRight } from 'lucide-react';
import { ASSETS, CLASSROOM_FEATURES } from '../data/prizmaData';
import { SafeImage } from './SafeImage';

interface ClassroomExperienceProps {
  onOpenPreview: (chapterIndex?: number) => void;
  onBookDemo: () => void;
}

export function ClassroomExperience({
  onOpenPreview,
  onBookDemo,
}: ClassroomExperienceProps) {
  return (
    <section
      id="classroom"
      className="bg-[#003049] text-[#FDF0D5] py-20 lg:py-28 border-t border-[#FDF0D5]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split-Screen Top Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Live Online Classroom Video Preview Stage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative group overflow-hidden min-h-[340px] lg:min-h-[500px] bg-[#002133]"
          >
            <SafeImage
              src={ASSETS.liveClassroom}
              alt="Indian student participating in an interactive live online German language class with an Indian German trainer on laptop"
              fallbackLabel="Live Online German Classroom"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#002133]/92 via-[#002133]/25 to-transparent" />

            {/* Interactive Play Trigger */}
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                type="button"
                onClick={() => onOpenPreview(1)}
                aria-label="Play interactive online classroom preview"
                className="inline-flex items-center gap-3.5 px-6 py-4 bg-[#C1121F] hover:bg-[#780000] text-[#FDF0D5] rounded-sm shadow-lg transition-transform duration-200 hover:scale-[1.03] cursor-pointer"
              >
                <Play className="w-5 h-5 fill-current" aria-hidden="true" />
                <span className="font-display text-sm font-semibold tracking-wide whitespace-nowrap">
                  Watch Classroom Preview
                </span>
              </button>
            </div>

            {/* Bottom Caption Strip */}
            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs text-[#669BBC] font-medium">
                  Live Interactive Session · Audio & Speaking Preview
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-[#FDF0D5]">
                  Real Trainer Interaction. Real Spoken German From Day One.
                </p>
              </div>
              <span className="text-xs tabular-nums text-[#FDF0D5]/75">
                4 Lesson Chapters
              </span>
            </div>
          </motion.div>

          {/* Right: Editorial Classroom Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <p className="text-sm font-medium text-[#669BBC] mb-3">
                Experience Our Online Classroom
              </p>
              <h2
                className="font-display font-bold tracking-tight text-[#FDF0D5] leading-[1.12]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.85rem)' }}
              >
                More Than Online Classes. A Better Way to Learn German.
              </h2>
              <p className="mt-5 text-base text-[#FDF0D5]/82 leading-relaxed">
                Every session at Prizma Academy is built for conversation, clarity, and
                steady momentum. You see your trainer, hear authentic pronunciation, speak
                aloud in structured exercises, and walk away with clean digital study notes.
              </p>

              {/* Compact Divider Highlight */}
              <div className="mt-8 pt-7 border-t border-[#FDF0D5]/15 space-y-5">
                {CLASSROOM_FEATURES.slice(0, 3).map((feature, idx) => (
                  <div key={feature.title} className="grid grid-cols-12 gap-3">
                    <span className="col-span-2 text-xs tabular-nums font-semibold text-[#C1121F] pt-1">
                      0{idx + 1}
                    </span>
                    <div className="col-span-10">
                      <h3 className="font-display text-base font-semibold text-[#FDF0D5]">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#FDF0D5]/75 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#FDF0D5]/15 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookDemo}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#FDF0D5] bg-[#C1121F] hover:bg-[#780000] rounded-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Experience a Live Demo</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onOpenPreview(0)}
                className="text-sm font-medium text-[#FDF0D5]/85 hover:text-[#669BBC] underline underline-offset-4 transition-colors whitespace-nowrap cursor-pointer"
              >
                Preview Lesson Dialogues
              </button>
            </div>
          </motion.div>
        </div>

        {/* Remaining 3 Classroom Pillars in a Clean Editorial Hairline Band */}
        <div className="mt-14 pt-12 border-t border-[#FDF0D5]/15 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {CLASSROOM_FEATURES.slice(3).map((feature, idx) => (
            <div key={feature.title}>
              <span className="text-xs tabular-nums font-semibold text-[#669BBC]">
                0{idx + 4}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-[#FDF0D5]">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-[#FDF0D5]/75 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
