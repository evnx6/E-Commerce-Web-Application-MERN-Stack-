import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';

const ProductItem = ({ id, image, name, price, bestseller, date, newArrival}) => {
  const { currency } = useContext(ShopContext);

  // Cek apakah produk baru (kurang dari 30 hari)
  const isNew = Date.now() - (date || 0) < 30 * 24 * 60 * 60 * 1000;

  return (
    <Link className='group text-neutral-700 cursor-pointer flex flex-col bg-[#FBFBFA] p-3 rounded-2xl border border-neutral-200/60 transition-all duration-300 hover:shadow-xl hover:shadow-neutral-200/80 hover:-translate-y-1' to={`/product/${id}`}>
      
      <div className='overflow-hidden bg-neutral-100 rounded-xl aspect-square flex items-center justify-center relative'>
        <img className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105' src={image[0]} alt={name} />
        
        {/* TAGS OTOMATIS */}
        <div className='absolute top-2 left-2 flex flex-col gap-1'>
          {bestseller && (
            <span className="bg-amber-400 text-white text-[8px] font-black px-2 py-0.5 rounded-md uppercase shadow-sm">Best Seller</span>
          )}
         {newArrival && (
        <span className="bg-blue-500 text-white text-[8px] font-black px-2 py-0.5 rounded-md uppercase shadow-sm">
          New Arrival
        </span>
      )}
        </div>
      </div>

      <div className="pt-3 pb-0.5 px-0.5 flex-1 flex flex-col justify-between">
        <p className='text-xs font-bold text-neutral-800 line-clamp-1'>{name}</p>
        <p className='text-sm font-black text-black mt-1'>{currency}{price.toLocaleString('id-ID')}</p>
      </div>
    </Link>
  );
};

export default ProductItem;