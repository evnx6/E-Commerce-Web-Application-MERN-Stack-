import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="w-48 min-h-screen bg-white border-r border-gray-200 pt-6">
      <div className="flex flex-col gap-2 px-3">
        <NavLink
          to="/add"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              isActive ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'
            }`
          }
        >
          Tambah Produk
        </NavLink>
        <NavLink
          to="/list"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              isActive ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'
            }`
          }
        >
          List Produk
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;