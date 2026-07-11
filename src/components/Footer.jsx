import React from 'react';
import { FiFacebook, FiInstagram, FiLinkedin, FiTwitter, FiPhone, FiMail, FiMapPin } from 'react-icons/fi';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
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

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Properties', href: '#properties' },
    { name: 'Buy Property', href: '#properties' },
    { name: 'Rent Property', href: '#properties' },
    { name: 'About S.R Property', href: '#about' },
    { name: 'Contact Us', href: '#contact' }
  ];

  const categories = [
    { name: 'Apartments & Flats', href: '#properties' },
    { name: 'Luxury Villas', href: '#properties' },
    { name: 'Commercial Offices', href: '#properties' },
    { name: 'Retail Shops', href: '#properties' },
    { name: 'Residential Plots', href: '#properties' }
  ];

  return (
    <footer className="bg-white border-t border-brand-border/60 pt-16 pb-8 text-left font-sans">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-brand-border/60">
          
          {/* Logo Block (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-9 h-9 bg-brand-red rounded-xl text-white shadow-sm">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4.5 h-4.5"
                >
                  <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold tracking-tight text-brand-dark leading-none">
                  S.R Property
                </span>
                <span className="text-[8px] uppercase tracking-[0.2em] font-semibold text-brand-red leading-none mt-1">
                  Luxury Estate
                </span>
              </div>
            </div>

            <p className="text-xs text-brand-text leading-relaxed max-w-sm">
              S.R Property is Noida's premier real estate consultancy. We facilitate seamless property acquisitions, rentals, and commercial investments with complete transactional transparency.
            </p>

            {/* Social Icons row */}
            <div className="flex items-center gap-3 pt-2">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-brand-light hover:bg-brand-red hover:text-white border border-brand-border/80 text-brand-dark flex items-center justify-center transition-all duration-300">
                <FiFacebook className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-brand-light hover:bg-brand-red hover:text-white border border-brand-border/80 text-brand-dark flex items-center justify-center transition-all duration-300">
                <FiInstagram className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-brand-light hover:bg-brand-red hover:text-white border border-brand-border/80 text-brand-dark flex items-center justify-center transition-all duration-300">
                <FiLinkedin className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-brand-light hover:bg-brand-red hover:text-white border border-brand-border/80 text-brand-dark flex items-center justify-center transition-all duration-300">
                <FiTwitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-dark font-sans">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-xs text-brand-text hover:text-brand-red transition-colors duration-300 font-medium inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Sectors (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-dark font-sans">
              Properties
            </h4>
            <ul className="space-y-2">
              {categories.map((cat, idx) => (
                <li key={idx}>
                  <a
                    href={cat.href}
                    onClick={(e) => handleLinkClick(e, cat.href)}
                    className="text-xs text-brand-text hover:text-brand-red transition-colors duration-300 font-medium inline-block"
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-dark font-sans">
              Contact Details
            </h4>
            <ul className="space-y-3 text-xs text-brand-text">
              <li className="flex gap-2">
                <FiMapPin className="text-brand-red w-4.5 h-4.5 shrink-0 mt-0.5" />
                <span>Sector 62, Noida, Uttar Pradesh, 201301</span>
              </li>
              <li className="flex gap-2 items-center">
                <FiPhone className="text-brand-red w-4 h-4 shrink-0" />
                <a href="tel:+918181813168" className="hover:text-brand-red transition-colors">+91 81818 13168</a>
              </li>
              <li className="flex gap-2 items-center">
                <FiMail className="text-brand-red w-4 h-4 shrink-0" />
                <a href="mailto:info@srproperty.com" className="hover:text-brand-red transition-colors">info@srproperty.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom (Copyright) */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 text-[11px] text-slate-400 font-medium font-sans gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <p>© {currentYear} S.R Property. All Rights Reserved. Key To Your Dream Home Into Reality.</p>
            <p className="text-[10px] text-slate-400">
              Developed by{' '}
              <a
                href="https://digitalrootsolution.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-red font-semibold hover:underline"
              >
                digitalrootsolution.com
              </a>
              {' '}| Email:{' '}
              <a href="mailto:digitalrootsolution.com@gmail.com" className="hover:text-brand-red font-semibold">
                digitalrootsolution.com@gmail.com
              </a>
              {' '}| Instagram:{' '}
              <a
                href="https://instagram.com/digitalrootsolution"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-red font-semibold hover:underline"
              >
                @digitalrootsolution
              </a>
              {' '}| Call:{' '}
              <a href="tel:+919511422002" className="hover:text-brand-red font-semibold">
                9511422002
              </a>
              {' '}| WhatsApp:{' '}
              <a
                href="https://wa.me/916393429668"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-red font-semibold hover:underline"
              >
                6393429668
              </a>
            </p>
          </div>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-brand-red transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-brand-red transition-colors">Terms of Service</a>
            <a href="#sitemap" className="hover:text-brand-red transition-colors">Sitemap</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
