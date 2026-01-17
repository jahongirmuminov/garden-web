"use client"
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

import { services } from '../data';

const Services = () => {
  const t = useTranslations('Services');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-start mb-10 md:mb-20 gap-6 md:gap-10"
        >
           <h2 className="text-3xl md:text-5xl font-serif text-[#285A43] font-bold max-w-lg leading-tight">
             {t('title')}
           </h2>
           <p className="text-gray-500 max-w-lg leading-relaxed text-sm md:text-base pt-2">
             {t('desc_1')}
           </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className={`flex flex-col items-start p-8 md:p-12 rounded-[20px] transition-all duration-300 shadow-sm
                ${service.active 
                  ? 'bg-[#3A7B5E] text-white shadow-xl transform scale-105' 
                  : 'bg-white text-[#285A43] hover:shadow-md'
                }`}
            >
              <div className="mb-8 w-24 h-24 flex items-center justify-center">
                 <Image 
                   src={service.icon} 
                   alt={t(`${service.translationKey}_title`)} 
                   width={100} 
                   height={100}
                   className={service.active ? 'brightness-0 invert' : ''}
                 />
              </div>
              <h3 className={`text-2xl font-serif font-bold mb-6 ${service.active ? 'text-white' : 'text-[#285A43]'}`}>
                {t(`${service.translationKey}_title`)}
              </h3>
              <p className={`leading-relaxed text-sm max-w-xs ${service.active ? 'text-white/90 font-light' : 'text-gray-500'}`}>
                {t(`${service.translationKey}_desc`)}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
