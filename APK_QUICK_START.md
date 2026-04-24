# Vestia APK — Quick Reference

## The Path

```
GitHub (store code) → npm install & npm run build → APK file → GitHub Releases → Users download & install
```

---

## One-Time Setup (15 min)

1. **Install Java:**
   - Mac: `brew install openjdk@11`
   - Linux: `sudo apt install openjdk-11-jdk`
   - Windows: https://www.oracle.com/java/technologies/downloads/

2. **Install Android SDK:**
   - Download Android Studio: https://developer.android.com/studio
   - Install, open it once
   - Set `ANDROID_HOME` environment variable

3. **In your `vestia` folder:**
   ```bash
   npm install              # ~2 min
   npm run build            # ~1 min
   npx cap add android      # ~1 min
   ```

---

## Every Time You Want to Build

### Option A: Command Line (fastest)
```bash
cd vestia
npm run build                    # Build web app
npx cap sync android            # Sync to Android
cd android
./gradlew assembleRelease       # Build APK (~5 min)
cd ..
```
APK location: `android/app/build/outputs/apk/release/app-release.apk`

### Option B: Android Studio (UI)
```bash
npm run cap:open
```
Click **Build → Build APK(s)** in the UI.

---

## Upload to GitHub Releases

1. Go to your repo → **Releases**
2. **Create new release**
3. Tag: `v1.0.0`
4. **Attach binaries** → drag APK
5. **Publish**

People download from Releases page and install on their phone.

---

## Sign for Play Store (optional)

```bash
keytool -genkey -v -keystore vestia-release.jks -keyalias vestia-key -keyalg RSA -keysize 2048 -validity 10000
```

Then add to `android/app/build.gradle`:
```gradle
signingConfigs {
    release {
        storeFile file('vestia-release.jks')
        storePassword 'YOUR-PASSWORD'
        keyAlias 'vestia-key'
        keyPassword 'YOUR-PASSWORD'
    }
}
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `ANDROID_HOME not set` | Set environment variable (see Step 1) |
| `gradle not found` | Run from `android/` folder |
| Gradle sync fails | Open `android/` in Android Studio |
| APK won't install | Enable "Unknown sources" in phone settings |
| APK too large | Normal (~40MB). Android + Capacitor + Chromium. |

---

## Files You Changed

```
vestia/
├── package.json              ← Added Capacitor deps
├── capacitor.config.ts       ← Capacitor config
├── BUILD_APK.md              ← Full guide (read this)
└── android/                  ← New! Gradle project
    ├── app/
    │   ├── build.gradle      ← Dependencies & versions
    │   ├── AndroidManifest.xml
    │   └── src/main/res/     ← Icons, strings, colors
    ├── build.gradle          ← Top-level config
    └── settings.gradle       ← Module config
```

---

## File Structure After Build

```
vestia/android/app/build/outputs/apk/
├── debug/
│   └── app-debug.apk         ← Test build (smaller, faster)
└── release/
    └── app-release.apk       ← Production build (upload this)
```

---

See `BUILD_APK.md` for the full, detailed guide with explanations.
