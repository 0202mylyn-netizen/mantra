import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/user.js';
import auth from '../middleware/auth.js'

const router = express.Router();

router.get('/me', auth, async (req,res)=>{
    try {
        const user = await User.findById(req.userId).select('-password');
        if(!user) return res.status(404).json({message: 'साधक फेला परेन।'});

        res.json({
            success: true,
            user: {id:user.id, name:user.name, email:user.email}
        });
    } catch (error) {
        console.error('Fetch use error:', error.message);
        res.status(500).json({message: 'सर्भरमा प्राविधिक समस्या आयो।'})
    }
});

router.post('/signup', async(req,res)=>{
    try {
        const { name, email, password} = req.body;

        if(!name || !email || !password) {
            return res.status(400).json({message: 'सबै क्षेत्रहरू भर्नुहोस्।'});
        }

        let user = await User.findOne({ email });
        if(user){
            return res.status(400).json({message: 'यो इमेल पहिले नै दर्ता भइसकेको छ।'});
        }

        user = new User({ name, email, password });

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        await user.save();

        const payload = {userId: user.id};
        const token = jwt.sign(payload,process.env.JWT_SECRET, {expiresIn: '7d'});

        res.status(201).json({
            success: true,
            token,
            user: { id: user.id, name: user.name, email: user.email}
        });

    } catch (error) {
        console.error('साइन-अप एरर:', error.message);
        res.status(500).json({ message: 'सर्भरमा प्राविधिक समस्या आयो।'});
    }
});

    router.post('/login',async(req,res)=>{
        try {
            const { email, password} = req.body;
            if(!email || !password) {
                return res.status(400).json({message: 'कृपया इमेल र पासवर्ड दुवै राख्नुहोस्।'});
            }
            const user = await User.findOne({email});
            if(!user) {
                return res.status(400).json({message: 'गलत इमेल वा पासवर्ड!'});
            }
            const isMatch = await bcrypt.compare(password, user.password);
            if(!isMatch) {
                return res.status(400).json({message: 'गलत इमेल वा पासवर्ड!'});
            }
            const payload = { userId: user.id };
            const token = jwt.sign(payload, process.env.JWT_SECRET,{expiresIn: '7d'});
            res.json({
                success: true,
                token,
                user: {id:user.id, name: user.name, email:user.email}
            });
        } catch (error) {
            console.error('लग-इन एरर:', error.message);
            res.status(500).json({message: 'सर्भरमा प्राविधिक समस्या आयो।'})
        }
    });

export default router