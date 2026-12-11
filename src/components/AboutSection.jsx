import React from 'react';
import { PROFILE } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center py-24"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-12">
        <div className="hidden lg:col-span-6 lg:block" />

        <div className="lg:col-span-6">
          <div className="glass-card rounded-2xl p-7 sm:p-9">
            <p className="font-mono-code mb-2 text-xs font-semibold tracking-[0.22em] text-violet-400 uppercase">
              01 // Executive Profile
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              ABOUT ME
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-300">
              {PROFILE.aboutBio}
            </p>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {PROFILE.stats.map((stat) => (
                <div
                  key={stat.value}
                  className="rounded-xl border border-violet-500/20 bg-[#06060b]/70 px-4 py-3"
                >
                  <span className="font-mono-code block text-[10px] tracking-wider text-cyan-400 uppercase">
                    {stat.label}
                  </span>
                  <span className="mt-1 block font-display text-sm font-bold text-slate-100">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
