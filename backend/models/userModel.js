import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    cartData: { type: Object, default: {} },
    // 💡 TAMBAHKAN KOLOM ROLE DI BAWAH INI
    role: { 
        type: String, 
        required: true, 
        enum: ['buyer', 'seller', 'admin'], // Membatasi input agar tidak typo
        default: 'buyer' // Akun baru otomatis menjadi buyer jika tidak ditentukan
    }
}, { minimize: false });

const userModel = mongoose.models.user || mongoose.model("user", userSchema);

export default userModel;