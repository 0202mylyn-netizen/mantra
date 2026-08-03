import jwt from 'jsonwebtoken';

export default function (req,res,next) {
    const token = req.header('Authorization')?.split(' ')[1];

    if(!token){
        return res.status(401).json({message: 'टोकन फेला परेन, अनुमति अस्वीकृत!'});
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId;
        next();
    } catch (error) {
        res.status(401).json({message: 'टोकन वैध छैन!'});
    }
}