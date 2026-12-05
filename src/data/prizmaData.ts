import heroClassroomImg from '../assets/images/hero_online_german_class_1795777026243.jpg';
import journeyKidsImg from '../assets/images/journey_kids_german_1795777024464.jpg';
import journeyStudentsImg from '../assets/images/journey_students_german_1795777026519.jpg';
import journeyProfessionalsImg from '../assets/images/journey_professionals_german_1795777031118.jpg';
import journeyImmigrationImg from '../assets/images/journey_immigration_german_1795777029085.jpg';
import liveClassroomImg from '../assets/images/classroom_live_session_1795777028113.jpg';
import globalGermanyImg from '../assets/images/global_germany_architecture_1795777032038.jpg';

export const ASSETS = {
  heroClassroom: heroClassroomImg,
  journeyKids: journeyKidsImg,
  journeyStudents: journeyStudentsImg,
  journeyProfessionals: journeyProfessionalsImg,
  journeyImmigration: journeyImmigrationImg,
  liveClassroom: liveClassroomImg,
  globalGermany: globalGermanyImg,
} as const;

export type LearningCategoryId =
  | 'German for Kids'
  | 'German for Students'
  | 'German for Working Professionals'
  | 'German for Immigration';

export interface LearningJourney {
  id: LearningCategoryId;
  index: string;
  audience: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  image: string;
  imageAlt: string;
  recommendedLevels: string;
  sessionStyle: string;
}

export const LEARNING_JOURNEYS: LearningJourney[] = [
  {
    id: 'German for Kids',
    index: '01',
    audience: 'Young Learners',
    title: 'German for Kids',
    subtitle: 'Curiosity-led language habits built early through play, sound, and guided conversation.',
    description:
      'Designed specifically for school-age learners, our live sessions turn German vocabulary, pronunciation, and everyday expressions into joyful interactive discovery.',
    highlights: [
      'Engaging and age-appropriate learning built for young attention spans',
      'Interactive vocabulary games, storytelling, and guided speaking activities',
      'Supportive Indian German trainers who nurture natural confidence from day one',
    ],
    ctaLabel: "Explore Kids' German Classes",
    image: ASSETS.journeyKids,
    imageAlt:
      'Young Indian student smiling with headphones while practising German vocabulary cards during a live online class',
    recommendedLevels: 'Foundation · Fit in Deutsch A1–A2',
    sessionStyle: 'Visual stories, games & speaking drills',
  },
  {
    id: 'German for Students',
    index: '02',
    audience: 'School & University Learners',
    title: 'German for Students',
    subtitle: 'Structured academic German training aligned with international proficiency frameworks.',
    description:
      'Whether supporting school curricula or preparing language foundations for higher-education aspirations, students progress systematically across every core skill.',
    highlights: [
      'German language preparation aligned with academic goals and university readiness',
      'Structured CEFR proficiency-level progression from A1 through advanced stages',
      'Balanced live practice across speaking, listening, reading, and writing',
    ],
    ctaLabel: 'Explore Student Courses',
    image: ASSETS.journeyStudents,
    imageAlt:
      'Indian university student taking structured German study notes beside a live online classroom session',
    recommendedLevels: 'CEFR A1 to C1 Progression',
    sessionStyle: 'Structured grammar, comprehension & speaking',
  },
  {
    id: 'German for Working Professionals',
    index: '03',
    audience: 'Career-Focused Adults',
    title: 'German for Working Professionals',
    subtitle: 'Practical workplace German built around busy workdays and global team collaboration.',
    description:
      'Fit consistent German training into your professional calendar with evening or weekend sessions focused on real workplace conversations and structured clarity.',
    highlights: [
      'Flexible online learning schedules tailored for working hours',
      'Practical workplace communication for meetings, emails, and client calls',
      'Professional vocabulary and live conversation practice with trainer feedback',
    ],
    ctaLabel: 'Upgrade Your Language Skills',
    image: ASSETS.journeyProfessionals,
    imageAlt:
      'Indian working professional participating in an evening online German conversation class from a home office',
    recommendedLevels: 'A1 Foundations to B2/C1 Professional',
    sessionStyle: 'Weekday evening & weekend live cohorts',
  },
  {
    id: 'German for Immigration',
    index: '04',
    audience: 'Relocation & Everyday Integration',
    title: 'German for Immigration',
    subtitle: 'Goal-oriented proficiency preparation for everyday life and relocation language milestones.',
    description:
      'Build real-world German fluency systematically according to the proficiency milestones required for international living, daily administration, and community integration.',
    highlights: [
      'German language preparation structured for immigration-related language goals',
      'Step-by-step progression aligned with recognised CEFR proficiency benchmarks',
      'Intensive speaking and everyday communication practice for real-life scenarios',
    ],
    ctaLabel: 'Start Learning German',
    image: ASSETS.journeyImmigration,
    imageAlt:
      'Young Indian couple practising German dialogues together at home with workbooks and an online classroom laptop',
    recommendedLevels: 'Structured A1 · A2 · B1 · B2 Milestones',
    sessionStyle: 'Real-life dialogues & proficiency readiness',
  },
];

