"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "Generative AI", href: "#gen-ai", color: "hover:text-purple-400" },
  { label: "Agentic AI", href: "#agentic-ai", color: "hover:text-blue-400" },
  { label: "Context Engineering", href: "#context-engineering", color: "hover:text-cyan-400" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 nav-blur
        ${scrolled ? "bg-gray-950/80 border-b border-gray-800/60 shadow-xl shadow-black/20" : "bg-transparent"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <span className="text-xl font-bold">
              <span className="gradient-text-purple">AI</span>
              <span className="text-gray-100"> Mastery</span>
              <span className="text-gray-400"> Roadmap</span>
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 text-sm font-medium text-gray-400 rounded-lg transition-colors ${link.color}`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#resources"
              className="ml-3 px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-purple-700 to-blue-700 rounded-lg hover:opacity-90 transition-opacity"
            >
              All Resources
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="space-y-1.5">
              <span className={`block w-6 h-0.5 bg-current transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-6 h-0.5 bg-current transition-all ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-6 h-0.5 bg-current transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-900/95 border-t border-gray-800 py-4 px-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block px-4 py-3 text-sm font-medium text-gray-400 rounded-lg hover:bg-gray-800 transition ${link.color}`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#resources"
            onClick={() => setMenuOpen(false)}
            className="block mt-2 px-4 py-3 text-sm font-semibold text-center text-white bg-gradient-to-r from-purple-700 to-blue-700 rounded-lg"
          >
            All Resources
          </a>
        </div>
      )}
    </nav>
  );
}
