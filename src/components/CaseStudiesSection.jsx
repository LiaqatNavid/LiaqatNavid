import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES } from '../data/portfolioData';

export default function CaseStudiesSection() {
  return (
    <section id="case-studies" className="border-y border-[#e2e8f0] bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10">
          <span className="font-mono-code text-xs font-semibold tracking-wider text-[#0d9488] uppercase">
            02 / Selected Architecture
          </span>
          <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-[#0f172a] sm:text-3xl">
            Architectural Case Studies
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#475569]">
            Production systems spanning cloud SaaS retail platforms, ServiceNow governance, Oracle ETL migrations, and self-hosted AI agents.
          </p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {CASE_STUDIES.map((cs) => {
            const isTeal = cs.accent === 'teal';
            return (
              <article
                key={cs.title}
                className="bento-card flex flex-col justify-between p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono-code rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                        isTeal
                          ? 'border-teal-200 bg-teal-50 text-[#0d9488]'
                          : 'border-blue-200 bg-blue-50 text-[#2563eb]'
                      }`}
                    >
                      {cs.category}
                    </span>
                    <a
                      href={cs.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono-code text-xs font-medium text-[#64748b] transition-colors hover:text-[#2563eb]"
                    >
                      <span>{cs.subtitle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-bold text-[#0f172a]">
                    {cs.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {cs.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#e2e8f0] pt-4">
                  {cs.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono-code rounded-md border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-0.5 text-[11px] font-medium text-[#334155]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
