import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';
import { useSearchParams } from 'react-router-dom';

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState('relavent');
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');

 // PASTIKAN KODENYA SEPERTI INI:
const toggleCategory = (e) => {
    // Dengan mengganti array menjadi [e.target.value], 
    // maka kategori lama akan otomatis terhapus saat kategori baru diklik.
    setCategory([e.target.value]); 
};
  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory(prev => prev.filter(item => item !== e.target.value));
    } else {
      setSubCategory(prev => [...prev, e.target.value]);
    }
  };

  const applyFilter = () => {
    console.log("Current Category State:", category); // Tambahkan ini
  if (!products || !Array.isArray(products)) return;
  if (!products || !Array.isArray(products)) return;
  let productsCopy = [...products];

  if (showSearch && search) {
    productsCopy = productsCopy.filter(item => 
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (category.length > 0) {
    const activeCat = category[0].toLowerCase();
    
    productsCopy = productsCopy.filter(item => {
      if (activeCat === 'bestseller') return item.bestseller === true;
      
      if (activeCat === 'newarrival') {
    // Hanya menampilkan produk yang ditandai sebagai 'newArrival: true'
    return item.newArrival === true;
}
      
      // ... (kategori lainnya)
      return item.category && item.category.toLowerCase() === activeCat;
    });
  }

  if (subCategory.length > 0) {
    productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory));
  }

  setFilterProducts(productsCopy);
};
  const sortProduct = () => {
    let fpCopy = [...filterProducts];
    switch (sortType) {
      case 'low-high': setFilterProducts(fpCopy.sort((a, b) => (a.price - b.price))); break;
      case 'high-low': setFilterProducts(fpCopy.sort((a, b) => (b.price - a.price))); break;
      default: applyFilter(); break;
    }
  };

  useEffect(() => { applyFilter(); }, [products, category, subCategory, search, showSearch]);
  useEffect(() => { sortProduct(); }, [sortType]);
  useEffect(() => { if (categoryParam) setCategory([categoryParam]); }, [categoryParam]);

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
      <div className='min-w-60'>
        <p onClick={() => setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>
          FILTERS
          <img className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt="" />
        </p>
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden sm:block'}`}>
          <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            {['Men', 'Women', 'Kids'].map(cat => (
              <p className='flex gap-2' key={cat}>
                <input className='w-4' type="checkbox" value={cat} onChange={toggleCategory} checked={category.includes(cat)} /> {cat}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className='flex-1'>
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <Title text1={'ALL'} text2={'COLLECTIONS'} />
          <select onChange={(e) => setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2'>
            <option value="relavent">Sort by: Relavent</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>

        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {filterProducts.map((item, index) => (
            <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} bestseller={item.bestseller} date={item.date} newArrival={item.newArrival} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collection;