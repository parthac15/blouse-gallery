// TODO: Add your Firebase project configuration here.
// export const firebaseConfig = { ... }

export const firebaseConfig = {
  apiKey: 'AIzaSyC4dMZOmUYDUz68i0d2eoyawWKTu1NCklg',
  authDomain: 'cricket-scoreboard-2edae.firebaseapp.com',
  projectId: 'cricket-scoreboard-2edae',
  storageBucket: 'cricket-scoreboard-2edae.firebasestorage.app',
  messagingSenderId: '991020244440',
  appId: '1:991020244440:web:2e419a2e8485b8a50aa6ad',
}

// Initialize Firebase
import { initializeApp } from 'firebase/app'
import { initializeFirestore, persistentLocalCache } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const app = initializeApp(firebaseConfig)

// Initialize Firestore with local persistence cache
export const db = initializeFirestore(app, {
  localCache: persistentLocalCache(),
})
export const auth = getAuth(app)

// Note: enableIndexedDbPersistence is deprecated; using FirestoreSettings cache API instead.
