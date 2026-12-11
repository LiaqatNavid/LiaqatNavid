import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TIMELINE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function TimelineSection() {
  const sectionRef = useRef(null);
  const orbRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (orbRef.current && sectionRef.current) {
        gsap.fromTo(
          orbRef.current,
          { top: '0%' },
          {
            top: '96%',
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              end: 'bottom 70%',
              scrub: 0.4,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="relative z-10 bg-[#06060b] py-28"
    >
      <div className="ambient-violet-glow pointer-events-none absolute inset-x-0 top-10 h-96 opacity-60" />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-16 text-center">
          <p className="font-mono-code mb-2 text-xs font-semibold tracking-[0.22em] text-violet-400 uppercase">
            03 // Career Trajectory
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl">
            MY CAREER &amp; EXPERIENCE
          </h2>
        </div>

        <div className="relative">
          {/* Glowing Vertical Track */}
          <div className="absolute top-0 bottom-0 left-4 w-0.5 bg-gradient-to-b from-violet-500/80 via-cyan-400/50 to-violet-500/10 md:left-1/2 md:-translate-x-1/2" />

          {/* Scroll-Synced Glowing Orb */}
          <div
            ref={orbRef}
            className="absolute left-4 z-20 h-4 w-4 -translate-x-1/2 rounded-full bg-violet-400 shadow-[0_0_24px_6px_rgba(168,85,247,0.85)] ring-4 ring-violet-500/25 md:left-1/2"
          />

          <div className="flex flex-col gap-12">
            {TIMELINE.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.role}
                  className={`relative flex flex-col md:flex-row ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  <div
                    className={`ml-11 w-auto md:ml-0 md:w-[45%] ${
                      isLeft ? 'md:pr-6' : 'md:pl-6'
                    }`}
                  >
                    <div className="glass-card glass-card-hover rounded-2xl p-6">
                      <span className="font-mono-code inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-0.5 text-[11px] font-semibold text-cyan-300">
                        {item.period}
                      </span>
                      <h3 className="font-display mt-3 text-xl font-bold text-slate-50">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold text-violet-300">
                        {item.organization}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-400">
                        {item.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.highlights.map((h) => (
                          <span
                            key={h}
                            className="font-mono-code rounded-md border border-violet-500/20 bg-violet-500/10 px-2 py-0.5 text-[11px] text-slate-300"
                          >
                            {h}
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