export interface CefrLevel {
  code: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  stage: string;
  germanTitle: string;
  summary: string;
  canDo: string[];
  idealFor: string;
  sampleGerman: string;
  sampleEnglish: string;
  contextLabel: string;
}

export const CEFR_LEVELS: CefrLevel[] = [
  {
    code: 'A1',
    stage: 'Beginner',
    germanTitle: 'Anfänger',
    summary:
      'Build your foundational German ear and voice. Learn core grammar structures, everyday greetings, numbers, and how to introduce yourself clearly.',
    canDo: [
      'Introduce yourself, your family, and your daily routine in clear sentences',
      'Understand slow, articulated everyday expressions and basic written notices',
      'Ask and answer practical questions about shopping, travel, and schedules',
    ],
    idealFor: 'Complete beginners, kids starting out, and first-step immigration learners',
    sampleGerman: 'Guten Tag! Ich heiße Ananya und ich lerne online Deutsch bei Prizma Academy.',
    sampleEnglish: 'Good day! My name is Ananya and I am learning German online at Prizma Academy.',
    contextLabel: 'Everyday Introduction',
  },
  {
    code: 'A2',
    stage: 'Elementary',
    germanTitle: 'Grundlagen',
    summary:
      'Move beyond memorised phrases into natural short conversations about work, hobbies, past experiences, and day-to-day errands.',
    canDo: [
      'Describe your background, studies, work routine, and immediate surroundings',
      'Handle routine social exchanges, appointments, and travel conversations',
      'Read short articles, personal emails, and everyday workplace messages',
    ],
    idealFor: 'School students, early-stage professionals, and A1 graduates building momentum',
    sampleGerman: 'Am Wochenende möchte ich mehr sprechen üben und neue Vokabeln für meinen Beruf lernen.',
    sampleEnglish: 'At the weekend I would like to practise speaking more and learn new vocabulary for my profession.',
    contextLabel: 'Routine & Goals',
  },
  {
    code: 'B1',
    stage: 'Intermediate',
    germanTitle: 'Mittelstufe',
    summary:
      'Achieve independent everyday communication. Express opinions, narrate events, and handle most travel, academic, and workplace situations with confidence.',
    canDo: [
      'Participate actively in discussions on familiar work, study, and cultural topics',
      'Connect ideas logically in written emails, reports, and personal narratives',
      'Understand main points of clear standard speech, podcasts, and workplace briefings',
    ],
    idealFor: 'University applicants, working professionals, and key relocation language milestones',
    sampleGerman: 'Obwohl Deutsch am Anfang ungewohnt war, kann ich heute sicher über meine beruflichen Ziele sprechen.',
    sampleEnglish: 'Although German felt unfamiliar at first, today I can speak confidently about my professional goals.',
    contextLabel: 'Independent Expression',
  },
  {
    code: 'B2',
    stage: 'Upper Intermediate',
    germanTitle: 'Gute Mittelstufe',
    summary:
      'Communicate fluently and spontaneously with native speakers. Understand complex arguments, specialised workplace contexts, and nuanced discussions.',
    canDo: [
      'Present structured arguments, evaluate viewpoints, and collaborate in professional meetings',
      'Comprehend complex technical or academic texts and contemporary German media',
      'Write detailed, well-structured essays, proposals, and formal correspondence',
    ],
    idealFor: 'Higher education preparation, international teams, and advanced workplace readiness',
    sampleGerman: 'Durch regelmäßige Konversationsrunden lassen sich selbst komplexe Fachthemen präzise und flüssig vermitteln.',
    sampleEnglish: 'Through regular conversation sessions, even complex specialist topics can be communicated precisely and fluently.',
    contextLabel: 'Professional & Academic Fluency',
  },
  {
    code: 'C1',
    stage: 'Advanced',
    germanTitle: 'Fortgeschritten',
    summary:
      'Operate effectively in demanding academic and professional environments with natural phrasing, idiomatic awareness, and effortless comprehension.',
    canDo: [
      'Speak fluently and spontaneously without searching noticeably for expressions',
      'Grasp implicit meaning in demanding lectures, long reports, and academic literature',
      'Produce clear, polished, stylistically appropriate writing on complex subjects',
    ],
    idealFor: 'German-taught university degrees, leadership roles, and specialist professions',
    sampleGerman: 'Ein tiefes Sprachverständnis eröffnet nicht nur akademische Perspektiven, sondern auch echten kulturellen Austausch.',
    sampleEnglish: 'A deep command of language opens not only academic perspectives, but also genuine cultural exchange.',
    contextLabel: 'Academic & Executive Precision',
  },
  {
    code: 'C2',
    stage: 'Mastery',
    germanTitle: 'Exzellente Kenntnisse',
    summary:
      'Near-native precision and nuance across virtually any spoken or written context—from literature and research to high-stakes international communication.',
    canDo: [
      'Synthesise information from diverse spoken and written German sources seamlessly',
      'Express subtle shades of meaning, tone, and register with complete accuracy',
      'Engage effortlessly in fast-paced debates, negotiations, and scholarly discourse',
    ],
    idealFor: 'Advanced scholars, translators, trainers, and long-term mastery seekers',
    sampleGerman: 'Sprache ist weit mehr als Grammatik; sie prägt die Art, wie wir Zusammenhänge durchdringen und Ideen teilen.',
    sampleEnglish: 'Language is far more than grammar; it shapes the way we grasp context and share ideas.',
    contextLabel: 'Nuanced Mastery',
  },
];

