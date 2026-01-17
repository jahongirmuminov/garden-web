"use client"
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import bg from '../../assets/images/hero.png';
import { Play } from 'lucide-react';
import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Controller } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
 
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

import { heroSlides } from '../data';

const Hero = () => {
  const t = useTranslations('Hero');
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div id="home" className="relative h-screen w-full overflow-hidden bg-[#8DA399]">
      <Swiper
        modules={[Autoplay, EffectFade, Controller]}
        effect="fade"
        speed={1000}
        autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            
        }}
        onSwiper={setSwiper}
        onSlideChange={(s) => setActiveIndex(s.activeIndex)}
        className="h-full w-full"
      >
        {heroSlides.map((slide, index) => (
            <SwiperSlide key={index} className="relative h-full w-full">
                <div className="absolute inset-0 z-0">
                    <Image
                        src={slide.image}
                        alt="Hero Background"
                        fill
                        className="object-cover object-center"
                        priority={index === 0}
                    />
                    <div className="absolute inset-0 bg-black/10"></div>
                </div>

                <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center items-center text-center pt-24 md:pt-16">
                    <div className={`w-full transition-all duration-700 transform ${activeIndex === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif text-white mb-4 md:mb-6 leading-tight drop-shadow-md">
                            {t(`${slide.translationKey}_title`)}
                        </h1>
                        
                        <p className="text-white/90 text-base md:text-lg lg:text-xl max-w-2xl mx-auto mb-8 md:mb-10 font-light leading-relaxed px-4">
                            {t(`${slide.translationKey}_subtitle`)}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center w-full sm:w-auto px-4">
                            <button className="bg-[#285A43] hover:bg-[#1e4533] text-white px-8 py-3 md:py-4 rounded-lg font-medium transition-colors shadow-lg w-full sm:w-auto min-w-[160px]">
                                {t('book')}
                            </button>
                            <button className="flex items-center justify-center gap-3 border border-white/60 hover:border-white text-white px-8 py-3 md:py-4 rounded-lg font-medium transition-all hover:bg-white/10 w-full sm:w-auto min-w-[160px] group">
                                <div className="w-8 h-8 rounded-full border border-white flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <Play className="w-3 h-3 fill-white" />
                                </div>
                                {t('watch')}
                            </button>
                        </div>
                    </div>
                </div>
            </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Vertical Pagination */}
      <div className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-20">
        {heroSlides.map((_, index) => (
            <button
                key={index}
                onClick={() => swiper?.slideTo(index)}
                className={`text-sm font-medium transition-all duration-300 relative py-1 ${
                    activeIndex === index ? 'text-[#285A43] text-base font-bold' : 'text-white/60 hover:text-white'
                }`}
            >
                0{index + 1}
                {activeIndex === index && (
                    <div 
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#285A43] transition-all duration-300"
                    />
                )}
            </button>
        ))}
      </div>
    </div>
  );
};

export default Hero;
