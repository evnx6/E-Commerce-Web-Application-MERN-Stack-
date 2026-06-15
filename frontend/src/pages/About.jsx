import React from 'react';
import Title from '../components/Title';
import { assets } from '../assets/assets';

const About = () => {
  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
      
      {/* Judul Halaman */}
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      {/* Bagian Profil Perusahaan */}
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="About Us" />
        <div className='flex flex-col justify-center gap-6 md:w-2/3 text-gray-600'>
          <p>
            <b className='text-gray-800'>evvnxx</b> lahir dari kecintaan mendalam terhadap fashion dan keinginan untuk mendobrak batasan gaya belanja online. Kami hadir untuk memberikan kurasi pakaian terbaik yang memadukan kenyamanan, kualitas, dan tren masa kini.
          </p>
          <p>
            Sejak awal berdiri, fokus utama kami adalah memastikan setiap pelanggan mendapatkan pengalaman berbelanja yang mulus, mulai dari pemilihan produk hingga paket tiba di depan pintu rumah Anda.
          </p>
          <b className='text-gray-800'>Our Mission</b>
          <p>
            Misi kami adalah memberdayakan setiap individu untuk mengekspresikan diri mereka melalui pakaian dengan percaya diri, tanpa harus mengorbankan kualitas dan isi dompet.
          </p>
        </div>
      </div>

      {/* Bagian Keunggulan (Why Choose Us) */}
      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        
        {/* Kolom 1: Jaminan Kualitas */}
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5 items-center text-center hover:bg-gray-50 transition-all'>
          <img className='w-12 h-12 object-contain' src={assets.quality_icon} alt="Quality" />
          <b className='text-gray-800'>Jaminan Kualitas:</b>
          <p className='text-gray-600'>Setiap produk melalui proses kurasi dan pengecekan kualitas yang ketat sebelum dikirim ke pelanggan.</p>
        </div>

        {/* Kolom 2: Kemudahan Berbelanja */}
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5 items-center text-center hover:bg-gray-50 transition-all'>
          <img className='w-12 h-12 object-contain' src={assets.exchange_icon} alt="Exchange" />
          <b className='text-gray-800'>Kemudahan Berbelanja:</b>
          <p className='text-gray-600'>Proses checkout yang cepat, integrasi pembayaran yang aman, dan tampilan website yang sangat user-friendly.</p>
        </div>

        {/* Kolom 3: Layanan Pelanggan */}
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5 items-center text-center hover:bg-gray-50 transition-all'>
          <img className='w-12 h-12 object-contain' src={assets.support_img} alt="Support" />
          <b className='text-gray-800'>Layanan Pelanggan 24/7:</b>
          <p className='text-gray-600'>Tim support kami siap membantu menjawab pertanyaan dan menyelesaikan kendala belanja Anda kapan saja.</p>
        </div>

      </div>
    </div>
  );
};

export default About;