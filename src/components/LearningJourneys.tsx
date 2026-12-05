import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { LEARNING_JOURNEYS, type LearningCategoryId } from '../data/prizmaData';
import { SafeImage } from './SafeImage';

interface LearningJourneysProps {
  onSelectCategory: (category: LearningCategoryId) => void;
}

export function LearningJourneys({ onSelectCategory }: LearningJourneysProps) {
  const [kids, students, professionals, immigration] = LEARNING_JOURNEYS;

  return (
    <section id="courses" className="bg-[#FBF7EE] text-[#003049] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 lg:pb-16 border-b border-[#003049]/12">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#C1121F] mb-3">
              Choose Your Learning Journey
            </p>
            <h2
              className="font-display font-bold tracking-tight text-[#003049] leading-[1.12]"
              style={{ fontSize: 'clamp(1.85rem, 3.4vw, 3rem)' }}
            >
              Four Distinct German Programmes Built Around How You Learn
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#003049]/78 leading-relaxed">
              A 10-year-old discovering German sounds needs a completely different classroom
              from an engineer preparing for international collaboration. Every track at
              Prizma Academy has its own rhythm, materials, and speaking methodology.
            </p>
          </div>
        </div>

        {/* JOURNEY 01 — GERMAN FOR KIDS: Warm Editorial Asymmetric Split */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
        >
          <div className="lg:col-span-7 overflow-hidden bg-[#FDF0D5]">
            <SafeImage
              src={kids.image}
              alt={kids.imageAlt}
              fallbackLabel={kids.title}
              className="w-full h-full min-h-[300px] lg:min-h-[420px] object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>

          <div className="lg:col-span-5 bg-[#FDF0D5] p-8 sm:p-10 flex flex-col justify-between border border-[#003049]/10">
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-[#003049]/65 pb-4 border-b border-[#003049]/12">
                <span className="tabular-nums font-semibold text-[#C1121F]">
                  {kids.index} · {kids.audience}
                </span>
                <span>{kids.recommendedLevels}</span>
              </div>

              <h3 className="mt-6 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#003049]">
                {kids.title}
              </h3>
              <p className="mt-3 text-base text-[#003049]/82 leading-relaxed">
                {kids.description}
              </p>

              <ul className="mt-6 space-y-3 text-sm text-[#003049]/85">
                {kids.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-2 w-1.5 h-1.5 bg-[#C1121F] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[#003049]/12">
              <p className="text-xs text-[#003049]/65 mb-4">{kids.sessionStyle}</p>
              <button
                type="button"
                onClick={() => onSelectCategory(kids.id)}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#FDF0D5] bg-[#C1121F] hover:bg-[#780000] rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>{kids.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.article>

        {/* JOURNEY 02 — GERMAN FOR STUDENTS: Deep Navy Academic Spotlight */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 lg:mt-14 bg-[#003049] text-[#FDF0D5] grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden"
        >
          <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#669BBC]">
                <span className="tabular-nums font-semibold text-[#FDF0D5]">
                  {students.index}
                </span>
                <span aria-hidden="true">/</span>
                <span>{students.audience}</span>
                <span aria-hidden="true">·</span>
                <span>{students.recommendedLevels}</span>
              </div>

              <h3 className="mt-5 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#FDF0D5] leading-tight">
                {students.title}
              </h3>

              <p className="mt-4 text-base text-[#FDF0D5]/82 leading-relaxed max-w-lg">
                {students.description}
              </p>

              {/* 4-Skill Academic Grid (Hairline Separated, Zero Nested Cards) */}
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 border-y border-[#FDF0D5]/15 divide-y sm:divide-y-0 sm:divide-x divide-[#FDF0D5]/15">
                {['Speaking', 'Listening', 'Reading', 'Writing'].map((skill, idx) => (
                  <div key={skill} className="py-3.5 sm:px-3 first:sm:pl-0">
                    <span className="block text-[11px] tabular-nums text-[#669BBC]">
                      0{idx + 1}
                    </span>
                    <span className="mt-0.5 block font-display text-sm font-semibold text-[#FDF0D5]">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>

              <ul className="mt-6 space-y-2.5 text-sm text-[#FDF0D5]/84">
                {students.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-2 w-1.5 h-1.5 bg-[#669BBC] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={() => onSelectCategory(students.id)}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#003049] bg-[#FDF0D5] hover:bg-white rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>{students.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-[460px]">
            <SafeImage
              src={students.image}
              alt={students.imageAlt}
              fallbackLabel={students.title}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>
        </motion.article>

        {/* JOURNEY 03 & 04 — ASYMMETRIC EDITORIAL PAIRING */}
        <div className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* JOURNEY 03 — WORKING PROFESSIONALS: Deep Burgundy Executive Feature */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-[#780000] text-[#FDF0D5] flex flex-col justify-between overflow-hidden"
          >
            <div className="relative h-64 sm:h-80 overflow-hidden">
              <SafeImage
                src={professionals.image}
                alt={professionals.imageAlt}
                fallbackLabel={professionals.title}
                className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#780000] via-[#780000]/20 to-transparent" />
            </div>

            <div className="p-8 sm:p-10 pt-4 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#FDF0D5]/75">
                  <span className="tabular-nums font-semibold text-[#FDF0D5]">
                    {professionals.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{professionals.audience}</span>
                  <span aria-hidden="true">·</span>
                  <span>{professionals.sessionStyle}</span>
                </div>

                <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#FDF0D5]">
                  {professionals.title}
                </h3>

                <p className="mt-3 text-base text-[#FDF0D5]/86 leading-relaxed">
                  {professionals.description}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-[#FDF0D5]/88">
                  {professionals.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-2 w-1.5 h-1.5 bg-[#FDF0D5] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[#FDF0D5]/20 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#FDF0D5]/75">
                  {professionals.recommendedLevels}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectCategory(professionals.id)}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#FDF0D5] bg-[#003049] hover:bg-[#002133] rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>{professionals.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.article>

          {/* JOURNEY 04 — GERMAN FOR IMMIGRATION: Architectural Cream Gallery Panel */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-white border border-[#003049]/14 flex flex-col justify-between overflow-hidden"
          >
            <div className="p-8 sm:p-9 pb-6">
              <div className="flex items-center justify-between text-xs text-[#003049]/65">
                <span className="tabular-nums font-semibold text-[#C1121F]">
                  {immigration.index} · {immigration.audience}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#003049]">
                {immigration.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-[#003049]/78 leading-relaxed">
                {immigration.description}
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-[#003049]/85">
                {immigration.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-2 w-1.5 h-1.5 bg-[#669BBC] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onSelectCategory(immigration.id)}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#FDF0D5] bg-[#C1121F] hover:bg-[#780000] rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>{immigration.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative h-60 sm:h-64 overflow-hidden mt-2">
              <SafeImage
                src={immigration.image}
                alt={immigration.imageAlt}
                fallbackLabel={immigration.title}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
