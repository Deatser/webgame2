// Import functions
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js'
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js'
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js'

// Firebase config
const firebaseConfig = {
	apiKey: 'AIzaSyCg0b3BEBUbjz1zbYESHXI0PZYAB6w1gC8',
	authDomain: 'stacking-game-62e68.firebaseapp.com',
	projectId: 'stacking-game-62e68',
	storageBucket: 'stacking-game-62e68.firebasestorage.app',
	messagingSenderId: '1060205292141',
	appId: '1:1060205292141:web:0d68907a56be73540d2d64',
}

// Init
const app = initializeApp(firebaseConfig)

// Export
export const auth = getAuth(app)
export const db = getFirestore(app)
