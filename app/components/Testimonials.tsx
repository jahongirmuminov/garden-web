"use client"
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

import { testimonials } from '../data';

const Testimonials = () => {
  const t = useTranslations('Testimonials');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-serif text-[#285A43] font-bold text-center mb-20"
        >
          {t('title')}
        </motion.h2>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10"
        >
           {testimonials.map((testimonial: any, index: number) => (
             <motion.div 
               key={index} 
               variants={itemVariants}
               whileHover={{ y: -10, transition: { duration: 0.3 } }}
               className="bg-[#F9FAF9] p-10 rounded-[32px] relative overflow-hidden group min-h-[350px]"
             >
               {/* Background Decoration SVG */}
               <div className="absolute bottom-0 right-0 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
                  <svg width="180" height="180" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M100 180V80M100 80C100 80 130 90 150 70C170 50 140 20 100 80ZM100 80C100 80 70 90 50 70C30 50 60 20 100 80M100 130C100 130 140 140 160 110C180 80 140 50 100 130ZM100 130C100 130 60 140 40 110C20 80 60 50 100 130" stroke="#285A43" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
               </div>

               <div className="flex items-center gap-5 mb-8 relative z-10">
                 <div className={`relative w-16 h-16 rounded-full overflow-hidden ${testimonial.color} transition-transform group-hover:scale-110 duration-500`}>
                    <Image src={testimonial.image} alt={testimonial.name} fill className="object-cover p-2" />
                 </div>
                 <h4 className="text-[#285A43] text-xl font-bold">{testimonial.name}</h4>
               </div>

               <p className="text-gray-500 text-lg leading-relaxed relative z-10">
                 "{t(testimonial.translationKey)}"
               </p>
            </motion.div>
           ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
