import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';



const firebaseConfig = {
  apiKey: "ZEVENDËSO-ME-API-KEY-TUaj-IN",
  authDomain: "projekti-yte.firebaseapp.com",
  projectId: "projekti-yte-12345",
  storageBucket: "projekti-yte.appspot.com",
  messagingSenderId: "123456789000",
  appId: "1:123456789000:web:abc123def456"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
