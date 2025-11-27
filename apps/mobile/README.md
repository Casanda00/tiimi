# 📱 Tiimi Mobile App

React Native mobile app for the Tiimi platform using Expo.

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- npm or pnpm
- **Option 1: Expo Go** (Easiest - for testing)
- **Option 2: Android Studio** (For full development)

## Option 1: Testing with Expo Go (Recommended for Quick Testing)

### 1. Install Expo Go on Your Phone
- **Android**: [Download from Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
- **iOS**: [Download from App Store](https://apps.apple.com/app/expo-go/id982107779)

### 2. Start the Backend API
```powershell
# From the project root
cd c:\Users\s\Documents\projects\tiimi\tiimi

# Start Docker services (PostgreSQL & Redis)
docker-compose up -d

# Start the API
npm run dev:api
```

### 3. Update API URL for Mobile Testing
The API needs to be accessible from your phone. Edit `apps/mobile/app.json`:

```json
"extra": {
  "apiUrl": "http://YOUR_COMPUTER_IP:3001"
}
```

Find your IP:
```powershell
ipconfig
# Look for "IPv4 Address" under your network adapter
# Example: 192.168.1.100
```

### 4. Install Mobile Dependencies
```powershell
cd apps\mobile
npm install
```

### 5. Start Expo Development Server
```powershell
npm start
```

This will show a QR code in the terminal.

### 6. Connect with Expo Go
1. Open **Expo Go** app on your phone
2. Scan the QR code from the terminal
3. The app will load on your phone!

### 7. Test Credentials
```
Email: student@aalto.fi
Password: password123
```

## Option 2: Testing with Android Studio (Full Development)

### 1. Install Android Studio
- Download from: https://developer.android.com/studio
- During installation, make sure to install:
  - Android SDK
  - Android SDK Platform
  - Android Virtual Device (AVD)

### 2. Set Up Environment Variables
Add to your system environment variables:

```
ANDROID_HOME = C:\Users\YOUR_USERNAME\AppData\Local\Android\Sdk
```

Add to PATH:
```
%ANDROID_HOME%\platform-tools
%ANDROID_HOME%\emulator
%ANDROID_HOME%\tools
%ANDROID_HOME%\tools\bin
```

### 3. Create Android Virtual Device (AVD)
1. Open Android Studio
2. Go to **Tools** → **Device Manager**
3. Click **Create Device**
4. Choose a device (e.g., Pixel 5)
5. Select a system image (e.g., Android 13 - API 33)
6. Click **Finish**

### 4. Start the Android Emulator
```powershell
# List available AVDs
emulator -list-avds

# Start an emulator (replace with your AVD name)
emulator -avd Pixel_5_API_33
```

Or start it from Android Studio Device Manager.

### 5. Update API URL for Emulator
Edit `apps/mobile/app.json`:

```json
"extra": {
  "apiUrl": "http://10.0.2.2:3001"
}
```

Note: `10.0.2.2` is the special IP that Android emulators use to access `localhost` on the host machine.

### 6. Install Dependencies & Start
```powershell
cd apps\mobile
npm install
npm run android
```

This will:
- Build the app
- Install it on the emulator
- Start the Expo development server

### 7. Development Commands
```powershell
# Start with Android emulator
npm run android

# Start with iOS simulator (macOS only)
npm run ios

# Start Expo dev server only
npm start

# Clear cache and restart
npm start -- --clear
```

## 📁 Project Structure

```
apps/mobile/
├── App.tsx                 # Root component
├── app.json               # Expo configuration
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
└── src/
    ├── navigation/        # React Navigation setup
    │   └── RootNavigator.tsx
    ├── screens/           # App screens
    │   ├── auth/
    │   │   ├── LoginScreen.tsx
    │   │   └── RegisterScreen.tsx
    │   ├── FeedScreen.tsx
    │   ├── MarketplaceScreen.tsx
    │   ├── BorrowScreen.tsx
    │   ├── MessagesScreen.tsx
    │   ├── ProfileScreen.tsx
    │   ├── ProductDetailScreen.tsx
    │   ├── PostDetailScreen.tsx
    │   └── ChatScreen.tsx
    ├── store/             # Zustand state management
    │   └── authStore.ts
    └── lib/               # Utilities
        └── api.ts         # API client
```

## 🎯 Features Implemented

### ✅ Authentication
- Login screen
- Registration screen
- Secure token storage (expo-secure-store)
- Auto-login on app restart

### ✅ Main Features
- **Feed**: Social posts with likes/comments
- **Marketplace**: Browse products for sale
- **Borrow**: Items available for borrowing
- **Messages**: Real-time chat conversations
- **Profile**: User profile and settings

### ✅ Navigation
- Tab navigation (5 main tabs)
- Stack navigation for detail screens
- Auth flow (login/register vs main app)

## 🔧 Troubleshooting

### Expo Go: "Couldn't connect to development server"
1. Make sure your phone and computer are on the same WiFi network
2. Check that the API URL in `app.json` uses your computer's actual IP
3. Make sure the Expo dev server is running (`npm start`)

### Android Studio: Emulator won't start
1. Enable virtualization in BIOS (Intel VT-x or AMD-V)
2. Disable Hyper-V on Windows:
   ```powershell
   bcdedit /set hypervisorlaunchtype off
   ```
3. Restart your computer

### "Unable to resolve module"
```powershell
# Clear cache
npm start -- --clear

# Or delete and reinstall
rm -rf node_modules
npm install
```

### API Connection Issues
1. **For Expo Go**: Use your computer's IP (e.g., `http://192.168.1.100:3001`)
2. **For Android Emulator**: Use `http://10.0.2.2:3001`
3. **For iOS Simulator**: Use `http://localhost:3001`

Make sure the backend API is running:
```powershell
cd c:\Users\s\Documents\projects\tiimi\tiimi
npm run dev:api
```

### Port Already in Use
```powershell
# Kill process on port 8081 (Expo default)
netstat -ano | findstr :8081
taskkill /PID <PID> /F
```

## 📱 Testing on Real Device vs Emulator

### Expo Go (Real Device)
**Pros:**
- ✅ Fastest setup
- ✅ Test on real hardware
- ✅ Camera, notifications work natively
- ✅ No emulator overhead

**Cons:**
- ⚠️ Requires same WiFi network
- ⚠️ Some native modules limited

### Android Emulator
**Pros:**
- ✅ Full development environment
- ✅ Works without WiFi
- ✅ Debug tools available
- ✅ Test different device sizes

**Cons:**
- ⚠️ Slower than real device
- ⚠️ Requires powerful computer
- ⚠️ Camera/sensors simulated

## 🏗️ Building for Production

### Build APK (Android)
```powershell
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Build APK
eas build --platform android --profile preview
```

### Build for App Stores
```powershell
# Android (AAB for Play Store)
eas build --platform android

# iOS (requires macOS)
eas build --platform ios
```

## 🔑 Environment Configuration

Create `.env` file in `apps/mobile/`:
```
API_URL=http://10.0.2.2:3001
```

## 📝 Available Scripts

```powershell
npm start          # Start Expo dev server
npm run android    # Run on Android
npm run ios        # Run on iOS (macOS only)
npm run web        # Run in web browser
```

## 🎨 Customization

### Change Theme Colors
Edit styles in each screen file or create a theme file:
```typescript
// src/theme/colors.ts
export const colors = {
  primary: '#6366f1',    // Indigo
  secondary: '#8b5cf6',  // Violet
  // ...
};
```

### Change App Icon
Replace `assets/icon.png` with your 1024x1024 image.

### Change Splash Screen
Replace `assets/splash.png` with your splash image.

## 🆘 Need Help?

- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation Docs](https://reactnavigation.org/)
- [React Native Docs](https://reactnative.dev/)

## 🎉 Next Steps

1. Implement product detail screen
2. Add image upload for posts/products
3. Implement real-time messaging with Socket.io
4. Add push notifications
5. Implement camera for posting
6. Add image gallery for products
7. Implement search and filters
8. Add user ratings and reviews

---

Happy coding! 🚀
