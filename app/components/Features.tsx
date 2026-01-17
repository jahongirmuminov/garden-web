"use client"
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { features } from '../data';
import { Plus, Minus } from 'lucide-react';

const Features = () => {
  const t = useTranslations('Features');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.8 } }
  };

  return (
    <section className="bg-white overflow-hidden">
      <div className="py-20">
        <div className="flex flex-col lg:flex-row items-stretch">
            {/* Image Side */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2 relative min-h-[500px] lg:min-h-[700px]"
            >
                <div className="absolute inset-0">
                    <Image 
                        src="https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=1200&q=80" 
                        alt="Interior with plants" 
                        fill
                        className="object-cover"
                    />
                </div>

                {/* Floating card */}
                <div className="absolute top-[15%] left-[15%] md:left-[25%] z-20">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                        className="bg-white p-3 rounded-2xl shadow-2xl max-w-[140px] md:max-w-[180px]"
                    >
                        <div className="relative aspect-square rounded-xl overflow-hidden">
                            <Image 
                                src="https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?auto=format&fit=crop&w=400&q=80" 
                                alt="Small plant"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </motion.div>
                    {/* Connecting line to hotspot */}
                    <div className="absolute top-1/2 left-full w-20 h-[100px] border-b border-r border-white/50 rounded-br-2xl -translate-y-1/2 pointer-events-none hidden md:block" />
                </div>

                {/* Hotspots */}
                <div className="absolute top-[48%] left-[55%] z-10 hidden md:block">
                    <div className="relative group">
                        <div className="w-8 h-8 bg-white/50 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 text-[#285A43] cursor-pointer hover:bg-white transition-all">
                            <Minus size={16} strokeWidth={3} />
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-[35%] left-[30%] z-10 hidden md:block">
                     <div className="w-6 h-6 bg-white/50 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 text-[#285A43] cursor-pointer hover:bg-white transition-all">
                        <Plus size={12} strokeWidth={3} />
                    </div>
                </div>

                <div className="absolute bottom-[40%] left-[45%] z-10 hidden md:block">
                     <div className="w-6 h-6 bg-white/50 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 text-[#285A43] cursor-pointer hover:bg-white transition-all">
                        <Plus size={12} strokeWidth={3} />
                    </div>
                </div>

                <div className="absolute bottom-[35%] left-[65%] z-10 hidden md:block">
                     <div className="w-6 h-6 bg-white/50 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 text-[#285A43] cursor-pointer hover:bg-white transition-all">
                        <Plus size={12} strokeWidth={3} />
                    </div>
                </div>
            </motion.div>

            {/* Features Grid Side */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2"
            >
                {features.map((feature, index) => {
                    const isGrey = index === 1 || index === 2;
                    return (
                        <motion.div 
                            key={index} 
                            variants={itemVariants} 
                            className={`p-10 md:p-14 flex flex-col justify-center transition-colors duration-500
                                ${isGrey ? 'bg-[#F9FAF9]' : 'bg-white'}`}
                        >
                            <div className="w-16 h-16 mb-8 text-[#285A43]">
                                <Image src={feature.icon} alt="Icon" className="w-full h-full object-contain" /> 
                            </div>
                            <h3 className="text-xl font-bold text-[#285A43] mb-4">{t(`${feature.translationKey}_title`)}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                                {t(`${feature.translationKey}_desc`)}
                            </p>
                        </motion.div>
                    );
                })}
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Features;
