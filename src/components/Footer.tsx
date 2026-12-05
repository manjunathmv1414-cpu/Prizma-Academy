import { useState } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { type LearningCategoryId } from '../data/prizmaData';

interface FooterProps {
  onSelectCategory: (category: LearningCategoryId) => void;
  onBookDemo: () => void;
}

type LegalModalType = 'privacy' | 'terms' | null;

export function Footer({ onSelectCategory, onBookDemo }: FooterProps) {
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  return (
    <>
      <footer className="bg-[#002133] text-[#FDF0D5] border-t-2 border-[#C1121F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <BrandMark variant="footer" />
              <p className="mt-5 text-sm text-[#FDF0D5]/75 leading-relaxed max-w-sm">
                Prizma Academy – Language House is an online German language training
                platform offering structured CEFR A1 to C2 programmes for kids, students,
                working professionals, and immigration learners.
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={onBookDemo}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#FDF0D5] hover:text-[#669BBC] transition-colors cursor-pointer"
                >
                  <span>Book Your Online Demo Class</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C1121F]" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Course Categories */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-[#669BBC]">
                German Programmes
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#FDF0D5]/80">
                {(
                  [
                    'German for Kids',
                    'German for Students',
                    'German for Working Professionals',
                    'German for Immigration',
                  ] as LearningCategoryId[]
                ).map((cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => onSelectCategory(cat)}
                      className="hover:text-[#FDF0D5] transition-colors text-left cursor-pointer"
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-[#669BBC]">
                Explore
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#FDF0D5]/80">
                <li>
                  <a href="#top" className="hover:text-[#FDF0D5] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#learn-german" className="hover:text-[#FDF0D5] transition-colors">
                    CEFR Roadmap
                  </a>
                </li>
                <li>
                  <a href="#classroom" className="hover:text-[#FDF0D5] transition-colors">
                    Online Classroom
                  </a>
                </li>
                <li>
                  <a href="#why-prizma" className="hover:text-[#FDF0D5] transition-colors">
                    About Prizma
                  </a>
                </li>
                <li>
                  <a href="#stories" className="hover:text-[#FDF0D5] transition-colors">
                    Student Experiences
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#FDF0D5] transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Admissions Desk & Official Channels */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-[#669BBC]">
                Admissions & Contact
              </h3>
              <p className="mt-4 text-sm text-[#FDF0D5]/78 leading-relaxed">
                All course consultations, level assessments, and demo bookings are handled
                directly through our official Online Admissions Desk.
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FDF0D5]/85">
                <li>
                  <a
                    href="#enquire"
                    className="underline underline-offset-4 hover:text-[#669BBC] transition-colors"
                  >
                    Submit Course Enquiry Form
                  </a>
                </li>
                <li className="text-xs text-[#FDF0D5]/65">
                  Live Online Training · Weekday & Weekend Batches
                </li>
              </ul>

              <div className="mt-6 pt-5 border-t border-[#FDF0D5]/12 flex items-center gap-4 text-xs font-medium text-[#FDF0D5]/70">
                <a
                  href="#enquire"
                  className="hover:text-[#FDF0D5] transition-colors"
                >
                  Instagram
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="#enquire"
                  className="hover:text-[#FDF0D5] transition-colors"
                >
                  LinkedIn
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="#enquire"
                  className="hover:text-[#FDF0D5] transition-colors"
                >
                  YouTube
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="mt-14 pt-8 border-t border-[#FDF0D5]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FDF0D5]/65">
            <p>© {new Date().getFullYear()} Prizma Academy – Language House. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-[#FDF0D5] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-[#FDF0D5] transition-colors cursor-pointer"
              >
                Terms and Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy Policy / Terms & Conditions Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={legalModal === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#002133]/85 backdrop-blur-sm"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-2xl bg-[#FBF7EE] text-[#003049] rounded-sm border border-[#003049]/15 p-7 sm:p-9 max-h-[82vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#003049]/12">
              <h3 className="font-display text-xl font-bold text-[#003049]">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close legal notice"
                className="w-9 h-9 inline-flex items-center justify-center text-[#003049]/70 hover:text-[#003049] rounded-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {legalModal === 'privacy' ? (
              <div className="mt-5 space-y-4 text-sm text-[#003049]/80 leading-relaxed">
                <p>
                  Prizma Academy – Language House respects your privacy. Personal details
                  submitted through our course enquiry or demo booking forms (including
                  name, phone number, email address, and learning preferences) are used
                  exclusively to respond to your academic enquiry, coordinate live demo
                  sessions, and share relevant course schedules.
                </p>
                <p>
                  We do not sell or distribute learner enquiry details to unrelated third
                  parties. Learner testimonials, photographs, or progress stories are
                  published only with explicit learner or guardian authorisation.
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4 text-sm text-[#003049]/80 leading-relaxed">
                <p>
                  Enrolment in Prizma Academy – Language House online German programmes is
                  confirmed upon schedule finalisation with our academic admissions team.
                  Course curricula follow CEFR A1 to C2 language proficiency standards.
                </p>
                <p>
                  Prizma Academy provides structured language instruction and conversation
                  training. External examination results, university admissions,
                  employment decisions, and immigration approvals remain governed solely by
                  the respective official bodies and institutions.
                </p>
              </div>
            )}

            <div className="mt-7 pt-5 border-t border-[#003049]/12 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-5 py-2.5 text-xs font-semibold text-[#FDF0D5] bg-[#003049] hover:bg-[#002133] rounded-sm transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
