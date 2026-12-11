import React, { useState } from 'react';
import { ChevronDown, Cpu, Database, Layers } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

const ICONS = {
  servicenow: Layers,
  fullstack: Database,
  'ai-pos': Cpu,
};

export default function WhatIDoSection() {
  const [expandedId, setExpandedId] = useState('servicenow');

  return (
    <section
      id="what-i-do"
      className="relative flex min-h-screen items-center py-24"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-12">
        <div className="hidden lg:col-span-6 lg:block" />

        <div className="lg:col-span-6">
          <p className="font-mono-code mb-2 text-xs font-semibold tracking-[0.22em] text-cyan-400 uppercase">
            02 // Capabilities
          </p>
          <h2 className="font-display mb-6 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            WHAT I DO
          </h2>

          <div className="flex flex-col gap-4">
            {SERVICES.map((svc) => {
              const Icon = ICONS[svc.id] || Layers;
              const isOpen = expandedId === svc.id;
              return (
                <div
                  key={svc.id}
                  onClick={() => setExpandedId(isOpen ? null : svc.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setExpandedId(isOpen ? null : svc.id);
                    }
                  }}
                  className={`cursor-pointer rounded-2xl border border-dashed p-5 transition-all duration-300 backdrop-blur-xl ${
                    isOpen
                      ? 'border-violet-400/70 bg-[#0e0e18]/90 shadow-[0_0_32px_-8px_rgba(139,92,246,0.35)]'
                      : 'border-violet-500/30 bg-[#0e0e18]/65 hover:border-violet-400/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-50">
                          {svc.title}
                        </h3>
                        <p className="mt-1 text-sm text-slate-400">{svc.summary}</p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`mt-1 h-5 w-5 shrink-0 text-violet-400 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'mt-4 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-violet-500/15 pt-3 text-sm leading-relaxed text-slate-300">
                        {svc.details}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {svc.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono-code rounded-full border border-violet-500/25 bg-violet-500/10 px-2.5 py-0.5 text-[11px] text-violet-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
