import React from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { FiCalendar } from 'react-icons/fi';

export default function CTA({ onConsultationClick }) {
  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Banner Card with Premium Gradient & Border */}
        <div className="relative rounded-[40px] overflow-hidden border border-brand-red/10 p-8 md:p-16 bg-gradient-to-r from-brand-red-light via-white to-white shadow-premium flex flex-col md:flex-row items-center justify-between gap-10">
          
          {/* Decorative Background Elements */}
          <div className="absolute right-0 top-0 w-96 h-96 bg-brand-red/5 rounded-full blur-[100px] pointer-events-none z-0"></div>
          
          {/* Text Content */}
          <div className="text-left space-y-4 max-w-2xl relative z-10">
            <span className="text-xs uppercase tracking-widest font-extrabold text-brand-red font-sans">
              Consult With Our Experts
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-semibold text-brand-dark leading-tight">
              Looking For Your Dream Home?
            </h2>
            <p className="text-sm md:text-base text-brand-text leading-relaxed font-sans">
              Schedule a private, free consultation with our senior advisors today. We'll outline suitable premium residential villas, apartments, or high-yielding commercial shops matching your budget in Noida, Greater Noida, and Ghaziabad.
            </p>
          </div>

          {/* Button CTA */}
          <div className="relative z-10 shrink-0 w-full sm:w-auto">
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              <Button
                variant="primary"
                className="w-full sm:w-auto !py-4 !px-8 text-sm font-bold flex items-center justify-center gap-2.5 shadow-lg shadow-brand-red/20"
                onClick={onConsultationClick}
              >
                <FiCalendar className="w-4.5 h-4.5" />
                Schedule Free Consultation
              </Button>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
