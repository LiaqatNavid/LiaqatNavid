import React from 'react';
import { ChevronDown } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-end pb-14 pt-24 sm:pb-20"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-code mb-3 text-xs font-semibold tracking-[0.26em] text-cyan-400 uppercase">
            {PROFILE.eyebrow}
          </p>
          <h1 className="font-display text-5xl font-bold tracking-tight text-slate-50 sm:text-7xl">
            {PROFILE.name}
          </h1>
          <p className="mt-4 text-base font-medium text-slate-300 sm:text-xl">
            {PROFILE.role}
          </p>
        </div>

        <div className="mt-12 flex items-center justify-between">
          <a
            href="#about"
            className="inline-flex items-center gap-2.5 font-mono-code text-xs tracking-widest text-slate-400 uppercase transition-colors hover:text-violet-300"
          >
            <span className="flex h-8 w-5 items-start justify-center rounded-full border border-violet-500/40 p-1">
              <span className="h-1.5 w-1 animate-bounce rounded-full bg-violet-400" />
            </span>
            <span>Scroll to explore</span>
            <ChevronDown className="h-3.5 w-3.5 text-violet-400" />
          </a>
        </div>
      </div>
    </section>
  );
}
