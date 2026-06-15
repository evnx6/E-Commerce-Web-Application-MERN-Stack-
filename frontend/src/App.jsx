import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Collection from "./pages/Collection";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Orders from "./pages/Orders";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";
import PlaceOrder from "./pages/PlaceOrderNew";
import BottomNavigation from "./components/BottomNavigation";
// 1. IMPORT file SellerDashboard yang baru saja dibuat
import SellerDashboard from "./pages/SellerDashboard";
import SellerRegister from './pages/SellerRegister';
import NewsBox from "./components/NewsBox";

const App = () => {
  return (
    <div className="w-full relative">
      <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">
        <Navbar />
      </div>
      <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product/:productId" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/place-order" element={<PlaceOrder />} /> 
          <Route path="/orders" element={<Orders />} />
          <Route path='/register-seller' element={<SellerRegister />} />
          
          {/* 2. TAMBAHKAN ROUTE UNTUK DASHBOARD PENJUAL DI SINI */}
          <Route path="/seller-dashboard" element={<SellerDashboard />} />
        </Routes>
      </div>
      <NewsBox/>
      <BottomNavigation/>
      <Footer />
    </div>
  );
};

export default App;