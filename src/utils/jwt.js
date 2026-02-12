import jwt from 'jsonwebtoken';
import { API_SECRET } from '../config/serverconfig.js';

export const generateJwtToken = (user)=>{
    const payload = {
        userId: user._id,
        email: user.email,
        username: user.username
    }
    return jwt.sign(payload, API_SECRET, { expiresIn: '1d' });
}
export const verifyJWT = (token) => {
    return jwt.verify(token, API_SECRET);
}