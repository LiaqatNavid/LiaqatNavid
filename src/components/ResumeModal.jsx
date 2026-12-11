import React, { useEffect } from 'react';
import { Award, Briefcase, Code2, X } from 'lucide-react';
import { PROFILE, SERVICES, TIMELINE } from '../data/portfolioData';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Resume Overview"
    >
      <div
        className="glass-card max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-violet-500/20 pb-5">
          <div>
            <p className="font-mono-code text-xs font-semibold tracking-widest text-cyan-400 uppercase">
              Structured Curriculum Vitae
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-slate-50 sm:text-3xl">
              {PROFILE.name}
            </h2>
            <p className="mt-1 text-sm text-slate-400">{PROFILE.role}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/25 bg-[#06060b] text-slate-300 hover:text-white cursor-pointer"
            aria-label="Close resume"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <h3 className="flex items-center gap-2 font-display text-sm font-bold tracking-wider text-violet-300 uppercase">
              <Award className="h-4 w-4" /> Executive Summary
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{PROFILE.aboutBio}</p>
          </div>

          <div>
            <h3 className="flex items-center gap-2 font-display text-sm font-bold tracking-wider text-cyan-300 uppercase">
              <Briefcase className="h-4 w-4" /> Career Experience
            </h3>
            <div className="mt-3 space-y-3">
              {TIMELINE.map((t) => (
                <div
                  key={t.role}
                  className="rounded-xl border border-violet-500/15 bg-[#06060b]/70 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <strong className="font-display text-sm text-slate-100">{t.role}</strong>
                    <span className="font-mono-code text-xs text-cyan-300">{t.period}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-violet-300">{t.organization}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{t.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="flex items-center gap-2 font-display text-sm font-bold tracking-wider text-emerald-300 uppercase">
              <Code2 className="h-4 w-4" /> Core Competencies
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {SERVICES.map((s) => (
                <div
                  key={s.id}
                  className="rounded-xl border border-violet-500/15 bg-[#06060b]/70 p-3.5"
                >
                  <strong className="block text-xs font-bold text-slate-100">{s.title}</strong>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-400">{s.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