export interface ClassroomFeature {
  title: string;
  description: string;
}

export const CLASSROOM_FEATURES: ClassroomFeature[] = [
  {
    title: 'Professional Indian German Trainers',
    description:
      'Learn from trainers who understand both German linguistic precision and the exact learning patterns of Indian speakers.',
  },
  {
    title: 'Interactive Live Video Classes',
    description:
      'Real-time visual classrooms where every learner participates actively—never passive pre-recorded monologues.',
  },
  {
    title: 'Live Speaking Practice',
    description:
      'Dedicated pronunciation coaching, guided role-plays, and conversation prompts integrated into every single session.',
  },
  {
    title: 'Digital Learning Materials',
    description:
      'Curated worksheets, structured grammar summaries, and vocabulary builders accessible neatly between classes.',
  },
  {
    title: 'Student-Trainer Interaction',
    description:
      'Direct doubt resolution, attentive pronunciation correction, and constructive feedback tailored to your pace.',
  },
  {
    title: 'Online Learning Convenience',
    description:
      'Join from home, hostel, or office across India and abroad with zero commute and consistent scheduling.',
  },
];

export interface WhyPrizmaItem {
  number: string;
  title: string;
  detail: string;
  focusTag: string;
}

export const WHY_PRIZMA_ITEMS: WhyPrizmaItem[] = [
  {
    number: '01',
    title: 'Indian German Language Trainers',
    detail:
      'Experienced Indian trainers bridge English and Indian language habits smoothly into authentic German structure, making grammar intuitive from the very first week.',
    focusTag: 'Cultural & Linguistic Clarity',
  },
  {
    number: '02',
    title: 'Personalised Learning Support',
    detail:
      'Whether you are a school student, working engineer, or relocation aspirant, guidance adapts around your target CEFR level, schedule, and speaking confidence.',
    focusTag: 'Goal-Aligned Mentoring',
  },
  {
    number: '03',
    title: 'Interactive Online Classes',
    detail:
      'Small-group and guided live sessions ensure you speak German aloud in every class rather than watching slides silently from the sidelines.',
    focusTag: 'Active Participation',
  },
  {
    number: '04',
    title: 'Flexible Learning Options',
    detail:
      'Choose morning, evening, or weekend learning slots designed to fit naturally alongside school timetables, university lectures, or full-time careers.',
    focusTag: 'Schedule Harmony',
  },
  {
    number: '05',
    title: 'Structured Course Materials',
    detail:
      'Follow a disciplined CEFR-aligned syllabus with clear weekly milestones, digital study guides, listening drills, and progressive revision exercises.',
    focusTag: 'CEFR A1–C2 Syllabus',
  },
  {
    number: '06',
    title: 'Speaking and Conversation Practice',
    detail:
      'Build real spoken fluency through everyday scenarios—ordering, interviewing, presenting ideas, and navigating German-speaking environments naturally.',
    focusTag: 'Confidence in Speech',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const LEARNING_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Choose Your German Course',
    description:
      'Select the programme aligned with your audience track—Kids, Students, Working Professionals, or Immigration—and your target CEFR proficiency level.',
  },
  {
    step: '02',
    title: 'Connect With Your Trainer',
    description:
      'Join a guided demo or onboarding consultation to assess your current familiarity with German and finalise a comfortable learning schedule.',
  },
  {
    step: '03',
    title: 'Attend Interactive Online Classes',
    description:
      'Log in from your laptop for live, structured sessions combining grammar clarity, listening exercises, and direct spoken interaction.',
  },
  {
    step: '04',
    title: 'Practise, Improve and Progress',
    description:
      'Reinforce each lesson with structured digital study notes, regular speaking practice, and milestone check-ins as you advance through A1 to C2.',
  },
];

