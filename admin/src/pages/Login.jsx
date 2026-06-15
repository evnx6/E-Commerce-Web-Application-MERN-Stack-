import React, { useState } from 'react';
import axios from 'axios';

const backendUrl = "http://localhost:4000";

const Login = ({ setToken }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await axios.post(`${backendUrl}/api/user/login`, { email, password });

      if (response.data.success) {
        const { token, role } = response.data;

        if (role !== 'admin') {
          setError('Akses ditolak! Hanya admin yang bisa masuk.');
          return;
        }

        localStorage.setItem('token', token);
        setToken(token);
      } else {
        setError(response.data.message);
      }
    } catch (err) {
      setError('Terjadi kesalahan, coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center mb-6">Admin Login</h2>

        {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}

        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <div>
            <p className="text-sm font-medium mb-1">Email</p>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
              placeholder="admin@email.com"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:border-black" />
          </div>
          <div>
            <p className="text-sm font-medium mb-1">Password</p>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required
              placeholder="••••••••"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:border-black" />
          </div>
          <button type="submit" disabled={loading}
            className="w-full bg-black text-white py-2.5 rounded-lg font-medium hover:bg-gray-800 transition-colors disabled:opacity-50">
            {loading ? 'Memproses...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;