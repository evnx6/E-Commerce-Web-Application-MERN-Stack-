import { v2 as cloudinary } from "cloudinary";
import productModel from "../models/productModel.js";

// Upload gambar ke Cloudinary dan simpan data produk berdasarkan Penjual
const addProduct = async (req, res) => {
  try {
    const { name, description, price, category, subCategory, sizes, bestseller } = req.body;

    // Ambil semua file gambar yang diupload
    const image1 = req.files.image1 && req.files.image1[0];
    const image2 = req.files.image2 && req.files.image2[0];
    const image3 = req.files.image3 && req.files.image3[0];
    const image4 = req.files.image4 && req.files.image4[0];

    const images = [image1, image2, image3, image4].filter(item => item !== undefined);

    // Upload ke Cloudinary
    let imagesUrl = await Promise.all(
      images.map(async (item) => {
        let result = await cloudinary.uploader.upload(item.path, { resource_type: "image" });
        return result.secure_url;
      })
    );

    // MEMBUAT PRODUK BARU DENGAN SELLER ID
    const product = new productModel({
      name,
      description,
      price: Number(price),
      category,
      subCategory,
      bestseller: bestseller === "true",
      newArrival: true, // Otomatis true untuk filter frontend New Arrival
      sizes: JSON.parse(sizes),
      image: imagesUrl,
      sellerId: req.user._id, // 🔥 RELASI: Menyimpan ID akun penjual yang sedang login
      date: Date.now(),
    });

    await product.save();
    res.json({ success: true, message: "Produk berhasil ditambahkan" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Melihat semua produk yang ada di marketplace
const listProduct = async (req, res) => {
  try {
    const products = await productModel.find({});
    res.json({ success: true, products });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Menghapus produk dengan pengaman Multi-Vendor
const removeProduct = async (req, res) => {
  try {
    const { id } = req.body; // ID produk yang mau dihapus

    // 1. Cari data produknya terlebih dahulu
    const product = await productModel.findById(id);
    if (!product) {
      return res.json({ success: false, message: "Produk tidak ditemukan" });
    }

    // 2. PENGAMAN: Cek apakah yang menghapus adalah pemilik produk asli ATAU seorang Admin
    if (product.sellerId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.json({ 
        success: false, 
        message: "Akses Ditolak! Anda tidak berhak menghapus produk dari toko lain." 
      });
    }

    // 3. Jika lolos pengecekan, produk baru boleh dihapus
    await productModel.findByIdAndDelete(id);
    res.json({ success: true, message: "Produk berhasil dihapus" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export { addProduct, listProduct, removeProduct };