import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import mantraRoutes from './routes/mantra.js';

dotenv.config();

const app = express();

app.use(express.json());

app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log('connected to MongoDB'))
.catch((err)=> console.log('database connection:',err));

app.get('/',(req,res)=>{
    res.send('Backend is working perfectly');
});

app.use('/api/auth', authRoutes);
app.use('/api/mantra', mantraRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT,'0.0.0.0', ()=>{
    console.log(`backend is running in ${PORT}`);
});