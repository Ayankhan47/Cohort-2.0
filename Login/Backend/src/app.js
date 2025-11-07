import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import userRouter from './Routes/auth.js';
import cookieParser from 'cookie-parser';
dotenv.config();
const app = express();
app.use(express.json())
app.use(cookieParser())
app.use(cors());
app.use("users", userRouter)
export default app;