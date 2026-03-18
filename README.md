# AGENDA.SYS — Hacker Routine Tracker
> Ionic React + TypeScript | tema Matrix/Hacker | localStorage persistence

## Stack
- **Ionic React** v7
- **React Router** v5
- **TypeScript**
- **localStorage** (persistência)
- **Capacitor** v5
- **@aparajita/capacitor-biometric-auth** (Face ID / Touch ID / Android Biometrics)

## Fluxo de abertura
```
BrandSplash (2.8s) → BiometricAuth → WelcomeSplash "Welcome V" → App
```

## Setup

```bash
npm install
ionic serve         # browser: biometria simulada automaticamente
ionic build
npx cap add android
npx cap add ios
npx cap sync
npx cap open android
```

## Permissões nativas

### Android — AndroidManifest.xml
```xml
<uses-permission android:name="android.permission.USE_BIOMETRIC" />
```

### iOS — Info.plist
```xml
<key>NSFaceIDUsageDescription</key>
<string>AGENDA.SYS requer autenticação biométrica para proteger seus dados.</string>
```
