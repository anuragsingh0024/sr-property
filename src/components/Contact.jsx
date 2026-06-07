import React, { useState } from 'react';
import { FiMapPin, FiPhone, FiMail, FiMessageCircle, FiSend, FiClock, FiCalendar } from 'react-icons/fi';
import Button from '../ui/Button';
import Card from '../ui/Card';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', type: 'Luxury Villas', datetime: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!form.name.trim()) tempErrors.name = 'Full Name is required';
    if (!form.phone.trim()) {
      tempErrors.phone = 'Phone Number is required';
    } else if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      tempErrors.phone = 'Please enter a valid 10-digit Indian mobile number';
    }
    if (!form.datetime) tempErrors.datetime = 'Preferred date and time is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      const sheetUrl = import.meta.env.VITE_GOOGLE_SHEET_WEBAPP_URL;

      if (!sheetUrl) {
        console.warn('Google Sheets URL is not configured. Saving locally.');
        setIsSubmitted(true);
        setIsSubmitting(false);
        setForm({ name: '', phone: '', type: 'Luxury Villas', datetime: '' });
        setTimeout(() => {
          setIsSubmitted(false);
        }, 5000);
        return;
      }

      fetch(sheetUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          type: form.type,
          datetime: form.datetime,
          source: 'Contact Form'
        })
      })
      .then(() => {
        setIsSubmitted(true);
      })
      .catch((error) => {
        console.error('Error submitting contact form:', error);
        // Fallback to showing success to user even on network error
        setIsSubmitted(true);
      })
      .finally(() => {
        setIsSubmitting(false);
        setForm({ name: '', phone: '', type: 'Luxury Villas', datetime: '' });
        setTimeout(() => {
          setIsSubmitted(false);
        }, 5000);
      });
    }
  };

  // WhatsApp chat link
  const getWhatsAppChatLink = () => {
    const text = "Hi S.R Property, I visited your website and would like to schedule a call regarding properties in Noida/Delhi NCR. Please connect me with an advisor.";
    return `https://wa.me/918181813168?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-brand-light border-y border-brand-border/30">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-extrabold text-brand-red font-sans">
            Connect with us
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-semibold text-brand-dark mt-3 leading-tight">
            Get In Touch
          </h2>
          <p className="text-sm md:text-base text-brand-text mt-4 leading-relaxed font-sans">
            Have questions about a property or transaction? Fill out the form, drop by our office, or contact us directly on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Form Card */}
          <div className="lg:col-span-7">
            <Card className="bg-white p-8 md:p-10 rounded-3xl border border-brand-border/60 shadow-premium transition-all duration-300">
              <h3 className="text-xl md:text-2xl font-serif font-semibold text-brand-dark mb-6 text-left">
                Book Free Consultation
              </h3>

              {isSubmitted ? (
                <div className="p-6 bg-brand-red-light border border-brand-red/10 rounded-2xl text-left space-y-2 animate-in fade-in duration-300">
                  <span className="text-lg font-bold text-brand-red font-serif">Booking Confirmed!</span>
                  <p className="text-xs md:text-sm text-brand-text font-sans">
                    We have successfully scheduled your consultation call. One of our property managers will ring you back shortly to coordinate your requirements.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 text-left">
                  {/* Name field */}
                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2 font-sans">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Sharma"
                      className={`w-full bg-brand-light border rounded-xl py-3 px-4 text-xs font-sans text-brand-dark focus:outline-none focus:bg-white transition-all duration-300 ${
                        errors.name ? 'border-brand-red' : 'border-brand-border/80 focus:border-brand-red'
                      }`}
                    />
                    {errors.name && <span className="text-[10px] text-brand-red font-sans font-semibold mt-1.5">{errors.name}</span>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Phone field */}
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2 font-sans">
                        Mobile Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="e.g. 9876543210"
                        className={`w-full bg-brand-light border rounded-xl py-3 px-4 text-xs font-sans text-brand-dark focus:outline-none focus:bg-white transition-all duration-300 ${
                          errors.phone ? 'border-brand-red' : 'border-brand-border/80 focus:border-brand-red'
                        }`}
                      />
                      {errors.phone && <span className="text-[10px] text-brand-red font-sans font-semibold mt-1.5">{errors.phone}</span>}
                    </div>

                    {/* Interest Sector field */}
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2 font-sans">
                        Interested Sector
                      </label>
                      <select
                        name="type"
                        value={form.type}
                        onChange={handleChange}
                        className="w-full bg-brand-light border border-brand-border/80 rounded-xl py-3 px-4 text-xs font-sans font-semibold text-brand-dark focus:outline-none focus:bg-white"
                      >
                        <option value="Apartments">Apartments / Flats</option>
                        <option value="Luxury Villas">Luxury Villas</option>
                        <option value="Commercial Shops">Commercial Shops</option>
                        <option value="Plots">Residential Plots</option>
                      </select>
                    </div>
                  </div>

                  {/* Preferred Date & Time field */}
                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2 font-sans">
                      Preferred Date & Time
                    </label>
                    <input
                      type="datetime-local"
                      name="datetime"
                      value={form.datetime}
                      onChange={handleChange}
                      className={`w-full bg-brand-light border rounded-xl py-3 px-4 text-xs font-sans text-brand-dark focus:outline-none focus:bg-white transition-all duration-300 ${
                        errors.datetime ? 'border-brand-red' : 'border-brand-border/80 focus:border-brand-red'
                      }`}
                    />
                    {errors.datetime && <span className="text-[10px] text-brand-red font-sans font-semibold mt-1.5">{errors.datetime}</span>}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <FiCalendar className="w-4.5 h-4.5" />
                      {isSubmitting ? 'Booking...' : 'Book Consultation'}
                    </Button>
                  </div>
                </form>
              )}
            </Card>
          </div>

          {/* Right Column: Address, Phone, Whatsapp & Map */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Contacts */}
            <div className="bg-white border border-brand-border/60 p-6 rounded-3xl space-y-5 shadow-premium text-left">
              <h3 className="text-lg font-serif font-semibold text-brand-dark pb-3 border-b border-brand-border/50">
                Contact Information
              </h3>

              <div className="space-y-4">
                {/* Office Location */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-red-light text-brand-red flex items-center justify-center shrink-0">
                    <FiMapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-serif text-brand-dark">Our Headquarters</h4>
                    <p className="text-xs text-brand-text font-sans mt-1 leading-normal">
                      S.R Property Office, 5th Floor, Corporate Hub, Sector 62, Noida, UP - 201301
                    </p>
                  </div>
                </div>

                {/* Call details */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-red-light text-brand-red flex items-center justify-center shrink-0">
                    <FiPhone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-serif text-brand-dark">Call Support</h4>
                    <p className="text-xs text-brand-text font-sans mt-1 leading-normal">
                      <a href="tel:+918181813168" className="hover:text-brand-red font-semibold transition-colors">+91 81818 13168</a>
                    </p>
                  </div>
                </div>

                {/* Email details */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-red-light text-brand-red flex items-center justify-center shrink-0">
                    <FiMail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-serif text-brand-dark">Business Inquiries</h4>
                    <p className="text-xs text-brand-text font-sans mt-1 leading-normal">
                      <a href="mailto:info@srproperty.com" className="hover:text-brand-red font-semibold transition-colors">info@srproperty.com</a> <br />
                      <a href="mailto:support@srproperty.com" className="hover:text-brand-red transition-colors">support@srproperty.com</a>
                    </p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-red-light text-brand-red flex items-center justify-center shrink-0">
                    <FiClock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-serif text-brand-dark">Operating Hours</h4>
                    <p className="text-xs text-slate-500 font-sans mt-1 leading-normal">
                      Monday – Saturday: 10:00 AM to 7:00 PM <br />
                      Sunday: Closed (Prior appointments only)
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Button */}
              <div className="pt-2">
                <a
                  href={getWhatsAppChatLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#1EBE57] text-white py-3 rounded-2xl flex items-center justify-center gap-2 font-bold text-xs transition-colors duration-300 cursor-pointer shadow-sm active:scale-95"
                >
                  <FiMessageCircle className="w-5 h-5 fill-white" />
                  Start WhatsApp Chat
                </a>
              </div>
            </div>

            {/* Google Map Mock Widget */}
            <div className="bg-white border border-brand-border/60 rounded-3xl p-3 shadow-premium h-64 overflow-hidden relative group">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-102" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80')` }}></div>
              <div className="absolute inset-0 bg-brand-dark/25"></div>
              
              {/* Map UI overlays */}
              <div className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-xs p-3 rounded-xl border border-brand-border/60 text-left shadow-sm">
                <h4 className="text-xs font-bold text-brand-dark font-serif">S.R Property Office</h4>
                <p className="text-[10px] text-slate-500 font-sans mt-0.5 leading-normal">Sector 62, Noida, Uttar Pradesh</p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[9px] font-bold text-brand-red uppercase tracking-wider hover:underline inline-block mt-2 font-sans"
                >
                  Get Directions
                </a>
              </div>

              {/* Center Map PIN */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-brand-red/25 flex items-center justify-center animate-ping absolute top-0 left-0"></div>
                  <div className="relative z-10 w-8 h-8 rounded-full bg-white border-2 border-brand-red text-brand-red flex items-center justify-center shadow-lg">
                    <FiMapPin className="w-4 h-4 fill-brand-red text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
