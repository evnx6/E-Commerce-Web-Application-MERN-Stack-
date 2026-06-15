import React from 'react';
import Title from '../components/Title';
import { assets } from '../assets/assets';

const Contact = () => {
  return (
    <div>
      {/* Judul Halaman */}
      <div className='text-center text-2xl pt-10 border-t'>
        <Title text1={'CONTACT'} text2={'US'} />
      </div>

      {/* Konten Hubungi Kami */}
      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img className='w-full md:max-w-[480px]' src={assets.contact_img} alt="Contact Us" />
        
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-xl text-gray-600'>Toko & Kantor Kami</p>
          <p className='text-gray-500'>
            Jl. Jenderal Sudirman No. 123 <br /> 
            Blok M, Jakarta Selatan, Indonesia
          </p>
          <p className='text-gray-500'>
            Telp: (021) 456-7890 <br /> 
            Email: admin@evvnxx.com
          </p>

          <p className='font-semibold text-xl text-gray-600'>Karier di evvnxx</p>
          <p className='text-gray-500'>Pelajari lebih lanjut tentang tim kami dan lowongan kerja yang tersedia.</p>
          
          {/* Tombol Interaktif dengan Efek Hover Tailwind */}
          <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>
            Explore Jobs
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;