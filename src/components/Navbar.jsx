import React from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar({ onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Stack', href: '#stack' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-violet-500/15 bg-[#06060b]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#hero"
          className="font-display text-lg font-bold tracking-tight text-slate-50 transition-colors hover:text-violet-400"
        >
          liaqat<span className="text-violet-400">.dev</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-400 transition-colors hover:text-slate-50"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 rounded-lg border border-violet-500/40 bg-violet-500/15 px-4 py-1.5 text-sm font-semibold text-violet-200 transition-all hover:border-violet-400 hover:bg-violet-500/25 hover:text-white cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-violet-500/25 text-slate-300 md:hidden cursor-pointer"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-violet-500/15 bg-[#0a0a14]/95 px-5 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-slate-300 hover:text-white"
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
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg border border-violet-500/40 bg-violet-500/20 px-4 py-2 text-sm font-semibold text-violet-200 cursor-pointer"
            >
              <FileText className="h-4 w-4" />
              Resume
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
