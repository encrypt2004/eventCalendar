# Google Calendar API Setup Guide

## Prerequisites
- Google account
- Google Cloud Console access
- Web server (for OAuth redirect)

## Step 1: Create Google Cloud Project
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google Calendar API

## Step 2: Configure OAuth Consent Screen
1. Go to "APIs & Services" > "OAuth consent screen"
2. Choose "External" user type
3. Fill in required fields:
   - App name: "Timetable Organizer"
   - User support email: your email
   - Developer contact: your email

## Step 3: Create OAuth 2.0 Credentials
1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth 2.0 Client IDs"
3. Choose "Web application"
4. Add authorized redirect URIs:
   - `http://localhost:3000/auth/callback` (for development)
   - `https://yourdomain.com/auth/callback` (for production)

## Step 4: Get API Keys
- Client ID
- Client Secret
- Redirect URI

## Step 5: Update Firebase Config
Replace the mock Firebase config with real credentials:

```javascript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-actual-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};
```

## Step 6: Google Calendar API Scopes
The app requests these permissions:
- `https://www.googleapis.com/auth/calendar` - Full calendar access
- `https://www.googleapis.com/auth/calendar.events` - Events access

## Security Notes
- Never commit API keys to public repositories
- Use environment variables for sensitive data
- Implement proper error handling
- Add rate limiting for API calls
