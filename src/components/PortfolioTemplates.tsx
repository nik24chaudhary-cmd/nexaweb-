import { useState, useRef, MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Layers, Terminal, LayoutGrid, CheckCircle, ArrowRight, MessageSquare, Monitor, RotateCcw, Smartphone } from "lucide-react";
import { WHATSAPP_LINK } from "../data";
import ThreeDTilt from "./ThreeDTilt";

interface Template {
  id: string;
  name: string;
  tagline: string;
  description: string;
  badge: string;
  class: string;
  primaryColor: string;
  techs: string[];
  mockData: {
    title: string;
    role: string;
    agency: string;
    bio: string;
    statValue: string;
    statLabel: string;
    projectTitle: string;
  };
}

export default function PortfolioTemplates() {
  const [activeTab, setActiveTab] = useState<string>("glass");
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">("desktop");
  const [interactiveGlow, setInteractiveGlow] = useState({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);

  const templates: Template[] = [
    {
      id: "glass",
      name: "Glassmorphic Spatial",
      tagline: "Fluid glass overlays, glowing halos and depth dimensions",
      description: "Our signature high-contrast design styled with satin transparent slate backings, dynamic cursor glow vectors, and smooth coordinate card tilts.",
      badge: "Signature Theme",
      primaryColor: "text-cyan-400",
      class: "from-cyan-500/20 to-blue-500/10 hover:border-cyan-400/50",
      techs: ["CSS Perspective", "Framer Motion", "Tailwind v4", "Glassmorphic UI"],
      mockData: {
        title: "Arthur Vance",
        role: "Creative 3D Designer",
        agency: "NEXA LABS",
        bio: "Developing responsive 3D web layers and client-converting immersive spaces with zero package overhead.",
        statValue: "99.9%",
        statLabel: "UX Score",
        projectTitle: "Hologram Dashboard"
      }
    },
    {
      id: "cyber",
      name: "Tactical Cyberpunk",
      tagline: "High-contrast tactical monospace styling",
      description: "A dark cyberpunk terminal interface featuring high-contrast neon green borders, diagnostic metrics, pixel-locked grids, and tactical coordinates.",
      badge: "Tech Enthusiasts",
      primaryColor: "text-emerald-400",
      class: "from-emerald-500/20 to-teal-500/10 hover:border-emerald-400/50",
      techs: ["JetBrains Mono", "Grid Coordinates", "SVG Nodes", "Terminal CSS"],
      mockData: {
        title: "SYS_NODE // ARTHUR",
        role: "LEAD PROTOCOL DEV",
        agency: "NEXA_VOID",
        bio: "Optimizing full-stack asynchronous networks under heavy visual constraints. Render Pipeline: 120 FPS.",
        statValue: "12ms",
        statLabel: "LATENCY",
        projectTitle: "Grid Monitor v1.4"
      }
    },
    {
      id: "brutalist",
      name: "Avant-Garde Brutalism",
      tagline: "Thick outlines, raw saturation and huge headers",
      description: "Bold, uncompromised retro aesthetics. Promotes high impact readability with thick 4px black borders, active primary colors, and giant typography offsets.",
      badge: "Indie Creative",
      primaryColor: "text-amber-400",
      class: "from-amber-500/20 to-orange-500/10 hover:border-amber-400/50",
      techs: ["Space Grotesk", "Bold Offsets", "High Contrast", "High Saturation"],
      mockData: {
        title: "ARTHUR V.",
        role: "ART DIRECTOR & DEV",
        agency: "NEXA DISRUPT",
        bio: "Breaking grid conventions to formulate stunning uncompromised editorial digital visual narratives.",
        statValue: "+180%",
        statLabel: "ATTENTION",
        projectTitle: "Raw Canvas Engine"
      }
    }
  ];

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setInteractiveGlow({ x, y });
  };

  const handleConfigureClick = (templateName: string) => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const selectedTemplate = templates.find((t) => t.id === activeTab) || templates[0];

  return (
    <section id="portfolio-templates" className="relative py-24 md:py-32 px-4 md:px-8 bg-slate-950/80 border-t border-slate-900/60">
      
      {/* Decorative vector overlays */}
      <div className="absolute left-[10%] top-[40%] w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute right-[10%] bottom-[30%] w-[300px] h-[300px] bg-purple-500/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header content Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div className="text-left max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-purple-400 text-xs font-mono mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Blueprints</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium text-white tracking-tight leading-none">
              Artisanal <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 font-bold">Web Templates</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-4 leading-relaxed font-light">
              Nexa designs are never cookie-cutter. Toggle our modular visual template archetypes below to see how we lay out interactive elements, typography weight, and colors for individual clients.
            </p>
          </div>

          {/* Quick theme togglers */}
          <div className="flex flex-wrap gap-2 bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800/80 backdrop-blur max-w-full">
            {templates.map((temp) => (
              <button
                key={temp.id}
                onClick={() => setActiveTab(temp.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === temp.id
                    ? "bg-purple-600 text-white font-bold shadow-lg shadow-purple-600/20"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/45"
                }`}
              >
                {temp.name}
              </button>
            ))}
          </div>
        </div>

        {/* Master template customizer simulator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mt-6">
          
          {/* Left panel: template details & description specs */}
          <div className="lg:col-span-4 flex flex-col justify-between py-2 text-left h-full">
            
            <div className="space-y-6">
              <div className="space-y-3">
                <span className="px-2.5 py-1 rounded bg-slate-900 border border-purple-500/20 text-[10px] font-mono text-purple-400 uppercase tracking-widest font-bold">
                  {selectedTemplate.badge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-semibold text-white tracking-tight">
                  The {selectedTemplate.name}
                </h3>
                <p className="text-sm font-mono text-slate-400 leading-normal">
                  {selectedTemplate.tagline}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                {selectedTemplate.description}
              </p>

              {/* Scope Bullet benefits list */}
              <div className="space-y-3">
                <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">Theme parameters:</p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedTemplate.techs.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded bg-slate-900/90 text-[10.5px] font-mono text-slate-300 border border-slate-800/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Highlights row */}
              <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60 text-xs text-slate-400 leading-relaxed font-light">
                This design serves as a baseline configuration. All layouts are reconstructed with bespoke graphics, real-time client animations, and integrated custom sections perfectly tailored to your company's conversion goals.
              </div>
            </div>

            {/* CTA action trigger panel */}
            <div className="pt-8 space-y-4">
              <button
                onClick={() => handleConfigureClick(selectedTemplate.name)}
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold transition-all shadow-xl shadow-purple-950/25 cursor-pointer hover:scale-[1.01]"
              >
                <span>Select & Configure Theme</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 font-medium transition-all cursor-pointer text-xs uppercase tracking-wider font-mono hover:scale-[1.01]"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>Rapid Consultation</span>
              </a>
            </div>

          </div>

          {/* Right panel: dynamic offline preview viewport container */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            
            {/* Viewport header toolbar */}
            <div className="flex justify-between items-center bg-slate-900/85 px-5 py-3 rounded-t-3xl border border-slate-800/90 border-b-0">
              <div className="flex items-center gap-2.5">
                <span className="w-3 h-3 rounded-full bg-rose-500" />
                <span className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-xs font-mono text-slate-500 tracking-wider ml-2">template-preview-{activeTab}.config</span>
              </div>

              {/* Viewport responsive toggle (Desktop / Mobile preview layout) */}
              <div className="flex items-center gap-1.5 bg-slate-950 p-1 border border-slate-800 rounded-xl">
                <button
                  onClick={() => setPreviewDevice("desktop")}
                  className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                    previewDevice === "desktop" ? "bg-purple-600/20 border border-purple-500/25 text-purple-400" : "text-slate-500 hover:text-slate-300"
                  }`}
                  title="Desktop View"
                >
                  <Monitor className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setPreviewDevice("mobile")}
                  className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                    previewDevice === "mobile" ? "bg-purple-600/20 border border-purple-500/25 text-purple-400" : "text-slate-500 hover:text-slate-300"
                  }`}
                  title="Mobile View"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Main view container where selected theme is simulated */}
            <div 
              ref={containerRef}
              onMouseMove={handleMouseMove}
              className="bg-slate-950 border border-slate-800 rounded-b-3xl p-6 md:p-12 min-h-[460px] flex items-center justify-center relative overflow-hidden transition-all duration-300"
            >
              
              {/* Interactive dynamic cursor halo light matching user coordinates */}
              <div 
                className="absolute inset-0 pointer-events-none transition-all duration-100 z-0 opacity-40"
                style={{
                  background: `radial-gradient(circle 240px at ${interactiveGlow.x}% ${interactiveGlow.y}%, rgba(168, 85, 247, 0.08) 0%, rgba(0, 0, 0, 0) 70%)`
                }}
              />

              {/* Grid pattern overlays */}
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff02_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none z-0" />

              <div className={`w-full transition-all duration-300 ${previewDevice === "mobile" ? "max-w-[280px]" : "max-w-xl"}`}>
                
                <AnimatePresence mode="wait">
                  {activeTab === "glass" && (
                    <motion.div
                      key="preview-glass"
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      className="w-full"
                    >
                      <ThreeDTilt maxRot={6} className="w-full">
                        <div className="bg-slate-900/60 border border-slate-500/15 p-6 md:p-8 rounded-3xl text-left backdrop-blur-xl relative space-y-6">
                          <div className="absolute top-0 inset-x-8 h-[2px] bg-gradient-to-r from-cyan-400 to-indigo-500 opacity-60" />

                          <div className="flex justify-between items-start">
                            <div>
                              <p className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase font-semibold">
                                {selectedTemplate.mockData.agency}
                              </p>
                              <h4 className="text-2xl font-display font-medium text-white tracking-tight mt-1.5">
                                {selectedTemplate.mockData.title}
                              </h4>
                              <p className="text-xs text-slate-400 font-mono italic mt-0.5">
                                {selectedTemplate.mockData.role}
                              </p>
                            </div>
                            <span className="p-1 px-2 rounded-lg bg-cyan-950/40 border border-cyan-800/30 text-cyan-400 text-[10px] font-mono">
                              ONLINE
                            </span>
                          </div>

                          <p className="text-[11.5px] sm:text-xs text-slate-300 leading-relaxed font-light">
                            {selectedTemplate.mockData.bio}
                          </p>

                          <div className="grid grid-cols-2 gap-3">
                            <div className="bg-slate-950/40 border border-slate-800 p-3.5 rounded-2xl flex flex-col justify-center">
                              <span className="text-[9px] font-mono text-slate-500 leading-none mb-1">SELECTED WORK</span>
                              <span className="text-xs text-slate-200 font-medium truncate">{selectedTemplate.mockData.projectTitle}</span>
                            </div>
                            <div className="bg-slate-950/40 border border-slate-800 p-3.5 rounded-2xl flex flex-col justify-center text-center">
                              <span className="text-[9px] font-mono text-slate-500 leading-none mb-1">{selectedTemplate.mockData.statLabel}</span>
                              <span className="text-sm font-bold font-mono text-cyan-400">{selectedTemplate.mockData.statValue}</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-1.5">
                            <span>Interactive Canvas Z-1</span>
                            <span className="text-cyan-400 flex items-center gap-1">
                              View Project &rarr;
                            </span>
                          </div>
                        </div>
                      </ThreeDTilt>
                    </motion.div>
                  )}

                  {activeTab === "cyber" && (
                    <motion.div
                      key="preview-cyber"
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      className="w-full"
                    >
                      <ThreeDTilt maxRot={4} className="w-full">
                        <div className="bg-slate-950 border-2 border-emerald-500/40 p-6 md:p-8 rounded-2xl text-left relative space-y-6 font-mono text-xs text-emerald-400 shadow-[0_0_24px_rgba(16,185,129,0.04)]">
                          
                          {/* Pixel crosshairs */}
                          <div className="absolute top-2 left-2 text-[9px] text-emerald-600">[+]</div>
                          <div className="absolute bottom-2 right-2 text-[9px] text-emerald-600">[v1.4]</div>

                          <div className="flex justify-between items-start border-b border-emerald-500/20 pb-4">
                            <div>
                              <p className="text-[10px] text-emerald-500 tracking-wider font-bold">
                                {selectedTemplate.mockData.agency}
                              </p>
                              <h4 className="text-lg font-bold text-white tracking-widest mt-1">
                                {selectedTemplate.mockData.title}
                              </h4>
                              <p className="text-[10px] text-emerald-600 mt-1">
                                &gt;&gt; {selectedTemplate.mockData.role}
                              </p>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-[9px] text-emerald-400 animate-pulse">
                              LIVE_FEED
                            </span>
                          </div>

                          <p className="text-[10.5px] leading-relaxed font-light text-emerald-300">
                            {selectedTemplate.mockData.bio}
                          </p>

                          <div className="grid grid-cols-2 gap-3 border-t border-b border-emerald-500/20 py-4">
                            <div>
                              <span className="text-[8.5px] text-emerald-600 block mb-1">LATEST_DEPLOY</span>
                              <span className="text-[10.5px] text-white truncate block">{selectedTemplate.mockData.projectTitle}</span>
                            </div>
                            <div className="text-right">
                              <span className="text-[8.5px] text-emerald-600 block mb-1">{selectedTemplate.mockData.statLabel}</span>
                              <span className="text-xs font-bold text-white">{selectedTemplate.mockData.statValue}</span>
                            </div>
                          </div>

                          <div className="text-[9px] text-emerald-600 flex justify-between items-center">
                            <span>SYS_COORDS // [x48_y22]</span>
                            <span className="text-white hover:underline cursor-pointer">
                              [RUN_PIPELINE]
                            </span>
                          </div>
                        </div>
                      </ThreeDTilt>
                    </motion.div>
                  )}

                  {activeTab === "brutalist" && (
                    <motion.div
                      key="preview-brutalist"
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      className="w-full"
                    >
                      <ThreeDTilt maxRot={8} className="w-full">
                        <div className="bg-amber-400 border-[3px] border-slate-900 p-6 md:p-8 rounded-none text-left relative space-y-5 text-slate-950 shadow-[6px_6px_0px_#020617]">
                          
                          <div className="flex justify-between items-start border-b-2 border-slate-900 pb-4">
                            <div>
                              <p className="text-[9.5px] font-mono tracking-widest font-black uppercase">
                                {selectedTemplate.mockData.agency}
                              </p>
                              <h4 className="text-xl font-display font-black tracking-tight mt-1">
                                {selectedTemplate.mockData.title}
                              </h4>
                              <p className="text-[10.5px] font-mono uppercase bg-slate-900 text-amber-400 px-1.5 py-0.5 rounded w-fit mt-1.5 font-bold">
                                {selectedTemplate.mockData.role}
                              </p>
                            </div>
                            <span className="p-1 px-2 border-2 border-slate-900 bg-white text-xs font-mono font-bold tracking-wider uppercase">
                              RAW
                            </span>
                          </div>

                          <p className="text-xs leading-relaxed font-bold tracking-tight">
                            {selectedTemplate.mockData.bio}
                          </p>

                          <div className="grid grid-cols-2 gap-3">
                            <div className="bg-white border-2 border-slate-900 p-3 rounded-none flex flex-col justify-center">
                              <span className="text-[8px] font-mono font-black text-slate-400 leading-none mb-1">PORTFOLIO</span>
                              <span className="text-xs font-black truncate text-slate-900">{selectedTemplate.mockData.projectTitle}</span>
                            </div>
                            <div className="bg-white border-2 border-slate-900 p-3 rounded-none flex flex-col justify-center text-center">
                              <span className="text-[8px] font-mono font-black text-slate-400 leading-none mb-1">{selectedTemplate.mockData.statLabel}</span>
                              <span className="text-xs font-black font-mono text-red-500">{selectedTemplate.mockData.statValue}</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-[9px] font-mono font-bold uppercase pt-1.5">
                            <span>NO_GRID_RESTRICTS</span>
                            <span className="bg-slate-950 text-white p-1 px-2 hover:bg-slate-800 cursor-pointer">
                              SEE CASE_STUDY
                            </span>
                          </div>
                        </div>
                      </ThreeDTilt>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
