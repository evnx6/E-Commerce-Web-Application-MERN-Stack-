import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";

// 1. MIDDLEWARE OTENTIKASI UTAMA (Validasi Token)
const authUser = async (req, res, next) => {
    // Mengambil token yang dikirim frontend lewat header
    const { token } = req.headers;
    console.log("TOKEN DITERIMA:", token);        // tambah ini
    console.log("JWT_SECRET:", process.env.JWT_SECRET)

    if (!token) {
        return res.json({ success: false, message: "Akses Ditolak, Silakan Login Terlebih Dahulu!" });
    }

    try {
        // Dekripsi/bongkar token menggunakan kunci rahasia .env
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        
        // Cari user lengkap dari database berdasarkan ID hasil dekripsi token
        const user = await userModel.findById(token_decode.id);
        if (!user) {
            return res.json({ success: false, message: "User tidak ditemukan!" });
        }

        // Simpan data user lengkap ke req.user supaya bisa dibaca middleware role berikutnya
        req.user = user; 

        // Tetap pertahankan baris ini agar Controller lamamu yang memakai req.body.userId tidak error/blank
        req.userId = token_decode.id;  // simpan di req langsung, bukan req.body
        
        next(); // Token sah, lanjut ke pemeriksaan berikutnya
    } catch (error) {
        console.log(error);
        return res.json({ success: false, message: "Token tidak valid, silakan login ulang!" });
    }
};

// 2. MIDDLEWARE KHUSUS PENJUAL (Seller)
const isSeller = async (req, res, next) => {
    // Admin juga kita beri akses seller agar admin bisa bantu kelola barang toko jika darurat
    if (req.user && (req.user.role === 'seller' || req.user.role === 'admin')) {
        next(); // Lolos, karena dia penjual atau admin sah
    } else {
        return res.json({ success: false, message: "Akses Ditolak! Menu ini hanya untuk akun Penjual." });
    }
};

// 3. MIDDLEWARE KHUSUS ADMIN
const isAdmin = async (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next(); // Lolos, dia admin sah
    } else {
        return res.json({ success: false, message: "Akses Ditolak! Hanya bisa diakses oleh Super Admin." });
    }
};

// Ekspor semua middleware agar bisa di-import secara fleksibel di router
export { authUser, isSeller, isAdmin };