import { useState, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  type LearningCategoryId,
  type CefrLevel,
} from '../data/prizmaData';

export type EnquiryMode = 'demo' | 'enquiry';

interface FaqAndConversionProps {
  preselectedCategory: LearningCategoryId | '';
  preselectedLevel: CefrLevel['code'] | '';
  enquiryMode: EnquiryMode;
  onModeChange: (mode: EnquiryMode) => void;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  category: string;
  currentLevel: string;
  schedule: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  category?: string;
  currentLevel?: string;
  schedule?: string;
}

const CATEGORY_OPTIONS: LearningCategoryId[] = [
  'German for Kids',
  'German for Students',
  'German for Working Professionals',
  'German for Immigration',
];

const LEVEL_OPTIONS = [
  'Complete Beginner (New to German)',
  'A1 – Beginner',
  'A2 – Elementary',
  'B1 – Intermediate',
  'B2 – Upper Intermediate',
  'C1 – Advanced',
  'C2 – Mastery',
  'Unsure – Please Guide Me',
];

const SCHEDULE_OPTIONS = [
  'Weekday Mornings',
  'Weekday Evenings',
  'Weekend Batches',
  'Flexible / Personalised Schedule',
];

export function FaqAndConversion({
  preselectedCategory,
  preselectedLevel,
  enquiryMode,
  onModeChange,
}: FaqAndConversionProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    category: preselectedCategory || '',
    currentLevel: '',
    schedule: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    referenceId: string;
    mode: EnquiryMode;
    data: FormState;
  } | null>(null);

  useEffect(() => {
    if (preselectedCategory) {
      setForm((prev) => ({ ...prev, category: preselectedCategory }));
      setSubmittedRecord(null);
    }
  }, [preselectedCategory]);

  useEffect(() => {
    if (preselectedLevel) {
      const matched =
        LEVEL_OPTIONS.find((opt) => opt.startsWith(preselectedLevel)) ?? '';
      if (matched) {
        setForm((prev) => ({ ...prev, currentLevel: matched }));
        setSubmittedRecord(null);
      }
    }
  }, [preselectedLevel]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      next.phone = 'Please enter a valid phone number (7 to 15 digits).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.category) {
      next.category = 'Please choose a learning category.';
    }
    if (!form.currentLevel) {
      next.currentLevel = 'Please select your current German level.';
    }
    if (!form.schedule) {
      next.schedule = 'Please select a preferred learning schedule.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const refSuffix = String(Date.now()).slice(-5);
    setSubmittedRecord({
      referenceId: `PRZ-${refSuffix}`,
      mode: enquiryMode,
      data: { ...form },
    });
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setErrors({});
    setForm({
      fullName: '',
      phone: '',
      email: '',
      category: '',
      currentLevel: '',
      schedule: '',
    });
  };

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <>
      {/* SECTION 9: FREQUENTLY ASKED QUESTIONS */}
      <section
        id="faq"
        className="bg-[#FBF7EE] text-[#003049] py-20 lg:py-28 border-t border-[#003049]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Intro */}
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="text-sm font-medium text-[#C1121F] mb-3">
                Frequently Asked Questions
              </p>
              <h2
                className="font-display font-bold tracking-tight text-[#003049] leading-[1.14]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
              >
                Clear Answers Before You Begin
              </h2>
              <p className="mt-4 text-base text-[#003049]/78 leading-relaxed">
                Everything you need to know about live classes, proficiency levels,
                flexible schedules, and booking your German demo session.
              </p>
              <a
                href="#enquire"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#C1121F] hover:text-[#780000] transition-colors whitespace-nowrap"
              >
                <span>Still have a question? Enquire directly</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            {/* Right Interactive Accordion */}
            <div className="lg:col-span-8 divide-y divide-[#003049]/14 border-y border-[#003049]/14">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                const buttonId = `faq-trigger-${idx}`;
                const panelId = `faq-panel-${idx}`;

                return (
                  <div key={item.question} className="py-1">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left group cursor-pointer"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="text-xs tabular-nums font-semibold text-[#C1121F] shrink-0">
                            0{idx + 1}
                          </span>
                          <span className="font-display text-base sm:text-lg font-semibold text-[#003049] group-hover:text-[#C1121F] transition-colors">
                            {item.question}
                          </span>
                        </span>

                        <ChevronDown
                          className={`w-5 h-5 text-[#003049]/65 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#C1121F]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pl-8 sm:pl-9 pr-6 text-sm sm:text-base text-[#003049]/80 leading-relaxed max-w-2xl">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: PREMIUM CONVERSION SECTION */}
      <section
        id="enquire"
        className="relative bg-gradient-to-br from-[#003049] via-[#002133] to-[#780000] text-[#FDF0D5] py-20 lg:py-28 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Conversion Narrative & Mode CTAs */}
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#669BBC] mb-4">
                Prizma Academy · Admissions & Demo Desk
              </p>

              <h2
                className="font-display font-bold tracking-tight text-[#FDF0D5] leading-[1.08]"
                style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.35rem)' }}
              >
                Your German Learning Journey Starts Here.
              </h2>

              <p className="mt-5 text-base sm:text-lg text-[#FDF0D5]/85 leading-relaxed max-w-md">
                Take the first step towards better communication, stronger language skills
                and new opportunities.
              </p>

              {/* Primary & Secondary Action Mode Triggers */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    onModeChange('demo');
                    setSubmittedRecord(null);
                  }}
                  className={`px-6 py-4 text-xs sm:text-sm font-semibold tracking-wide rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    enquiryMode === 'demo'
                      ? 'bg-[#C1121F] text-[#FDF0D5] hover:bg-[#9E0E19]'
                      : 'bg-[#C1121F]/85 text-[#FDF0D5] hover:bg-[#C1121F]'
                  }`}
                >
                  BOOK YOUR DEMO CLASS
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onModeChange('enquiry');
                    setSubmittedRecord(null);
                  }}
                  className={`px-6 py-4 text-xs sm:text-sm font-semibold tracking-wide rounded-sm border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    enquiryMode === 'enquiry'
                      ? 'bg-[#FDF0D5] text-[#003049] border-[#FDF0D5]'
                      : 'border-[#FDF0D5]/45 text-[#FDF0D5] hover:border-[#FDF0D5] hover:bg-[#FDF0D5]/10'
                  }`}
                >
                  ENQUIRE NOW
                </button>
              </div>

              {/* Concise What Happens Next List */}
              <div className="mt-10 pt-8 border-t border-[#FDF0D5]/16 space-y-4 text-sm text-[#FDF0D5]/82">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#669BBC]">
                  What Happens After You Submit
                </p>
                <div className="space-y-3">
                  <p>
                    <span className="font-semibold text-[#FDF0D5]">01. </span>
                    Personalised programme matching for Kids, Students, Professionals, or
                    Immigration goals.
                  </p>
                  <p>
                    <span className="font-semibold text-[#FDF0D5]">02. </span>
                    Level recommendation across CEFR A1–C2 based on your current background.
                  </p>
                  <p>
                    <span className="font-semibold text-[#FDF0D5]">03. </span>
                    Convenient live online demo slot coordinated around your preferred
                    schedule.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Interactive Enquiry Form */}
            <div className="lg:col-span-7 bg-[#FBF7EE] text-[#003049] p-7 sm:p-10 rounded-sm border border-[#FDF0D5]/20 shadow-xl">
              {submittedRecord ? (
                <div className="py-6">
                  <div className="flex items-center gap-3 text-[#003049]">
                    <CheckCircle2
                      className="w-7 h-7 text-[#C1121F] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-semibold uppercase tracking-wide text-[#C1121F]">
                      Request Confirmed · Reference {submittedRecord.referenceId}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-[#003049]">
                    {submittedRecord.mode === 'demo'
                      ? 'Your Demo Class Request Is Ready'
                      : 'Thank You for Your Course Enquiry'}
                  </h3>

                  <p className="mt-3 text-base text-[#003049]/80 leading-relaxed">
                    Thank you, <span className="font-semibold text-[#003049]">{submittedRecord.data.fullName}</span>.
                    Our Prizma Academy academic guidance team will review your selected
                    track and connect with you regarding upcoming live online German batch
                    options.
                  </p>

                  <dl className="mt-7 pt-6 border-t border-[#003049]/12 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="text-xs text-[#003049]/60">Learning Category</dt>
                      <dd className="mt-0.5 font-semibold text-[#003049]">
                        {submittedRecord.data.category}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#003049]/60">Current German Level</dt>
                      <dd className="mt-0.5 font-semibold text-[#003049]">
                        {submittedRecord.data.currentLevel}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#003049]/60">Preferred Schedule</dt>
                      <dd className="mt-0.5 font-semibold text-[#003049]">
                        {submittedRecord.data.schedule}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#003049]/60">Contact Details</dt>
                      <dd className="mt-0.5 font-semibold text-[#003049] break-all">
                        {submittedRecord.data.email} · {submittedRecord.data.phone}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-8 pt-6 border-t border-[#003049]/12">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#003049] border border-[#003049]/25 hover:border-[#003049] rounded-sm transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>Submit Another Enquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="pb-6 border-b border-[#003049]/12 flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#003049]">
                        {enquiryMode === 'demo'
                          ? 'Book Your Live Demo Class'
                          : 'Course Enrolment & Guidance Enquiry'}
                      </h3>
                      <p className="mt-1 text-sm text-[#003049]/70">
                        Share your learning preferences and our trainers will guide your
                        next step.
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[#C1121F]">
                      All fields required
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="enq-fullname"
                        className="block text-xs font-semibold text-[#003049] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="enq-fullname"
                        type="text"
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="Enter your full name"
                        aria-invalid={Boolean(errors.fullName)}
                        className={`w-full px-4 py-3 text-sm bg-white border rounded-sm text-[#003049] placeholder:text-[#003049]/40 transition-colors focus:outline-none focus:border-[#003049] ${
                          errors.fullName ? 'border-[#C1121F]' : 'border-[#003049]/20'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C1121F]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="enq-phone"
                        className="block text-xs font-semibold text-[#003049] mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="enq-phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full px-4 py-3 text-sm bg-white border rounded-sm text-[#003049] placeholder:text-[#003049]/40 transition-colors focus:outline-none focus:border-[#003049] ${
                          errors.phone ? 'border-[#C1121F]' : 'border-[#003049]/20'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C1121F]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="enq-email"
                        className="block text-xs font-semibold text-[#003049] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="enq-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full px-4 py-3 text-sm bg-white border rounded-sm text-[#003049] placeholder:text-[#003049]/40 transition-colors focus:outline-none focus:border-[#003049] ${
                          errors.email ? 'border-[#C1121F]' : 'border-[#003049]/20'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C1121F]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    {/* Learning Category */}
                    <div>
                      <label
                        htmlFor="enq-category"
                        className="block text-xs font-semibold text-[#003049] mb-1.5"
                      >
                        Learning Category
                      </label>
                      <select
                        id="enq-category"
                        value={form.category}
                        onChange={(e) => updateField('category', e.target.value)}
                        aria-invalid={Boolean(errors.category)}
                        className={`w-full px-4 py-3 text-sm bg-white border rounded-sm text-[#003049] transition-colors focus:outline-none focus:border-[#003049] ${
                          errors.category ? 'border-[#C1121F]' : 'border-[#003049]/20'
                        }`}
                      >
                        <option value="">Select learning category</option>
                        {CATEGORY_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.category && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C1121F]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.category}</span>
                        </p>
                      )}
                    </div>

                    {/* Current German Level */}
                    <div>
                      <label
                        htmlFor="enq-level"
                        className="block text-xs font-semibold text-[#003049] mb-1.5"
                      >
                        Current German Level
                      </label>
                      <select
                        id="enq-level"
                        value={form.currentLevel}
                        onChange={(e) => updateField('currentLevel', e.target.value)}
                        aria-invalid={Boolean(errors.currentLevel)}
                        className={`w-full px-4 py-3 text-sm bg-white border rounded-sm text-[#003049] transition-colors focus:outline-none focus:border-[#003049] ${
                          errors.currentLevel ? 'border-[#C1121F]' : 'border-[#003049]/20'
                        }`}
                      >
                        <option value="">Select current level</option>
                        {LEVEL_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.currentLevel && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C1121F]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.currentLevel}</span>
                        </p>
                      )}
                    </div>

                    {/* Preferred Learning Schedule */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="enq-schedule"
                        className="block text-xs font-semibold text-[#003049] mb-1.5"
                      >
                        Preferred Learning Schedule
                      </label>
                      <select
                        id="enq-schedule"
                        value={form.schedule}
                        onChange={(e) => updateField('schedule', e.target.value)}
                        aria-invalid={Boolean(errors.schedule)}
                        className={`w-full px-4 py-3 text-sm bg-white border rounded-sm text-[#003049] transition-colors focus:outline-none focus:border-[#003049] ${
                          errors.schedule ? 'border-[#C1121F]' : 'border-[#003049]/20'
                        }`}
                      >
                        <option value="">Select preferred schedule</option>
                        {SCHEDULE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.schedule && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C1121F]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.schedule}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-7">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-semibold tracking-wide text-[#FDF0D5] bg-[#C1121F] hover:bg-[#780000] rounded-sm transition-colors duration-150 cursor-pointer"
                    >
                      <span>
                        {enquiryMode === 'demo'
                          ? 'Submit Demo Class Request'
                          : 'Submit Enquiry'}
                      </span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <p className="mt-3 text-xs text-[#003049]/62 text-center">
                      Your details are used solely to coordinate your German course
                      guidance and demo class with Prizma Academy.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
