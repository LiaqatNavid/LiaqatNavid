import React, { useState } from 'react';
import { ArrowUpRight, Terminal } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export default function WorkSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const project = PROJECTS[activeIndex];

  return (
    <section id="work" className="relative z-10 bg-[#06060b] py-28">
      <div className="ambient-violet-glow pointer-events-none absolute right-0 top-16 h-96 w-96 opacity-45" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-code mb-2 text-xs font-semibold tracking-[0.22em] text-cyan-400 uppercase">
              04 // Selected Systems
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl">
              MY WORK
            </h2>
          </div>

          {/* Interactive Numbered Switcher */}
          <div className="flex items-center gap-2.5">
            {PROJECTS.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`font-mono-code flex h-11 w-12 items-center justify-center rounded-xl border text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? 'border-violet-400 bg-violet-500/25 text-white shadow-[0_0_24px_-4px_rgba(139,92,246,0.65)]'
                      : 'border-violet-500/20 bg-[#0e0e18] text-slate-400 hover:border-violet-400/50 hover:text-slate-200'
                  }`}
                >
                  {item.num}
                </button>
              );
            })}
          </div>
        </div>

        <div className="glass-card grid grid-cols-1 gap-8 rounded-3xl p-6 sm:p-10 lg:grid-cols-12">
          {/* Left: Project Narrative */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono-code text-sm font-bold text-violet-400">
                  {project.num}
                </span>
                <span className="h-px w-8 bg-violet-500/40" />
                <span className="font-mono-code text-xs tracking-wider text-cyan-300 uppercase">
                  {project.category}
                </span>
              </div>

              <h3 className="font-display mt-4 text-2xl font-bold text-slate-50 sm:text-3xl">
                {project.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono-code rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1 text-xs text-violet-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center gap-4 border-t border-violet-500/15 pt-6">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-violet-500 hover:shadow-[0_0_24px_-4px_rgba(139,92,246,0.7)]"
              >
                <span>{project.urlLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right: Stylized UI Mockup / Preview Card */}
          <div className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-violet-500/25 bg-[#06060b] p-5 shadow-inner">
              <div>
                <div className="flex items-center justify-between border-b border-violet-500/15 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="font-mono-code text-[11px] text-slate-400">
                    {project.urlLabel}
                  </span>
                  <Terminal className="h-3.5 w-3.5 text-violet-400" />
                </div>

                {/* Architecture Preview Grid */}
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-violet-500/20 bg-[#0e0e18] p-3"
                    >
                      <span className="font-mono-code block text-[10px] text-slate-400 uppercase">
                        {m.label}
                      </span>
                      <span className="font-display mt-1 block text-sm font-bold text-slate-100">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Simulated Console Output */}
                <div className="mt-4 rounded-xl border border-violet-500/15 bg-[#0a0a13] p-4 font-mono-code text-xs leading-relaxed text-slate-300">
                  <div className="text-violet-400">
                    $ inspect --system=&quot;{project.title}&quot;
                  </div>
                  <div className="mt-1.5 text-cyan-300">
                    &gt; status: PRODUCTION_ONLINE
                  </div>
                  <div className="text-slate-400">
                    &gt; stack: [{project.tech.slice(0, 3).join(', ')}]
                  </div>
                  <div className="text-emerald-400">
                    &gt; integrity: VERIFIED &bull; 99.9% UPTIME
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between text-xs text-slate-500 font-mono-code">
                <span>MODULE {project.num} / 04</span>
                <span style={{ color: project.accent }}>● ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
