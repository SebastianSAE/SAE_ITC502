import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  // @ts-expect-error Firebase React Native export is missing from some TypeScript declarations
  getReactNativePersistence,
  initializeAuth,
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBUZ2iHLaWU-tUoRorRqymoFP0WLDaUprA",
  authDomain: "mobile-development-proje-569ae.firebaseapp.com",
  projectId: "mobile-development-proje-569ae",
  storageBucket: "mobile-development-proje-569ae.firebasestorage.app",
  messagingSenderId: "12161778836",
  appId: "1:12161778836:web:0e4e7bfc0ea826cb926081",
  measurementId: "G-592HT41C7T"
};

const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApp();

export const db = getFirestore(app);

export const auth = (() => {
  try {
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    // Reuse Auth if it was already initialized (e.g. during reload).
    return getAuth(app);
  }
})();
