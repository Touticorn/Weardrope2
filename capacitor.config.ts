import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.vestia.app',
  appName: 'Vestia',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    // When deployed, set this to your Netlify URL so the app loads from there:
    // url: 'https://YOUR-SITE.netlify.app',
    // cleartext: true,
  },
  android: {
    allowMixedContent: true,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
  plugins: {
    Geolocation: {
      permissions: ['location'],
    },
    SplashScreen: {
      launchShowDuration: 1000,
      backgroundColor: '#0a0a0a',
      showSpinner: false,
    },
  },
};

export default config;
