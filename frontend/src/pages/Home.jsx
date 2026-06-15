import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";

// Cukup satu baris ini saja (pastikan path ini benar sesuai folder kamu)
import Hero from '../components/Hero'; 
import ProductItem from '../components/ProductItem';
import CategoryMenu from "../components/CategoryMenu";

const Home = () => {
  const { getFilteredProducts } = useContext(ShopContext);
  const displayProducts = getFilteredProducts();

  return (
    // Gunakan 'flex flex-col' dan 'gap' untuk mengatur jarak vertikal antar elemen utama
    <div className="flex flex-col gap-0"> 
      
      {/* 1. Hero: Jarak default */}
      <Hero />
      
      {/* 2. CategoryMenu: Dibuat sedikit menempel ke Hero dengan -mt-5 atau mt-0 */}
      <div className="mt-2 mb-6"> 
        <CategoryMenu />
      </div>
      
      {/* 3. Product List: Diberi margin atas agar tidak menempel dengan menu kategori */}
      <div className="px-4 mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {displayProducts.map((item, index) => (
          <ProductItem 
            key={index} 
            id={item._id} 
            image={item.image} 
            name={item.name} 
            price={item.price} 
          />
        ))}
      </div>
    </div>
  );
};

export default Home;