export interface LearnerSpotlight {
  id: string;
  track: string;
  headline: string;
  experienceSummary: string;
  classroomFocus: string;
  milestonePath: string;
  previewChapterIndex: number;
  image: string;
  imageAlt: string;
}

export const LEARNER_SPOTLIGHTS: LearnerSpotlight[] = [
  {
    id: 'kids',
    track: 'Young Learners Track',
    headline: 'Building a natural ear for German through interactive discovery',
    experienceSummary:
      'Young learners thrive when language feels alive. Sessions pair visual flashcards, short spoken dialogues, and encouraging trainer guidance so children begin forming real German sentences comfortably.',
    classroomFocus: 'Pronunciation games, everyday greetings & picture-led speaking',
    milestonePath: 'Foundation · A1 Junior Readiness',
    previewChapterIndex: 0,
    image: ASSETS.journeyKids,
    imageAlt: 'Child smiling and speaking during a live online German class',
  },
  {
    id: 'students',
    track: 'Academic Track',
    headline: 'Systematic CEFR preparation for higher education aspirations',
    experienceSummary:
      'College and school learners follow a disciplined progression across grammar, listening comprehension, structured writing, and spoken fluency—building long-term academic readiness step by step.',
    classroomFocus: 'Four-skill CEFR training · Structured exercises & speaking drills',
    milestonePath: 'A1 → A2 → B1 → B2 / C1 Academic Pathway',
    previewChapterIndex: 1,
    image: ASSETS.journeyStudents,
    imageAlt: 'University student taking German notes in a live online session',
  },
  {
    id: 'professionals',
    track: 'Working Professionals Track',
    headline: 'Consistent after-work sessions built for workplace communication',
    experienceSummary:
      'Designed around demanding schedules, sessions concentrate on clear spoken interaction, workplace vocabulary, and practical conversational scenarios professionals actually encounter.',
    classroomFocus: 'Workplace dialogues, structured listening & flexible timing',
    milestonePath: 'A1 Foundations to B2 Professional Fluency',
    previewChapterIndex: 2,
    image: ASSETS.journeyProfessionals,
    imageAlt: 'Working professional speaking during an evening online German lesson',
  },
  {
    id: 'immigration',
    track: 'Relocation & Everyday Track',
    headline: 'Everyday German fluency for real-world relocation goals',
    experienceSummary:
      'Learners preparing for relocation focus on practical daily communication—appointments, neighbourhood conversations, formal correspondence, and structured proficiency preparation.',
    classroomFocus: 'Everyday scenarios, listening clarity & CEFR milestone readiness',
    milestonePath: 'Targeted A1 · A2 · B1 · B2 Progression',
    previewChapterIndex: 3,
    image: ASSETS.journeyImmigration,
    imageAlt: 'Young Indian couple studying German together with workbooks and laptop',
  },
];

