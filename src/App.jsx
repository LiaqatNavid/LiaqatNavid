import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import WorkstationScene from './canvas/WorkstationScene';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import WhatIDoSection from './components/WhatIDoSection';
import TimelineSection from './components/TimelineSection';
import WorkSection from './components/WorkSection';
import TechStackSection from './components/TechStackSection';
import ContactFooter from './components/ContactFooter';
import ResumeModal from './components/ResumeModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [sceneOpacity, setSceneOpacity] = useState(1);

  // Target camera & rig coordinates interpolated in R3F useFrame
  const cameraStateRef = useRef({
    camX: 0,
    camY: 1.35,
    camZ: 3.45,
    lookX: 0,
    lookY: 0.72,
    rigX: 0,
    rigRotY: 0.15,
  });

  useEffect(() => {
    // 1. Initialize Lenis Smooth Scroll synced with GSAP ScrollTrigger
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // 2. GSAP ScrollTrigger 3D Camera Choreography across Sections 1-3 + Fade in Section 4
    const ctx = gsap.context(() => {
      // Section 2: About Me -> Shift character/workstation to the left
      gsap.to(cameraStateRef.current, {
        rigX: -1.15,
        rigRotY: 0.42,
        camX: 0.15,
        camY: 1.25,
        camZ: 3.65,
        lookX: -0.1,
        lookY: 0.75,
        ease: 'none',
        scrollTrigger: {
          trigger: '#about',
          start: 'top bottom',
          end: 'center center',
          scrub: 0.6,
        },
      });

      // Section 3: What I Do -> Pull camera slightly back & angle to reveal full workstation on left
      gsap.to(cameraStateRef.current, {
        rigX: -1.25,
        rigRotY: 0.58,
        camX: 0.35,
        camY: 1.55,
        camZ: 4.35,
        lookX: -0.25,
        lookY: 0.58,
        ease: 'none',
        scrollTrigger: {
          trigger: '#what-i-do',
          start: 'top bottom',
          end: 'center center',
          scrub: 0.6,
        },
      });

      // Section 4: Fade out fixed 3D workstation canvas to keep GPU usage low
      ScrollTrigger.create({
        trigger: '#timeline',
        start: 'top 85%',
        end: 'top 35%',
        onUpdate: (self) => {
          setSceneOpacity(Math.max(0, 1 - self.progress));
        },
        onLeave: () => setSceneOpacity(0),
        onEnterBack: () => setSceneOpacity(1),
      });
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#06060b] text-[#f8fafc]">
      {/* Persistent Fixed 3D Workstation Canvas (Sections 1-3) */}
      <WorkstationScene cameraStateRef={cameraStateRef} opacity={sceneOpacity} />

      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <WhatIDoSection />
        <TimelineSection />
        <WorkSection />
        <TechStackSection />
      </main>

      <ContactFooter onOpenResume={() => setResumeOpen(true)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
