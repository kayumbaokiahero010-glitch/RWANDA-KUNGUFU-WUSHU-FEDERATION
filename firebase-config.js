// Firebase project: rkwf-c4ea0 (Rwanda Kungfu Wushu Federation). Separate from the old Vo Co Truyen project.
// Web app settings; these values are meant to be public. They are the same as the npm snippet from the Firebase console,
// written for a site with no build step (the site loads Firebase from Google's CDN, so "npm install firebase" is not needed).
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBpib0XOdLgffYPtVXdRk0XfQsv9pW31GE",
  authDomain: "rkwf-c4ea0.firebaseapp.com",
  projectId: "rkwf-c4ea0",
  storageBucket: "rkwf-c4ea0.firebasestorage.app",
  messagingSenderId: "914190730649",
  appId: "1:914190730649:web:2e58f1e1b73d3228253f08",
  measurementId: "G-NJWNG2CMD0"
};

// The CLUBS have their own separate website and database (see RKWF-clubs-site). Nothing here connects to it:
// a club sends its information as a push file, and the federation imports it under Club pushes.

// App Check (optional, later): create a NEW reCAPTCHA Enterprise key for this project and paste its SITE key below.
// The old Vo Co Truyen key does not belong to this project, so it is not used here.
// window.RECAPTCHA_SITE_KEY = "";
// window.APPCHECK_DEBUG_TOKEN = "";

// Web Push (messages when the site is closed): paste the key pair from Firebase console > Project settings > Cloud Messaging > Web Push certificates.
// window.VAPID_KEY = "";
