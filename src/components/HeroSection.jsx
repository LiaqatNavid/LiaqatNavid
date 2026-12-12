import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import NetworkGlobe from '../canvas/NetworkGlobe';
import { PROFILE } from '../data/portfolioData';

export default function HeroSection() {
  return (
    <section id="top" className="border-b border-[#e2e8f0] bg-[#ffffff]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:py-20">
        {/* Left Column: Editorial Headline & Primary CTAs */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-3 py-1 font-mono-code text-xs font-medium text-[#475569]">
            <span className="h-2 w-2 rounded-full bg-[#0d9488]" />
            <span>{PROFILE.title}</span>
          </div>

          <h1 className="font-display mt-5 text-4xl font-extrabold tracking-tight text-[#0f172a] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            {PROFILE.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            {PROFILE.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#case-studies"
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563eb] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#1d4ed8]"
            >
              <span>Explore Case Studies</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[#e2e8f0] bg-white px-5 py-3 text-sm font-semibold text-[#0f172a] transition-colors hover:border-[#cbd5e1] hover:bg-[#f8fafc]"
            >
              <Mail className="h-4 w-4 text-[#0d9488]" />
              <span>Contact &amp; Resume</span>
            </a>
          </div>
        </div>

        {/* Right Column: Interactive 3D Enterprise Network Globe */}
        <div className="lg:col-span-5">
          <NetworkGlobe />
        </div>
      </div>
    </section>
  );
}