export interface GlobalOpportunity {
  index: string;
  title: string;
  description: string;
}

export const GLOBAL_OPPORTUNITIES: GlobalOpportunity[] = [
  {
    index: '01',
    title: 'Higher Education Aspirations',
    description:
      'Prepare your linguistic foundation for German-speaking universities, academic exchanges, and international study environments across Germany, Austria, and Switzerland.',
  },
  {
    index: '02',
    title: 'International Career Opportunities',
    description:
      'Strengthen your professional profile across engineering, healthcare, technology, research, and multinational organisations connected with German-speaking economies.',
  },
  {
    index: '03',
    title: 'Professional Communication',
    description:
      'Collaborate more effectively with German-speaking colleagues, stakeholders, and clients through clearer pronunciation, cultural etiquette, and structured expression.',
  },
  {
    index: '04',
    title: 'Cultural Understanding',
    description:
      'Experience European cinema, literature, engineering heritage, music, and everyday social nuances directly in their original language.',
  },
  {
    index: '05',
    title: 'Personal Development',
    description:
      'Sharpen memory, structured thinking, and cross-cultural adaptability through the rewarding discipline of mastering a new global language.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How can I enrol in an online German course?',
    answer:
      'You can begin by submitting the enquiry form below or booking a demo class. Our academic guidance team will connect with you to understand your learning objective, current level, and convenient timings before confirming your course enrolment.',
  },
  {
    question: 'Which German proficiency levels are available?',
    answer:
      'Prizma Academy offers structured online German training across all six Common European Framework of Reference (CEFR) levels: A1 (Beginner), A2 (Elementary), B1 (Intermediate), B2 (Upper Intermediate), C1 (Advanced), and C2 (Mastery).',
  },
  {
    question: 'Are classes conducted live?',
    answer:
      'Yes. All our German language programmes are delivered through live, interactive online classes led by experienced Indian German trainers. Every session includes real-time explanation, speaking practice, and direct doubt clarification.',
  },
  {
    question: 'Can working professionals attend flexible classes?',
    answer:
      'Absolutely. We offer dedicated flexible schedules—including weekday morning, weekday evening, and weekend options—designed so working professionals can maintain steady progress alongside their office commitments.',
  },
  {
    question: 'Do you offer German classes for kids?',
    answer:
      'Yes. Our German for Kids programme uses age-appropriate lesson pacing, interactive visual vocabulary activities, pronunciation games, and guided speaking exercises to make learning German engaging and natural for young learners.',
  },
  {
    question: 'How can I choose the right course?',
    answer:
      'If you are unsure whether to start at A1 or join an intermediate level, simply select "Unsure – Guide Me" in the enquiry form or book a demo session. Our trainers will help match your current familiarity and personal goals to the ideal course.',
  },
  {
    question: 'How can I book a demo class?',
    answer:
      'Click "Book Your Demo Class" in the conversion section at the bottom of the page, fill in your name, contact details, learning category, and preferred schedule, and submit your request. Our team will coordinate a convenient live demo slot with a German trainer.',
  },
];

