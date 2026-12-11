import React, { useState } from 'react';
import { Briefcase, Check, Code2, Copy, ExternalLink, FileText, Globe, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactFooter({ onOpenResume }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    });
  };

  return (
    <footer id="contact" className="relative z-10 border-t border-violet-500/15 bg-[#06060b] py-24">
      <div className="ambient-violet-glow pointer-events-none absolute inset-x-0 bottom-0 h-80 opacity-50" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="glass-card rounded-3xl p-8 sm:p-14">
          <p className="font-mono-code mb-3 text-xs font-semibold tracking-[0.22em] text-cyan-400 uppercase">
            06 // Let&apos;s Connect
          </p>
          <h2 className="font-display max-w-3xl text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl">
            Let&apos;s build something{' '}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              extraordinary.
            </span>
          </h2>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2.5 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-violet-500 hover:shadow-[0_0_28px_-4px_rgba(139,92,246,0.75)] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-300" />
                  <span>Copied! ({PROFILE.email})</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy Email: {PROFILE.email}</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-violet-500/30 bg-[#0e0e18] px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-violet-400 hover:text-white"
            >
              <Mail className="h-4 w-4 text-violet-400" />
              <span>Send Email</span>
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/20 cursor-pointer"
            >
              <FileText className="h-4 w-4" />
              <span>View Resume</span>
            </button>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-violet-500/15 pt-8">
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={PROFILE.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-violet-300"
              >
                <Globe className="h-4 w-4 text-cyan-400" />
                <span>liaqatnavid.com</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-violet-300"
              >
                <Code2 className="h-4 w-4 text-violet-400" />
                <span>GitHub (@LiaqatNavid)</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-violet-300"
              >
                <Briefcase className="h-4 w-4 text-cyan-400" />
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
            </div>

            <p className="font-mono-code text-xs text-slate-500">
              &copy; {new Date().getFullYear()} {PROFILE.name}. Crafted with React, Three.js &amp; GSAP.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
