import { useState, useEffect } from "react";
import { MessageSquare, Menu, X, Sparkles } from "lucide-react";
import { WHATSAPP_LINK } from "../data";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const menuItems = [
    { label: "Home", id: "hero" },
    { label: "Services", id: "services" },
    { label: "Portfolio", id: "projects" },
    { label: "Testimonials", id: "testimonials" },
    { label: "Consultation", id: "contact" },
  ];

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 bg-slate-950/75 border-b border-slate-900/80 backdrop-blur-md shadow-2xl"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        
        {/* Brand Text */}
        <div 
          onClick={() => handleNavClick("hero")}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center text-white font-mono font-bold text-lg select-none shadow-lg shadow-cyan-600/20 group-hover:rotate-12 transition-transform">
            N
          </div>
          <span className="text-xl font-display font-bold text-white tracking-tight flex items-center gap-1">
            Nexa <span className="text-cyan-400 text-xs font-mono font-normal tracking-widest uppercase border border-cyan-400/20 px-1 py-0.5 rounded bg-cyan-950/30">3D</span>
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-7">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="text-sm font-medium text-slate-300 hover:text-white hover:translate-y-[-1px] transition-all cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Action Button Row */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-4.5 py-2 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow-md shadow-emerald-950/20 cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5 fill-white text-emerald-600" />
            <span>Consult on WhatsApp</span>
          </a>
        </div>

        {/* Mobile Hamburger menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-slate-300 hover:text-white p-1.5 focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-[60px] inset-x-0 bg-slate-950 border-b border-slate-900/90 py-6 px-4 flex flex-col gap-4 shadow-2xl backdrop-blur-xl animate-fade-in">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="text-left py-2 px-3 rounded-lg text-base font-medium text-slate-300 hover:bg-slate-900 hover:text-white transition-all cursor-pointer"
            >
              {item.label}
            </button>
          ))}

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl bg-emerald-600 text-white font-medium text-sm text-center shadow-lg shadow-emerald-950/25 mt-4"
          >
            <MessageSquare className="w-4 h-4 fill-white text-emerald-600" />
            <span>Tap to Chat WhatsApp</span>
          </a>
        </div>
      )}
    </nav>
  );
}
