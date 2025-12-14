// Firebase Configuration
// Replace these with your actual Firebase config values
const firebaseConfig = {
  apiKey: "AIzaSyBO9BunbWFIeUqZQk0Pm9L4aXdeQKg9pRs",
  authDomain: "computer-gyan-70413.firebaseapp.com",
  projectId: "computer-gyan-70413",
  storageBucket: "computer-gyan-70413.firebasestorage.app",
  messagingSenderId: "112035885578",
  appId: "1:112035885578:web:3e8e19631593df1ad265f3",
  measurementId: "G-V6BNS8NDPD"
};

// Initialize Firebase (will be done after Firebase SDK is loaded)
let auth;
let db;

// Initialize Firebase when the page loads
function initializeFirebase() {
    if (typeof firebase !== 'undefined') {
        firebase.initializeApp(firebaseConfig);
        auth = firebase.auth();
        db = firebase.firestore();

        // Listen for auth state changes
        auth.onAuthStateChanged(user => {
            updateUIForUser(user);
        });
    } else {
        console.error('Firebase SDK not loaded');
    }
}

// Update UI based on user authentication state
function updateUIForUser(user) {
    const authButtons = document.getElementById('auth-buttons');
    const userProfile = document.getElementById('user-profile');

    if (user) {
        // User is signed in
        if (authButtons) authButtons.style.display = 'none';
        if (userProfile) {
            userProfile.style.display = 'flex';
            document.getElementById('user-name').textContent = user.displayName || user.email;
        }
    } else {
        // User is signed out
        if (authButtons) authButtons.style.display = 'flex';
        if (userProfile) userProfile.style.display = 'none';
    }
}

// Sign up with email and password
async function signUp(email, password, displayName) {
    try {
        const userCredential = await auth.createUserWithEmailAndPassword(email, password);
        const user = userCredential.user;

        // Update user profile
        await user.updateProfile({
            displayName: displayName
        });

        // Create user document in Firestore
        await db.collection('users').doc(user.uid).set({
            displayName: displayName,
            email: email,
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            enrolledCourses: []
        });

        return { success: true, user };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// Sign in with email and password
async function signIn(email, password) {
    try {
        const userCredential = await auth.signInWithEmailAndPassword(email, password);
        return { success: true, user: userCredential.user };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// Sign out
async function signOut() {
    try {
        await auth.signOut();
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// Sign in with Google
async function signInWithGoogle() {
    try {
        const provider = new firebase.auth.GoogleAuthProvider();
        const result = await auth.signInWithPopup(provider);
        const user = result.user;

        // Check if user document exists, if not create it
        const userDoc = await db.collection('users').doc(user.uid).get();
        if (!userDoc.exists) {
            await db.collection('users').doc(user.uid).set({
                displayName: user.displayName,
                email: user.email,
                photoURL: user.photoURL,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                enrolledCourses: []
            });
        }

        return { success: true, user };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// Get user data from Firestore
async function getUserData(uid) {
    try {
        const doc = await db.collection('users').doc(uid).get();
        if (doc.exists) {
            return { success: true, data: doc.data() };
        } else {
            return { success: false, error: 'User not found' };
        }
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// Enroll user in a course
async function enrollInCourse(courseId, courseName) {
    try {
        const user = auth.currentUser;
        if (!user) {
            return { success: false, error: 'User not authenticated' };
        }

        await db.collection('users').doc(user.uid).update({
            enrolledCourses: firebase.firestore.FieldValue.arrayUnion({
                courseId: courseId,
                courseName: courseName,
                enrolledAt: new Date().toISOString()
            })
        });

        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// Get user's enrolled courses
async function getEnrolledCourses() {
    try {
        const user = auth.currentUser;
        if (!user) {
            return { success: false, error: 'User not authenticated' };
        }

        const userData = await getUserData(user.uid);
        if (userData.success) {
            return { success: true, courses: userData.data.enrolledCourses || [] };
        } else {
            return userData;
        }
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// Initialize Firebase when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeFirebase);
