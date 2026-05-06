// this file connects my vue app to firebase (basically plugs into the database)

import { initializeApp } from "firebase/app"
import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore"

// this is the config firebase gave me
const firebaseConfig = {
    apiKey: "AIzaSyDCVueHZbTYX9c6caFiaImXfpvwktnE9G0",
    authDomain: "scripturefit.firebaseapp.com",
    projectId: "scripturefit",
    storageBucket: "scripturefit.firebasestorage.app",
    messagingSenderId: "386786103354",
    appId: "1:386786103354:web:b4e43a45660cb3f3456503",
    measurementId: "G-S7H68J6B0D"
}

// initialize firebase
const app = initializeApp(firebaseConfig)

// connect to firestore database (THIS is what we need)
const db = getFirestore(app)

// this is the localStorage key for the simple account/profile system
const LOCAL_USER_KEY = 'scriptureFitUser'

// this makes the email into a safer id for firebase
// i didnt really want weird characters in the doc id if i can avoid it
const makeUserDocId = (email) => {
    return email.trim().toLowerCase().replace(/[^a-z0-9]/g, '_')
}

// save the simple user in localStorage so the browser remembers them
const saveStoredUserToBrowser = (user) => {
    localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(user))
}

// grab the current remembered user from localztorage
const loadStoredUserFromBrowser = () => {
    try {
        return JSON.parse(localStorage.getItem(LOCAL_USER_KEY)) || null
    } catch (error) {
        console.error('Error reading stored user:', error)
        return null
    }
}

// clears the remembered user from this browser
const clearStoredUserFromBrowser = () => {
    localStorage.removeItem(LOCAL_USER_KEY)
}

// this creates/updates a simple user profile in firestore
const saveSimpleUserProfile = async (name, email) => {
    const cleanName = name.trim()
    const cleanEmail = email.trim().toLowerCase()
    const userId = makeUserDocId(cleanEmail)

    const userRef = doc(db, 'users', userId)
    const existingSnap = await getDoc(userRef)

    await setDoc(userRef, {
        userId,
        name: cleanName,
        email: cleanEmail,
        createdAt: existingSnap.exists() ? existingSnap.data().createdAt : serverTimestamp(),
        updatedAt: serverTimestamp()
    }, { merge: true })

    return {
        userId,
        name: cleanName,
        email: cleanEmail
    }
}

// this saves the WHOLE cart array under the user doc
// way easier than trying to update each cart item one by one
const saveCartForUser = async (email, cartItems) => {
    const cleanEmail = email.trim().toLowerCase()
    const userId = makeUserDocId(cleanEmail)
    const userRef = doc(db, 'users', userId)

    await setDoc(userRef, {
        userId,
        email: cleanEmail,
        cartItems,
        lastCartSync: serverTimestamp()
    }, { merge: true })
}

// gets the saved cart for that email if it exists
const loadCartForUser = async (email) => {
    const cleanEmail = email.trim().toLowerCase()
    const userId = makeUserDocId(cleanEmail)
    const userRef = doc(db, 'users', userId)
    const userSnap = await getDoc(userRef)

    if (!userSnap.exists()) {
        return []
    }

    const data = userSnap.data()

    if (Array.isArray(data.cartItems)) {
        return data.cartItems
    }

    return []
}

// when app starts, this checks if the browser remembers a user
// if yes, it pulls their cart from firebase and puts it into localStorage
const restoreSignedInCartFromFirebase = async () => {
    const storedUser = loadStoredUserFromBrowser()

    if (!storedUser || !storedUser.email) {
        return null
    }

    const savedCart = await loadCartForUser(storedUser.email)
    localStorage.setItem('cartItems', JSON.stringify(savedCart))

    return {
        user: storedUser,
        cart: savedCart
    }
}

// export so we can use it in other files
export {
    db,
    makeUserDocId,
    saveStoredUserToBrowser,
    loadStoredUserFromBrowser,
    clearStoredUserFromBrowser,
    saveSimpleUserProfile,
    saveCartForUser,
    loadCartForUser,
    restoreSignedInCartFromFirebase
}




