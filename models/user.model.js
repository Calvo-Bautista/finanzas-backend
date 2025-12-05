import { db } from '../config/firebase.js';
import { collection, query, where, getDocs } from 'firebase/firestore';

const usersCollection = collection(db, 'users');

export const UserModel = {
    async findByEmail(email) {
        const q = query(usersCollection, where("email", "==", email));
        const snapshot = await getDocs(q);
        
        if (snapshot.empty) {
            return null;
        }
        // Retornamos el primer usuario encontrado que almacene el mismo email que buscamps
        const doc = snapshot.docs[0];
        return { id: doc.id, ...doc.data() };
    }
};