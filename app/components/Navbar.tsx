"use client"
import { motion, AnimatePresence } from "framer-motion";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import logo from '../../assets/icons/logo.svg';
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname, useRouter } from '../../navigation';
import { Menu, X, Phone } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = useTranslations('Navbar');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
 
  const changeLanguage = (lang: string) => {
    router.replace(pathname, { locale: lang });
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
 
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 py-6 transition-all duration-300 ${isScrolled ? 'bg-[#285A43] shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
           <Link href="/">
             <Image src={logo} alt="PlanT Logo" className="h-10 w-auto" />
           </Link>
        </div>

        
        <div className="hidden md:flex items-center gap-1">
          {[
            { href: "#home", label: t('home') },
            { href: "#about", label: t('about') },
            { href: "#plants", label: t('plants') },
            { href: "#contact", label: t('contact') },
          ].map((link) => (
            <Link 
              key={link.href} 
              href={link.href} 
              className="relative px-5 py-2 rounded-full text-white text-sm font-medium transition-colors duration-300 hover:text-white"
            >
              {link.label}
              <motion.div
                className="absolute inset-0 bg-white/20 rounded-full"
                initial={{ scale: 0.8, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
            </Link>
          ))}
        </div>
 
        <div className="hidden md:flex items-center gap-6">
           <div className="flex items-center bg-white/10 backdrop-blur-md rounded-full p-1 border border-white/20">
              {['en', 'ru', 'uz'].map((lang) => (
                <button
                  key={lang}
                  onClick={() => changeLanguage(lang)}
                  className={`
                    relative px-3 py-1 rounded-full text-xs font-medium transition-colors duration-300 uppercase z-10
                    ${locale === lang ? 'text-[#285A43]' : 'text-white hover:bg-white/10'}
                  `}
                >
                  {locale === lang && (
                    <motion.div
                      layoutId="active-lang"
                      className="absolute inset-0 bg-white rounded-full -z-10 shadow-sm"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  {lang}
                </button>
              ))}
           </div>
 
           <button className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-4 py-2 rounded-full hover:bg-white hover:text-[#285A43] transition-all flex items-center gap-2">
             <Phone size={16} />
             {t('call')}
           </button>

      
        </div>
 
        <button 
          className="md:hidden text-white z-50 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
 
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed inset-0 bg-[#285A43] z-40 flex flex-col items-center justify-center space-y-8"
            >
              <div className="flex flex-col items-center gap-8 w-full">
                {[
                  { href: "#home", label: t('home') },
                  { href: "#about", label: t('about') },
                  { href: "#plants", label: t('plants') },
                  { href: "#contact", label: t('contact') },
                ].map((link) => (
                  <Link 
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-3xl font-serif text-white hover:text-white/80 transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="w-12 h-[1px] bg-white/20 my-4"></div>
 
              <div className="flex gap-6">
                {['en', 'ru', 'uz'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => changeLanguage(lang)}
                    className={`text-xl font-medium uppercase transition-colors ${locale === lang ? 'text-white border-b-2 border-white' : 'text-white/50'}`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
 
              <button className="mt-8 flex items-center gap-3 text-white bg-white/10 px-6 py-3 rounded-full border border-white/20">
                <Phone size={20} />
                <span className="text-lg">{t('call')}</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

      
export default Navbar;
