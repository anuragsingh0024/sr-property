import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { testimonials } from '../data/propertiesData';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

export default function Testimonials() {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-[#FBBF24] fill-[#FBBF24]' : 'text-slate-200'}`}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
      </svg>
    ));
  };

  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden border-t border-brand-border/30">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-extrabold text-brand-red font-sans">
            Client Stories
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-semibold text-brand-dark mt-3 leading-tight">
            What Our Clients Say
          </h2>
          <p className="text-sm md:text-base text-brand-text mt-4 leading-relaxed font-sans">
            Hear from corporate leaders, first-time homebuyers, and veteran real estate investors who found success with S.R Property.
          </p>
        </div>

        {/* Swiper Slider */}
        <div className="relative px-2 pb-12">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{
              delay: 4500,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1.5,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="!overflow-visible"
          >
            {testimonials.map((test) => (
              <SwiperSlide key={test.id} className="h-full">
                {/* Glassmorphic Testimonial Card */}
                <div className="glass-effect border border-brand-border/50 rounded-3xl p-8 h-full flex flex-col justify-between shadow-premium transition-all duration-300 hover:shadow-premium-hover">
                  
                  {/* Quote Icon & Stars */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex gap-1">
                      {renderStars(test.rating)}
                    </div>
                    <svg
                      className="text-brand-red/15 w-10 h-10 shrink-0"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                    </svg>
                  </div>

                  {/* Review Text */}
                  <p className="text-xs md:text-sm text-brand-text leading-relaxed font-sans italic mb-8 flex-grow">
                    "{test.review}"
                  </p>

                  {/* Client Info */}
                  <div className="flex items-center gap-4 pt-4 border-t border-brand-border/40">
                    <img
                      src={test.image}
                      alt={test.name}
                      loading="lazy"
                      className="w-12 h-12 rounded-full object-cover border border-brand-border/60"
                    />
                    <div className="text-left">
                      <div className="text-sm font-bold text-brand-dark font-serif">
                        {test.name}
                      </div>
                      <div className="text-[10px] text-slate-400 font-sans tracking-wide uppercase mt-0.5">
                        {test.role}
                      </div>
                    </div>
                  </div>

                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </section>
  );
}
