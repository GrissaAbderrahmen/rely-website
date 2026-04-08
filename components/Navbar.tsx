"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur shadow-sm">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#home" className="text-2xl font-black tracking-tight">
          <span className="text-[var(--accent)]">/</span>
          <span className="text-[var(--primary)]">RELY</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-gray-600 hover:text-[var(--primary)] transition"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://erp.rely.tn"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[var(--primary)] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[var(--primary-dark)] transition"
          >
            ERP Portal
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t px-6 pb-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-gray-600 hover:text-[var(--primary)]"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://erp.rely.tn"
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-2 bg-[var(--primary)] text-white px-4 py-2 rounded-lg text-sm font-medium text-center"
          >
            ERP Portal
          </a>
        </div>
      )}
    </nav>
  );
}
