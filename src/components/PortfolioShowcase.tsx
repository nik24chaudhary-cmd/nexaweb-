import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, ArrowUpRight, TrendingUp, Cpu, Globe, ArrowRight, Layout, Info } from "lucide-react";
import { PROJECTS } from "../data";
import ThreeDTilt from "./ThreeDTilt";

export default function PortfolioShowcase() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProjectId, setSelectedProjectId] = useState<string>(PROJECTS[0].id);

  const categories = ["All", "Fintech & Web3", "Immersive E-Commerce", "CleanTech & IoT", "AI SaaS & Productivity"];

  const filteredProjects = activeCategory === "All"
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeCategory);

  const selectedProject = PROJECTS.find(p => p.id === selectedProjectId) || PROJECTS[0];

  return (
    <section id="projects" className="relative py-24 md:py-32 px-4 md:px-8 bg-slate-950/90 border-t border-b border-slate-900/60">
      
      {/* Absolute Grid Backing */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header content block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div className="text-left max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-mono mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Digital Showroom</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium text-white tracking-tight leading-none">
              Elite <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 font-bold">Case Studies</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-4 leading-relaxed font-light">
              We translate conceptual visual designs into hyper-optimized, interactive realities. Explore our curated selection of high-fidelity 3D web software and digital tools.
            </p>
          </div>

          {/* Filtering tabs */}
          <div className="flex flex-wrap gap-2 bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800/80 backdrop-blur max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                  activeCategory === cat
                    ? "bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/20"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/45"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Master Showcase Layout: left portfolio cards grid, right quick case-study detail panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Card Matrix Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="relative"
                  >
                    <div
                      onClick={() => setSelectedProjectId(project.id)}
                      className={`block rounded-3xl overflow-hidden cursor-pointer group transition-all duration-300 ${
                        selectedProjectId === project.id
                          ? "ring-2 ring-cyan-500 shadow-xl shadow-cyan-500/10"
                          : "hover:translate-y-[-4px]"
                      }`}
                    >
                      <ThreeDTilt maxRot={8}>
                        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden flex flex-col h-[320px] relative">
                          
                          {/* Card Cover Image with dark absolute overlays */}
                          <div className="h-44 w-full overflow-hidden relative">
                            <img
                              src={project.image}
                              alt={project.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
                            
                            {/* Metric Badge floating in top left */}
                            <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/90 border border-cyan-500/20 text-cyan-300 text-[10px] font-mono shadow-xl backdrop-blur-sm">
                              <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
                              <span>{project.metrics.value} {project.metrics.label}</span>
                            </div>
                          </div>

                          {/* Detail lower container */}
                          <div className="p-5 flex-1 flex flex-col justify-between text-left">
                            <div className="space-y-1">
                              <p className="text-[10px] font-mono tracking-wider text-cyan-400 uppercase font-semibold">
                                {project.category}
                              </p>
                              <h3 className="text-lg font-display font-medium text-white group-hover:text-cyan-300 transition-colors">
                                {project.title}
                              </h3>
                              <p className="text-xs text-slate-400 line-clamp-1">
                                {project.subtitle}
                              </p>
                            </div>

                            <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                              <span>Click to inspect metrics</span>
                              <span className="text-cyan-400 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                View Case <ArrowRight className="w-3 h-3" />
                              </span>
                            </div>
                          </div>

                        </div>
                      </ThreeDTilt>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Expanded case study analytical console panel */}
          <div className="lg:col-span-5">
            <motion.div
              key={selectedProject.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 flex flex-col space-y-6 text-left relative overflow-hidden shadow-2xl"
            >
              <div className={`absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r ${selectedProject.color}`} />
              
              {/* Profile layout inside drawer */}
              <div className="flex justify-between items-start">
                <div>
                  <span className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-semibold">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-display font-semibold text-white tracking-tight mt-3">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 font-mono">
                    {selectedProject.subtitle}
                  </p>
                </div>
                
                {/* Outgoing reference button */}
                <span className="p-2 rounded-xl bg-slate-950 border border-slate-800/80 text-slate-300 hover:text-white hover:border-slate-700 cursor-pointer">
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </div>

              {/* Cover view */}
              <div className="rounded-2xl overflow-hidden aspect-[16/10] relative">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-slate-950/40 pointer-events-none" />
              </div>

              {/* Extended narrative details */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-cyan-400" /> Description & Impact:
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                  {selectedProject.description}
                </p>
              </div>

              {/* Custom numerical indicators metrics */}
              {selectedProject.stats && (
                <div className="grid grid-cols-3 gap-3 pt-2">
                  {selectedProject.stats.map((stat, sIdx) => (
                    <div key={sIdx} className="bg-slate-950 border border-slate-800/60 p-3 rounded-xl flex flex-col justify-center items-center text-center">
                      <span className="text-xs text-slate-500 font-mono leading-none mb-1">{stat.label}</span>
                      <span className="text-sm sm:text-base font-bold text-white font-mono">{stat.value}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tech Stack list chips */}
              <div className="space-y-2.5">
                <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-purple-400" /> Technologies Engaged:
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded bg-slate-950 text-slate-300 text-[10px] sm:text-xs font-mono border border-slate-800/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          </div>

        </div>

      </div>

    </section>
  );
}
