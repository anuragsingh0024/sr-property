import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiHome, FiSearch } from 'react-icons/fi';
import { BiRupee } from 'react-icons/bi';
import Button from '../ui/Button';

export default function Hero({ onSearch, onExploreClick, onContactClick }) {
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [budget, setBudget] = useState('');

  const locations = ["Noida", "Greater Noida", "Ghaziabad", "Delhi NCR"];
  const propertyTypes = ["1BHK", "2BHK", "3BHK", "Luxury Villas", "Apartments", "Commercial Shops"];
  const budgets = [
    { label: "Under ₹75 Lakhs", max: 7500000 },
    { label: "₹75 Lakhs - ₹1.5 Cr", min: 7500000, max: 15000000 },
    { label: "₹1.5 Cr - ₹3 Cr", min: 15000000, max: 30000000 },
    { label: "Above ₹3 Cr", min: 30000000 }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ location, propertyType, budget });
    // Scroll to properties section
    const propertiesSection = document.querySelector('#properties');
    if (propertiesSection) {
      propertiesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-white">
      {/* Background Image with Premium Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=90"
          alt="Luxury Mansion Exterior"
          className="w-full h-full object-cover object-center scale-105 select-none"
        />
        {/* Soft white gradient overlay - fading from top/sides/bottom to lock the pure white theme */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/95 via-white/80 to-transparent"></div>
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-white to-transparent"></div>
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/50 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full z-10 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Brand Introduction */}
        <motion.div
          className="lg:col-span-7 flex flex-col items-start text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Tagline Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-red-light border border-brand-red/10 rounded-full mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse"></span>
            <span className="text-xs uppercase tracking-wider font-bold text-brand-red font-sans">
              S.R Property Noida
            </span>
          </motion.div>

          {/* Main Hero Typography */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl lg:text-7xl font-serif text-brand-dark leading-[1.1] mb-6 font-semibold"
          >
            Find Your <span className="text-brand-red">Dream</span> Property
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-brand-text max-w-xl mb-8 leading-relaxed font-sans"
          >
            Premium homes, luxury apartments & villas in Noida, Greater Noida, Ghaziabad & Delhi NCR. "Key To Your Dream Home Into Reality."
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4 mb-12 w-full sm:w-auto"
          >
            <Button variant="primary" className="shadow-lg w-full sm:w-auto px-8" onClick={onExploreClick}>
              Explore Properties
            </Button>
            <Button variant="secondary" className="w-full sm:w-auto px-8" onClick={onContactClick}>
              Contact Agent
            </Button>
          </motion.div>

          {/* Search Bar UI */}
          <motion.div
            variants={itemVariants}
            className="w-full bg-white border border-brand-border/60 rounded-3xl p-4 md:p-6 shadow-premium hover:shadow-premium-hover transition-shadow duration-500"
          >
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-3 items-center">
              {/* Location Selector */}
              <div className="relative flex flex-col px-3 border-r border-transparent md:border-brand-border/80">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1 flex items-center gap-1 font-sans">
                  <FiMapPin className="text-brand-red" /> Location
                </label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="bg-transparent text-sm font-semibold text-brand-dark focus:outline-none py-1 cursor-pointer appearance-none"
                >
                  <option value="">Any Location</option>
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              {/* Property Type Selector */}
              <div className="relative flex flex-col px-3 border-r border-transparent md:border-brand-border/80">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1 flex items-center gap-1 font-sans">
                  <FiHome className="text-brand-red" /> Type
                </label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="bg-transparent text-sm font-semibold text-brand-dark focus:outline-none py-1 cursor-pointer appearance-none"
                >
                  <option value="">All Types</option>
                  {propertyTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              {/* Budget Selector */}
              <div className="relative flex flex-col px-3 md:border-r border-transparent md:border-transparent">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1 flex items-center gap-1 font-sans">
                  <BiRupee className="text-brand-red text-xs" /> Budget
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="bg-transparent text-sm font-semibold text-brand-dark focus:outline-none py-1 cursor-pointer appearance-none"
                >
                  <option value="">Any Budget</option>
                  {budgets.map((b, index) => (
                    <option key={index} value={index}>{b.label}</option>
                  ))}
                </select>
              </div>

              {/* Search Button */}
              <div className="px-2">
                <button
                  type="submit"
                  className="w-full bg-brand-red hover:bg-brand-red-dark text-white font-semibold py-3.5 rounded-2xl flex items-center justify-center gap-2 shadow-sm transition-all duration-300 active:scale-95 cursor-pointer"
                >
                  <FiSearch className="w-4 h-4" />
                  <span className="font-sans text-sm">Search</span>
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>

        {/* Right Side: Achievements / Stats cards floating */}
        <div className="lg:col-span-5 relative h-full min-h-[300px] flex items-center justify-center lg:justify-end">
          <div className="grid grid-cols-2 gap-4 md:gap-6 w-full max-w-md lg:max-w-none">
            {/* Stat Card 1 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.5, type: 'spring' }}
              className="bg-white/95 border border-brand-border/60 p-6 rounded-2xl shadow-premium hover:shadow-premium-hover transition-all duration-300 flex flex-col"
            >
              <span className="font-serif text-3xl md:text-4xl font-extrabold text-brand-red">500+</span>
              <span className="text-xs font-semibold text-brand-dark/75 mt-2 font-sans uppercase tracking-wide">
                Properties Managed
              </span>
            </motion.div>

            {/* Stat Card 2 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7, duration: 0.5, type: 'spring' }}
              className="bg-white/95 border border-brand-border/60 p-6 rounded-2xl shadow-premium hover:shadow-premium-hover transition-all duration-300 flex flex-col"
            >
              <span className="font-serif text-3xl md:text-4xl font-extrabold text-brand-dark">100+</span>
              <span className="text-xs font-semibold text-brand-dark/75 mt-2 font-sans uppercase tracking-wide">
                Happy Clients
              </span>
            </motion.div>

            {/* Stat Card 3 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.5, type: 'spring' }}
              className="bg-white/95 border border-brand-border/60 p-6 rounded-2xl shadow-premium hover:shadow-premium-hover transition-all duration-300 flex flex-col"
            >
              <span className="font-serif text-2xl md:text-3xl font-extrabold text-brand-dark flex items-center gap-1">
                4.9★
              </span>
              <span className="text-xs font-semibold text-brand-dark/75 mt-2 font-sans uppercase tracking-wide">
                Google Rating
              </span>
            </motion.div>

            {/* Stat Card 4 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.5, type: 'spring' }}
              className="bg-white/95 border border-brand-border/60 p-6 rounded-2xl shadow-premium hover:shadow-premium-hover transition-all duration-300 flex flex-col"
            >
              <span className="font-serif text-3xl md:text-4xl font-extrabold text-brand-red">Delhi NCR</span>
              <span className="text-xs font-semibold text-brand-dark/75 mt-2 font-sans uppercase tracking-wide">
                Prime Locations
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
