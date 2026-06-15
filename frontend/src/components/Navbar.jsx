import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom"; // 💡 Tambahkan useNavigate di sini
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const { setShowSearch, showSearch, setSearch, getCartCount } = useContext(ShopContext);
  
  const location = useLocation(); // Mendapatkan informasi halaman saat ini
  const navigate = useNavigate(); // 💡 Inisialisasi fungsi navigasi rute
  
  const isSearchVisible = location.pathname !== '/about' && location.pathname !== '/contact';

  return (
    // Ganti bagian pembungkus paling atas di Navbar.jsx:
<div className="flex items-center justify-between py-5 font-medium fixed top-0 left-0 right-0 bg-[#EAECE9]/80 backdrop-blur-md z-50 border-b border-black/5 px-4 sm:px-[5vw]">
      
      {/* 1. KIRI (Spacer agar menu tetap di tengah) */}
      <div className="flex-1"></div>

      {/* 2. MENU NAVIGASI (Tengah) */}
      <ul className="flex-1 hidden sm:flex justify-center gap-8 text-sm text-gray-700">
        <NavLink to="/" className="flex flex-col items-center gap-1">
          <p>HOME</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
        <NavLink to="/collection" className="flex flex-col items-center gap-1">
          <p>COLLECTION</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
        <NavLink to="/about" className="flex flex-col items-center gap-1">
          <p>ABOUT</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
        <NavLink to="/contact" className="flex flex-col items-center gap-1">
          <p>CONTACT</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
      </ul>

      {/* 3. KANAN (Aksi & Ikon) */}
<div className="flex-1 flex justify-end items-center gap-2 sm:gap-4">        
        {/* 💡 TOMBOL MULAI BERJUALAN (Diletakkan di paling kiri barisan ikon kanan) */}
      <button 
    onClick={() => navigate('/register-seller')} 
    className="text-[10px] sm:text-xs border border-blue-600 text-blue-600 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 font-medium"
  >
    Mulai Berjualan
  </button>

        {/* Search Bar Container - DIBUNGKUS KONDISI */}
        {isSearchVisible && (
          <div className={`flex items-center border border-gray-400 px-3 py-1.5 rounded-full transition-all duration-300 ${showSearch ? 'flex-1 max-w-[200px] sm:max-w-[300px]' : 'w-auto'}`}>
            {showSearch && (
              <input 
                autoFocus
                type="text" 
                placeholder="Search..." 
                className="outline-none text-sm w-full bg-transparent px-1"
                onChange={(e) => setSearch(e.target.value)} 
              />
            )}
            
            <img 
              onClick={() => showSearch ? setShowSearch(false) : setShowSearch(true)} 
              src={showSearch ? assets.cross_icon : assets.search_icon} 
              className="w-4 cursor-pointer" 
              alt="search-action" 
            />
          </div>
        )}

        {/* Ikon Profil & Cart */}
        <Link to="/cart" className="relative">
          <img src={assets.cart_icon} className="w-5 min-w-5" alt="Cart" />
          <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]">
            {getCartCount()}
          </p>
        </Link>
        
        <Link to="/login">
          <img src={assets.profile_icon} className="w-5 cursor-pointer" alt="Profile" />
        </Link>
        
      </div>

      {/* Sidebar Mobile */}
      <div className={`fixed top-0 right-0 h-full overflow-hidden bg-white transition-all z-50 
        ${visible ? "w-full pointer-events-auto" : "w-0 pointer-events-none"}`}>
           {/* ... isi sidebar ... */}
      </div>
    </div>
  );
};

export default Navbar;