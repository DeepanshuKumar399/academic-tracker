# 📱 Install Academic Tracker on Mobile

## Method 1: Progressive Web App (PWA) - Recommended ✅

### For Android:
1. Open Chrome browser
2. Go to your app URL (e.g., http://localhost:3000)
3. Tap the menu (3 dots) → "Add to Home screen"
4. Tap "Add" → App icon appears on home screen
5. Tap icon to open like a native app

### For iPhone:
1. Open Safari browser
2. Go to your app URL
3. Tap Share button (square with arrow)
4. Scroll down → tap "Add to Home Screen"
5. Tap "Add" → App icon appears on home screen

## Method 2: Deploy Online (For Real Use)

### Quick Deploy Options:
1. **Netlify** (Free):
   - Drag & drop your `build` folder to netlify.com
   - Get instant URL like: `https://academic-tracker-xyz.netlify.app`

2. **Vercel** (Free):
   - Connect your GitHub repo
   - Auto-deploy on every update

3. **Firebase Hosting** (Free):
   - `npm install -g firebase-tools`
   - `firebase deploy`

## Method 3: APK Generation (Advanced)

### Using Capacitor:
```bash
npm install @capacitor/core @capacitor/cli
npx cap init
npx cap add android
npx cap run android
```

## Features When Installed:
✅ Works offline
✅ Full-screen experience
✅ App icon on home screen
✅ Push notifications (can be added)
✅ Fast loading
✅ Native-like feel

## Current Status:
- ✅ PWA ready
- ✅ Mobile optimized
- ✅ Offline capable
- ✅ Installable on all devices