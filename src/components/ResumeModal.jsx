import React, { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { CAREER_TIMELINE, PROFILE, TECH_MATRIX } from '../data/portfolioData';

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f172a]/50 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Resume Summary"
    >
      <div
        id="printable-resume"
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#e2e8f0] bg-white p-6 shadow-xl sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#e2e8f0] pb-5">
          <div>
            <span className="font-mono-code text-[11px] font-semibold tracking-wider text-[#2563eb] uppercase">
              Resume Summary
            </span>
            <h2 className="font-display mt-1 text-2xl font-extrabold text-[#0f172a]">
              {PROFILE.name}
            </h2>
            <p className="text-sm text-[#475569]">{PROFILE.title}</p>
            <p className="font-mono-code mt-1 text-xs text-[#64748b]">
              {PROFILE.email} &bull; liaqatnavid.com &bull; github.com/LiaqatNavid
            </p>
          </div>

          <div className="no-print flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-1.5 text-xs font-semibold text-[#0f172a] hover:border-[#2563eb] hover:text-[#2563eb] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#e2e8f0] bg-white text-[#475569] hover:text-[#0f172a] cursor-pointer"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <h3 className="font-mono-code text-xs font-bold tracking-wider text-[#0f172a] uppercase">
              Executive Summary
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              {PROFILE.executiveSummary}
            </p>
          </div>

          <div>
            <h3 className="font-mono-code text-xs font-bold tracking-wider text-[#0f172a] uppercase">
              Career Trajectory
            </h3>
            <div className="mt-3 space-y-3">
              {CAREER_TIMELINE.map((item) => (
                <div
                  key={item.role}
                  className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <strong className="font-display text-sm text-[#0f172a]">{item.role}</strong>
                    <span className="font-mono-code text-xs font-semibold text-[#2563eb]">
                      {item.period}
                    </span>
                  </div>
                  <p className="font-mono-code mt-0.5 text-[11px] text-[#0d9488]">{item.focus}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono-code text-xs font-bold tracking-wider text-[#0f172a] uppercase">
              Technical Matrix
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {TECH_MATRIX.map((group) => (
                <div
                  key={group.title}
                  className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3.5"
                >
                  <strong className="block text-xs font-bold text-[#0f172a]">{group.title}</strong>
                  <p className="font-mono-code mt-1.5 text-[11px] leading-relaxed text-[#475569]">
                    {group.items.join(' • ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
