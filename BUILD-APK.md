# Building the APK

This repo ships a fully scaffolded Capacitor + Android project. The APK
itself cannot be compiled inside the cloud sandbox (it blocks
`dl.google.com` and `maven.google.com`, where the Android SDK and the
Android Gradle Plugin live), so the final build runs on your own machine.

The good news: it is one command.

## One-time setup

1. Install **JDK 17 or newer** (JDK 21 also works).
2. Install the **Android SDK**. Easiest path: install
   [Android Studio](https://developer.android.com/studio), open it once,
   and let it download the default SDK + platform-tools.
3. Set the SDK location in your shell:

   ```bash
   export ANDROID_HOME="$HOME/Android/Sdk"          # Linux
   # export ANDROID_HOME="$HOME/Library/Android/sdk"  # macOS
   export PATH="$ANDROID_HOME/platform-tools:$PATH"
   ```

4. Clone this branch and install Node deps:

   ```bash
   git clone <repo-url>
   cd Analyst-quest-2
   git checkout claude/sql-rpg-game-mzLKo
   npm install
   ```

## Build a debug APK

```bash
npm run apk:debug
```

That command:
1. Builds the Vite web bundle into `dist/`
2. Syncs it into the Android project (`cap sync android`)
3. Runs `./gradlew assembleDebug`

The APK lands at:

```
android/app/build/outputs/apk/debug/app-debug.apk
```

## Install on your phone

**Option A — USB cable**

1. Enable Developer Options on the phone (tap *Build number* 7 times in Settings → About phone).
2. Turn on USB debugging.
3. Plug the phone in, then:

   ```bash
   adb install android/app/build/outputs/apk/debug/app-debug.apk
   ```

**Option B — sideload**

Copy `app-debug.apk` to your phone (Drive, email, USB transfer), tap it,
allow "install from unknown sources" if prompted.

The launcher icon will appear as **Analyst's Quest**.

## Release APK (optional)

`npm run apk:release` produces an unsigned release APK at
`android/app/build/outputs/apk/release/app-release-unsigned.apk`. To
install it you must sign it with a keystore — see the official
[Android signing guide](https://developer.android.com/studio/publish/app-signing).
For personal use the debug APK is enough.

## Updating the game

Edit `src/AnalystQuest.jsx`, then re-run `npm run apk:debug`. Capacitor
copies the fresh web build into the Android project automatically.
