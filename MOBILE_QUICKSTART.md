# 📱 Tiimi Mobile App - Quick Reference

## 🎯 Two Ways to Test

### 1️⃣ Expo Go (Phone) - **EASIEST** ✨
**Best for**: Quick testing, instant feedback

**Steps**:
```powershell
# 1. Install Expo Go app on your phone
# 2. Get your computer's IP
ipconfig  # Look for IPv4 Address

# 3. Edit apps/mobile/app.json - Update "apiUrl" with your IP
# Example: "apiUrl": "http://192.168.1.100:3001"

# 4. Start backend
cd c:\Users\s\Documents\projects\tiimi\tiimi
npm run dev:api

# 5. Start mobile app
cd apps\mobile
npm start

# 6. Scan QR code with Expo Go!
```

### 2️⃣ Android Studio (Emulator) - **FULL DEV** 🤖
**Best for**: Full development, debugging

**Steps**:
```powershell
# 1. Install Android Studio
# 2. Create AVD (Virtual Device) in Device Manager
# 3. Start emulator

# 4. Start backend
cd c:\Users\s\Documents\projects\tiimi\tiimi
npm run dev:api

# 5. Run on Android
cd apps\mobile
npm run android
```

## 🔑 Key Differences

| Feature | Expo Go | Android Studio |
|---------|---------|----------------|
| Setup Time | 5 minutes | 30+ minutes |
| Requirements | Phone + WiFi | Emulator + Powerful PC |
| API URL | Your computer IP | `10.0.2.2:3001` |
| Speed | Fast on real device | Slower (emulated) |
| Best For | Quick testing | Full development |

## 📍 API Configuration

### For Expo Go:
```json
// apps/mobile/app.json
{
  "extra": {
    "apiUrl": "http://192.168.1.100:3001"  // YOUR computer's IP
  }
}
```

### For Android Emulator:
```json
// apps/mobile/app.json
{
  "extra": {
    "apiUrl": "http://10.0.2.2:3001"  // Special emulator IP
  }
}
```

## ✅ Pre-Flight Checklist

Before testing:
- [ ] Backend API is running (`npm run dev:api`)
- [ ] PostgreSQL & Redis are running (`docker-compose up -d`)
- [ ] Database is migrated (`npm run db:migrate`)
- [ ] (Optional) Database is seeded (`npm run db:seed`)
- [ ] Correct API URL in `app.json`
- [ ] Mobile dependencies installed (`cd apps/mobile && npm install`)

## 🎬 Testing Flow

1. **Start Backend**:
   ```powershell
   cd c:\Users\s\Documents\projects\tiimi\tiimi
   docker-compose up -d
   npm run dev:api
   ```

2. **Seed Data** (first time only):
   ```powershell
   npm run db:migrate
   npm run db:seed
   ```

3. **Start Mobile**:
   ```powershell
   cd apps\mobile
   npm start
   ```

4. **Choose Option**:
   - Press `a` for Android emulator
   - Scan QR for Expo Go

## 🧪 Test Credentials

```
Email: student@aalto.fi
Password: password123
```

## 🚨 Common Issues & Fixes

### "Can't connect to server"
```powershell
# Check backend is running
# Windows: Check firewall isn't blocking port 3001
# Update API URL in app.json
```

### "Metro bundler error"
```powershell
cd apps\mobile
npm start -- --clear
```

### "Module not found"
```powershell
cd apps\mobile
rm -rf node_modules
npm install
```

## 📂 Important Files

- `apps/mobile/app.json` - Expo config (**API URL here**)
- `apps/mobile/App.tsx` - Root component
- `apps/mobile/src/navigation/RootNavigator.tsx` - Navigation
- `apps/mobile/src/store/authStore.ts` - Auth state
- `apps/mobile/src/lib/api.ts` - API client

## 🎨 App Features

- ✅ **Login/Register** - Full authentication
- ✅ **Feed** - Social posts
- ✅ **Marketplace** - Product listings
- ✅ **Borrow** - Borrowing system
- ✅ **Messages** - Chat (UI ready)
- ✅ **Profile** - User settings

## 📖 Full Documentation

- `apps/mobile/README.md` - Complete mobile app docs
- `MOBILE_SETUP.md` - Detailed setup guide
- `README.md` - Main project README

## 💡 Quick Commands

```powershell
# Install dependencies
cd apps\mobile && npm install

# Start dev server
npm start

# Run on Android
npm run android

# Clear cache
npm start -- --clear

# Check your IP
ipconfig
```

## 🎯 Recommended Path

**First Time?** → Use Expo Go (easier!)
1. Install Expo Go on phone
2. Update API URL with your IP
3. Start backend + mobile
4. Scan QR code
5. Test!

**Already Familiar?** → Use Android Studio
1. Set up emulator
2. Start backend
3. `npm run android`
4. Develop!

---

**Need Help?** Check `apps/mobile/README.md` for full troubleshooting guide!
