import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import "./config/cloudinary.js";

import connectDB from "./config/mongodb.js";
import userRouter from "./routes/userRoute.js";
import productRouter from './routes/productRoute.js';

const app = express();
const port = process.env.PORT || 4000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

connectDB();

app.use(express.json());
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174"],
  credentials: true
}));
app.use('/images', express.static(path.join(__dirname, 'public/images')));

app.use("/api/user", userRouter);
app.use('/api/product', productRouter);

app.get("/", (req, res) => {
  res.send("API E-Commerce Berjalan Lancar!");
});

app.listen(port, () => {
  console.log(`Server aktif mendengarkan di port: ${port}`);
});