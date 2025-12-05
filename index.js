import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import productsRoutes from './routes/products.routes.js';
import authRoutes from './routes/auth.routes.js';


dotenv.config();

const app = express();
const port = process.env.PORT || 3000;


app.use(cors());
app.use(bodyParser.json()); 
app.use(bodyParser.urlencoded({ extended: true }));


app.use('/api/products', productsRoutes);
app.use('/auth', authRoutes);


app.get('/', (req, res) => {
    res.json({ message: 'Bienvenido a la API de TechLab' });
});


app.use((req, res, next) => {
    res.status(404).json({
        error: true,
        message: 'Ruta no encontrada (404)'
    });
});


app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});

export default app;