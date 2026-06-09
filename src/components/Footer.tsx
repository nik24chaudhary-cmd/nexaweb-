import { MessageSquare, ArrowUp, Github, Sparkles } from "lucide-react";
import { WHATSAPP_LINK } from "../data";

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12 px-4 md:px-8 relative overflow-hidden text-slate-500 text-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Left Side: Brand info */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center text-white font-mono font-bold text-sm">
            N
          </div>
          <span className="text-white font-display font-medium text-base tracking-tight flex items-center gap-1.5 select-none">
            &copy; {new Date().getFullYear()} Nexa Web Studios. All rights reserved.
          </span>
        </div>

        {/* Middle Side: Quick stats indicator */}
        <div className="flex items-center gap-2 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Bespoke 3D Engineering Platform</span>
        </div>

        {/* Right Side: Back to top & Whatsapp trigger */}
        <div className="flex items-center gap-4">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-emerald-400 hover:text-emerald-300 hover:bg-slate-800 transition-all cursor-pointer shadow-md"
            title="WhatsApp Support"
          >
            <MessageSquare className="w-4 h-4 fill-emerald-500/10" />
          </a>
          <button
            onClick={handleScrollTop}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer shadow-md"
            title="Scroll to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
