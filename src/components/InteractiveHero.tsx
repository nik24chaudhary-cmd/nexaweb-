import { motion } from "motion/react";
import { MessageSquare, ArrowRight, Sparkles, Code2, Shield, Layers } from "lucide-react";
import { WHATSAPP_LINK, WHATSAPP_NUMBER } from "../data";
import ThreeDTilt from "./ThreeDTilt";

export default function InteractiveHero() {
  const handleScrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-[96vh] flex items-center justify-center pt-24 pb-12 px-4 md:px-8 overflow-hidden bg-slate-950/80">
      
      {/* Visual Ambient Orbs */}
      <div className="absolute top-[20%] left-[10%] w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] left-[45%] w-[120px] h-[120px] bg-pink-500/5 rounded-full blur-[60px] pointer-events-none" />

      {/* Grid Pattern Backing */}
      <div className="absolute inset-x-0 top-0 h-full bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* TEXT LOGIC */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          
          {/* Creative Mini Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-mono w-fit mb-6 shadow-lg shadow-black/40"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
            <span>Award-Winning 3D Creative Frontend Agency</span>
          </motion.div>

          {/* Majestic Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-display font-medium tracking-tight text-white leading-[1.1] mb-6"
          >
            Fusing <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-400 to-purple-500 font-bold">3D Perspectives</span> with Bespoke Frontend Craft.
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed mb-10"
          >
            At <span className="text-white font-medium">Nexa Web Studios</span>, we don't just build basic layouts. We engineer high-performance, immersive 3D digital environments packed with tactical animations and client-converting design psychology.
          </motion.p>

          {/* High Conversion CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-5 items-stretch sm:items-center"
          >
            {/* WhatsApp Premium Link */}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="relative inline-flex items-center justify-center gap-3.5 px-7 py-4 rounded-xl font-medium text-white bg-emerald-600 transition-all duration-300 hover:bg-emerald-500 hover:scale-[1.03] group shadow-xl shadow-emerald-950/40 cursor-pointer overflow-hidden"
              id="whatsapp-hero-cta"
            >
              {/* Subtle pulsing radar ring */}
              <div className="absolute inset-0 bg-emerald-400/20 rounded-xl animate-ping opacity-20 pointer-events-none" />
              <MessageSquare className="w-5 h-5 fill-white text-emerald-600 group-hover:scale-110 transition-transform" />
              <div className="flex flex-col items-start leading-none">
                <span className="text-xs text-emerald-200/90 font-mono tracking-wider font-light uppercase mb-0.5">Contact via WhatsApp</span>
                <span className="text-sm font-semibold tracking-wide">+{WHATSAPP_NUMBER}</span>
              </div>
            </a>

            {/* Portfolio Trigger Button */}
            <button
              onClick={handleScrollToProjects}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-medium text-slate-300 bg-slate-900/60 hover:bg-slate-800 border border-slate-800/80 hover:text-white transition-all cursor-pointer hover:border-slate-700 hover:scale-[1.01]"
              id="portfolio-hero-cta"
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
            </button>
          </motion.div>

          {/* Trust Factors */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="grid grid-cols-3 gap-4 border-t border-slate-900/80 pt-8 mt-12 text-slate-400 text-xs font-mono"
          >
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>Svelte 120fps Rendering</span>
            </div>
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-purple-400 shrink-0" />
              <span>Creative 3D Layers</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-teal-400 shrink-0" />
              <span>Full Data Protection</span>
            </div>
          </motion.div>

        </div>

        {/* 3D GRAPHICAL WORKSPACE INTERACTION */}
        <div className="lg:col-span-5 flex justify-center items-center h-full min-h-[380px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-[420px]"
          >
            <ThreeDTilt maxRot={12} className="w-full">
              
              {/* Outer mock card shell */}
              <div className="bg-slate-900/80 border border-slate-800/80 backdrop-blur-xl p-6 rounded-3xl relative overflow-hidden shadow-2xl flex flex-col space-y-5 h-[400px]">
                
                {/* Visual Accent gradient bar in the mock panel */}
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-cyan-500 via-teal-400 to-purple-600 opacity-80" />

                {/* Simulated Finder Node Title row */}
                <div className="flex justify-between items-center bg-slate-950/60 py-2.5 px-4 rounded-xl border border-slate-800/50">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 tracking-wider">nexa-canvas.ts</span>
                  <span className="text-[10px] font-mono text-emerald-400 animate-pulse">● online</span>
                </div>

                {/* Holographic Layout layer indices */}
                <div className="flex-1 bg-slate-950/80 rounded-2xl border border-slate-800/40 p-4 font-mono text-xs text-slate-300 relative flex flex-col justify-between overflow-hidden">
                  
                  {/* Faux Code text drawing with delays */}
                  <div className="space-y-2 pointer-events-none">
                    <p className="text-purple-400"><span className="text-pink-500">import</span> &#123; createStudio &#125; <span className="text-pink-500">from</span> <span className="text-emerald-400">"nexa-3d"</span>;</p>
                    <p className="text-slate-500">// Initialize immersive layers</p>
                    <p className="text-teal-400">const <span className="text-white">studio</span> = createStudio(&#123;</p>
                    <p className="text-cyan-400 pl-4">canvas: <span className="text-amber-400">"webgl-3D"</span>,</p>
                    <p className="text-cyan-400 pl-4">interactive: <span className="text-purple-400">true</span>,</p>
                    <p className="text-cyan-400 pl-4">responsiveness: <span className="text-purple-400">"ultra"</span></p>
                    <p className="text-teal-400">&#125;);</p>
                    <p className="text-slate-200 mt-4"><span className="text-pink-500">studio</span>.render3DWorkspace();</p>
                  </div>

                  {/* Overlapped floating secondary mini-card (Creating deep parallax 3D effect!) */}
                  <div className="absolute bottom-4 right-4 bg-gradient-to-br from-cyan-900/90 to-slate-900/95 border border-cyan-500/30 p-2.5 rounded-xl flex items-center gap-3 backdrop-blur shadow-lg shadow-black/80 max-w-[200px] transform hover:translate-x-1 hover:-translate-y-1 transition-transform">
                    <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 shrink-0">
                      <Layers className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-left">
                      <p className="text-[10px] uppercase tracking-wider text-cyan-300 font-bold">Perspective</p>
                      <p className="text-[9px] text-slate-400 whitespace-nowrap">Z-Index Active</p>
                    </div>
                  </div>

                  {/* Interactive Status overlay */}
                  <div className="absolute inset-x-0 bottom-4 text-center">
                    <span className="text-[10px] text-slate-500 px-2 py-0.5 border border-slate-800 rounded bg-slate-950">
                      Hover card to rotate in 3D space
                    </span>
                  </div>

                </div>

              </div>

            </ThreeDTilt>
          </motion.div>
        </div>

      </div>

    </section>
  );
}
