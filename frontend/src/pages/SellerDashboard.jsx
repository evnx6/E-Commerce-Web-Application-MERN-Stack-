import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const SellerDashboard = () => {
  const { backendUrl, token ,role } = useContext(ShopContext);
  const [myProducts, setMyProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [menu, setMenu] = useState('list');


  // State Form Tambah Produk
  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Men');
  const [subCategory, setSubCategory] = useState('Topwear');
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState([]);

  const toggleSize = (size) => {
    setSizes(prev => prev.includes(size) ? prev.filter(item => item !== size) : [...prev, size]);
  };

  const fetchMyProducts = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/product/seller-list`, {
        headers: { token }
      });
      if (response.data.success) {
        setMyProducts(response.data.products);
      }
    } catch (error) {
      console.error(error);
      toast.error("Gagal mengambil data produk tokomu");
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    if (window.confirm("Apakah kamu yakin ingin menghapus produk ini?")) {
      try {
        const response = await axios.post(`${backendUrl}/api/product/remove`, { id }, {
          headers: { token }
        });
        if (response.data.success) {
          toast.success(response.data.message);
          fetchMyProducts();
        } else {
          toast.error(response.data.message);
        }
      } catch (error) {
        console.error(error);
        toast.error("Gagal menghapus produk");
      }
    }
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("subCategory", subCategory);
      formData.append("bestseller", bestseller);
      formData.append("sizes", JSON.stringify(sizes));

      if (image1) formData.append("image1", image1);
      if (image2) formData.append("image2", image2);
      if (image3) formData.append("image3", image3);
      if (image4) formData.append("image4", image4);

      const response = await axios.post(`${backendUrl}/api/product/add`, formData, {
        headers: { token }
      });

      if (response.data.success) {
        toast.success(response.data.message);
        setName('');
        setDescription('');
        setPrice('');
        setSizes([]);
        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);
        setMenu('list');
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  };

 useEffect(() => {
  if (token) {
    fetchMyProducts();
  } else {
    // Jika tidak ada token, matikan loading agar tidak stuck
    setLoading(false);
  }
}, [token, menu]);

  if (loading) {
    return <p className="text-center pt-10 text-gray-500 font-medium">Memuat data toko...</p>;
  }
if (!token) {
  return (
    <div className="text-center pt-10">
      <p className="text-red-500 font-medium">Akses Ditolak. Silakan login terlebih dahulu untuk masuk ke Dashboard Toko.</p>
      <button onClick={() => window.location.href = '/login'} className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-md text-sm">Pergi ke Login</button>
    </div>
  );
}
if (!token || role !== 'seller') {
  return (
    <div className="text-center pt-10">
      <p className="text-red-500 font-medium">Akses Ditolak. Halaman ini hanya untuk akun Penjual.</p>
      <button onClick={() => navigate('/login')} className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-md text-sm">Kembali ke Login</button>
    </div>
  );
}
  return (
    <div className="flex flex-col sm:flex-row gap-5 pt-5 border-t min-h-[70vh]">
      {/* Side Navigation */}
      <div className="w-full sm:w-1/5 flex flex-col gap-2 text-sm text-gray-700 font-medium">
        <p className="text-xl font-bold mb-4 text-black border-b pb-2">Dashboard Toko</p>
        <button 
          onClick={() => setMenu('list')}
          className={`text-left px-4 py-3 border rounded-md transition-all ${menu === 'list' ? 'bg-blue-50 text-blue-600 border-blue-500 font-bold shadow-sm' : 'border-gray-200 hover:bg-gray-50'}`}
        >
          📦 Produk Saya ({myProducts.length})
        </button>
        <button 
          onClick={() => setMenu('add')}
          className={`text-left px-4 py-3 border rounded-md transition-all ${menu === 'add' ? 'bg-blue-50 text-blue-600 border-blue-500 font-bold shadow-sm' : 'border-gray-200 hover:bg-gray-50'}`}
        >
          ➕ Tambah Produk Baru
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 bg-gray-50 p-4 rounded-xl border border-gray-100">
        {menu === 'list' ? (
          <div>
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Daftar Produk Toko Kamu</h2>
            {myProducts.length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-xl bg-white">
                <p className="text-gray-500">Kamu belum mengupload produk apapun.</p>
                <button onClick={() => setMenu('add')} className="mt-3 text-sm text-blue-600 font-semibold hover:underline">Mulai Jualan ➔</button>
              </div>
            ) : (
              <div className="overflow-x-auto shadow-sm rounded-xl bg-white border border-gray-200">
                <table className="w-full text-sm text-left text-gray-500">
                  <thead className="text-xs text-gray-700 uppercase bg-gray-100 border-b">
                    <tr>
                      <th className="px-6 py-3">Gambar</th>
                      <th className="px-6 py-3">Nama</th>
                      <th className="px-6 py-3">Kategori</th>
                      <th className="px-6 py-3">Harga</th>
                      <th className="px-6 py-3 text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myProducts.map((item) => (
                      <tr key={item._id} className="border-b hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <img className="w-12 h-12 object-cover rounded-md border" src={item.image[0]} alt="" />
                        </td>
                        <td className="px-6 py-4 font-semibold text-gray-900">{item.name}</td>
                        <td className="px-6 py-4">{item.category} / {item.subCategory}</td>
                        <td className="px-6 py-4 font-bold text-black">Rp {item.price.toLocaleString('id-ID')}</td>
                        <td className="px-6 py-4 text-center">
                          <button onClick={() => deleteProduct(item._id)} className="px-3 py-1 bg-red-50 text-red-600 rounded hover:bg-red-100 text-xs font-bold transition-colors">Hapus</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          <div>
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Unggah Produk Baru</h2>
            <form onSubmit={onSubmitHandler} className="flex flex-col gap-4 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <div>
                <p className="mb-2 text-sm font-medium text-gray-700">Gambar Produk (Maks 4)</p>
                <div className="flex gap-3">
                  {[
                    { id: 1, file: image1, set: setImage1 },
                    { id: 2, file: image2, set: setImage2 },
                    { id: 3, file: image3, set: setImage3 },
                    { id: 4, file: image4, set: setImage4 },
                  ].map((img) => (
                    <label key={img.id} htmlFor={`image${img.id}`} className="cursor-pointer">
                      <div className="w-16 h-16 border-2 border-dashed border-gray-300 flex items-center justify-center rounded-md hover:bg-gray-50 overflow-hidden">
                        {img.file ? <img className="w-full h-full object-cover" src={URL.createObjectURL(img.file)} alt="" /> : <span className="text-gray-400 text-xl">+</span>}
                      </div>
                      <input onChange={(e) => img.set(e.target.files[0])} type="file" id={`image${img.id}`} hidden />
                    </label>
                  ))}
                </div>
              </div>

              <div className="w-full">
                <p className="mb-1 text-sm font-medium text-gray-700">Nama Produk</p>
                <input onChange={(e) => setName(e.target.value)} value={name} className="w-full px-3 py-2 border rounded-md" type="text" placeholder="Contoh: Kemeja Flanel Kotak" required />
              </div>

              <div className="w-full">
                <p className="mb-1 text-sm font-medium text-gray-700">Deskripsi</p>
                <textarea onChange={(e) => setDescription(e.target.value)} value={description} className="w-full px-3 py-2 border rounded-md h-20" placeholder="Detail bahan, ukuran, dll..." required />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="mb-1 text-sm font-medium text-gray-700">Kategori</p>
                  <select onChange={(e) => setCategory(e.target.value)} value={category} className="w-full px-3 py-2 border rounded-md bg-white">
                    <option value="Men">Men</option>
                    <option value="Women">Women</option>
                    <option value="Kids">Kids</option>
                  </select>
                </div>
                <div>
                  <p className="mb-1 text-sm font-medium text-gray-700">Sub Kategori</p>
                  <select onChange={(e) => setSubCategory(e.target.value)} value={subCategory} className="w-full px-3 py-2 border rounded-md bg-white">
                    <option value="Topwear">Topwear</option>
                    <option value="Bottomwear">Bottomwear</option>
                    <option value="Winterwear">Winterwear</option>
                  </select>
                </div>
                <div>
                  <p className="mb-1 text-sm font-medium text-gray-700">Harga (Rp)</p>
                  <input onChange={(e) => setPrice(e.target.value)} value={price} className="w-full px-3 py-2 border rounded-md" type="number" placeholder="150000" required />
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm font-medium text-gray-700">Ukuran</p>
                <div className="flex gap-2">
                  {["S", "M", "L", "XL", "XXL"].map(size => (
                    <div key={size} onClick={() => toggleSize(size)} className={`px-3 py-1.5 border rounded cursor-pointer font-bold ${sizes.includes(size) ? 'bg-blue-600 text-white border-blue-600' : 'bg-gray-50'}`}>
                      {size}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 items-center">
                <input onChange={() => setBestseller(p => !p)} checked={bestseller} type="checkbox" id="bestseller" className="w-4 h-4" />
                <label htmlFor="bestseller" className="text-sm font-medium text-gray-700 cursor-pointer">Tandai sebagai Produk Terlaris (Best Seller)</label>
              </div>

              <button type="submit" className="w-full py-3 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-700 transition-colors mt-2 shadow-md">
                🚀 Pasang Produk Toko
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerDashboard;