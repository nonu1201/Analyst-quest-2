# Get the APK on your phone — free guide

You have three free paths. Pick **Option A** unless you need something different.

| Option | Free? | What you need | Time | Output |
| --- | --- | --- | --- | --- |
| **A. GitHub Actions** | yes | a GitHub account | ~5 min | a real `.apk` file |
| **B. Local build with Android Studio** | yes | ~5 GB disk, JDK | ~1 hour first time | a real `.apk` file |
| **C. PWA via free static hosting** | yes | nothing | ~3 min | installable web app (no APK) |

---

## Option A — GitHub Actions builds the APK for you (recommended)

GitHub's free runners come with the Android SDK pre-installed. The
workflow at `.github/workflows/build-apk.yml` already runs on every
push to `claude/sql-rpg-game-mzLKo`. You just need to download the
result.

### Step 1 — confirm the workflow ran

1. Open your repo on github.com (`nonu1201/analyst-quest-2`).
2. Click the **Actions** tab.
3. You should see a run titled **Build Android APK**. If it is still
   running, wait — it takes about 4–6 minutes the first time.
4. If you don't see a run, click **Build Android APK** in the left
   sidebar, then **Run workflow** → pick the branch
   `claude/sql-rpg-game-mzLKo` → **Run workflow**.

### Step 2 — download the APK

1. Click the green-checkmark workflow run.
2. Scroll to the **Artifacts** section at the bottom.
3. Click **analysts-quest-debug-apk**. A `.zip` downloads.
4. Unzip it. Inside is `app-debug.apk` — that's your APK.

> Artifacts expire after 30 days. Re-run the workflow whenever you need
> a fresh copy.

### Step 3 — install on your Android phone

You don't need a computer for this part if your phone can download
files from GitHub.

**On the phone:**

1. Open Settings → Security (or Privacy) → enable **Install from unknown
   sources** for your browser or file manager.
2. Tap the `app-debug.apk` file.
3. Allow the install. The launcher icon will appear as
   **Analyst's Quest**.

**Or via USB cable** (if you already have `adb`):

```bash
adb install app-debug.apk
```

That's it. No SDK, no Android Studio, no money.

### Optional — get a public download link

If you want a permanent URL anyone can tap, push a tag and add a
release-uploads step to the workflow. Easiest manual version:

1. Download the artifact zip as above.
2. On GitHub, **Releases** → **Draft a new release** → pick a tag
   like `v1.0.0` → drag the unzipped APK into the assets box →
   **Publish release**.
3. The APK now has a stable URL like
   `https://github.com/nonu1201/analyst-quest-2/releases/download/v1.0.0/app-debug.apk`.

---

## Option B — build locally (still free)

Use this if you don't want to push to GitHub or you want to iterate
faster without waiting for CI.

### One-time setup

1. **JDK 17 or 21** — install from
   [adoptium.net](https://adoptium.net/) or your package manager.
2. **Android Studio** (the SDK is the only part that matters):
   download the free installer from
   [developer.android.com/studio](https://developer.android.com/studio).
   Run it once and let it download the default SDK + platform-tools
   when prompted. You can quit Android Studio after that.
3. Point your shell at the SDK:

   ```bash
   # Linux
   export ANDROID_HOME="$HOME/Android/Sdk"
   # macOS
   # export ANDROID_HOME="$HOME/Library/Android/sdk"
   # Windows (PowerShell)
   # $env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"

   export PATH="$ANDROID_HOME/platform-tools:$PATH"
   ```

### Build

```bash
git clone https://github.com/nonu1201/analyst-quest-2.git
cd analyst-quest-2
git checkout claude/sql-rpg-game-mzLKo
npm install
npm run apk:debug
```

The APK lands at:

```
android/app/build/outputs/apk/debug/app-debug.apk
```

Sideload as in Option A, Step 3.

### Updating

Edit `src/AnalystQuest.jsx`, re-run `npm run apk:debug`. Capacitor copies
the fresh build into the Android project automatically.

---

## Option C — skip the APK, use a PWA (zero setup)

If you only want to play the game on your phone, you don't actually
need an APK. Host the `dist/` folder anywhere static and tap "Add to
Home Screen" in Chrome on Android. The result looks and behaves like
an installed app.

### Quickest free host: GitHub Pages

1. In the repo settings → **Pages** → set source to
   `Deploy from a branch`, branch `gh-pages`. (You'll add this branch
   below.)
2. Build and publish:

   ```bash
   npm install
   npm run build
   npx gh-pages -d dist          # one-time: npm i -D gh-pages
   ```

3. Wait a minute, open
   `https://nonu1201.github.io/analyst-quest-2/` in Chrome on your
   phone, tap the three-dot menu → **Add to Home Screen**.

Other free static hosts that take a `dist/` folder in under a minute:
[Netlify Drop](https://app.netlify.com/drop),
[Vercel](https://vercel.com/),
[Cloudflare Pages](https://pages.cloudflare.com/).

---

## Troubleshooting

**The Actions run failed at "Build debug APK".** Open the log in the
Actions tab, copy the last 50 lines, and paste them in chat — I'll fix
it.

**APK installs but the screen is white.** Probably a path issue. The
repo is configured with `base: "./"` in `vite.config.js` — if you
forked and changed it, switch it back.

**"App not installed" on the phone.** You already have an older copy of
the same `applicationId`. Uninstall the old one first, or change
`appId` in `capacitor.config.json` and rebuild.

**Phone refuses unknown sources.** Check the per-app permission for
your file manager / browser, not just the system setting. Android 8+
asks each app individually.
