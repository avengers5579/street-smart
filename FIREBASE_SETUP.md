# Firebase Setup Instructions for Street Smart: Pocket Lawyer

## Overview
This app uses Firebase for authentication. Follow these steps to set up your Firebase project and enable authentication.

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or "Create a project"
3. Enter project name: `street-smart-lawyer` (or any name you prefer)
4. (Optional) Enable Google Analytics if desired
5. Click "Create project" and wait for it to be ready

## Step 2: Register Your Web App

1. In your Firebase project dashboard, click the **Web** icon (`</>`)
2. Register your app with a nickname (e.g., "Street Smart Web")
3. **Do NOT** check "Set up Firebase Hosting" (we're using our own hosting)
4. Click "Register app"
5. Copy the `firebaseConfig` object that appears

## Step 3: Enable Authentication Methods

1. In the Firebase Console, go to **Authentication** → **Sign-in method**
2. Enable **Email/Password**:
   - Click on "Email/Password"
   - Toggle "Enable" to ON
   - Click "Save"
3. (Optional) Enable **Google** sign-in:
   - Click on "Google"
   - Toggle "Enable" to ON
   - Select your project support email
   - Click "Save"

## Step 4: Configure Your App

1. Open `/app/frontend/src/firebase-config.js`
2. Replace the placeholder values with your actual Firebase config:

```javascript
export const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

3. Save the file

## Step 5: Restart the Frontend

After updating the Firebase configuration:

```bash
sudo supervisorctl restart frontend
```

## Firebase Configuration Example

Your Firebase config should look something like this:

```javascript
export const firebaseConfig = {
  apiKey: "AIzaSyB1234567890abcdefghijklmnopqrst",
  authDomain: "street-smart-lawyer.firebaseapp.com",
  projectId: "street-smart-lawyer",
  storageBucket: "street-smart-lawyer.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};
```

## Important Notes

- **Security**: Never commit your Firebase config to public repositories if it contains sensitive data
- The app currently works with mock authentication for demo purposes
- Real Firebase integration requires actual credentials from your Firebase project
- Each user will need their own Firebase project and credentials

## Testing Authentication

Once configured:
1. Go to the login page
2. Click "Register" tab
3. Enter email and password
4. Click "Create Account"
5. You should be redirected to the home page

## Troubleshooting

### Issue: "Authentication failed"
- Verify Firebase config is correct
- Check that Email/Password authentication is enabled in Firebase Console
- Open browser console to see detailed error messages

### Issue: "Firebase not defined"
- Make sure you've saved the firebase-config.js file
- Restart the frontend service
- Clear browser cache and reload

## Additional Features You Can Enable

1. **Password Reset**: Add forgot password functionality
2. **Email Verification**: Require users to verify their email
3. **Social Auth**: Add Google, Facebook, or other providers
4. **Phone Authentication**: Add SMS-based authentication

For more details, visit [Firebase Authentication Documentation](https://firebase.google.com/docs/auth)
