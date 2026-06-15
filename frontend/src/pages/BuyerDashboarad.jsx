import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const BuyerDashboard = () => {
  const { backendUrl, token, currency } = useContext(ShopContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [menu, setMenu] = useState('orders'); // 'orders' atau 'profile'

  // Fungsi mengambil riwayat pesanan si pembeli dari backend
  const fetchOrders = async () => {
    try {
      const response = await axios.post(`${backendUrl}/api/order/userorders`, {}, {
        headers: { token }
      });
      if (response.data.success) {
        setOrders(response.data.orders.reverse()); // Urutkan dari yang terbaru
      }
    } catch (error) {
      console.error(error);
      toast.error("Gagal memuat riwayat pesanan");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchOrders();
  }, [token]);

  if (loading) return <p className="text-center pt-10">Memuat data pesanan...</p>;

  return (
    <div className="flex flex-col sm:flex-row gap-5 pt-5 border-t">
      
      {/* SIDEBAR PEMBELI */}
      <div className="w-full sm:w-1/4 flex flex-col gap-2 text-sm text-gray-700 font-medium">
        <p className="text-xl font-bold mb-4 text-black">Akun Saya</p>
        <button 
          onClick={() => setMenu('orders')}
          className={`text-left px-4 py-3 border border-gray-300 rounded-md ${menu === 'orders' ? 'bg-black text-white font-semibold' : 'hover:bg-gray-50'}`}
        >
          🛍️ Pesanan Saya ({orders.length})
        </button>
        <button 
          onClick={() => setMenu('profile')}
          className={`text-left px-4 py-3 border border-gray-300 rounded-md ${menu === 'profile' ? 'bg-black text-white font-semibold' : 'hover:bg-gray-50'}`}
        >
          👤 Pengaturan Profil
        </button>
      </div>

      {/* KONTEN UTAMA */}
      <div className="flex-1">
        {menu === 'orders' ? (
          <div>
            <h2 className="text-xl font-semibold mb-4">Riwayat Pembelian Anda</h2>
            {orders.length === 0 ? (
              <p className="text-gray-500 py-4">Anda belum pernah melakukan pemesanan apapun.</p>
            ) : (
              <div className="flex flex-col gap-4">
                {orders.map((order, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg bg-white shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="flex gap-4">
                      {/* Tampilkan gambar item pertama sebagai perwakilan */}
                      <img className="w-16 h-16 object-cover rounded border" src={order.items[0]?.image[0]} alt="" />
                      <div>
                        <p className="font-semibold text-gray-900">
                          {order.items.map(item => `${item.name} (x${item.quantity})`).join(', ')}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">Tanggal: {new Date(order.date).toLocaleDateString('id-ID')}</p>
                        <p className="text-sm text-gray-500">Metode Pembayaran: <span className="uppercase font-medium text-gray-700">{order.paymentMethod}</span></p>
                      </div>
                    </div>
                    <div className="flex flex-col md:items-end gap-2 w-full md:w-auto border-t md:border-none pt-2 md:pt-0">
                      <p className="font-bold text-black">{currency}{order.amount.toLocaleString('id-ID')}</p>
                      <div className="flex items-center gap-2 text-sm">
                        <span className={`w-2 h-2 rounded-full ${order.status === 'Delivered' ? 'bg-green-500' : order.status === 'Shipped' ? 'bg-blue-500' : 'bg-orange-500'}`}></span>
                        <p className="font-medium text-gray-700">{order.status}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div>
            <h2 className="text-xl font-semibold mb-4">Profil Pengguna</h2>
            <p className="text-gray-500">Fitur edit profil (Nama, Email, Alamat Pengiriman) bisa kamu kembangkan di sini.</p>
          </div>
        )}
      </div>

    </div>
  );
};

export default BuyerDashboard;