export interface PreviewChapter {
  id: string;
  label: string;
  level: string;
  duration: string;
  trainerNote: string;
  germanLine: string;
  englishLine: string;
  studentResponseGerman: string;
  studentResponseEnglish: string;
  image: string;
  imageAlt: string;
}

export const CLASSROOM_PREVIEW_CHAPTERS: PreviewChapter[] = [
  {
    id: 'kids-session',
    label: 'Kids Interactive Vocabulary',
    level: 'Foundation · A1 Junior',
    duration: '0:45',
    trainerNote:
      'Visual card prompts encourage young learners to speak full phrases aloud with immediate, warm pronunciation coaching.',
    germanLine: 'Hallo! Was ist das auf dem Bild? Ist das ein Apfel?',
    englishLine: 'Hello! What is that in the picture? Is that an apple?',
    studentResponseGerman: 'Ja! Das ist ein roter Apfel.',
    studentResponseEnglish: 'Yes! That is a red apple.',
    image: ASSETS.journeyKids,
    imageAlt: 'Young Indian learner practising German flashcards online',
  },
  {
    id: 'live-group',
    label: 'Live Trainer Walkthrough',
    level: 'CEFR A1–A2 Live Class',
    duration: '1:10',
    trainerNote:
      'Clear grammar breakdowns in small interactive classes with structured slides and real-time learner participation.',
    germanLine: 'Guten Tag zusammen! Wie geht es Ihnen heute?',
    englishLine: 'Good day everyone! How are you doing today?',
    studentResponseGerman: 'Mir geht es sehr gut, danke. Heute üben wir neue Dialoge.',
    studentResponseEnglish: 'I am doing very well, thank you. Today we are practising new dialogues.',
    image: ASSETS.liveClassroom,
    imageAlt: 'Over-the-shoulder view of live online German class with Indian trainer',
  },
  {
    id: 'workplace-dialogue',
    label: 'Workplace Conversation',
    level: 'CEFR B1–B2 Professionals',
    duration: '1:05',
    trainerNote:
      'Practical role-play practice for scheduling project updates, presenting milestones, and communicating clearly at work.',
    germanLine: 'Könnten wir das Projekt-Update morgen um zehn Uhr besprechen?',
    englishLine: 'Could we discuss the project update tomorrow at ten o’clock?',
    studentResponseGerman: 'Ja, sehr gern. Ich bereite die wichtigsten Punkte vor.',
    studentResponseEnglish: 'Yes, gladly. I will prepare the key points.',
    image: ASSETS.journeyProfessionals,
    imageAlt: 'Working professional attending an evening live German conversation class',
  },
  {
    id: 'everyday-relocation',
    label: 'Everyday Communication',
    level: 'CEFR A2–B1 Relocation Focus',
    duration: '0:55',
    trainerNote:
      'Everyday dialogues covering appointments, city life, and clear listening comprehension for real-world confidence.',
    germanLine: 'Entschuldigung, ich habe heute einen Termin um elf Uhr.',
    englishLine: 'Excuse me, I have an appointment today at eleven o’clock.',
    studentResponseGerman: 'Herzlich willkommen! Bitte nehmen Sie kurz Platz.',
    studentResponseEnglish: 'Welcome! Please take a seat for a moment.',
    image: ASSETS.journeyImmigration,
    imageAlt: 'Couple studying German everyday dialogues online',
  },
];
