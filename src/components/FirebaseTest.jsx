import React, { useState, useEffect } from 'react';

const FirebaseTest = () => {
  const [status, setStatus] = useState('Testing...');
  const [error, setError] = useState(null);

  useEffect(() => {
    const testFirebase = async () => {
      try {
        // Test if environment variables are loaded
        const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
        const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID;
        
        if (!apiKey || !projectId) {
          setStatus('❌ Environment variables not loaded');
          setError('Missing Firebase config');
          return;
        }

        // Test Firebase import
        const { initializeApp } = await import('firebase/app');
        const { getFirestore } = await import('firebase/firestore');
        
        const firebaseConfig = {
          apiKey: apiKey,
          authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
          projectId: projectId,
          storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
          messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
          appId: import.meta.env.VITE_FIREBASE_APP_ID
        };

        // Initialize Firebase
        const app = initializeApp(firebaseConfig);
        const db = getFirestore(app);
        
        setStatus('✅ Firebase initialized successfully!');
        setError(null);
        
      } catch (err) {
        setStatus('❌ Firebase initialization failed');
        setError(err.message);
        console.error('Firebase error:', err);
      }
    };

    testFirebase();
  }, []);

  return (
    <div className="p-4 border rounded-lg bg-gray-100">
      <h3 className="font-bold text-lg mb-2">Firebase Test</h3>
      <p className="mb-2">Status: {status}</p>
      {error && (
        <div className="text-red-600">
          <p>Error: {error}</p>
        </div>
      )}
      <div className="mt-2 text-sm text-gray-600">
        <p>API Key: {import.meta.env.VITE_FIREBASE_API_KEY ? '✅ Loaded' : '❌ Missing'}</p>
        <p>Project ID: {import.meta.env.VITE_FIREBASE_PROJECT_ID ? '✅ Loaded' : '❌ Missing'}</p>
      </div>
    </div>
  );
};

export default FirebaseTest;

