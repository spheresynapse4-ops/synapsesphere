# Firebase Configuration Changes

To enable the "Save Project" functionality, you need to configure **Cloud Firestore** in your Firebase Console.

## 1. Create Cloud Firestore Database (if you haven't already)
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Select your project (**computer-gyan-70413**).
3. In the left sidebar, click on **Build** > **Firestore Database**.
4. Click **Create database**.
5. Select a location (e.g., `nam5 (us-central)`).
6. Start in **Production mode** or **Test mode** (we will update the rules anyway).

## 2. Update Firestore Security Rules
You need to allow authenticated users to read and write their own projects.

1. In the **Firestore Database** section, click on the **Rules** tab.
2. Replace the existing rules with the following code:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users collection rules (already likely exists or needed for auth)
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // Projects collection rules
    match /projects/{projectId} {
      // Allow create if the user is authenticated and sets themselves as the owner
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      
      // Allow read, update, delete ONLY if the user is the owner of the project
      allow read, update, delete: if request.auth != null && resource.data.userId == request.auth.uid;
    }
  }
}
```

3. Click **Publish**.

## 3. Enable Authentication (Verify)
Ensure that **Email/Password** and **Google** sign-in providers are enabled in the **Authentication** > **Sign-in method** tab, as the app relies on `request.auth` to secure the projects.
