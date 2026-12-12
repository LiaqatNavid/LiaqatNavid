import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import CaseStudiesSection from './components/CaseStudiesSection';
import ExperienceSection from './components/ExperienceSection';
import ContactFooter from './components/ContactFooter';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f172a]">
      <Navbar onOpenResume={() => setResumeOpen(true)} />
      <main>
        <HeroSection />
        <AboutSection />
        <CaseStudiesSection />
        <ExperienceSection />
      </main>
      <ContactFooter onOpenResume={() => setResumeOpen(true)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
