import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiMaximize2, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { galleryItems } from '../data/propertiesData';

export default function Gallery() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filters = ['All', 'Villas', 'Interiors', 'Kitchens', 'Bedrooms', 'Exteriors'];

  const filteredItems = selectedFilter === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category.toLowerCase() === selectedFilter.toLowerCase());

  const handleOpenLightbox = (index) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = '';
  };

  const handlePrevImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-20 md:py-28 bg-brand-light border-y border-brand-border/30">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="text-left max-w-xl">
            <span className="text-xs uppercase tracking-widest font-extrabold text-brand-red font-sans">
              Property Showcase
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-semibold text-brand-dark mt-3 leading-tight">
              Aesthetic Gallery
            </h2>
            <p className="text-sm md:text-base text-brand-text mt-4 leading-relaxed font-sans">
              Take an interactive visual tour of our high-end villa facades, bespoke interior architectures, custom kitchens, and designer master bedrooms.
            </p>
          </div>

          {/* Gallery Category Filters */}
          <div className="flex flex-wrap gap-2 mt-8 md:mt-0 bg-white p-1 rounded-2xl border border-brand-border/60 shadow-sm">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setSelectedFilter(f)}
                className={`px-4 py-2 text-xs font-bold rounded-xl font-sans transition-all duration-300 select-none cursor-pointer focus:outline-none ${
                  selectedFilter === f
                    ? 'bg-brand-red text-white'
                    : 'text-brand-dark/75 hover:text-brand-dark hover:bg-slate-50'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                onClick={() => handleOpenLightbox(idx)}
                className="group relative rounded-3xl overflow-hidden aspect-[4/3] cursor-pointer shadow-premium hover:shadow-premium-hover border border-brand-border/40 bg-white"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                
                {/* Hover overlay with zoom icon */}
                <div className="absolute inset-0 bg-brand-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white text-brand-dark flex items-center justify-center shadow-lg transition-transform duration-300 scale-75 group-hover:scale-100">
                    <FiMaximize2 className="w-5 h-5 text-brand-red" />
                  </div>
                </div>

                {/* Subtitle card */}
                <div className="absolute bottom-5 left-5 right-5 z-10 bg-white/90 backdrop-blur-xs p-3.5 rounded-xl border border-brand-border/40 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  <span className="text-[9px] uppercase tracking-wider font-bold text-brand-red font-sans">
                    {item.category}
                  </span>
                  <div className="text-xs font-bold text-brand-dark font-serif mt-0.5">
                    {item.title}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-6">
          {/* Close button & stats */}
          <div className="flex justify-between items-center text-white z-10">
            <span className="text-xs font-bold font-sans tracking-wide uppercase">
              {filteredItems[lightboxIndex].category} • {lightboxIndex + 1} of {filteredItems.length}
            </span>
            <button
              onClick={handleCloseLightbox}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer focus:outline-none"
            >
              <FiX className="w-6 h-6" />
            </button>
          </div>

          {/* Main Image and Slide arrows */}
          <div className="relative flex-grow flex items-center justify-center">
            {/* Left arrow */}
            <button
              onClick={handlePrevImage}
              className="absolute left-2 md:left-6 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-all cursor-pointer focus:outline-none select-none z-10"
              aria-label="Previous image"
            >
              <FiChevronLeft className="w-6 h-6" />
            </button>

            {/* Lightbox Image */}
            <motion.img
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              src={filteredItems[lightboxIndex].image}
              alt={filteredItems[lightboxIndex].title}
              className="max-w-full max-h-[80vh] object-contain rounded-xl select-none"
            />

            {/* Right arrow */}
            <button
              onClick={handleNextImage}
              className="absolute right-2 md:right-6 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-all cursor-pointer focus:outline-none select-none z-10"
              aria-label="Next image"
            >
              <FiChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Footer details */}
          <div className="text-center text-white py-4 z-10">
            <h4 className="text-lg font-serif font-semibold">{filteredItems[lightboxIndex].title}</h4>
            <p className="text-xs text-slate-400 mt-1 font-sans">S.R Property Luxury Portfolio</p>
          </div>
        </div>
      )}
    </section>
  );
}
