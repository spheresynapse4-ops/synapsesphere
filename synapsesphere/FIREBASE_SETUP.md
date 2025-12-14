# Firebase Authentication Setup Guide for SynapseSphere

## Overview
A complete Firebase authentication system has been created for your SynapseSphere website with the following features:
- Email/Password authentication
- Google Sign-In
- User profile management
- Firestore database for user data storage

## Files Created

### 1. `firebase-config.js`
Contains Firebase configuration and authentication functions:
- `signUp(email, password, displayName)` - Create new user account
- `signIn(email, password)` - Sign in existing user
- `signOut()` - Sign out current user
- `signInWithGoogle()` - Google authentication
- `getUserData(uid)` - Get user data from Firestore
- `enrollInCourse(courseId, courseName)` - Enroll user in a course
- `getEnrolledCourses()` - Get user's enrolled courses

### 2. `signin.html`
Sign-in page with:
- Email/password login form
- Google Sign-In button
- Link to sign-up page
- Error/success message display

### 3. `signup.html`
Sign-up page with:
- Registration form (name, email, password, confirm password)
- Google Sign-In button
- Link to sign-in page
- Password validation

### 4. `auth.js`
Handles form submissions and authentication logic for both sign-in and sign-up pages.

## Setup Instructions

### Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or select existing project
3. Follow the setup wizard

### Step 2: Enable Authentication Methods
1. In Firebase Console, go to **Authentication** > **Sign-in method**
2. Enable **Email/Password**
3. Enable **Google** (optional but recommended)

### Step 3: Create Firestore Database
1. Go to **Firestore Database** in Firebase Console
2. Click "Create database"
3. Start in **test mode** (you can update rules later)
4. Choose a location close to your users

### Step 4: Get Firebase Configuration
1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll down to "Your apps"
3. Click the web icon (`</>`) to add a web app
4. Register your app with a nickname (e.g., "SynapseSphere")
5. Copy the Firebase configuration object

### Step 5: Update firebase-config.js
Open `firebase-config.js` and replace the placeholder values with your actual Firebase config:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_ACTUAL_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

### Step 6: Update Navigation in HTML Files
Add authentication buttons to your navigation bar in `index.html`, `courses.html`, and `python-fundamentals.html`:

Replace the existing CTA button section with:

```html
<!-- Auth Buttons (shown when not logged in) -->
<div id="auth-buttons" style="display: flex; gap: 1rem;">
    <a href="signin.html" style="color: var(--text-secondary); text-decoration: none; font-weight: 500;">Sign In</a>
    <a href="signup.html" class="cta-button">Get Started</a>
</div>

<!-- User Profile (shown when logged in) -->
<div id="user-profile" style="display: none; align-items: center; gap: 1rem;">
    <span id="user-name" style="color: var(--text-secondary); font-weight: 500;"></span>
    <button class="cta-button" id="signout-btn">Sign Out</button>
</div>
```

### Step 7: Add Firebase SDK to HTML Files
Add these scripts before the closing `</body>` tag in `index.html`, `courses.html`, and `python-fundamentals.html`:

```html
<!-- Firebase SDK -->
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-auth-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore-compat.js"></script>

<!-- Firebase Config -->
<script src="firebase-config.js"></script>

<!-- Sign Out Handler -->
<script>
    document.addEventListener('DOMContentLoaded', function() {
        const signoutBtn = document.getElementById('signout-btn');
        if (signoutBtn) {
            signoutBtn.addEventListener('click', async function() {
                const result = await signOut();
                if (result.success) {
                    window.location.reload();
                }
            });
        }
    });
</script>
```

### Step 8: Add CSS for Auth Link Button
Add this CSS to your `styles.css`:

```css
.auth-link-btn {
    color: var(--text-secondary);
    text-decoration: none;
    font-weight: 500;
    padding: 0.75rem 1.5rem;
    transition: color var(--transition-fast);
}

.auth-link-btn:hover {
    color: var(--text-primary);
}
```

## Firestore Database Structure

The system creates the following structure in Firestore:

```
users (collection)
  └── {userId} (document)
        ├── displayName: string
        ├── email: string
        ├── photoURL: string (for Google sign-in)
        ├── createdAt: timestamp
        └── enrolledCourses: array
              └── {
                    courseId: string,
                    courseName: string,
                    enrolledAt: string
                  }
```

## Security Rules (Recommended)

Update your Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Testing the System

1. Start your local server: `python -m http.server 8000`
2. Navigate to `http://localhost:8000`
3. Click "Get Started" to create an account
4. Try signing in with email/password
5. Try signing in with Google
6. Verify user data is stored in Firestore

## Features

### User Registration
- Email/password with validation
- Display name capture
- Automatic Firestore document creation
- Google Sign-In integration

### User Authentication
- Secure email/password login
- Google OAuth integration
- Session persistence
- Automatic UI updates based on auth state

### User Profile
- Display user name in navigation
- Sign out functionality
- Course enrollment tracking

## Next Steps

1. **Add Protected Routes**: Require authentication to enroll in courses
2. **User Dashboard**: Create a page showing enrolled courses
3. **Course Progress**: Track user progress through courses
4. **Email Verification**: Add email verification for new accounts
5. **Password Reset**: Implement forgot password functionality

## Troubleshooting

### Firebase not loading
- Check console for errors
- Verify Firebase SDK scripts are loaded before firebase-config.js
- Ensure Firebase config values are correct

### Authentication not working
- Check Firebase Console > Authentication to see if users are being created
- Verify authentication methods are enabled
- Check browser console for error messages

### Google Sign-In not working
- Ensure Google provider is enabled in Firebase Console
- Add your domain to authorized domains in Firebase Console
- For localhost, it should work by default

## Support

For issues or questions:
1. Check Firebase documentation: https://firebase.google.com/docs
2. Review browser console for error messages
3. Check Firebase Console for authentication logs
