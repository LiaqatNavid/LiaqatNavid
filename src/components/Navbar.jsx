import React, { useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';

export default function Navbar({ onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#e2e8f0] bg-[#f8fafc]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="font-display flex items-center gap-2 text-base font-bold tracking-tight text-[#0f172a]"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#2563eb]" />
          <span>Liaqat Naveed</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-[#475569] transition-colors hover:text-[#0f172a]"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-1.5 text-sm font-semibold text-[#0f172a] shadow-xs transition-colors hover:border-[#2563eb] hover:text-[#2563eb] cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5 text-[#2563eb]" />
            <span>Resume</span>
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#e2e8f0] bg-white text-[#0f172a] md:hidden cursor-pointer"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#e2e8f0] bg-white px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-[#475569] hover:text-[#0f172a]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-4 py-2 text-sm font-semibold text-[#0f172a] cursor-pointer"
            >
              <FileText className="h-4 w-4 text-[#2563eb]" />
              <span>Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
