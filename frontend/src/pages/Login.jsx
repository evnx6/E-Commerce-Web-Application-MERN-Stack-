import React, { useState, useContext, useEffect } from 'react';
// 1. Import tools yang dibutuhkan untuk integrasi backend
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [currentState, setCurrentState] = useState('Login');
  const navigate = useNavigate();

  // 2. Buat state untuk menampung ketikan user di kolom input
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // 3. Ambil data global dari ShopContext kamu (tambahkan setRole jika sudah ada di Context)
  const { token, setToken, backendUrl, setRole } = useContext(ShopContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      if (currentState === 'Sign Up') {
        // AKSUR: API DAFTAR AKUN
        const response = await axios.post(`${backendUrl}/api/user/register`, { name, email, password });
        if (response.data.success) {
          const { token, role } = response.data;
          
          setToken(token);
          localStorage.setItem('token', token);
          localStorage.setItem('role', role || 'buyer');
          if (setRole) setRole(role || 'buyer');

          toast.success("Registrasi Berhasil!");
          navigate('/'); // Pendaftaran baru otomatis diarahkan ke homepage pembeli
        } else {
          toast.error(response.data.message);
        }
      } else {
        // AKSUR: API LOGIN AKUN
        const response = await axios.post(`${backendUrl}/api/user/login`, { email, password });
        if (response.data.success) {
          // 💡 AMBIL TOKEN DAN ROLE DARI RESPONS BACKEND
          const { token, role } = response.data;
          
          setToken(token);
          localStorage.setItem('token', token);
          localStorage.setItem('role', role); // Simpan role di storage browser
          if (setRole) setRole(role); // Update state role di global context jika ada

          toast.success(`Login Berhasil sebagai ${role}!`);
          
          // 🔀 PERGANTIAN RUTE BERDASARKAN ROLE USER
          if (role === 'admin') {
            navigate('/admin-panel');     // Rute khusus admin
          } else if (role === 'seller') {
            navigate('/seller-dashboard'); // Rute khusus penjual
          } else {
            navigate('/');                 // Rute untuk pembeli biasa
          }
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  };

  // 4. Auto-redirect dinamis jika user ternyata sudah dalam posisi login
  useEffect(() => {
    if (token) {
      const savedRole = localStorage.getItem('role');
      if (savedRole === 'admin') {
        navigate('/admin-panel');
      } else if (savedRole === 'seller') {
        navigate('/seller-dashboard');
      } else {
        navigate('/');
      }
    }
  }, [token]);

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
      
      <div className='inline-flex items-center gap-2 mb-2 mt-10'>
        <p className='prata-regular text-3xl'>{currentState}</p>
        <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
      </div>

      {/* Input nama dengan value & onChange */}
      {currentState === 'Login' ? '' : (
        <input 
          onChange={(e) => setName(e.target.value)}
          value={name}
          type="text" 
          className='w-full px-3 py-2 border border-gray-800 rounded shadow-sm focus:outline-blue-500' 
          placeholder='Name' 
          required 
        />
      )}
      
      {/* Input email dengan value & onChange */}
      <input 
        onChange={(e) => setEmail(e.target.value)}
        value={email}
        type="email" 
        className='w-full px-3 py-2 border border-gray-800 rounded shadow-sm focus:outline-blue-500' 
        placeholder='Email' 
        required 
      />

      {/* Input password dengan value & onChange */}
      <input 
        onChange={(e) => setPassword(e.target.value)}
        value={password}
        type="password" 
        className='w-full px-3 py-2 border border-gray-800 rounded shadow-sm focus:outline-blue-500' 
        placeholder='Password' 
        required 
      />

      <div className='w-full flex justify-between text-sm mt-[-8px]'>
        <p className='cursor-pointer text-gray-600 hover:text-black'>Forgot your password?</p>
        
        {currentState === 'Login' ? (
          <p onClick={() => setCurrentState('Sign Up')} className='cursor-pointer text-blue-600 hover:underline font-medium'>Create account</p>
        ) : (
          <p onClick={() => setCurrentState('Login')} className='cursor-pointer text-blue-600 hover:underline font-medium'>Login Here</p>
        )}
      </div>

      <button className='bg-black text-white font-light px-8 py-2 mt-4 rounded active:bg-gray-700 w-full sm:w-auto shadow'>
        {currentState === 'Login' ? 'Sign In' : 'Sign Up'}
      </button>

    </form>
  );
};

export default Login;