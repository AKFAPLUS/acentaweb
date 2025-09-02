// src/lib/firebase.ts
import { initializeApp } from 'firebase/app';
import { initializeFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey:        'FIREBASE_API_KEY',
  authDomain:    'FIREBASE_AUTH_DOMAIN',
  projectId:     'FIREBASE_PROJECT_ID',
  storageBucket: 'FIREBASE_STORAGE_BUCKET',
  messagingSenderId: 'FIREBASE_MESSAGING_SENDER_ID',
  appId:         'FIREBASE_APP_ID',
};

// Expo/React Native için uzun-polling tespiti önemli (Wi-Fi/CGNAT durumları)
export const app = initializeApp(firebaseConfig);
export const db  = initializeFirestore(app, {
  experimentalAutoDetectLongPolling: true,
  ignoreUndefinedProperties: true,
});
