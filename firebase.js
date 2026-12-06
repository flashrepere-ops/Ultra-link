import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
import { firebaseConfig as cfg } from './firebase-config.js';

export const configured = !cfg.apiKey.startsWith('COLLE');
const app = initializeApp(cfg);
export const auth = getAuth(app);
export const db = getFirestore(app);
