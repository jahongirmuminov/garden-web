import { Link } from '../../navigation';
import { useTranslations } from 'next-intl';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import Image from 'next/image';
import footer1 from '../../assets/icons/footer_1.svg';
import footer2 from '../../assets/icons/footer_2.svg';

const Footer = () => {
    const t = useTranslations('Footer');
    const currentYear = new Date().getFullYear();

    const links = [
        { href: "/", label: 'Home' },
        { href: "#about", label: 'About Us' },
        { href: "#plants", label: 'Plants' },
        { href: "#", label: 'Delivery' },
        { href: "#blog", label: 'Blog' },
        { href: "#contact", label: 'Contact Us' },
    ];

    return (
          <>
        <footer id="contact" className="bg-[#285A43] text-white pt-20 pb-5 flex flex-col items-center relative overflow-hidden">
            {/* Decorative Background Images */}
            {/* Left Image - Hidden on small screens to prevent text overlap, visible on lg */}
            <div className="hidden lg:block absolute bottom-0 left-4 w-64 opacity-50 pointer-events-none">
                <Image src={footer1} alt="" className="w-full h-auto" />
            </div>
            {/* Right Image */}
            <div className="absolute bottom-0 right-[-50px] md:right-0 w-48 md:w-64 opacity-50 pointer-events-none translate-y-10 md:translate-y-0">
                 <Image src={footer2} alt="" className="w-full h-auto" />
            </div>

            <div className="container mx-auto px-6 flex flex-col items-center mb-16 relative z-10">
                <h2 className="text-3xl md:text-4xl font-serif text-center mb-8">
                    Feel free to contact us
                </h2>

                <div className="flex gap-6 mb-12">
                    <a href="#" className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center hover:bg-white hover:text-[#285A43] transition-all duration-300 group">
                        <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </a>
                    <a href="#" className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center hover:bg-white hover:text-[#285A43] transition-all duration-300 group">
                         <Facebook className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </a>
                    <a href="#" className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center hover:bg-white hover:text-[#285A43] transition-all duration-300 group">
                        <Twitter className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </a>
                </div>

                <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4 md:gap-12 text-sm font-medium tracking-wide">
                    {links.map((link) => (
                        <Link 
                            key={link.label} 
                            href={link.href} 
                            className="hover:text-green-200 transition-colors relative group"
                        >
                            {link.label}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-200 transition-all group-hover:w-full"></span>
                        </Link>
                    ))}
                </nav>
            </div>
            
           
        </footer>
      
         <div className="w-full border-t  bg-[#121212] border-white/20 py-2 mt-auto relative z-10">
                <p className="text-center text-sm text-white/60">
                    {t('rights', { year: currentYear })}
                </p>
            </div>
        </>
    );
};

export default Footer;
