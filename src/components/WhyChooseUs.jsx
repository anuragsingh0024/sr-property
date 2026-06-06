import React from 'react';
import { motion } from 'framer-motion';
import { FiShield, FiDollarSign, FiUsers, FiFileText, FiZap, FiHeadphones } from 'react-icons/fi';
import { whyChooseUs } from '../data/propertiesData';
import Card from '../ui/Card';

export default function WhyChooseUs() {
  const iconMap = {
    verified: <FiShield className="w-6 h-6" />,
    price: <FiDollarSign className="w-6 h-6" />,
    agent: <FiUsers className="w-6 h-6" />,
    legal: <FiFileText className="w-6 h-6" />,
    fast: <FiZap className="w-6 h-6" />,
    support: <FiHeadphones className="w-6 h-6" />
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  return (
    <section className="py-20 md:py-28 bg-brand-light border-y border-brand-border/30">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-extrabold text-brand-red font-sans">
            Our Core Values
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-semibold text-brand-dark mt-3 leading-tight">
            Why Partner With S.R Property
          </h2>
          <p className="text-sm md:text-base text-brand-text mt-4 leading-relaxed font-sans">
            We simplify real estate transactions by putting trust, legal clarity, and transparent pricing at the forefront of everything we do.
          </p>
        </div>

        {/* Value Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {whyChooseUs.map((item, idx) => (
            <motion.div key={idx} variants={cardVariants}>
              <Card className="flex gap-5 h-full p-6 bg-white transition-all duration-300">
                {/* Icon Wrapper */}
                <div className="shrink-0 flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-red-light text-brand-red">
                  {iconMap[item.icon]}
                </div>
                
                {/* Content */}
                <div className="space-y-2">
                  <h3 className="text-lg font-bold font-serif text-brand-dark">
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-sm text-brand-text leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
