import React, { useState, useEffect } from 'react';
import { FiMapPin, FiGrid, FiX, FiCheck, FiMessageCircle, FiPhone } from 'react-icons/fi';
import { BiBed, BiBath, BiArea } from 'react-icons/bi';
import { properties } from '../data/propertiesData';
import SkeletonCard from '../ui/SkeletonCard';
import Button from '../ui/Button';

export default function FeaturedProperties({ searchFilters, onClearFilters }) {
  const [selectedCity, setSelectedCity] = useState('All');
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [activeModalImageIndex, setActiveModalImageIndex] = useState(0);

  const cities = ['All', 'Noida', 'Greater Noida', 'Ghaziabad', 'Delhi NCR'];

  // Apply filtering based on selected city tab AND search filters
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      let result = properties;

      // 1. Filter by City Tab
      if (selectedCity !== 'All') {
        result = result.filter(p => p.city.toLowerCase() === selectedCity.toLowerCase());
      }

      // 2. Filter by Search Filters from Hero
      if (searchFilters) {
        const { location, propertyType, budget } = searchFilters;

        if (location) {
          result = result.filter(p => p.city.toLowerCase() === location.toLowerCase());
        }

        if (propertyType) {
          result = result.filter(p => {
            const typeMatch = p.type.toLowerCase().includes(propertyType.toLowerCase());
            const bedsMatch = p.beds.toLowerCase().replace(/\s+/g, '').includes(propertyType.toLowerCase().replace(/\s+/g, ''));
            return typeMatch || bedsMatch;
          });
        }

        if (budget) {
          const budgetIndex = parseInt(budget, 10);
          const budgets = [
            { label: "Under ₹75 Lakhs", max: 7500000 },
            { label: "₹75 Lakhs - ₹1.5 Cr", min: 7500000, max: 15000000 },
            { label: "₹1.5 Cr - ₹3 Cr", min: 15000000, max: 30000000 },
            { label: "Above ₹3 Cr", min: 30000000 }
          ];
          const selectedBudget = budgets[budgetIndex];

          if (selectedBudget) {
            result = result.filter(p => {
              if (selectedBudget.min && selectedBudget.max) {
                return p.numericPrice >= selectedBudget.min && p.numericPrice <= selectedBudget.max;
              } else if (selectedBudget.min) {
                return p.numericPrice >= selectedBudget.min;
              } else if (selectedBudget.max) {
                return p.numericPrice <= selectedBudget.max;
              }
              return true;
            });
          }
        }
      }

      setFilteredProperties(result);
      setLoading(false);
    }, 900); // 900ms simulated loader

    return () => clearTimeout(timer);
  }, [selectedCity, searchFilters]);

  const handleOpenDetails = (property) => {
    setSelectedProperty(property);
    setActiveModalImageIndex(0);
    document.body.style.overflow = 'hidden'; // Lock background scroll
  };

  const handleCloseDetails = () => {
    setSelectedProperty(null);
    document.body.style.overflow = ''; // Release background scroll
  };

  // WhatsApp Link Helper
  const getWhatsAppLink = (property) => {
    const text = `Hi S.R Property, I am interested in "${property.title}" located in ${property.location} priced at ${property.price}. Please share more details.`;
    return `https://wa.me/918181813168?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="properties" className="py-20 md:py-28 bg-white border-t border-brand-border/30">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="text-left max-w-xl">
            <span className="text-xs uppercase tracking-widest font-extrabold text-brand-red font-sans">
              Exclusive Listings
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-semibold text-brand-dark mt-3 leading-tight">
              Featured Properties
            </h2>
            <p className="text-sm md:text-base text-brand-text mt-4 leading-relaxed font-sans">
              Explore our curated portfolio of ultra-luxury residences, premium flats, and corporate commercial listings across prime locations.
            </p>
          </div>
          
          {/* City Filter Tabs */}
          <div className="flex flex-wrap gap-2 mt-8 md:mt-0 bg-brand-light p-1.5 rounded-2xl border border-brand-border/60">
            {cities.map((city) => (
              <button
                key={city}
                onClick={() => {
                  setSelectedCity(city);
                  if (onClearFilters) onClearFilters(); // Clear Hero search queries when manually tab filtering
                }}
                className={`px-4 py-2 text-xs font-bold rounded-xl font-sans transition-all duration-300 select-none cursor-pointer focus:outline-none ${
                  selectedCity === city && !searchFilters
                    ? 'bg-white text-brand-red shadow-sm'
                    : 'text-brand-dark/70 hover:text-brand-dark hover:bg-white/50'
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Indicator */}
        {searchFilters && (
          <div className="mb-8 p-4 bg-brand-red-light/50 border border-brand-red/10 rounded-2xl flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse"></span>
              <span className="text-xs font-semibold text-brand-dark font-sans">
                Active Search Filters: {searchFilters.location || "All Locations"} • {searchFilters.propertyType || "All Types"} • {searchFilters.budget ? "Selected Budget" : "Any Budget"}
              </span>
            </div>
            <button
              onClick={() => {
                if (onClearFilters) onClearFilters();
                setSelectedCity('All');
              }}
              className="text-xs font-bold text-brand-red hover:underline focus:outline-none cursor-pointer"
            >
              Clear Search Filters
            </button>
          </div>
        )}

        {/* Properties Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filteredProperties.length === 0 ? (
          <div className="text-center py-20 bg-brand-light rounded-3xl border border-dashed border-brand-border/80">
            <p className="text-brand-dark/60 font-serif text-lg font-medium">No properties match your filter preferences.</p>
            <button
              onClick={() => {
                setSelectedCity('All');
                if (onClearFilters) onClearFilters();
              }}
              className="mt-4 text-sm font-bold text-brand-red hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property) => (
              <div
                key={property.id}
                className="group bg-white border border-brand-border/60 rounded-3xl overflow-hidden shadow-premium hover:shadow-premium-hover transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                {/* Image Section */}
                <div className="relative overflow-hidden h-64 w-full">
                  <img
                    src={property.image}
                    alt={property.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Status Badge */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 bg-brand-red text-white text-[10px] uppercase font-bold rounded-full tracking-wide shadow-sm font-sans">
                      {property.tag}
                    </span>
                    <span className="px-3 py-1 bg-brand-dark text-white text-[10px] uppercase font-bold rounded-full tracking-wide shadow-sm font-sans">
                      For {property.purpose}
                    </span>
                  </div>
                </div>

                {/* Details Section */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    {/* Price and Location */}
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xl font-bold font-sans text-brand-red">{property.price}</span>
                      <span className="text-xs font-semibold text-slate-400 font-sans uppercase tracking-wide">
                        {property.type}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-brand-dark mb-2 font-serif group-hover:text-brand-red transition-colors duration-300">
                      {property.title}
                    </h3>

                    <div className="flex items-center gap-1 text-slate-400 text-xs mb-4 font-sans">
                      <FiMapPin className="text-brand-red shrink-0" />
                      <span>{property.location}</span>
                    </div>
                  </div>

                  {/* Specs footer */}
                  <div className="border-t border-brand-border/60 pt-4 mt-2">
                    <div className="grid grid-cols-3 gap-2 text-slate-500 text-xs font-sans mb-5">
                      <div className="flex items-center gap-1.5 justify-start">
                        <BiBed className="text-base text-brand-red" />
                        <span>{property.beds}</span>
                      </div>
                      <div className="flex items-center gap-1.5 justify-center border-x border-brand-border/60">
                        <BiBath className="text-base text-brand-red" />
                        <span>{property.baths} Bath</span>
                      </div>
                      <div className="flex items-center gap-1.5 justify-end">
                        <BiArea className="text-base text-brand-red animate-pulse" />
                        <span>{property.area}</span>
                      </div>
                    </div>

                    <Button
                      variant="secondary"
                      className="w-full !py-2.5 text-xs font-bold border-brand-border/80 group-hover:border-brand-red group-hover:bg-brand-red group-hover:text-white"
                      onClick={() => handleOpenDetails(property)}
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Property Details Modal */}
      {selectedProperty && (
        <div className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden flex items-center justify-center p-4">
          {/* Modal Overlay */}
          <div
            className="fixed inset-0 bg-brand-dark/40 backdrop-blur-md transition-opacity duration-300"
            onClick={handleCloseDetails}
          />
          
          {/* Modal Content Wrapper */}
          <div className="relative bg-white rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-300 max-h-[90vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-brand-border/60 flex justify-between items-center bg-white sticky top-0 z-20">
              <div>
                <span className="text-[10px] uppercase font-extrabold text-brand-red tracking-wider font-sans">
                  Property Details • For {selectedProperty.purpose}
                </span>
                <h3 className="text-xl md:text-2xl font-bold font-serif text-brand-dark mt-1">
                  {selectedProperty.title}
                </h3>
              </div>
              <button
                onClick={handleCloseDetails}
                className="p-2 rounded-full hover:bg-slate-100 transition-colors focus:outline-none cursor-pointer"
              >
                <FiX className="w-5 h-5 text-brand-dark" />
              </button>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="overflow-y-auto p-6 md:p-8 flex-grow">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left Side: Images & Info */}
                <div className="lg:col-span-7 space-y-6">
                  {/* Big Image Viewer */}
                  <div className="relative rounded-2xl overflow-hidden h-72 md:h-96 w-full border border-brand-border/60 bg-slate-50">
                    <img
                      src={selectedProperty.images?.[activeModalImageIndex] || selectedProperty.image}
                      alt={selectedProperty.title}
                      className="w-full h-full object-cover transition-all duration-300"
                    />
                  </div>
                  
                  {/* Thumbnail Carousel */}
                  {selectedProperty.images && selectedProperty.images.length > 1 && (
                    <div className="flex gap-2 overflow-x-auto pb-2">
                      {selectedProperty.images.map((imgUrl, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveModalImageIndex(idx)}
                          className={`relative rounded-xl overflow-hidden h-16 w-20 shrink-0 border-2 transition-all duration-300 ${
                            activeModalImageIndex === idx ? 'border-brand-red scale-95 shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img src={imgUrl} alt="thumbnail" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Description */}
                  <div>
                    <h4 className="text-base font-bold font-serif text-brand-dark border-b border-brand-border/50 pb-2 mb-3">
                      About Property
                    </h4>
                    <p className="text-xs md:text-sm text-brand-text leading-relaxed font-sans whitespace-pre-line">
                      {selectedProperty.description}
                    </p>
                  </div>

                  {/* Amenities */}
                  <div>
                    <h4 className="text-base font-bold font-serif text-brand-dark border-b border-brand-border/50 pb-2 mb-3">
                      Amenities & Features
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {selectedProperty.amenities.map((amenity, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-brand-text font-sans">
                          <div className="p-1 rounded-full bg-brand-red-light text-brand-red shrink-0">
                            <FiCheck className="w-3 h-3" />
                          </div>
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Side: Price, Specs & Agent Card */}
                <div className="lg:col-span-5 space-y-6">
                  {/* Summary Box */}
                  <div className="bg-brand-light border border-brand-border/60 p-6 rounded-2xl">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider font-sans">
                      Asking Price
                    </span>
                    <div className="text-3xl font-extrabold text-brand-red mt-1 font-sans mb-4">
                      {selectedProperty.price}
                    </div>

                    <div className="space-y-3 pt-3 border-t border-brand-border/65">
                      <div className="flex justify-between text-xs font-sans">
                        <span className="text-slate-400">Location:</span>
                        <span className="font-bold text-brand-dark text-right">{selectedProperty.location}</span>
                      </div>
                      <div className="flex justify-between text-xs font-sans">
                        <span className="text-slate-400">Property Type:</span>
                        <span className="font-bold text-brand-dark">{selectedProperty.type}</span>
                      </div>
                      <div className="flex justify-between text-xs font-sans">
                        <span className="text-slate-400">Configuration:</span>
                        <span className="font-bold text-brand-dark">{selectedProperty.beds}</span>
                      </div>
                      <div className="flex justify-between text-xs font-sans">
                        <span className="text-slate-400">Built-Up Area:</span>
                        <span className="font-bold text-brand-dark">{selectedProperty.area}</span>
                      </div>
                    </div>
                  </div>

                  {/* Agent Card */}
                  <div className="border border-brand-border/60 p-6 rounded-2xl bg-white space-y-4">
                    <h4 className="text-sm font-bold font-serif text-brand-dark">Listed by Advisor</h4>
                    <div className="flex items-center gap-4">
                      <img
                        src={selectedProperty.agent.image}
                        alt={selectedProperty.agent.name}
                        className="w-14 h-14 rounded-full object-cover border border-brand-border/80"
                      />
                      <div>
                        <div className="text-sm font-bold text-brand-dark font-serif">
                          {selectedProperty.agent.name}
                        </div>
                        <div className="text-[10px] text-slate-400 font-sans tracking-wide uppercase mt-0.5">
                          {selectedProperty.agent.role}
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 space-y-2.5">
                      <a
                        href={getWhatsAppLink(selectedProperty)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-[#25D366] hover:bg-[#1EBE57] text-white py-3 rounded-xl flex items-center justify-center gap-2 font-semibold text-xs transition-colors duration-300 cursor-pointer shadow-sm active:scale-95"
                      >
                        <FiMessageCircle className="w-4 h-4 fill-white" />
                        Inquire via WhatsApp
                      </a>
                      <a
                        href={`tel:${selectedProperty.agent.phone}`}
                        className="w-full bg-brand-dark hover:bg-black text-white py-3 rounded-xl flex items-center justify-center gap-2 font-semibold text-xs transition-colors duration-300 cursor-pointer shadow-sm active:scale-95"
                      >
                        <FiPhone className="w-4 h-4" />
                        Call Advisor
                      </a>
                    </div>
                  </div>

                  {/* Google Map Mock Card */}
                  <div className="border border-brand-border/60 p-4 rounded-2xl bg-slate-50 relative overflow-hidden h-36 flex flex-col justify-end">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=400&q=80')` }}></div>
                    {/* Overlay Grid */}
                    <div className="absolute inset-0 bg-brand-dark/20"></div>
                    <div className="relative z-10 bg-white/95 backdrop-blur-xs p-2.5 rounded-xl border border-brand-border/60 flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-brand-red-light flex items-center justify-center text-brand-red shrink-0">
                        <FiMapPin className="w-3.5 h-3.5" />
                      </div>
                      <div className="text-[10px] font-sans">
                        <div className="font-bold text-brand-dark">Exact Location</div>
                        <div className="text-slate-400">{selectedProperty.location}</div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
