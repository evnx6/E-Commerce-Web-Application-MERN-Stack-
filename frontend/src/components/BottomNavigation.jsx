import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HomeIcon, ShoppingBagIcon, InformationCircleIcon, PhoneIcon } from '@heroicons/react/24/outline';

const BottomNavigation = () => {
  const navItems = [
    { name: 'Home', path: '/', icon: HomeIcon },
    { name: 'Catalog', path: '/collection', icon: ShoppingBagIcon },
    { name: 'About', path: '/about', icon: InformationCircleIcon },
    { name: 'Contact', path: '/contact', icon: PhoneIcon },
  ];

  return (
    <div className="sm:hidden fixed bottom-4 left-4 right-4 z-[999] h-16 bg-[#EAECE9] border border-zinc-300 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] px-2 flex justify-around items-center backdrop-blur-md">
     {navItems.map((item) => (
  <NavLink 
    key={item.name} 
    to={item.path} 
   className="flex-1 h-full block relative z-[1000]"
  >
    {({ isActive }) => (
      <motion.div 
        whileTap={{ scale: 0.85, rotate: -5 }}
        className={`flex flex-col items-center justify-center h-full transition-colors duration-300 
          ${isActive ? 'text-zinc-950' : 'text-zinc-700'}`}
      >
        {/* Tambahkan background-transparent secara paksa */}
        <div className="flex flex-col items-center justify-center w-full h-full bg-transparent">
          <item.icon className={`w-6 h-6 mb-0.5 ${isActive ? 'stroke-[2.5px]' : 'stroke-[1.5px]'}`} />
          <span className={`text-[9px] font-bold uppercase tracking-widest ${isActive ? 'opacity-100' : 'opacity-80'}`}>
            {item.name}
          </span>
        </div>
      </motion.div>
    )}
  </NavLink>
))}
    </div>
  );
};

export default BottomNavigation;