import React, { useState } from 'react';
import { Check, Copy, ExternalLink, FileText, Globe, Mail } from 'lucide-react';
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
    <footer id="contact" className="border-t border-[#e2e8f0] bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="bento-card p-8 text-center sm:p-12">
          <span className="font-mono-code text-xs font-semibold tracking-wider text-[#0d9488] uppercase">
            04 / Contact
          </span>
          <h2 className="font-display mt-2 text-2xl font-extrabold tracking-tight text-[#0f172a] sm:text-4xl">
            Ready to architect your next system?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-[#475569]">
            Available for ServiceNow enterprise architecture, Oracle/SQL migrations, full-stack platforms, and private AI workflows.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563eb] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#1d4ed8] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-200" />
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
              className="inline-flex items-center gap-2 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-4 py-3 text-sm font-semibold text-[#0f172a] transition-colors hover:border-[#cbd5e1] hover:bg-white"
            >
              <Mail className="h-4 w-4 text-[#2563eb]" />
              <span>Email Directly</span>
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-xl border border-[#e2e8f0] bg-white px-4 py-3 text-sm font-semibold text-[#0f172a] transition-colors hover:border-[#0d9488] hover:text-[#0d9488] cursor-pointer"
            >
              <FileText className="h-4 w-4 text-[#0d9488]" />
              <span>View Resume</span>
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 border-t border-[#e2e8f0] pt-6 text-sm text-[#475569]">
            <a
              href={PROFILE.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#2563eb]"
            >
              <Globe className="h-4 w-4 text-[#2563eb]" />
              <span>liaqatnavid.com</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#2563eb]"
            >
              <span>GitHub (@LiaqatNavid)</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#2563eb]"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
          </div>
        </div>

        <p className="font-mono-code mt-8 text-center text-xs text-[#64748b]">
          &copy; {new Date().getFullYear()} {PROFILE.name} &bull; Built with React, Vite, Tailwind CSS &amp; Three.js
        </p>
      </div>
    </footer>
  );
}
