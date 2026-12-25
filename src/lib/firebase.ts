import { initializeApp, getApps } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDrBGRQEW8lFsym2UkJdrpTLw-uPZoPEnQ',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'erbea-bfc50.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'erbea-bfc50',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'erbea-bfc50.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '777027593969',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:777027593969:web:b5e39fa997c85696e6ab50',
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });
