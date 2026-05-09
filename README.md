# 📝 Note-Taking App — React Native + AsyncStorage

## Project Structure (Samjho)

```
NoteApp/
├── App.js                        ← Entry point, Navigation setup
├── app.json                      ← Expo config
├── package.json                  ← Dependencies
└── src/
    ├── screens/
    │   ├── HomeScreen.js         ← Saare notes ki list
    │   └── NoteDetailScreen.js   ← Note banao / edit karo
    └── utils/
        └── storage.js            ← AsyncStorage helper functions
```

## Project Run Kaise Karo?

### Step 1: Node.js Install Karo
- https://nodejs.org se LTS version download karo

### Step 2: Expo CLI Install Karo
```bash
npm install -g expo-cli
```

### Step 3: Project folder mein jao
```bash
cd NoteApp
```

### Step 4: Dependencies install karo
```bash
npm install
```

### Step 5: App start karo
```bash
npx expo start
```

### Step 6: Phone pe chalao
1. Phone pe "Expo Go" app install karo (Play Store se)
2. Terminal mein QR code dikhega
3. Expo Go se QR code scan karo
4. App phone pe chal jayegi!

---

## Concepts Jo Is Project Mein Hain

| Concept | Kahan Use Hua |
|---------|---------------|
| `useState` | Notes, title, body, search store karne ke liye |
| `useEffect` | Navigation title set karne ke liye |
| `useFocusEffect` | Screen focus pe notes reload |
| `AsyncStorage` | Phone ki local storage mein notes save/load |
| `FlatList` | Notes ki scrollable list |
| `Stack Navigator` | Home ↔ Detail screen navigation |
| `Alert` | Delete confirmation |
| `KeyboardAvoidingView` | Keyboard pe input overlap na ho |
