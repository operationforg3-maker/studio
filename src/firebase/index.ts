'use client';

import { initializeApp, getApp, getApps, FirebaseApp } from 'firebase/app';
import { getAnalytics, Analytics } from 'firebase/analytics';
import { firebaseConfig } from './config';

let firebaseApp: FirebaseApp;
let analytics: Analytics;

function initializeFirebase() {
  if (typeof window !== 'undefined') {
    if (!getApps().length) {
      firebaseApp = initializeApp(firebaseConfig);
      analytics = getAnalytics(firebaseApp);
    } else {
      firebaseApp = getApp();
      analytics = getAnalytics(firebaseApp);
    }
  }
  return { firebaseApp, analytics };
}

export { initializeFirebase };
