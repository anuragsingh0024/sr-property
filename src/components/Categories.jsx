import React from 'react';
import { motion } from 'framer-motion';
import { categories } from '../data/propertiesData';

export default function Categories({ onCategoryClick }) {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 15 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 15 }
    }
  };

  const handleClick = (slug) => {
    onCategoryClick(slug);
    const propertiesSection = document.querySelector('#properties');
    if (propertiesSection) {
      propertiesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="text-left max-w-xl">
            <span className="text-xs uppercase tracking-widest font-extrabold text-brand-red font-sans">
              Property Categories
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-semibold text-brand-dark mt-3 leading-tight">
              Explore Property Types
            </h2>
            <p className="text-sm md:text-base text-brand-text mt-4 leading-relaxed font-sans">
              Find exactly what you are looking for by selecting a tailored property sector. Click a category to view listings.
            </p>
          </div>
        </div>

        {/* Category Cards Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              onClick={() => handleClick(cat.slug)}
              className="group relative rounded-3xl overflow-hidden h-64 shadow-premium hover:shadow-premium-hover cursor-pointer border border-brand-border/40"
            >
              {/* Image Background */}
              <div className="absolute inset-0 z-0">
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Elegant White Gradient Overlay instead of dark */}
                <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/40 to-transparent"></div>
              </div>

              {/* Text Details (Bottom Left overlay) */}
              <div className="absolute bottom-6 left-6 right-6 z-10 flex justify-between items-end">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold font-serif text-brand-dark group-hover:text-brand-red transition-colors duration-300">
                    {cat.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-400 font-sans tracking-wide uppercase">
                    {cat.count}
                  </p>
                </div>
                
                {/* Animated Arrow Icon */}
                <div className="w-10 h-10 rounded-full bg-white border border-brand-border/60 text-brand-dark flex items-center justify-center shadow-sm group-hover:bg-brand-red group-hover:text-white group-hover:border-brand-red transition-all duration-300">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                  >
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
