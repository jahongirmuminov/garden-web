"use client"
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

import { products } from '../data';

const ProductList = () => {
    const t = useTranslations('ProductList');

    const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
      }
    };

    const itemVariants = {
      hidden: { opacity: 0, scale: 0.9 },
      visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
    };

  return (
    <section className="py-20 bg-[#F8FAF9]" id="plants">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-serif text-[#285A43] font-bold text-center mb-16"
        >
          {t('title')}
        </motion.h2>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {products.map((product, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md group"
            >
              <div className="relative h-64 bg-gray-100 rounded-xl mb-4 overflow-hidden flex items-center justify-center">
                {/* Heart Icon Top Left */}
                <button className="absolute top-3 right-3 z-10 p-2 bg-white rounded-full shadow-sm text-gray-400 hover:text-red-500 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                </button>
                
                <div className="w-full h-full bg-[#f0f4f1] relative group-hover:scale-110 transition-transform duration-700">
                    <Image 
                        src={product.image} 
                        alt={t(product.translationKey)}
                        fill
                        className="object-cover"
                    />
                </div>
              </div>
              
              <div className="flex items-end justify-between">
                <div>
                    <h3 className="text-[#285A43] font-medium mb-1">{t(product.translationKey)}</h3>
                    <p className="text-gray-400 text-sm">{product.price}</p>
                </div>
                 <button className="p-2 border border-[#285A43] rounded-lg text-[#285A43] hover:bg-[#285A43] hover:text-white transition-all text-xs font-medium uppercase tracking-wider">
                     {t('buy')}
                 </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProductList;
