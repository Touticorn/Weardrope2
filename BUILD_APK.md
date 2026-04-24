# Build Vestia APK — Step by Step

This guide takes you from the project folder to a working `.apk` file you can share.
Total time: ~25 minutes (most of that is downloading Android Studio).

---

## What you need

- A computer (Mac, Windows, or Linux)
- Android Studio (free) — https://developer.android.com/studio
- Java 17+ (Android Studio includes this)
- The `vestia` project folder

---

## Step 1: Install Android Studio (10 min)

1. Download from https://developer.android.com/studio
2. Install it (default settings are fine)
3. Open Android Studio → it will download the Android SDK automatically
4. Wait for the "SDK components" to finish installing (~5 min)

---

## Step 2: Install Node.js and project dependencies (3 min)

If you don't have Node.js: https://nodejs.org (download LTS version)

Then in your terminal, inside the `vestia` folder:

```bash
npm install
```

---

## Step 3: Build the web app (1 min)

```bash
npm run build
```

This creates the `dist/` folder with your compiled React app.

---

## Step 4: Sync to Android (1 min)

```bash
npx cap sync android
```

This copies your built web app into the Android project and installs Capacitor plugins.

---

## Step 5: Open in Android Studio (2 min)

```bash
npx cap open android
```

This opens Android Studio with the Vestia Android project.

Wait for Android Studio to finish **"Gradle sync"** — you'll see a progress bar at the bottom. This downloads dependencies and usually takes 2-3 minutes on first run.

---

## Step 6: Build the APK (2 min)

In Android Studio:

1. Menu → **Build → Build Bundle(s) / APK(s) → Build APK(s)**
2. Wait ~1-2 minutes
3. When done, click **"locate"** in the notification that appears

Your APK is at:
```
android/app/build/outputs/apk/debug/app-debug.apk
```

---

## Step 7: Share the APK

**Option A — Share directly:**
- Send the `.apk` file via WhatsApp, email, Google Drive, etc.
- Recipients tap it on their Android phone to install
- They may need to enable "Install from unknown sources" in their phone settings

**Option B — Upload to GitHub Releases:**
1. Push your code to GitHub (see DEPLOY.md)
2. On GitHub: **Releases → Create a new release**
3. Drag the `.apk` file into the release
4. Publish
5. Share the GitHub release page link

---

## Installing on Android phones

Tell people who receive your APK:

1. Open the APK file on their phone
2. If they see "Install blocked", tap **Settings → Allow from this source**
3. Tap Install
4. Done — Vestia appears on their home screen

---

## To update the app

Whenever you change the code:

```bash
# 1. Rebuild web app
npm run build

# 2. Sync to Android
npx cap sync android

# 3. In Android Studio: Build → Build APK(s)
```

Bump the version in `android/app/build.gradle`:
```groovy
versionCode 2        // increment by 1 each release
versionName "1.1.0"  // change as appropriate
```

---

## Building a release APK (for Google Play Store)

For Google Play, you need a **signed** APK. This is optional for direct sharing.

### Generate a keystore (one time only):

```bash
keytool -genkey -v -keystore vestia-release.keystore -alias vestia -keyalg RSA -keysize 2048 -validity 10000
```

Keep this file safe — you need it for every future update.

### Enable signing in `android/app/build.gradle`:

Uncomment the signing section and fill in your passwords.

### Then build a release APK:

In Android Studio: **Build → Generate Signed Bundle/APK → APK → Release**

---

## Troubleshooting

**"Gradle sync failed"**
→ Make sure you have a working internet connection. Android Studio downloads ~500MB of dependencies on first build.

**"SDK not found"**
→ In Android Studio: Tools → SDK Manager → Install Android 14 (API 34)

**"JAVA_HOME not set"**
→ Android Studio sets this automatically. Make sure you opened the project through `npx cap open android`, not by opening Android Studio separately.

**"Install blocked" on phone**
→ Go to phone Settings → Security (or Privacy) → Install unknown apps → allow your file manager or browser

**APK installs but shows blank screen**
→ You haven't deployed to Netlify yet. See DEPLOY.md. Or in `capacitor.config.ts`, uncomment the `url:` line and point it to your Netlify URL.
