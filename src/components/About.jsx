import React from 'react';
import { motion } from 'framer-motion';
import { achievements } from '../data/propertiesData';
import { FiCheckSquare } from 'react-icons/fi';

export default function About() {
  const points = [
    "RERA Registered & Legally Vetted Properties",
    "Expert Advisory for Noida & Delhi NCR Real Estate",
    "Transparent Pricing with Zero Hidden Margins",
    "Lifetime Transaction & Registry Management Help"
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-brand-light border-y border-brand-border/30">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Office Collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative w-full max-w-lg mx-auto">
              
              {/* Primary Image: Modern Luxury Office */}
              <div className="relative rounded-3xl overflow-hidden shadow-premium border border-brand-border/60 z-10 w-[85%] aspect-[4/3] bg-white">
                <img
                  src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80"
                  alt="S.R Property Luxury Office Meeting"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Secondary Overlapping Image: Luxury Building Exterior */}
              <div className="absolute bottom-[-10%] right-0 rounded-3xl overflow-hidden shadow-2xl border-4 border-white z-20 w-[45%] aspect-[1/1] bg-white hidden sm:block">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80"
                  alt="Luxury Residence Facade"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Experience Badge */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, type: 'spring' }}
                className="absolute top-[10%] right-[-5%] z-30 bg-white border border-brand-border/80 px-5 py-4 rounded-2xl shadow-xl flex items-center gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-red-light text-brand-red flex items-center justify-center font-bold text-lg font-serif">
                  5+
                </div>
                <div className="text-[10px] font-sans font-bold text-brand-dark tracking-wide uppercase leading-tight">
                  Years of <br />
                  <span className="text-brand-red">Excellence</span>
                </div>
              </motion.div>

              {/* Background Geometric Accent */}
              <div className="absolute inset-0 border-2 border-brand-red/10 rounded-3xl -m-4 z-0 pointer-events-none"></div>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="lg:col-span-6 space-y-8 text-left">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest font-extrabold text-brand-red font-sans">
                About S.R Property
              </span>
              <h2 className="text-3xl md:text-5xl font-serif font-semibold text-brand-dark leading-tight">
                Key To Your Dream Home Into Reality
              </h2>
              <p className="text-sm md:text-base text-brand-text leading-relaxed font-sans">
                S.R Property helps families and investors find premium residential and commercial properties with trust, transparency, and expert guidance. We believe real estate is not just about transactions, but about building lasting legacies.
              </p>
            </div>

            {/* Bullet list of trust points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {points.map((pt, i) => (
                <div key={i} className="flex items-start gap-3">
                  <FiCheckSquare className="text-brand-red w-4.5 h-4.5 mt-0.5 shrink-0" />
                  <span className="text-xs md:text-sm font-semibold text-brand-dark/85 font-sans leading-tight">
                    {pt}
                  </span>
                </div>
              ))}
            </div>

            {/* Achievements Grid */}
            <div className="border-t border-brand-border/70 pt-8">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {achievements.map((ach, idx) => (
                  <div key={idx} className="space-y-1.5 text-center sm:text-left">
                    <div className="font-serif text-2xl md:text-3xl font-extrabold text-brand-red">
                      {ach.value}
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 font-sans tracking-wide uppercase leading-tight">
                      {ach.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
