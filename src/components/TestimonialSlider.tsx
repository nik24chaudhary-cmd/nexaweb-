import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, MessageCircle, Star, Quote, ArrowLeft, ArrowRight } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function TestimonialSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const currentTestimonial = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="relative py-24 md:py-32 px-4 md:px-8 overflow-hidden bg-slate-950/40">
      
      {/* Decorative Neon Blur Circles */}
      <div className="absolute left-[15%] top-[20%] w-[250px] h-[250px] bg-purple-600/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute right-[15%] bottom-[20%] w-[250px] h-[250px] bg-cyan-600/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 text-center">
        
        {/* Header Block */}
        <div className="max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-teal-400 text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Success Indicators</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-white tracking-tight leading-none">
            Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-cyan-400 to-indigo-400 font-bold">Endorsements</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-4 font-light">
            Read what elite software leaders and product managers share about their product transformations collaborated with Nexa Web Studios.
          </p>
        </div>

        {/* 3D Stack Deck Slider Container */}
        <div className="relative min-h-[360px] md:min-h-[300px] flex items-center justify-center mb-10 px-4">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.9, rotateY: -15, z: -100 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0, z: 0 }}
              exit={{ opacity: 0, scale: 0.95, rotateY: 15, z: -50 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800 p-8 md:p-12 rounded-3xl relative shadow-[0_30px_60px_rgba(0,0,0,0.6)] text-left"
            >
              
              {/* Giant floating visual quotes */}
              <Quote className="absolute top-8 right-10 w-24 h-24 text-slate-800/20 pointer-events-none z-0" />

              <div className="relative z-10 space-y-6">
                
                {/* 5-Star Ratings */}
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < currentTestimonial.rating
                          ? "fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.3)]"
                          : "text-slate-700"
                      }`}
                    />
                  ))}
                </div>

                {/* Main feedback text */}
                <p className="text-base sm:text-lg md:text-xl text-slate-200 leading-relaxed font-light italic">
                  "{currentTestimonial.content}"
                </p>

                {/* Divider line */}
                <div className="h-px bg-slate-800/50" />

                {/* Client Avatar Credential row */}
                <div className="flex items-center gap-4.5">
                  <div className="relative w-14 h-14 rounded-full p-0.5 bg-gradient-to-tr from-cyan-400 to-purple-500 overflow-hidden shrink-0 shadow-lg">
                    <img
                      src={currentTestimonial.avatar}
                      alt={currentTestimonial.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  
                  <div className="text-left">
                    <p className="text-base font-semibold text-white tracking-tight">
                      {currentTestimonial.name}
                    </p>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">
                      {currentTestimonial.role} &mdash; <span className="text-cyan-400">{currentTestimonial.company}</span>
                    </p>
                  </div>
                </div>

              </div>
              
            </motion.div>
          </AnimatePresence>

        </div>

        {/* Dynamic Selector Navigation & Indicator Bars */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 max-w-sm mx-auto">
          
          {/* Dot indices */}
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  activeIndex === idx ? "w-8 bg-cyan-400" : "w-2 bg-slate-800"
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Trigger button pairs */}
          <div className="flex items-center gap-4">
            <button
              onClick={handlePrev}
              className="p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-all cursor-pointer hover:scale-[1.03]"
              aria-label="Previous Endorsement"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-all cursor-pointer hover:scale-[1.03]"
              aria-label="Next Endorsement"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>

    </section>
  );
}
