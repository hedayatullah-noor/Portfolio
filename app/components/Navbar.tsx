"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-100 dark:border-zinc-800">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo / Name */}
        <a
          href="#"
          className="text-xl font-bold text-zinc-900 dark:text-white tracking-tight"
        >
          HN<span className="text-zinc-400">.</span>
        </a>

        {/* Right side: Nav Links | Divider | Download CV | Mobile Button */}
        <div className="flex items-center gap-4">
          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors duration-200">
              Home
            </a>
            <a href="#skills" className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors duration-200">
              Skills
            </a>
            <a href="#projects" className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors duration-200">
              Projects
            </a>
            <a href="#contact" className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors duration-200">
              Contact
            </a>
          </div>

          {/* Divider — only on desktop */}
          <div className="hidden md:block w-px h-5 bg-zinc-200 dark:bg-zinc-700" />

          {/* Download CV */}
          <a
            href="/Hedayatullah_Noor_Resume.pdf"
            download
            className="hidden md:inline-block px-4 py-2 text-sm font-medium border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-300 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-500 transition-all duration-300"
          >
            Download CV
          </a>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
          >
            <span className={`block w-5 h-0.5 bg-zinc-900 dark:bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-0.5 bg-zinc-900 dark:bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-zinc-900 dark:bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-4 bg-white dark:bg-zinc-950 border-b border-zinc-100 dark:border-zinc-800">
          <a href="#" onClick={() => setMenuOpen(false)} className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors duration-200">
            Home
          </a>
          <a href="#skills" onClick={() => setMenuOpen(false)} className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors duration-200">
            Skills
          </a>
          <a href="#projects" onClick={() => setMenuOpen(false)} className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors duration-200">
            Projects
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)} className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors duration-200">
            Contact
          </a>
          <a
            href="/Hedayatullah_Noor_Resume.pdf"
            download
            className="inline-block w-fit px-4 py-2 text-sm font-medium bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-full hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors duration-300"
          >
            Download CV
          </a>
        </div>
      )}
    </nav>
  );
}
