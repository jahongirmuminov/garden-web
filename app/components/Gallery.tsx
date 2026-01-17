"use client"
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

const Gallery = () => {
  const t = useTranslations('Gallery');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
  };

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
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
          className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[800px] md:h-[600px]"
        >
           <motion.div 
              variants={itemVariants} 
              className="relative h-full rounded-2xl overflow-hidden group shadow-md"
            >
              <div className="absolute inset-0 bg-gray-200">
                <Image 
                  src="https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=1000&q=80" 
                  alt="Lush Indoor Plants" 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-700" 
                />
              </div>
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <h3 className="font-bold text-white text-xl">Monstera Deliciosa</h3>
              </div>
           </motion.div>
           
           <div className="flex flex-col gap-6 h-full">
              <motion.div 
                variants={itemVariants} 
                className="relative flex-1 rounded-2xl overflow-hidden bg-gray-100 group shadow-md"
              >
                   <div className="absolute inset-0 bg-gray-300">
                    <Image 
                      src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80" 
                      alt="Wall Plants" 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                   </div>
                   <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
              <motion.div 
                variants={itemVariants} 
                className="relative flex-1 rounded-2xl overflow-hidden bg-gray-100 group shadow-md"
              >
                   <div className="absolute inset-0 bg-gray-300">
                    <Image 
                      src="https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80" 
                      alt="Monstera Room" 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                   </div>
                   <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
           </div>
 
           <div className="flex flex-col gap-6 h-full">
              <motion.div 
                variants={itemVariants} 
                className="relative flex-1 rounded-2xl overflow-hidden bg-gray-100 group shadow-md"
              >
                   <div className="absolute inset-0 bg-gray-300">
                    <Image 
                      src="https://images.unsplash.com/photo-1524274617086-8b6cb8c4ffee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U25ha2UlMjBQbGFudCUyMERlY29yYXRpdmV8ZW58MHx8MHx8fDA%3D" 
                      alt="Snake Plant Decorative" 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                   </div>
                   <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
              <motion.div 
                variants={itemVariants} 
                className="relative flex-1 rounded-2xl overflow-hidden bg-gray-100 group shadow-md"
              >
                   <div className="absolute inset-0 bg-gray-300">
                    <Image 
                      src="https://images.unsplash.com/photo-1623005366105-b25ab78df21e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fEdyZWVuaG91c2UlMjBWaWV3fGVufDB8fDB8fHww" 
                      alt="Greenhouse View" 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                   </div>
                   <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
           </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
