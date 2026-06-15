import express from "express";
import { loginUser, registerUser } from "../controllers/userController.js";

const userRouter = express.Router();

// Menentukan metode HTTP (POST karena mengirim data formulir)
userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);

export default userRouter;