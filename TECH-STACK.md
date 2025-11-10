# Tech Stack Explanation

## **What You're Actually Using:**

```
EXPO Framework
    ↓
Built on top of REACT NATIVE
    ↓
Which is built on REACT
    ↓
Running JavaScript/TypeScript
```

---

## **How It Works:**

### **1. React Native (Core)**
- Converts React code → Native Mobile UI
- iOS: Uses native iOS components
- Android: Uses native Android components

### **2. Expo (Framework on top of React Native)**
- Makes React Native **EASIER**
- Adds **WEB support** (React Native doesn't have web by default!)
- Pre-configured tools and libraries

---

## **How Same Code Works on 3 Platforms:**

```javascript
// You write ONE component:
<View>
  <Text>Hello</Text>
</View>
```

**What happens:**

| Platform | What it becomes |
|----------|----------------|
| **Web** | `<div><span>Hello</span></div>` (HTML) |
| **iOS** | `UIView + UILabel` (Native iOS) |
| **Android** | `View + TextView` (Native Android) |

---

## **The Magic: React Native Web**

Expo uses **react-native-web** library that:
- Translates React Native components → HTML/CSS for browsers
- That's why you needed: `npx expo install react-native-web`

---

## **Simple Analogy:**

```
You speak ENGLISH (React Native code)
    ↓
Expo is the TRANSLATOR:
    • For iOS → Translates to Swift/Objective-C
    • For Android → Translates to Java/Kotlin
    • For Web → Translates to HTML/CSS/JS
```

---

## **Your Project Stack:**

```
Language: JavaScript/TypeScript
Framework: Expo (wrapper around React Native)
Core: React Native (mobile components)
Web Support: react-native-web (converts to HTML)
Navigation: React Navigation
```

---

## **Why It's Possible:**

1. **React Native** = JavaScript engine that talks to native code
2. **Expo** = Adds web bundler + tools
3. **Same components** = Different renders per platform
4. **One codebase** = Multiple outputs

---

## **In Short:**

- **React Native** = The engine (mobile)
- **Expo** = The complete car (mobile + web + tools)
- You're using **EXPO**, which includes React Native!

---

## **Component Examples:**

### React Native Component → Platform Output

```javascript
// Your Code (React Native)
<TouchableOpacity onPress={() => alert('Hello')}>
  <Text>Click Me</Text>
</TouchableOpacity>
```

**Becomes:**

- **Web**: `<button onclick="alert('Hello')">Click Me</button>`
- **iOS**: Native UIButton with tap gesture
- **Android**: Native Button with click listener

---

## **File Structure:**

```
expo-demo/
├── App.js              # Entry point, Navigation setup
├── screens/
│   ├── HomeScreen.js   # React Native components
│   └── LoginScreen.js  # React Native components
├── package.json        # Dependencies
├── Dockerfile          # Docker for web deployment
└── docker-compose.yml  # Easy Docker setup
```

---

**Made with Expo 🚀 - Write Once, Run Everywhere!**
