import { initializeApp } from "firebase/app"

import {
  getAuth,
  GoogleAuthProvider
} from "firebase/auth"

const firebaseConfig = {

  apiKey:
  "AIzaSyARC36CJP1bVQZfEaFY6hJ4Ip2j7VTvrxc",

  authDomain:
  "wishcraft-c75e3.firebaseapp.com",

  projectId:
  "wishcraft-c75e3",

  storageBucket:
  "wishcraft-c75e3.firebasestorage.app",

  messagingSenderId:
  "905187363533",

  appId:
  "1:905187363533:web:7a808a388ee8130a613784"
}

const app =
  initializeApp(firebaseConfig)

export const auth =
  getAuth(app)

export const provider =
  new GoogleAuthProvider()