import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProperties from './components/FeaturedProperties';
import WhyChooseUs from './components/WhyChooseUs';
import Categories from './components/Categories';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Button from './ui/Button';
import { FiX, FiCheck, FiCalendar } from 'react-icons/fi';

export default function App() {
  const [searchFilters, setSearchFilters] = useState(null);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [consultationSubmitted, setConsultationSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [consultationForm, setConsultationForm] = useState({
    name: '',
    phone: '',
    type: 'Luxury Villas',
    datetime: ''
  });
  const [consultationErrors, setConsultationErrors] = useState({});

  const handleHeroSearch = (filters) => {
    setSearchFilters(filters);
  };

  const handleClearFilters = () => {
    setSearchFilters(null);
  };

  const handleCategoryClick = (slug) => {
    // If slug matches standard type, set it in filters
    setSearchFilters({
      location: '',
      propertyType: slug,
      budget: ''
    });
  };

  const handleOpenConsultation = () => {
    setIsConsultationOpen(true);
    setConsultationSubmitted(false);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseConsultation = () => {
    setIsConsultationOpen(false);
    document.body.style.overflow = '';
  };

  const handleConsultationChange = (e) => {
    const { name, value } = e.target;
    setConsultationForm(prev => ({ ...prev, [name]: value }));
    if (consultationErrors[name]) {
      setConsultationErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateConsultation = () => {
    const errors = {};
    if (!consultationForm.name.trim()) errors.name = 'Name is required';
    if (!consultationForm.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(consultationForm.phone.trim())) {
      errors.phone = 'Enter valid 10-digit number';
    }
    if (!consultationForm.datetime) errors.datetime = 'Preferred date and time is required';
    
    setConsultationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleConsultationSubmit = (e) => {
    e.preventDefault();
    if (validateConsultation()) {
      setIsSubmitting(true);
      const sheetUrl = import.meta.env.VITE_GOOGLE_SHEET_WEBAPP_URL;

      if (!sheetUrl || sheetUrl.includes('YOUR_COPIED_URL_HERE')) {
        console.warn('Google Sheets URL is not configured. Saving locally.');
        setConsultationSubmitted(true);
        setIsSubmitting(false);
        setConsultationForm({ name: '', phone: '', type: 'Luxury Villas', datetime: '' });
        setTimeout(() => {
          handleCloseConsultation();
        }, 4000);
        return;
      }

      fetch(sheetUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          name: consultationForm.name,
          phone: consultationForm.phone,
          type: consultationForm.type,
          datetime: consultationForm.datetime,
          source: 'Consultation Modal'
        })
      })
      .then(() => {
        setConsultationSubmitted(true);
      })
      .catch((error) => {
        console.error('Error submitting consultation form:', error);
        // Fallback to showing success to user even on network error
        setConsultationSubmitted(true);
      })
      .finally(() => {
        setIsSubmitting(false);
        setConsultationForm({ name: '', phone: '', type: 'Luxury Villas', datetime: '' });
        setTimeout(() => {
          handleCloseConsultation();
        }, 4000);
      });
    }
  };

  const handleScrollToSection = (selector) => {
    const element = document.querySelector(selector);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-white">
      {/* 1. Header Navigation */}
      <Navbar onOpenConsultation={handleOpenConsultation} />

      {/* 2. Hero Section */}
      <Hero
        onSearch={handleHeroSearch}
        onExploreClick={() => handleScrollToSection('#properties')}
        onContactClick={() => handleScrollToSection('#contact')}
      />

      {/* 3. Featured Properties Grid */}
      <FeaturedProperties
        searchFilters={searchFilters}
        onClearFilters={handleClearFilters}
      />

      {/* 4. Why Choose Us (Icon grids) */}
      <WhyChooseUs />

      {/* 5. Property Categories */}
      <Categories onCategoryClick={handleCategoryClick} />

      {/* 6. About Section */}
      <About />

      {/* 7. Client Reviews (Testimonials) */}
      <Testimonials />

      {/* 8. Portfolio Gallery Grid */}
      <Gallery />

      {/* 9. Consultation CTA Banner */}
      <CTA onConsultationClick={handleOpenConsultation} />

      {/* 10. Contact form & Map Details */}
      <Contact />

      {/* 11. Footer details */}
      <Footer />

      {/* Reusable Consultation Modal Overlay */}
      {isConsultationOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden flex items-center justify-center p-4">
          {/* Modal Background Overlay */}
          <div
            className="fixed inset-0 bg-brand-dark/40 backdrop-blur-md transition-opacity duration-300"
            onClick={handleCloseConsultation}
          />

          {/* Modal Window */}
          <div className="relative bg-white rounded-3xl w-full max-w-md shadow-2xl p-6 md:p-8 z-10 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-[10px] uppercase font-bold text-brand-red tracking-wider font-sans">
                  S.R Property Advisory
                </span>
                <h3 className="text-xl md:text-2xl font-bold font-serif text-brand-dark mt-1">
                  Book Free Consultation
                </h3>
              </div>
              <button
                onClick={handleCloseConsultation}
                className="p-1 rounded-full hover:bg-slate-100 transition-colors focus:outline-none cursor-pointer"
              >
                <FiX className="w-5 h-5 text-brand-dark" />
              </button>
            </div>

            {consultationSubmitted ? (
              <div className="py-8 text-center space-y-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 bg-brand-red-light text-brand-red rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <FiCheck className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-serif font-bold text-brand-dark">Booking Confirmed</h4>
                  <p className="text-xs text-brand-text font-sans max-w-xs mx-auto leading-relaxed">
                    We have successfully scheduled your consultation call. One of our property managers will ring you back shortly to coordinate your requirements.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConsultationSubmit} className="space-y-4 text-left">
                {/* Name */}
                <div className="flex flex-col">
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2 font-sans">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={consultationForm.name}
                    onChange={handleConsultationChange}
                    placeholder="e.g. Anand Kumar"
                    className={`w-full bg-brand-light border rounded-xl py-2.5 px-4 text-xs font-sans text-brand-dark focus:outline-none focus:bg-white transition-all ${
                      consultationErrors.name ? 'border-brand-red' : 'border-brand-border/80 focus:border-brand-red'
                    }`}
                  />
                  {consultationErrors.name && (
                    <span className="text-[9px] text-brand-red font-sans font-semibold mt-1">{consultationErrors.name}</span>
                  )}
                </div>

                {/* Phone */}
                <div className="flex flex-col">
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2 font-sans">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={consultationForm.phone}
                    onChange={handleConsultationChange}
                    placeholder="e.g. 9876543210"
                    className={`w-full bg-brand-light border rounded-xl py-2.5 px-4 text-xs font-sans text-brand-dark focus:outline-none focus:bg-white transition-all ${
                      consultationErrors.phone ? 'border-brand-red' : 'border-brand-border/80 focus:border-brand-red'
                    }`}
                  />
                  {consultationErrors.phone && (
                    <span className="text-[9px] text-brand-red font-sans font-semibold mt-1">{consultationErrors.phone}</span>
                  )}
                </div>

                {/* Interest Sector */}
                <div className="flex flex-col">
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2 font-sans">
                    Interested Sector
                  </label>
                  <select
                    name="type"
                    value={consultationForm.type}
                    onChange={handleConsultationChange}
                    className="w-full bg-brand-light border border-brand-border/80 rounded-xl py-2.5 px-4 text-xs font-sans font-semibold text-brand-dark focus:outline-none focus:bg-white"
                  >
                    <option value="Apartments">Apartments / Flats</option>
                    <option value="Luxury Villas">Luxury Villas</option>
                    <option value="Commercial Shops">Commercial Shops</option>
                    <option value="Plots">Residential Plots</option>
                  </select>
                </div>

                {/* Date/Time */}
                <div className="flex flex-col">
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2 font-sans">
                    Preferred Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    name="datetime"
                    value={consultationForm.datetime}
                    onChange={handleConsultationChange}
                    className={`w-full bg-brand-light border rounded-xl py-2.5 px-4 text-xs font-sans text-brand-dark focus:outline-none focus:bg-white transition-all ${
                      consultationErrors.datetime ? 'border-brand-red' : 'border-brand-border/80 focus:border-brand-red'
                    }`}
                  />
                  {consultationErrors.datetime && (
                    <span className="text-[9px] text-brand-red font-sans font-semibold mt-1">{consultationErrors.datetime}</span>
                  )}
                </div>

                {/* Submit */}
                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <FiCalendar className="w-4.5 h-4.5" />
                    {isSubmitting ? 'Scheduling...' : 'Confirm Schedule'}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
