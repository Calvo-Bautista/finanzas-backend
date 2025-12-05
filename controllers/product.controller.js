import { ProductModel } from '../models/product.model.js';

export const getProducts = async (req, res) => {
    try {
        const products = await ProductModel.getAll();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener productos' });
    }
};

export const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await ProductModel.getById(id);
        
        if (!product) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }
        
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener el producto' });
    }
};

export const createProduct = async (req, res) => {
    try {
        const { title, price, category } = req.body;
        
        if (!title || !price || !category) {
            return res.status(400).json({ error: 'Faltan datos obligatrios' });
        }

        const newProduct = await ProductModel.create({ title, price, category });
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({ error: 'Error al crear el producto.' });
    }
};

export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        // Primero verificamos si existe
        const product = await ProductModel.getById(id);
        if (!product) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }

        await ProductModel.delete(id);
        res.status(200).json({ message: 'Producto eliminado correctamente', id });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar el producto' });
    }
};