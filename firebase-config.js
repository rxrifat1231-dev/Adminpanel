// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDizpsNxaeq9wTKEKdywZQNX6miaUQpXl8",
  authDomain: "rifat-mods-ofc.firebaseapp.com",
  databaseURL: "https://rifat-mods-ofc-default-rtdb.firebaseio.com",
  projectId: "rifat-mods-ofc",
  storageBucket: "rifat-mods-ofc.firebasestorage.app",
  messagingSenderId: "596779486986",
  appId: "1:596779486986:web:327ba77f535674ffaf34f3",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };