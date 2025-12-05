import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    
    // El formato suele ser "Bearer TOKEN_ACA"
    const token = authHeader && authHeader.split(' ')[1]; 

    if (!token) {
        return res.status(403).json({ error: 'Acceso denegado: Token no proporcionado' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        req.user = decoded; // Guardamos los datos del usuario en la request
        next(); // Dejamos pasar
    } catch (error) {
        res.status(401).json({ error: 'Token inválido o expirado' });
    }
};