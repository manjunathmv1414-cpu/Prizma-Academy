import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ASSETS, WHY_PRIZMA_ITEMS, LEARNING_STEPS } from '../data/prizmaData';
import { SafeImage } from './SafeImage';

interface WhyPrizmaAndProcessProps {
  onBookDemo: () => void;
}

export function WhyPrizmaAndProcess({ onBookDemo }: WhyPrizmaAndProcessProps) {
  return (
    <>
      {/* SECTION 5: WHY PRIZMA ACADEMY? — Editorial Magazine Sticky Layout */}
      <section id="why-prizma" className="bg-[#FBF7EE] text-[#003049] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Sticky Editorial Anchor */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <p className="text-sm font-medium text-[#C1121F] mb-3">
                Why Prizma Academy?
              </p>
              <h2
                className="font-display font-bold tracking-tight text-[#003049] leading-[1.12]"
                style={{ fontSize: 'clamp(1.85rem, 3.3vw, 2.9rem)' }}
              >
                Built for Clarity, Spoken Confidence, and Lasting Progress
              </h2>
              <p className="mt-5 text-base text-[#003049]/80 leading-relaxed">
                Language House stands for disciplined pedagogy delivered with warmth. We
                combine structured European language standards with attentive Indian German
                trainers who guide every learner personally.
              </p>

              <div className="mt-8 overflow-hidden border border-[#003049]/12 bg-[#FDF0D5]">
                <SafeImage
                  src={ASSETS.heroClassroom}
                  alt="Experienced Indian German trainer guiding students in a live online German lesson"
                  fallbackLabel="Prizma Academy German Language Faculty"
                  className="w-full h-64 sm:h-72 object-cover"
                />
                <div className="px-5 py-4 flex items-center justify-between text-xs text-[#003049]/75 border-t border-[#003049]/10">
                  <span className="font-medium text-[#003049]">
                    Live Trainer-Led Instruction
                  </span>
                  <span>Prizma Academy · Language House</span>
                </div>
              </div>
            </div>

            {/* Right Numbered Editorial Manifesto (Zero Repeated Card Clones) */}
            <div className="lg:col-span-7 divide-y divide-[#003049]/14 border-y border-[#003049]/14">
              {WHY_PRIZMA_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-2 flex items-center justify-between sm:block">
                    <span className="font-display text-2xl font-bold tabular-nums text-[#C1121F]">
                      {item.number}
                    </span>
                    <span className="sm:hidden text-xs font-medium text-[#669BBC]">
                      {item.focusTag}
                    </span>
                  </div>

                  <div className="sm:col-span-10">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-[#003049]">
                        {item.title}
                      </h3>
                      <span className="hidden sm:inline text-xs font-medium text-[#003049]/58">
                        {item.focusTag}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm sm:text-base text-[#003049]/78 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: HOW OUR ONLINE LEARNING WORKS — Horizontal Editorial Pathway */}
      <section className="bg-[#003049] text-[#FDF0D5] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 lg:pb-16 border-b border-[#FDF0D5]/14">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#669BBC] mb-3">
                How Our Online Learning Works
              </p>
              <h2
                className="font-display font-bold tracking-tight text-[#FDF0D5] leading-[1.12]"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.95rem)' }}
              >
                Four Clear Steps From First Enquiry to Confident German
              </h2>
            </div>

            <button
              type="button"
              onClick={onBookDemo}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#FDF0D5] bg-[#C1121F] hover:bg-[#780000] rounded-sm transition-colors self-start lg:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Begin With a Demo Class</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Horizontal Timeline Track */}
          <div className="mt-14 relative">
            <div
              className="hidden lg:block absolute top-6 left-0 right-0 h-[1px] bg-[#669BBC]/35"
              aria-hidden="true"
            />

            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
              {LEARNING_STEPS.map((item, idx) => (
                <motion.li
                  key={item.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative"
                >
                  <div className="flex items-center gap-4">
                    <span className="relative z-10 inline-flex items-center justify-center w-12 h-12 bg-[#002133] border border-[#669BBC]/60 font-display text-base font-bold tabular-nums text-[#FDF0D5]">
                      {item.step}
                    </span>
                    <span className="text-xs font-medium text-[#669BBC] lg:hidden">
                      Step {idx + 1} of 4
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-[#FDF0D5] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#FDF0D5]/78 leading-relaxed">
                    {item.description}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
