
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: 'AIzaSyBiKLN1DjmgQgZGk-LunhAdkQUkVtrz51Y',
  authDomain: 'intervue-ai-10a40.firebaseapp.com',
  projectId: 'intervue-ai-10a40',
  storageBucket: 'intervue-ai-10a40.firebasestorage.app',
  messagingSenderId: '822256982762',
  appId: '1:822256982762:web:9384753b27fb476b981593',
  measurementId: 'G-DPDWQ3HYEY',
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export default app