import jwt from 'jsonwebtoken';
import { UserModel } from '../models/user.model.js';
import dotenv from 'dotenv';

dotenv.config();

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        
        const user = await UserModel.findByEmail(email);

        if (!user) {
            return res.status(401).json({ error: 'Usuario no encontrado' });
        }

        
        if (user.password !== password) {
            return res.status(401).json({ error: 'Contraseña incorrecta' });
        }

        
        const token = jwt.sign(
            { id: user.id, email: user.email },  // Payload (datos que viajan en el token)
            process.env.JWT_SECRET_KEY,          // Clave secreta
            { expiresIn: '1h' }                 // Tiempo de expiración
        );

        res.json({ 
            message: 'Login exitoso', 
            token: token 
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
};