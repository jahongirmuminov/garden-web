import { useTranslations } from 'next-intl';
import Image from 'next/image';
import bg from '../../assets/images/newslater.png';

const Newsletter = () => {
    const t = useTranslations('Newsletter');
    return (
      <section className="py-20 bg-white relative overflow-hidden">
          <div className="absolute inset-0 z-0">
                  <Image 
                    src={bg} 
                    alt="Newsletter Background" 
                    fill
                    className="object-cover object-center"
                  />
                  {/* Dark overlay to ensure text readability */}
                  <div className="absolute inset-0 bg-black/30"></div>
               </div>
        <div className="container mx-auto px-6 relative z-10">
            <div className="rounded-[30px] overflow-hidden relative min-h-[400px] flex items-center">
               {/* Background Image */}
             

               <div className="relative z-10 w-full px-8 md:px-16 py-12 flex flex-col md:flex-row items-center justify-between gap-10">
                   <div className="max-w-xl text-center md:text-left">
                       <h2 className="text-3xl md:text-4xl font-serif font-bold text-white leading-tight drop-shadow-md">
                           {/* Hardcoded to match image exact text, normally would use t('title') */}
                           Enter Your Email Address For Our Mailing Promo Or Other Interesting Things
                       </h2>
                   </div>
                   
                   <div className="w-full md:w-auto flex-1 max-w-lg">
                       <div className="relative flex flex-col sm:flex-row gap-4 p-1">
                           <input 
                            type="email" 
                            placeholder="Enter your email"
                            className="w-full bg-black/40 border border-white/30 rounded-lg px-6 py-4 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#285A43]/50 backdrop-blur-sm"
                           />
                           <button className="bg-[#285A43] text-white px-8 py-4 rounded-lg font-medium hover:bg-[#1e4533] transition-colors shadow-lg whitespace-nowrap">
                               Submit
                           </button>
                       </div>
                   </div>
               </div>
            </div>
        </div>
      </section>
    );
  };
  
  export default Newsletter;
