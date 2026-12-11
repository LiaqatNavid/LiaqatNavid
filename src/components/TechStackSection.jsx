import React from 'react';
import TechSpheresCanvas from '../canvas/TechSpheresCanvas';
import { TECH_SPHERES } from '../data/portfolioData';

export default function TechStackSection() {
  return (
    <section id="stack" className="relative z-10 bg-[#06060b] py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 text-center">
          <p className="font-mono-code mb-2 text-xs font-semibold tracking-[0.22em] text-violet-400 uppercase">
            05 // Interactive Physics
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl">
            MY TECH STACK
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400">
            16 core technologies powering enterprise ServiceNow platforms, relational databases, full-stack systems, and private AI workflows.
          </p>
        </div>

        <TechSpheresCanvas />

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {TECH_SPHERES.map((item) => (
            <span
              key={item.label}
              className="font-mono-code rounded-full border border-violet-500/20 bg-[#0e0e18] px-3 py-1 text-xs text-slate-300"
            >
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
