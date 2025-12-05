import { Router } from 'express';
import { getProducts, getProductById, createProduct, deleteProduct } from '../controllers/product.controller.js';
import { verifyToken } from '../middleware/auth.middleware.js'; 

const router = Router();

// Rutas publicas
router.get('/', getProducts);
router.get('/:id', getProductById);

// Rutas protegidas(agregamos verifyToken antes del controlador)
router.post('/create', verifyToken, createProduct); 
router.delete('/:id', verifyToken, deleteProduct);

export default router;