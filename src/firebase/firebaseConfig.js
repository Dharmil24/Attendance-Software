import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';

// Firebase Config from env variables
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Initialize Firebase (or reuse if already initialized)
let app;
let auth;
let googleProvider;
let isRealFirebase = false;

try {
  // Check if API key is the default mock key or empty
  const isMockKey = !firebaseConfig.apiKey || firebaseConfig.apiKey.includes('AIzaSyA1b2c3d4e5f6');
  
  if (!isMockKey) {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    auth = getAuth(app);
    googleProvider = new GoogleAuthProvider();
    googleProvider.setCustomParameters({ prompt: 'select_account' });
    isRealFirebase = true;
    console.log('🔥 Real Firebase Auth Initialized Successfully!');
  } else {
    console.warn('⚠️ Mock/Default Firebase key detected. Running in Demo/Development Mode.');
  }
} catch (error) {
  console.error('❌ Failed to initialize Firebase Auth:', error);
}

export { auth, googleProvider, isRealFirebase, signInWithPopup, signOut, onAuthStateChanged };
