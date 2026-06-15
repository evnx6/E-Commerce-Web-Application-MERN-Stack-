import express from 'express';
import { addProduct, listProduct, removeProduct } from '../controllers/productController.js';
import upload from '../middleware/multer.js';
// 1. Import middleware yang baru saja kita perbarui
import { authUser, isSeller } from '../middleware/authUser.js';

const productRouter = express.Router();

// 2. Tambahkan authUser dan isSeller sebelum upload.fields
// Sekarang hanya akun ber-role 'seller' atau 'admin' yang bisa tambah produk
productRouter.post('/add', authUser, isSeller, upload.fields([
  { name: 'image1', maxCount: 1 },
  { name: 'image2', maxCount: 1 },
  { name: 'image3', maxCount: 1 },
  { name: 'image4', maxCount: 1 },
]), addProduct);

// 3. Rute ini tetap publik (tanpa middleware) supaya Pembeli/Tamu bisa melihat katalog produk
productRouter.get('/list', listProduct);

// 4. Tambahkan proteksi juga pada rute hapus produk
// Supaya pembeli biasa tidak bisa iseng menembak API untuk menghapus produk toko
productRouter.post('/remove', authUser, isSeller, removeProduct);

export default productRouter;