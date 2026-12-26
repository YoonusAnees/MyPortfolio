import React, { useState } from "react";
import { Terminal, Menu, X, ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { playSound, setSoundEnabled as setGlobalSoundEnabled } from "../../utils/speechVoice";

export default function Navbar({ activeSection, onNavigate, scrollY }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const navLinks = [
    { id: "hero", label: "01. Intro" },
    { id: "story", label: "02. Story" },
    { id: "skills", label: "03. Skills" },
    { id: "projects", label: "04. Projects" },
    { id: "timeline", label: "05. Milestones" },
    { id: "contact", label: "06. Contact" },
  ];

  const handleNavClick = (id) => {
    playSound("click");
    if (onNavigate) onNavigate(id);
    setMobileMenuOpen(false);
  };

  const toggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    setGlobalSoundEnabled(nextState);
    if (nextState) playSound("click");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrollY > 30
          ? "bg-[#0b0c10]/88 backdrop-blur-2xl border-b border-neutral-800/80 py-3.5 shadow-xl"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNavClick("hero")}
          className="flex items-center gap-3 text-left group cursor-pointer"
        >
          <div className="p-2.5 rounded-2xl bg-neutral-800/80 border border-neutral-700/80 group-hover:border-amber-400/60 group-hover:scale-105 transition-all">
            <Terminal className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <div className="text-lg font-bold tracking-tight text-white group-hover:text-amber-300 transition-colors">
              Yoonus Anees
            </div>
            <div className="text-[11px] text-neutral-400 font-medium tracking-wide flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Full-Stack Engineer</span>
            </div>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-neutral-900/80 border border-neutral-800 backdrop-blur-xl">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-neutral-100 text-neutral-950 font-semibold shadow-sm"
                    : "text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800/60"
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Audio Toggle + CTA */}
        <div className="hidden sm:flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? "Mute interactive sounds" : "Enable interactive sounds"}
            title={soundEnabled ? "Mute interactive sounds" : "Enable interactive sounds"}
            className={`p-2.5 rounded-full border transition-all duration-300 cursor-pointer backdrop-blur-md ${
              soundEnabled
                ? "bg-neutral-900/85 border-neutral-700/80 text-amber-400 hover:bg-neutral-800"
                : "bg-neutral-900/60 border-neutral-800 text-neutral-500 hover:text-neutral-200"
            }`}
          >
            {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          <MagneticButton strength={0.22}>
            <button
              type="button"
              onClick={() => handleNavClick("contact")}
              data-cursor="CHAT"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-neutral-100 hover:bg-white text-neutral-950 shadow-md transition-colors cursor-pointer"
            >
              <span>Get In Touch</span>
              <ArrowUpRight size={14} />
            </button>
          </MagneticButton>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? "Mute sound" : "Enable sound"}
            className={`sm:hidden p-2.5 rounded-2xl border cursor-pointer ${
              soundEnabled
                ? "bg-neutral-900 border-neutral-700 text-amber-400"
                : "bg-neutral-900 border-neutral-800 text-neutral-500"
            }`}
          >
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>

          <button
            type="button"
            onClick={() => {
              playSound("click");
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            aria-label="Toggle navigation menu"
            className="p-2.5 rounded-2xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0b0c10]/95 backdrop-blur-2xl border-b border-neutral-800 px-6 py-6 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavClick(link.id)}
              className={`block w-full text-left px-4 py-3 rounded-2xl text-sm border transition-all font-medium cursor-pointer ${
                activeSection === link.id
                  ? "bg-neutral-800 text-amber-300 border-amber-500/40"
                  : "text-neutral-300 hover:text-white hover:bg-neutral-900 border-transparent"
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNavClick("contact")}
            className="w-full py-3 mt-2 rounded-2xl text-center font-semibold text-xs bg-neutral-100 text-neutral-950 shadow-md cursor-pointer"
          >
            Get In Touch
          </button>
        </div>
      )}
    </header>
  );
}
