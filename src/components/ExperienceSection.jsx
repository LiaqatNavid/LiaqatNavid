import React from 'react';
import { CAREER_TIMELINE } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
      <div className="mb-10">
        <span className="font-mono-code text-xs font-semibold tracking-wider text-[#2563eb] uppercase">
          03 / Career Trajectory
        </span>
        <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-[#0f172a] sm:text-3xl">
          Experience &amp; Milestones
        </h2>
      </div>

      <div className="relative border-l border-[#e2e8f0] pl-6 sm:pl-8">
        <div className="flex flex-col gap-6">
          {CAREER_TIMELINE.map((item, idx) => (
            <div key={item.role} className="relative">
              {/* Minimalist Timeline Node */}
              <span
                className={`absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-white ring-1 sm:-left-[39px] ${
                  idx === 0
                    ? 'bg-[#2563eb] ring-[#2563eb]'
                    : 'bg-[#0d9488] ring-[#0d9488]'
                }`}
              />

              <div className="bento-card p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-code text-xs font-semibold text-[#2563eb]">
                    {item.period}
                  </span>
                  <span className="font-mono-code rounded-md border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-0.5 text-[11px] text-[#475569]">
                    {item.focus}
                  </span>
                </div>

                <h3 className="font-display mt-2 text-lg font-bold text-[#0f172a]">
                  {item.role}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
