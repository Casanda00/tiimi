# 🎉 Mobile App Setup Complete!

## What's Been Created

A complete React Native mobile app for Tiimi using Expo:

### ✅ Features
- **Authentication**: Login & Register screens with secure storage
- **Feed**: Social posts with likes and comments
- **Marketplace**: Product listings with images
- **Borrow**: Items available for borrowing
- **Messages**: Chat conversations
- **Profile**: User profile and settings

### ✅ Tech Stack
- React Native 0.73
- Expo SDK 50
- React Navigation (Tabs + Stack)
- TanStack Query for data fetching
- Zustand for state management
- Axios API client
- TypeScript

## 🚀 Quick Start

### Option 1: Test with Expo Go (Easiest) 📱

1. **Install Expo Go on your phone**:
   - Android: [Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - iOS: [App Store](https://apps.apple.com/app/expo-go/id982107779)

2. **Start the backend**:
   ```powershell
   cd c:\Users\s\Documents\projects\tiimi\tiimi
   docker-compose up -d
   npm run dev:api
   ```

3. **Find your computer's IP**:
   ```powershell
   ipconfig
   # Note the IPv4 Address (e.g., 192.168.1.100)
   ```

4. **Update API URL** in `apps/mobile/app.json`:
   ```json
   "extra": {
     "apiUrl": "http://YOUR_IP:3001"
   }
   ```

5. **Install & start**:
   ```powershell
   cd apps\mobile
   npm install
   npm start
   ```

6. **Scan QR code** with Expo Go app!

### Option 2: Android Studio Emulator 🤖

1. **Install Android Studio** from https://developer.android.com/studio

2. **Create an AVD** (Android Virtual Device):
   - Open Android Studio → Tools → Device Manager
   - Create Device → Choose Pixel 5 → API 33
   - Finish

3. **Start emulator**:
   ```powershell
   # From Android Studio Device Manager
   # OR from command line:
   emulator -avd Pixel_5_API_33
   ```

4. **API URL is already set** for emulator (`http://10.0.2.2:3001`)

5. **Start the app**:
   ```powershell
   cd apps\mobile
   npm install
   npm run android
   ```

## 📂 Project Location

```
apps/mobile/
├── src/
│   ├── screens/        # All app screens
│   ├── navigation/     # Navigation setup
│   ├── store/          # State management
│   └── lib/            # API client
├── App.tsx            # Root component
├── app.json           # Expo config
└── README.md          # Full documentation
```

## 🔧 Available Commands

```powershell
cd apps\mobile

npm start          # Start Expo dev server
npm run android    # Run on Android emulator
npm run ios        # Run on iOS (macOS only)
npm run web        # Run in browser
```

## 📱 Testing

### Test Credentials (after seeding database)
```
Email: student@aalto.fi
Password: password123
```

### Seed the database first:
```powershell
cd c:\Users\s\Documents\projects\tiimi\tiimi
npm run db:migrate
npm run db:seed
```

## 🎯 What You Can Do Now

1. ✅ **Test on your phone** with Expo Go
2. ✅ **Test in Android emulator** with Android Studio
3. ✅ **Browse products** in Marketplace
4. ✅ **View social feed** 
5. ✅ **Check messages**
6. ✅ **Edit profile**
7. ✅ **Login/Register** new users

## ⚠️ Important Notes

### For Expo Go (Phone):
- Your phone and computer must be on the **same WiFi network**
- Use your computer's **actual IP address** in `app.json`
- Example: `"apiUrl": "http://192.168.1.100:3001"`

### For Android Emulator:
- API URL should be `http://10.0.2.2:3001` (already configured)
- This is Android emulator's special IP for `localhost`
- Make sure the emulator is running before `npm run android`

## 🐛 Troubleshooting

### Can't connect to API
1. Make sure backend is running: `npm run dev:api`
2. Check API URL in `apps/mobile/app.json`
3. For Expo Go: use your computer's IP
4. For Android Emulator: use `10.0.2.2`

### Emulator won't start
1. Enable virtualization in BIOS
2. Check Android Studio Device Manager
3. Try creating a new AVD

### "Module not found" errors
```powershell
cd apps\mobile
rm -rf node_modules
npm install
npm start -- --clear
```

## 📖 Full Documentation

See `apps/mobile/README.md` for complete documentation including:
- Detailed setup instructions
- Build for production
- Customization guide
- All troubleshooting steps

## 🎉 You're Ready!

The mobile app is fully set up and ready to test. Choose your preferred method (Expo Go or Android Studio) and start developing!

---

**Next Steps:**
1. Choose testing method (Expo Go or Android Studio)
2. Start the backend API
3. Install mobile dependencies
4. Run the app
5. Start coding! 🚀
