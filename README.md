# Expo Demo - Home & Login App

One codebase → Web + Android + iOS

---

## Installation

```bash
# Install Node.js first (from nodejs.org)
cd D:\expo-demo
npm install
npx expo install react-dom react-native-web
npx expo start
```

Press `w` for Web | Press `a` for Android

---

## Build Commands

**Android APK:**
```bash
npm install -g eas-cli
npx eas-cli login
      
         username: tieke
         passowrd: tieke@2025

npx eas build:configure
npx eas build -p android --profile preview
```

**Web Build:**
```bash
npx expo export --platform web
# Upload web-build/ folder to hosting


---

## Docker (Web Version)

**Build & Run:**
```bash
docker build -t expo-demo-web .
docker run -p 3000:3000 expo-demo-web
```

Open: http://localhost:3000

---

**Made with Expo 🚀**
