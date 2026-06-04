import { initializeApp } from "firebase/app";
// Firebase paketini kullanarak firestore fonksiyonlarını ekleme
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyC0VEQKDDrPRyl2XWzN87PAfad7r8eb5g4",
    authDomain: "mini-isim-projesi-623b.firebaseapp.com",
    projectId: "mini-isim-projesi-623b",
    storageBucket: "mini-isim-projesi-623b.firebasestorage.app",
    messagingSenderId: "364753491072",
    appId: "1:364753491072:web:e2d2a550bce3c608928265"
};

// Firebase başlatma
const app = initializeApp(firebaseConfig);

// Firestore başlatma ve bir servis olarak kullanma
export const db = getFirestore(app);
