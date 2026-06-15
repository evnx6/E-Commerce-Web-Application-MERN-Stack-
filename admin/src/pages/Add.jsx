import React, { useState } from 'react';
import axios from 'axios';

const backendUrl = "http://localhost:4000";

const Add = () => {
  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);
  const [image3, setImage3] = useState(null);
  const [image4, setImage4] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Men');
  const [subCategory, setSubCategory] = useState('Topwear');
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState([]);

  const toggleSize = (size) => {
    setSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('description', description);
      formData.append('price', price);
      formData.append('category', category);
      formData.append('subCategory', subCategory);
      formData.append('bestseller', bestseller);
      formData.append('sizes', JSON.stringify(sizes));
      if (image1) formData.append('image1', image1);
      if (image2) formData.append('image2', image2);
      if (image3) formData.append('image3', image3);
      if (image4) formData.append('image4', image4);

      const token = localStorage.getItem('token')

      const response = await axios.post(`${backendUrl}/api/product/add`, formData,{ headers: { token } });


      if (response.data.success) {
        alert('✅ Produk berhasil ditambahkan!');
        // Reset form
        setName(''); setDescription(''); setPrice('');
        setCategory('Men'); setSubCategory('Topwear');
        setBestseller(false); setSizes([]);
        setImage1(null); setImage2(null); setImage3(null); setImage4(null);
      } else {
        alert('❌ Gagal: ' + response.data.message);
      }
    } catch (error) {
      console.log(error);
      alert('❌ Error: ' + error.message);
    }
  };

  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl font-bold mb-6">Tambah Produk</h2>
      <form onSubmit={onSubmit} className="flex flex-col gap-5">

        {/* Upload Gambar */}
        <div>
          <p className="text-sm font-medium mb-2">Upload Gambar (maks 4)</p>
          <div className="flex gap-3">
            {[
              { state: image1, set: setImage1, key: 'img1' },
              { state: image2, set: setImage2, key: 'img2' },
              { state: image3, set: setImage3, key: 'img3' },
              { state: image4, set: setImage4, key: 'img4' },
            ].map(({ state, set, key }) => (
              <label key={key} className="w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer hover:border-black transition-colors overflow-hidden">
                {state
                  ? <img src={URL.createObjectURL(state)} className="w-full h-full object-cover" alt="" />
                  : <span className="text-3xl text-gray-300">+</span>
                }
                <input type="file" hidden onChange={(e) => set(e.target.files[0])} />
              </label>
            ))}
          </div>
        </div>

        {/* Nama */}
        <div>
          <p className="text-sm font-medium mb-1">Nama Produk</p>
          <input value={name} onChange={e => setName(e.target.value)} required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:border-black"
            placeholder="Masukkan nama produk" />
        </div>

        {/* Deskripsi */}
        <div>
          <p className="text-sm font-medium mb-1">Deskripsi</p>
          <textarea value={description} onChange={e => setDescription(e.target.value)} required rows={4}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:border-black resize-none"
            placeholder="Masukkan deskripsi produk" />
        </div>

        {/* Kategori & SubKategori */}
        <div className="flex gap-4">
          <div className="flex-1">
            <p className="text-sm font-medium mb-1">Kategori</p>
            <select value={category} onChange={e => setCategory(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:border-black">
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Kids">Kids</option>
            </select>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium mb-1">Sub Kategori</p>
            <select value={subCategory} onChange={e => setSubCategory(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:border-black">
              <option value="Topwear">Topwear</option>
              <option value="Bottomwear">Bottomwear</option>
              <option value="Winterwear">Winterwear</option>
            </select>
          </div>
        </div>

        {/* Harga */}
        <div>
          <p className="text-sm font-medium mb-1">Harga</p>
          <input value={price} onChange={e => setPrice(e.target.value)} required type="number"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:border-black"
            placeholder="Masukkan harga" />
        </div>

        {/* Ukuran */}
        <div>
          <p className="text-sm font-medium mb-2">Ukuran</p>
          <div className="flex gap-2">
            {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
              <button type="button" key={size} onClick={() => toggleSize(size)}
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                  sizes.includes(size) ? 'bg-black text-white border-black' : 'bg-white text-gray-600 border-gray-300 hover:border-black'
                }`}>
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Bestseller */}
        <div className="flex items-center gap-2">
          <input type="checkbox" id="bestseller" checked={bestseller}
            onChange={e => setBestseller(e.target.checked)}
            className="w-4 h-4 cursor-pointer" />
          <label htmlFor="bestseller" className="text-sm font-medium cursor-pointer">Tandai sebagai Bestseller</label>
        </div>

        <button type="submit"
          className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors">
          Tambah Produk
        </button>
      </form>
    </div>
  );
};

export default Add;