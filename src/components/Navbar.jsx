import React, { useState, useEffect } from 'react';
import { FiMenu, FiX, FiPhoneCall } from 'react-icons/fi';
import Button from '../ui/Button';

export default function Navbar({ onOpenConsultation }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Properties', href: '#properties' },
    { name: 'Buy', href: '#buy' },
    { name: 'Rent', href: '#rent' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of sticky navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'glass-nav py-4 shadow-sm'
            : 'bg-transparent py-6 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
          {/* Custom SVG Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center gap-2 group cursor-pointer focus:outline-none"
          >
            <div className="relative flex items-center justify-center w-10 h-10 bg-brand-red rounded-xl text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
              {/* Premium Rooftop & Pillars SVG */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl font-bold tracking-tight text-brand-dark leading-none">
                S.R Property
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] font-semibold text-brand-red font-sans leading-none mt-1">
                Luxury Estate
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-sans text-[14px] font-medium text-brand-dark/80 hover:text-brand-red transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1.5px] after:bg-brand-red after:transition-all after:duration-300 hover:after:w-full"
              >
                {navLinkTextOverride(link.name)}
              </a>
            ))}
          </div>

          {/* Desktop Action CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="secondary"
              className="!py-2.5 !px-5 text-xs font-semibold flex items-center gap-2 border-brand-border/90 hover:border-brand-red hover:bg-brand-red hover:text-white"
              onClick={onOpenConsultation}
            >
              <FiPhoneCall className="w-3.5 h-3.5" />
              Get Consultation
            </Button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex items-center justify-center p-2 rounded-lg text-brand-dark hover:bg-slate-50 transition-colors focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-brand-dark/20 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-72 bg-white shadow-2xl p-8 flex flex-col justify-between transition-transform duration-500 ease-out md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="space-y-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 bg-brand-red rounded-lg text-white">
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
                  <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              </div>
              <span className="font-serif text-lg font-bold text-brand-dark">S.R Property</span>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-1 rounded-full hover:bg-slate-100 transition-colors focus:outline-none"
            >
              <FiX className="w-5 h-5 text-brand-dark" />
            </button>
          </div>

          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-sans text-base font-semibold text-brand-dark/85 hover:text-brand-red transition-colors py-1 border-b border-slate-50"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <Button
            variant="primary"
            className="w-full flex items-center justify-center gap-2"
            onClick={() => {
              setIsMobileMenuOpen(false);
              onOpenConsultation();
            }}
          >
            <FiPhoneCall className="w-4 h-4" />
            Get Consultation
          </Button>
          <p className="text-[10px] text-center text-slate-400 font-sans tracking-wide">
            © 2026 S.R Property. All rights reserved.
          </p>
        </div>
      </div>
    </>
  );
}

// Inline helper for nav links rendering overrides (e.g. customized styling)
function navLinkTextOverride(name) {
  return name;
}
