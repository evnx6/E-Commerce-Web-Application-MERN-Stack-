import React from 'react';
import { useNavigate } from 'react-router-dom';
// IMPORT SEMUA IKON SEKALIGUS
import * as Icons from 'lucide-react'; 

const CategoryMenu = () => {
  const navigate = useNavigate();

  // Sekarang kamu bisa memanggil ikon dengan nama string
 const categories = [
    { name: "Best Seller", icon: "Flame", path: "/collection?category=bestseller" },
    { name: "Diskon", icon: "Tag", path: "/collection?category=diskon" }, // ubah jadi 'diskon'
    { name: "Promo", icon: "Gift", path: "/collection?category=promo" },
    { name: "New Arrival", icon: "Sparkles", path: "/collection?category=newarrival" }, // ubah jadi 'newarrival'
    { name: "Flash Sale", icon: "Zap", path: "/collection?category=flashsale" },
    { name: "Elektronik", icon: "Smartphone", path: "/collection?category=electronics" },
];

return (
    <div className="py-6 bg-white w-full relative z-[1000]">
      {/* 1. Tambahkan 'overflow-x-auto' untuk mengaktifkan scroll.
        2. Gunakan 'flex-nowrap' agar item tidak turun ke bawah.
        3. Tambahkan 'scrollbar-hide' (opsional) agar tampilan lebih bersih.
      */}
 <div 
        className="flex flex-nowrap justify-start sm:justify-center gap-3 px-4 pb-4 overflow-x-auto touch-pan-x no-scrollbar"
        style={{WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none' }}
      >
        {categories.map((item, index) => {
          const IconComponent = Icons[item.icon];
          return (
            <div 
              key={index}
              onClick={() => navigate(item.path)}
              // Tambahkan 'flex-shrink-0' agar ukuran ikon tidak mengecil saat di-scroll
              className="flex flex-col items-center cursor-pointer group flex-shrink-0"
            >
              <div className="w-16 h-16 flex items-center justify-center bg-gray-50 rounded-full border border-gray-100 shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:shadow-md">
                <div className="text-gray-700">
                  {IconComponent && <IconComponent size={22} />}
                </div>
              </div>
              <p className="mt-2 text-[10px] font-medium text-gray-600 text-center truncate w-full">
                {item.name}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default CategoryMenu;