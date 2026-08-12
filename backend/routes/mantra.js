import express from 'express';
import User from '../models/user.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.post('/increment', auth, async (req, res)=>{
    const {mantraName, count} = req.body;

    if(!mantraName) {
        return res.status(400).json({message: 'मन्त्रको नाम आवश्यक छ।'});
    }
    const incrementAmount = count || 108;

    try {
        const user = await User.findById(req.userId);
        if(!user) return res.status(404).json({message: 'साधक फेला परेन।'});

        const currentCount = user.mantraProgress.get(mantraName) || 0;

        user.mantraProgress.set(mantraName, currentCount + incrementAmount);
        await user.save();
        res.json({
            success: true,
            message: `${mantraName}को संख्या थपियो।`,
            mantraProgress: user.mantraProgress,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({message: 'सर्भर एरर आयो।'})
    }
});

router.get('/progress', auth, async(req,res)=>{
    try {
        const user = await User.findById(req.userId);
        if(!user) return res.status(404).json({message: 'साधक फेला परेन।'});
        const progress = user.mantraProgress || new Map();

        res.json({
            success: true,
            mantraProgress: progress
        });
    } catch (error) {
        console.error('Fetch Progress Error:', error);
        res.status(500).json({message:'विवरण तान्न समस्या आयो।'})
    }
});

export default router;