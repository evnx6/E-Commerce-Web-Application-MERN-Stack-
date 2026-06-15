import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Add from './pages/Add';
import List from './pages/List';
import Login from './pages/Login';  // tambah ini

const App = () => {
  const [token, setToken] = useState(localStorage.getItem('token') || '');

  // Kalau belum login, tampilkan halaman login
  if (!token) {
    return <Login setToken={setToken} />;
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      <div className="flex w-full">
        <Sidebar />
        <div className="flex-1 p-8">
          <Routes>
            <Route path="/add" element={<Add />} />
            <Route path="/list" element={<List />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default App;