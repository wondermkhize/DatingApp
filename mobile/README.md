# Halo mobile (Android + iOS)

Mobile is **the same Next.js app** wrapped with Capacitor inside `../web`.

## Run

1. Start Next.js:
```powershell
cd ..\web
npm run dev
```

2. Open native shells:
```powershell
cd ..\web
npm run mobile:android
# on macOS with Xcode:
npm run mobile:ios
```

Android Studio / Xcode will open. The WebView loads the Next.js server so cookies, AI APIs, and pages stay one system.

Set `CAPACITOR_SERVER_URL` to your production Halo URL before store builds.
