# Expo Demo - Home & Login App

One codebase → Web + Android + iOS

---

## Installation & Run

```bash
# Install Node.js first (from nodejs.org)
cd D:\expo-demo\frontend
npm install
npx expo install react-dom react-native-web
npx expo start
```

Press `w` for Web | Press `a` for Android

---

## Build Commands

**Android APK:**
```bash
cd frontend
npm install -g eas-cli
npx eas-cli login
npx eas build:configure
npx eas build -p android --profile preview
```

**Web Build:**
```bash
cd frontend
npx expo export --platform web
# Upload dist/ folder to hosting
```

---

## Docker (Web Version)

```bash
docker build -t expo-demo-web .
docker run -p 3000:3000 expo-demo-web
```

Open: http://localhost:3000

---

**Made with Expo 🚀**
