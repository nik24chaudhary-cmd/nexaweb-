import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, MessageSquare, Calendar, MapPin, Calculator, ArrowRight, Check, Zap } from "lucide-react";
import { WHATSAPP_NUMBER } from "../data";

interface ConfigOption {
  id: string;
  name: string;
  price: number;
  description: string;
}

export default function ContactSection() {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([
    "immersive",
    "responsive",
  ]);

  const configOptions: ConfigOption[] = [
    {
      id: "immersive",
      name: "3D Perspective Elements & Parallax",
      price: 1800,
      description: "Custom mouse-coordinate tilt matrices and high-fidelity layered canvases.",
    },
    {
      id: "responsive",
      name: "Responsive Mobile-First Interface",
      price: 800,
      description: "Clean typography and grid scaling optimized for touch devices.",
    },
    {
      id: "performance",
      name: "Lighthouse 100% Performance Audit",
      price: 1200,
      description: "Guaranteed ultra-fast loader benchmarks and resource-optimized modules.",
    },
    {
      id: "animations",
      name: "Bespoke Motion Micro-Animations",
      price: 900,
      description: "Fluid page entering transforms, route triggers, and hover states.",
    },
  ];

  const toggleOption = (id: string) => {
    if (id === "immersive" || id === "responsive") {
      // Keep primary features default
      if (selectedOptions.includes(id) && selectedOptions.length <= 2) return;
    }
    
    if (selectedOptions.includes(id)) {
      setSelectedOptions(selectedOptions.filter((o) => o !== id));
    } else {
      setSelectedOptions([...selectedOptions, id]);
    }
  };

  const calculateTotal = () => {
    const basePrice = 1500; // standard setup & boilerplate design
    const optionsPrice = configOptions
      .filter((opt) => selectedOptions.includes(opt.id))
      .reduce((sum, opt) => sum + opt.price, 0);
    return basePrice + optionsPrice;
  };

  const totalEstimate = calculateTotal();

  const getWhatsAppMessageLink = () => {
    const enabledFeatures = configOptions
      .filter((opt) => selectedOptions.includes(opt.id))
      .map((opt) => `• ${opt.name}`)
      .join("%0A");

    const text = `Hi Nexa Web Studios! I used your 3D Quote Estimator and configured a custom web project:%0A%0A*Selected Features:*%0A${enabledFeatures}%0A%0A*Estimated Price:* $${totalEstimate}%0A%0AI'd like to consult with you to begin the design phase!`;
    return `https://wa.me/91${WHATSAPP_NUMBER}?text=${text}`;
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 px-4 md:px-8 bg-slate-950">
      
      {/* Visual Ambient Background highlights */}
      <div className="absolute top-[10%] left-[30%] w-[350px] h-[350px] bg-emerald-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[30%] w-[350px] h-[350px] bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-emerald-400 text-xs font-mono mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Launch Your Creative Space</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-medium text-white tracking-tight leading-tight"
          >
            Formulate <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 font-bold">Your Estimate</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-slate-400 text-sm sm:text-base mt-4 font-light leading-relaxed"
          >
            Choose your signature features on our interactive scope board. Once satisfied with the estimated breakdown, click to launch the customized message layout directly to our active WhatsApp.
          </motion.p>
        </div>

        {/* Form and CTA side-by-side layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mt-6">
          
          {/* Left Column: WhatsApp CTA and Quick contact Info */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Massive WhatsApp Premium Card */}
            <div className="bg-gradient-to-br from-emerald-950/60 to-slate-900 border border-emerald-500/20 rounded-3xl p-8 text-left relative overflow-hidden shadow-2xl flex-1 flex flex-col justify-between">
              
              {/* Outer pulsing ring backdrop */}
              <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-6">
                <div className="inline-flex gap-2 items-center px-3 py-1 bg-emerald-950 border border-emerald-500/30 text-emerald-400 text-xs font-mono rounded-full">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>Available on WhatsApp</span>
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-white leading-tight">
                    Direct Contact Channel
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-light">
                    Establish a direct channel with our head developers. Secure rapid consultations under minutes &mdash; no forms, no databases, no server waitlines.
                  </p>
                </div>

                {/* Prominent Number View */}
                <div className="p-4 bg-slate-950/60 rounded-2xl border border-slate-800/80 flex items-center gap-4">
                  <div className="p-3 bg-emerald-600/10 text-emerald-400 rounded-xl">
                    <MessageSquare className="w-6 h-6 fill-emerald-500/15" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500">Instant Message direct</p>
                    <p className="text-lg sm:text-xl font-bold font-mono text-white tracking-wide">+{WHATSAPP_NUMBER}</p>
                  </div>
                </div>
              </div>

              {/* Direct Link button */}
              <div className="mt-8 pt-4">
                <a
                  href={getWhatsAppMessageLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-center transition-all shadow-lg shadow-emerald-950/30 cursor-pointer text-sm sm:text-base hover:scale-[1.02]"
                >
                  <MessageSquare className="w-5 h-5 fill-white text-emerald-600" />
                  <span>Launch Current Quote Draft</span>
                </a>
              </div>

            </div>

            {/* Quick specifications stats row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900 border border-slate-800/80 p-5 rounded-2xl text-left">
                <Calendar className="w-5 h-5 text-cyan-400 mb-2" />
                <p className="text-xs text-slate-500 font-mono uppercase font-bold">Consultation Hours</p>
                <p className="text-sm font-semibold text-white mt-1">9 AM &ndash; 7 PM (UTC)</p>
              </div>
              <div className="bg-slate-900 border border-slate-800/80 p-5 rounded-2xl text-left">
                <MapPin className="w-5 h-5 text-purple-400 mb-2" />
                <p className="text-xs text-slate-500 font-mono uppercase font-bold">Location Scope</p>
                <p className="text-sm font-semibold text-white mt-1">100% Remote Global</p>
              </div>
            </div>

          </div>

          {/* Right Column: Custom reactive 3D calculator */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900/60 border border-slate-800/80 backdrop-blur rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-between">
              
              <div className="space-y-6 text-left">
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-cyan-400" />
                    <h3 className="text-xl font-display font-medium text-white">Project Scope Board</h3>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest bg-slate-950 border border-slate-800 px-2.5 py-1 rounded">
                    Offline Calculation
                  </span>
                </div>

                <p className="text-xs text-slate-400 font-light">
                  Tailor your exact specifications below. Custom builds start at a base setup fee of <span className="text-white font-medium">$1,500</span> which includes layout consulting, production deployments, and responsive assets.
                </p>

                {/* Checklist options */}
                <div className="space-y-3.5">
                  {configOptions.map((opt) => {
                    const isSelected = selectedOptions.includes(opt.id);
                    return (
                      <div
                        key={opt.id}
                        onClick={() => toggleOption(opt.id)}
                        className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex items-start gap-4 select-none ${
                          isSelected
                            ? "bg-slate-950 border-cyan-500/40 shadow-lg shadow-cyan-500/5 text-white"
                            : "bg-slate-950/40 border-slate-800/80 hover:border-slate-700 text-slate-300"
                        }`}
                      >
                        <div className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                          isSelected
                            ? "bg-cyan-500 border-cyan-400 text-slate-950"
                            : "border-slate-800 text-transparent hover:border-slate-600"
                        }`}>
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                        
                        <div className="flex-grow space-y-1">
                          <div className="flex justify-between items-baseline gap-2">
                            <span className="text-sm font-semibold tracking-wide">{opt.name}</span>
                            <span className={`text-xs font-mono font-bold leading-none ${
                              isSelected ? "text-cyan-400" : "text-slate-500"
                            }`}>
                              +${opt.price}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 leading-snug font-light">
                            {opt.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>

              {/* Instant Output totalizer */}
              <div className="mt-8 pt-6 border-t border-slate-800/60 text-left">
                <div className="bg-slate-950/80 rounded-2xl border border-slate-800/60 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold">Estimated Cost</p>
                    <div className="flex items-baseline gap-1 mt-1 text-white">
                      <span className="text-3xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">${totalEstimate}</span>
                      <span className="text-xs text-slate-400 font-light">&nbsp;USD final estimate</span>
                    </div>
                  </div>

                  <a
                    href={getWhatsAppMessageLink()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-white text-slate-950 font-bold font-mono text-xs tracking-wider uppercase transition-all shadow-lg hover:scale-[1.02] cursor-pointer"
                  >
                    <span>Discuss Quote</span>
                    <ArrowRight className="w-4 h-4 text-slate-950 stroke-[2.5]" />
                  </a>
                </div>

                <p className="text-[10px] text-slate-500 font-mono mt-3 text-center flex items-center justify-center gap-1.5 leading-none">
                  <Zap className="w-3 h-3 text-emerald-400" /> Preloads selected package into the WhatsApp conversation immediately.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
