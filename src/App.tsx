import { useState } from 'react';
import { ArchitectureStorySection } from './components/ArchitectureStorySection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { IntroLoader } from './components/IntroLoader';
import { IntroductionSection } from './components/IntroductionSection';
import { LocationSection } from './components/LocationSection';
import { Navbar } from './components/Navbar';
import { ProjectDetailsSection } from './components/ProjectDetailsSection';
import { ResidencesSection } from './components/ResidencesSection';

export function App() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#0F2138]">
      {!introDone && <IntroLoader onComplete={() => setIntroDone(true)} />}
      <Navbar />
      <main>
        <HeroSection ready={introDone} />
        <IntroductionSection />
        <ArchitectureStorySection />
        <ResidencesSection />
        <GallerySection />
        <ProjectDetailsSection />
        <LocationSection />
      </main>
      <ContactFooterSection />
    </div>
  );
}

export default App;
