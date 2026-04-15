// src/services/firestore.js
import { collection, getDocs } from 'firebase/firestore';
import { db } from './firebase';

export const getDashboardStats = async () => {
  try {
    const contractsSnapshot = collection(db, 'contracts');
    const snapshot = await getDocs(contractsSnapshot);
    if (snapshot.empty) {
      return { totalProjects: 0, completedKM: 0, budgetAllocated: 0 };
    }
    
    let totalProjects = snapshot.size;
    let completedKM = 0;
    let budgetAllocated = 0;

    snapshot.docs.forEach((doc) => {
      const data = doc.data();
      completedKM += data.completed_distance_km || 0;
      budgetAllocated += data.budget_allocated || 0;
    });

    return { totalProjects, completedKM, budgetAllocated };
  } catch (error) {
    console.error('Firestore error:', error);
    return { totalProjects: 0, completedKM: 0, budgetAllocated: 0 };
  }
};

export const getBids = async () => {
  try {
    const bidsSnapshot = collection(db, 'bids');
    const snapshot = await getDocs(bidsSnapshot);
    if (snapshot.empty) {
      return [];
    }
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Bids error:', error);
    return [];
  }

}
