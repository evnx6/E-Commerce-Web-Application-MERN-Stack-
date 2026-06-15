import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import validator from "validator";

// Fungsi pembantu untuk membuat token JWT
const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' }); // Token aktif selama 7 hari
};

// 1. LOGIKA LOGIN USER
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Cek apakah user terdaftar
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: "User tidak ditemukan!" });
        }

        // Mencocokkan password yang diketik dengan password terenkripsi di DB
        const isMatch = await bcrypt.compare(password, user.password);
        if (isMatch) {
            const token = createToken(user._id);
            
            // 💡 SEKARANG LOGIN SUDAH MENGIRIMKAN ROLE KE FRONTEND
            res.json({ 
                success: true, 
                token, 
                role: user.role, 
                message: "Login Berhasil!" 
            });
        } else {
            res.json({ success: false, message: "Password salah!" });
        }
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// 2. LOGIKA REGISTER USER
const registerUser = async (req, res) => {
    try {
        // Ambil data dari req.body
        const { name, email, password, role } = req.body;

        // Validasi: Cek apakah email formatnya benar & password kuat
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Format email salah!" });
        }
        if (password.length < 8) {
            return res.json({ success: false, message: "Password minimal 8 karakter!" });
        }

        // Cek apakah email sudah pernah didaftarkan
        const exists = await userModel.findOne({ email });
        if (exists) {
            return res.json({ success: false, message: "Email sudah digunakan!" });
        }

        // Enkripsi password menggunakan Bcrypt
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Masukkan role saat membuat user baru ke database
        const newUser = new userModel({
            name,
            email,
            password: hashedPassword,
            role: role || 'buyer' // Kalau frontend tidak kirim role, otomatis jadi 'buyer'
        });

        const user = await newUser.save();
        const token = createToken(user._id);

        // Kembalikan token DAN role ke frontend
        res.json({ success: true, token, role: user.role });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

export { loginUser, registerUser };