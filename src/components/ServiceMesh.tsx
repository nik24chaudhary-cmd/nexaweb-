import { motion } from "motion/react";
import { Sparkles, Box, Cpu, Check } from "lucide-react";
import { SERVICES } from "../data";
import ThreeDTilt from "./ThreeDTilt";

export default function ServiceMesh() {
  const getIcon = (name: string) => {
    switch (name) {
      case "Sparkles":
        return <Sparkles className="w-6 h-6 text-cyan-400" />;
      case "Box":
        return <Box className="w-6 h-6 text-purple-400" />;
      case "Cpu":
        return <Cpu className="w-6 h-6 text-amber-400" />;
      default:
        return <Sparkles className="w-6 h-6 text-cyan-400" />;
    }
  };

  const getCardGlowingShadow = (name: string) => {
    switch (name) {
      case "Sparkles":
        return "shadow-[0_0_40px_rgba(6,182,212,0.06)]";
      case "Box":
        return "shadow-[0_0_40px_rgba(168,85,247,0.06)]";
      case "Cpu":
        return "shadow-[0_0_40px_rgba(245,158,11,0.06)]";
      default:
        return "shadow-[0_0_40px_rgba(255,255,255,0.02)]";
    }
  };

  return (
    <section id="services" className="relative py-24 md:py-32 px-4 md:px-8 bg-slate-950/40">
      
      {/* Decorative Blur Backing */}
      <div className="absolute right-[5%] top-[10%] w-[320px] h-[320px] bg-cyan-500/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute left-[5%] bottom-[10%] w-[320px] h-[320px] bg-purple-500/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-purple-400 text-xs font-mono mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Nexa Services</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-medium text-white tracking-tight leading-tight mb-6"
          >
            Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-400 font-bold">Unparalleled Performance</span> and Immersive Interactions.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg leading-relaxed"
          >
            We go beyond standard code. We build experiences that leverage spatial 3D perspective, buttery smooth load profiles, and strategic visual triggers to keep potential customers highly engaged.
          </motion.p>
        </div>

        {/* Dynamic Services Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-6">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="h-full flex"
            >
              <ThreeDTilt maxRot={10} className="w-full flex">
                <div className={`relative w-full rounded-3xl bg-slate-900/60 border border-slate-800 p-8 flex flex-col justify-between backdrop-blur h-full transition-shadow duration-300 ${getCardGlowingShadow(service.icon)}`}>
                  
                  {/* Subtle top horizontal highlight */}
                  <div className={`absolute top-0 inset-x-8 h-[2px] bg-gradient-to-r ${service.id === 'immersive' ? 'from-cyan-500 to-blue-500' : service.id === 'design-3d' ? 'from-purple-500 to-pink-500' : 'from-amber-500 to-rose-500'} opacity-70`} />

                  <div className="space-y-6">
                    {/* Icon and Active Badge row */}
                    <div className="flex justify-between items-center">
                      <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800 shadow-md">
                        {getIcon(service.icon)}
                      </div>
                      {service.badge && (
                        <span className="px-2.5 py-1 rounded-full bg-slate-950 border border-slate-800 text-[10px] font-mono font-medium tracking-wider text-slate-300 uppercase">
                          {service.badge}
                        </span>
                      )}
                    </div>

                    {/* Headline and Narrative */}
                    <div className="text-left space-y-2.5">
                      <h3 className="text-xl sm:text-2xl font-display font-medium text-white tracking-tight">
                        {service.title}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed font-light">
                        {service.description}
                      </p>
                    </div>

                    {/* Horizontal Divider */}
                    <div className="h-px bg-slate-800/60 my-2" />

                    {/* Bullet checklists */}
                    <div className="space-y-3">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500 text-left font-medium">Included scope:</p>
                      <ul className="space-y-2.5">
                        {service.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-300 text-left">
                            <div className="p-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-400/20 mt-0.5 shrink-0">
                              <Check className="w-3 h-3" />
                            </div>
                            <span className="leading-tight font-light">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  <div className="mt-8 pt-4 flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-500">Framework Scale</span>
                    <span className="text-cyan-400 font-semibold">120 FPS Max</span>
                  </div>

                </div>
              </ThreeDTilt>
            </motion.div>
          ))}
        </div>

      </div>

    </section>
  );
}
