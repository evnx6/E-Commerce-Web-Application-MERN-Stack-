import React, { useState, useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const SellerRegister = () => {
  const navigate = useNavigate();
  const { setToken, backendUrl, setRole } = useContext(ShopContext);

  // State Form khusus Penjual
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      // 💡 KUNCINYA: Kita tembak API Register sambil membawa data role: 'seller'
      const response = await axios.post(`${backendUrl}/api/user/register`, { 
        name, 
        email, 
        password, 
        role: 'seller' 
      });

      if (response.data.success) {
        const { token, role } = response.data;

        setToken(token);
        localStorage.setItem('token', token);
        localStorage.setItem('role', role);
        if (setRole) setRole(role);

        toast.success("Toko Berhasil Didaftarkan! Selamat Datang.");
        navigate('/seller-dashboard'); // Langsung lempar ke dashboard toko
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
      
      <div className='inline-flex items-center gap-2 mb-2 mt-10 text-center flex-col'>
        <p className='prata-regular text-3xl font-semibold text-blue-600'>Daftar Sebagai Penjual</p>
        <p className='text-xs text-gray-500 mt-1'>Buka tokomu sekarang dan mulai berjualan</p>
        <hr className='border-none h-[1.5px] w-16 bg-blue-600 mt-2' />
      </div>

      <input 
        onChange={(e) => setName(e.target.value)}
        value={name}
        type="text" 
        className='w-full px-3 py-2 border border-gray-800 rounded shadow-sm focus:outline-blue-500' 
        placeholder='Nama Toko Anda' 
        required 
      />
      
      <input 
        onChange={(e) => setEmail(e.target.value)}
        value={email}
        type="email" 
        className='w-full px-3 py-2 border border-gray-800 rounded shadow-sm focus:outline-blue-500' 
        placeholder='Email Bisnis / Toko' 
        required 
      />

      <input 
        onChange={(e) => setPassword(e.target.value)}
        value={password}
        type="password" 
        className='w-full px-3 py-2 border border-gray-800 rounded shadow-sm focus:outline-blue-500' 
        placeholder='Password Akun Toko' 
        required 
      />

      <button className='bg-blue-600 text-white font-medium px-8 py-2 mt-4 rounded hover:bg-blue-700 w-full shadow transition-colors'>
        Buka Toko Sekarang
      </button>

      <p onClick={() => navigate('/login')} className='text-sm text-gray-600 cursor-pointer hover:underline mt-2'>
        Sudah punya akun? <span className='text-blue-600 font-medium'>Login di sini</span>
      </p>

    </form>
  );
};

export default SellerRegister;