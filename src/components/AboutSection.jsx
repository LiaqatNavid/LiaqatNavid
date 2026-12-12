import React from 'react';
import { BENTO_METRICS, PROFILE, TECH_MATRIX } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
      <div className="mb-8">
        <span className="font-mono-code text-xs font-semibold tracking-wider text-[#2563eb] uppercase">
          01 / Overview &amp; Capabilities
        </span>
        <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-[#0f172a] sm:text-3xl">
          Architecture &amp; Technology Matrix
        </h2>
      </div>

      {/* Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Card 1: Executive Summary (Wide) */}
        <div className="bento-card p-6 sm:p-8 lg:col-span-6">
          <span className="font-mono-code inline-block rounded-md border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-0.5 text-[11px] font-semibold text-[#475569] uppercase">
            Executive Summary
          </span>
          <h3 className="font-display mt-3 text-xl font-bold text-[#0f172a]">
            {PROFILE.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-[15px]">
            {PROFILE.executiveSummary}
          </p>
        </div>

        {/* Cards 2 & 3: Metric Cards */}
        {BENTO_METRICS.map((metric) => (
          <div
            key={metric.value}
            className="bento-card flex flex-col justify-between p-6 sm:p-7 lg:col-span-3"
          >
            <div>
              <span
                className={`font-mono-code inline-block rounded-md border px-2.5 py-0.5 text-[10px] font-semibold uppercase ${metric.badgeBg}`}
              >
                {metric.tag}
              </span>
              <div className={`font-display mt-5 text-4xl font-extrabold tracking-tight ${metric.accent}`}>
                {metric.value}
              </div>
            </div>
            <p className="mt-4 text-sm leading-snug text-[#475569]">
              {metric.label}
            </p>
          </div>
        ))}

        {/* Card 4: Core Technology Matrix (Full Width, 3 Columns) */}
        <div className="bento-card p-6 sm:p-8 lg:col-span-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#e2e8f0] pb-4">
            <div>
              <h3 className="font-display text-lg font-bold text-[#0f172a]">
                Core Technology Matrix
              </h3>
              <p className="text-xs text-[#64748b]">
                Production-proven platforms, relational engines, and local AI tooling
              </p>
            </div>
            <span className="font-mono-code text-xs font-medium text-[#0d9488]">
              ENTERPRISE &bull; FULL-STACK &bull; LOCAL AI
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TECH_MATRIX.map((col) => (
              <div key={col.title}>
                <div className="mb-3 flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: col.accent }}
                  />
                  <h4 className="font-display text-sm font-bold text-[#0f172a]">
                    {col.title}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {col.items.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-code rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-1 text-xs font-medium text-[#334155]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
