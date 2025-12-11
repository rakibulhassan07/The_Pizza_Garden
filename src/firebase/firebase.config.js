// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAglKTqEUUE5cJ4i9JZHJTQ2qNrK8VC7LI",
  authDomain: "the-pizza-garden-a8959.firebaseapp.com",
  projectId: "the-pizza-garden-a8959",
  storageBucket: "the-pizza-garden-a8959.firebasestorage.app",
  messagingSenderId: "539915751474",
  appId: "1:539915751474:web:861cab64b65e14b5cf2c2b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export { app };