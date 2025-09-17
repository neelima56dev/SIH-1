// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "studio-3303117705-87c3b",
  "appId": "1:191705056155:web:58d654494415f41202d73e",
  "storageBucket": "studio-3303117705-87c3b.firebasestorage.app",
  "apiKey": "AIzaSyDlfGZA6KtF8MJsNYgJkscYYhZyxYMdYsw",
  "authDomain": "studio-3303117705-87c3b.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "191705056155"
};


// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

// It's a global object in browser.
declare global {
    interface Window {
        recaptchaVerifier: any,
    }
}


export { app, auth };
