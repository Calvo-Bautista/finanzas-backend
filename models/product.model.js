import { db } from '../config/firebase.js';
import { collection, getDocs, getDoc, addDoc, deleteDoc, doc } from 'firebase/firestore';

const productsCollection = collection(db, 'products');

export const ProductModel = {
    
    async getAll() {
        const snapshot = await getDocs(productsCollection);
        // Mapeamos los documentos para devolver un array limpio con ID y datos
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    },

    async getById(id) {
        const productRef = doc(db, 'products', id);
        const snapshot = await getDoc(productRef);
        if (!snapshot.exists()) return null;
        return { id: snapshot.id, ...snapshot.data() };
    },

    async create(productData) {
        const docRef = await addDoc(productsCollection, productData);
        return { id: docRef.id, ...productData };
    },

    async delete(id) {
        const productRef = doc(db, 'products', id);
        await deleteDoc(productRef);
        return { id };
    }
};