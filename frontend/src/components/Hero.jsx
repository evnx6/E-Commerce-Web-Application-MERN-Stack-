import React from 'react';
import { assets } from '../assets/assets';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules'; // Hapus 'Navigation' dari sini


// Import CSS Swiper
import 'swiper/css';
import 'swiper/css/pagination';

const Hero = () => {
  const renderHeroSlide = (image) => (
    <div className="flex flex-col sm:flex-row border border-gray-400">
      <div className="w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0">
        <div className="text-black">
          <div className="flex items-center gap-2">
            <p className="w-8 md:w-11 h-[2px] bg-[#414141]"></p>
            <p className="font-medium text-sm md:text-base">BestSeller</p>
          </div>
          <h1 className="prata-regular text-3xl sm:py-3 lg:text-5xl leading-relaxed">HIDUP</h1>
          <div className="flex items-center gap-1">
            <p className="font-semibold text-sm md:text-base">PARLIN</p>
            <p className="w-5 md:w-11 h-[1px] bg-[#414141]"></p>
          </div>
        </div>
      </div>
      <img className="w-full sm:w-1/2 object-cover" src={image} alt="Hero" />
    </div>
  );

  return (
    <div className="w-full">
      <Swiper
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        // Properti navigation={true} sudah dihapus
        modules={[Autoplay, Pagination]} // Hanya gunakan Autoplay dan Pagination
        className="mySwiper"
      >
        <SwiperSlide>{renderHeroSlide(assets.hero1)}</SwiperSlide>
<SwiperSlide>{renderHeroSlide(assets.hero2)}</SwiperSlide>
<SwiperSlide>{renderHeroSlide(assets.hero3)}</SwiperSlide>

      </Swiper>
    </div>
  );
};

export default Hero;