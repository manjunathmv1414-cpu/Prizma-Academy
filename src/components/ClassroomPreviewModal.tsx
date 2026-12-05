import { useState, useEffect } from 'react';
import { X, Play, Pause, Volume2, ArrowRight } from 'lucide-react';
import { CLASSROOM_PREVIEW_CHAPTERS } from '../data/prizmaData';
import { SafeImage } from './SafeImage';

interface ClassroomPreviewModalProps {
  isOpen: boolean;
  initialChapterIndex: number;
  onClose: () => void;
  onBookDemo: () => void;
}

export function ClassroomPreviewModal({
  isOpen,
  initialChapterIndex,
  onClose,
  onBookDemo,
}: ClassroomPreviewModalProps) {
  const [chapterIndex, setChapterIndex] = useState(initialChapterIndex);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setChapterIndex(initialChapterIndex);
    setProgress(0);
    setIsPlaying(true);
  }, [initialChapterIndex, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !isPlaying) return;
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setChapterIndex((curr) => (curr + 1) % CLASSROOM_PREVIEW_CHAPTERS.length);
          return 0;
        }
        return prev + 2;
      });
    }, 180);
    return () => window.clearInterval(interval);
  }, [isOpen, isPlaying]);

  if (!isOpen) return null;

  const chapter = CLASSROOM_PREVIEW_CHAPTERS[chapterIndex] ?? CLASSROOM_PREVIEW_CHAPTERS[0];

  const speakDialogue = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const first = new SpeechSynthesisUtterance(chapter.germanLine);
      first.lang = 'de-DE';
      first.rate = 0.92;
      const second = new SpeechSynthesisUtterance(chapter.studentResponseGerman);
      second.lang = 'de-DE';
      second.rate = 0.95;
      window.speechSynthesis.speak(first);
      window.speechSynthesis.speak(second);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Online Classroom Interactive Preview"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#002133]/88 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-[#003049] text-[#FDF0D5] border border-[#FDF0D5]/18 rounded-sm overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="px-6 py-4 bg-[#002133] border-b border-[#FDF0D5]/12 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#669BBC]">
              Prizma Academy · Online Classroom Tour
            </p>
            <h3 className="font-display text-base sm:text-lg font-bold text-[#FDF0D5]">
              {chapter.label} — {chapter.level}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close classroom preview"
            className="w-10 h-10 inline-flex items-center justify-center text-[#FDF0D5]/80 hover:text-[#FDF0D5] hover:bg-[#FDF0D5]/10 rounded-sm transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visual Stage + Simulated Playback Progress */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 relative bg-[#002133] min-h-[260px] sm:min-h-[340px] overflow-hidden">
            <SafeImage
              src={chapter.image}
              alt={chapter.imageAlt}
              fallbackLabel={chapter.label}
              className={`w-full h-full object-cover transition-transform duration-700 ${
                isPlaying ? 'scale-105' : 'scale-100'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#002133]/92 via-transparent to-transparent" />

            {/* Playback Controls */}
            <div className="absolute bottom-0 inset-x-0 p-5">
              <div className="h-1 w-full bg-[#FDF0D5]/20 overflow-hidden mb-3">
                <div
                  className="h-full bg-[#C1121F] transition-all duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#C1121F] hover:bg-[#780000] text-[#FDF0D5] text-xs font-semibold rounded-sm transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        <span>Resume</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={speakDialogue}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#003049]/90 hover:bg-[#003049] border border-[#FDF0D5]/25 text-[#FDF0D5] text-xs font-semibold rounded-sm transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Hear German Dialogue</span>
                  </button>
                </div>

                <span className="text-xs tabular-nums text-[#FDF0D5]/75">
                  {chapter.duration}
                </span>
              </div>
            </div>
          </div>

          {/* Right Live Transcript Panel */}
          <div className="lg:col-span-5 p-6 flex flex-col justify-between bg-[#003049]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#669BBC]">
                Classroom Exchange
              </p>

              <div className="mt-4 space-y-4">
                <div className="pb-4 border-b border-[#FDF0D5]/12">
                  <span className="text-xs font-medium text-[#FDF0D5]/60">
                    Indian German Trainer
                  </span>
                  <p className="mt-1 font-display text-base font-semibold text-[#FDF0D5]">
                    “{chapter.germanLine}”
                  </p>
                  <p className="mt-1 text-xs text-[#FDF0D5]/72">{chapter.englishLine}</p>
                </div>

                <div className="pb-4 border-b border-[#FDF0D5]/12">
                  <span className="text-xs font-medium text-[#669BBC]">
                    Learner Response
                  </span>
                  <p className="mt-1 font-display text-base font-semibold text-[#FDF0D5]">
                    “{chapter.studentResponseGerman}”
                  </p>
                  <p className="mt-1 text-xs text-[#FDF0D5]/72">
                    {chapter.studentResponseEnglish}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs text-[#FDF0D5]/78 leading-relaxed">
                {chapter.trainerNote}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#FDF0D5]/12">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookDemo();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-[#FDF0D5] bg-[#C1121F] hover:bg-[#780000] rounded-sm transition-colors cursor-pointer"
              >
                <span>Book a Live Demo Class</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Chapter Switcher Strip */}
        <div className="px-6 py-4 bg-[#002133] border-t border-[#FDF0D5]/12 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {CLASSROOM_PREVIEW_CHAPTERS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setChapterIndex(idx);
                setProgress(0);
              }}
              className={`text-left px-3 py-2.5 rounded-sm border text-xs transition-colors cursor-pointer ${
                idx === chapterIndex
                  ? 'bg-[#003049] border-[#C1121F] text-[#FDF0D5]'
                  : 'bg-transparent border-[#FDF0D5]/14 text-[#FDF0D5]/70 hover:text-[#FDF0D5] hover:border-[#FDF0D5]/35'
              }`}
            >
              <span className="block font-semibold truncate">{item.label}</span>
              <span className="block text-[11px] text-[#669BBC] truncate mt-0.5">
                {item.level}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
