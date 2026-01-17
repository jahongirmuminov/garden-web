"use client"
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { blogs } from '../data';

const Blog = () => {
  const t = useTranslations('Blog');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="blog" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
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
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
           {blogs.map((blog, i) => (
             <motion.div 
               key={i} 
               variants={itemVariants}
               whileHover={{ y: -10, transition: { duration: 0.3 } }}
               className="group cursor-pointer"
             >
                <div className="bg-gray-200 h-64 rounded-2xl mb-6 overflow-hidden relative">
                    <Image 
                        src={blog.image} 
                        alt={t(`${blog.translationKey}_title`)} 
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                </div>
                <h3 className="text-xl line-clamp-1 font-bold text-[#285A43] mb-3 group-hover:text-green-600 transition-colors">
                    {t(`${blog.translationKey}_title`)}
                </h3>
                <p className="text-gray-500 mb-4 line-clamp-2 leading-relaxed">
                    {t(`${blog.translationKey}_excerpt`)}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                        <span className="flex items-center gap-1"><Calendar size={14} /> {blog.date}</span>
                    </div>
                    <button className="flex items-center gap-1 hover:text-[#285A43] transition-colors">
                        {t('read_more')} <span>→</span>
                    </button>
                </div>
             </motion.div>
           ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;
