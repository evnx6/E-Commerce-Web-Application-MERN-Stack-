import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const AddProduct = ({ backendUrl, token, setMenu }) => {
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

  // Fungsi mengelola pilihan ukuran (bisa diklik multitarget)
  const toggleSize = (size) => {
    setSizes(prev => prev.includes(size) ? prev.filter(item => item !== size) : [...prev, size]);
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
      formData.append("sizes", JSON.stringify(sizes)); // Dikirim sebagai string sesuai JSON.parse di backend

      // Masukkan gambar jika ada yang dipilih
      image1 && formData.append("image1", image1);
      image2 && formData.append("image2", image2);
      image3 && formData.append("image3", image3);
      image4 && formData.append("image4", image4);

      const response = await axios.post(`${backendUrl}/api/product/add`, formData, {
        headers: { token }
      });

      if (response.data.success) {
        toast.success(response.data.message);
        // Reset Form
        setName('');
        setDescription('');
        setPrice('');
        setSizes([]);
        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);
        // Kembali ke daftar produk setelah sukses
        setMenu('list');
      } else {
        toast.error(response.data.message);
      }

    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="flex flex-col w-full items-start gap-4 text-gray-600 bg-white p-6 rounded-lg border border-gray-200">
      
      {/* BAGIAN UPLOAD GAMBAR */}
      <div>
        <p className="mb-2 font-medium text-gray-700">Unggah Gambar Produk (Maksimal 4)</p>
        <div className="flex gap-3">
          {[
            { id: 1, file: image1, set: setImage1 },
            { id: 2, file: image2, set: setImage2 },
            { id: 3, file: image3, set: setImage3 },
            { id: 4, file: image4, set: setImage4 },
          ].map((img) => (
            <label key={img.id} htmlFor={`image${img.id}`} className="cursor-pointer">
              <div className="w-20 h-20 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center rounded-md hover:bg-gray-50 overflow-hidden bg-gray-50">
                {img.file ? (
                  <img className="w-full h-full object-cover" src={URL.createObjectURL(img.file)} alt="" />
                ) : (
                  <span className="text-2xl text-gray-400">+</span>
                )}
              </div>
              <input onChange={(e) => img.set(e.target.files[0])} type="file" id={`image${img.id}`} hidden />
            </label>
          ))}
        </div>
      </div>

      {/* NAMA PRODUK */}
      <div className="w-full">
        <p className="mb-2 font-medium text-gray-700">Nama Produk</p>
        <input onChange={(e) => setName(e.target.value)} value={name} className="w-full max-w-[500px] px-3 py-2 border border-gray-300 rounded-md focus:outline-blue-500" type="text" placeholder="Contoh: Men Slim Fit Relaxed Denim Jacket" required />
      </div>

      {/* DESKRIPSI PRODUK */}
      <div className="w-full">
        <p className="mb-2 font-medium text-gray-700">Deskripsi Produk</p>
        <textarea onChange={(e) => setDescription(e.target.value)} value={description} className="w-full max-w-[500px] px-3 py-2 border border-gray-300 rounded-md focus:outline-blue-500" placeholder="Tuliskan spesifikasi produk dengan detail..." required />
      </div>

      {/* KATEGORI & HARGA */}
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-[500px]">
        <div className="w-full">
          <p className="mb-2 font-medium text-gray-700">Kategori Utama</p>
          <select onChange={(e) => setCategory(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white">
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
          </select>
        </div>

        <div className="w-full">
          <p className="mb-2 font-medium text-gray-700">Sub Kategori</p>
          <select onChange={(e) => setSubCategory(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white">
            <option value="Topwear">Topwear</option>
            <option value="Bottomwear">Bottomwear</option>
            <option value="Winterwear">Winterwear</option>
          </select>
        </div>

        <div className="w-full">
          <p className="mb-2 font-medium text-gray-700">Harga (Rupiah)</p>
          <input onChange={(e) => setPrice(e.target.value)} value={price} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-blue-500" type="number" placeholder="250000" required />
        </div>
      </div>

      {/* PILIHAN UKURAN (SIZES) */}
      <div>
        <p className="mb-2 font-medium text-gray-700">Ukuran yang Tersedia</p>
        <div className="flex gap-2">
          {["S", "M", "L", "XL", "XXL"].map((size) => (
            <div key={size} onClick={() => toggleSize(size)}>
              <p className={`px-4 py-2 border rounded-md cursor-pointer transition-colors font-semibold ${sizes.includes(size) ? "bg-blue-600 text-white border-blue-600" : "bg-gray-100 hover:bg-gray-200"}`}>{size}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CHECKBOX BEST SELLER */}
      <div className="flex gap-2 mt-2 items-center cursor-pointer">
        <input onChange={() => setBestseller(prev => !prev)} checked={bestseller} type="checkbox" id="bestseller" className="w-4 h-4 cursor-pointer" />
        <label htmlFor="bestseller" className="font-medium text-gray-700 cursor-pointer selection:bg-transparent">Tandai sebagai Produk Terlaris (Best Seller)</label>
      </div>

      {/* TOMBOL SIMPAN */}
      <button type="submit" className="w-full max-w-[500px] py-3 mt-4 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors shadow-sm">
        🚀 Publikasikan Produk Baru
      </button>

    </form>
  );
};

export default AddProduct;