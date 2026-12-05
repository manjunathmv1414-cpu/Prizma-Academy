import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LearningJourneys } from './components/LearningJourneys';
import { ClassroomExperience } from './components/ClassroomExperience';
import { LearningRoadmap } from './components/LearningRoadmap';
import { WhyPrizmaAndProcess } from './components/WhyPrizmaAndProcess';
import { StoriesAndGlobal } from './components/StoriesAndGlobal';
import { FaqAndConversion, type EnquiryMode } from './components/FaqAndConversion';
import { ClassroomPreviewModal } from './components/ClassroomPreviewModal';
import { Footer } from './components/Footer';
import { type LearningCategoryId, type CefrLevel } from './data/prizmaData';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<LearningCategoryId | ''>('');
  const [selectedLevel, setSelectedLevel] = useState<CefrLevel['code'] | ''>('');
  const [enquiryMode, setEnquiryMode] = useState<EnquiryMode>('demo');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewChapter, setPreviewChapter] = useState(1);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEnrolClick = () => {
    setEnquiryMode('enquiry');
    scrollToSection('enquire');
  };

  const handleBookDemo = () => {
    setEnquiryMode('demo');
    scrollToSection('enquire');
  };

  const handleSelectCategory = (category: LearningCategoryId) => {
    setSelectedCategory(category);
    setEnquiryMode('demo');
    scrollToSection('enquire');
  };

  const handleSelectLevel = (levelCode: CefrLevel['code']) => {
    setSelectedLevel(levelCode);
    setEnquiryMode('enquiry');
    scrollToSection('enquire');
  };

  const handleOpenPreview = (chapterIndex = 1) => {
    setPreviewChapter(chapterIndex);
    setPreviewOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF7EE] text-[#003049]">
      <Header onEnrolClick={handleEnrolClick} />

      <main className="flex-1">
        <HeroSection
          onEnrolClick={handleEnrolClick}
          onExploreCourses={() => scrollToSection('courses')}
          onOpenPreview={handleOpenPreview}
        />

        <LearningJourneys onSelectCategory={handleSelectCategory} />

        <ClassroomExperience
          onOpenPreview={handleOpenPreview}
          onBookDemo={handleBookDemo}
        />

        <LearningRoadmap onSelectLevel={handleSelectLevel} />

        <WhyPrizmaAndProcess onBookDemo={handleBookDemo} />

        <StoriesAndGlobal
          onOpenPreview={handleOpenPreview}
          onBookDemo={handleBookDemo}
        />

        <FaqAndConversion
          preselectedCategory={selectedCategory}
          preselectedLevel={selectedLevel}
          enquiryMode={enquiryMode}
          onModeChange={setEnquiryMode}
        />
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onBookDemo={handleBookDemo}
      />

      <ClassroomPreviewModal
        isOpen={previewOpen}
        initialChapterIndex={previewChapter}
        onClose={() => setPreviewOpen(false)}
        onBookDemo={handleBookDemo}
      />
    </div>
  );
}
