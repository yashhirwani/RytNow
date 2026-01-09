import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.rytnow.app',
  appName: 'RytNow',
  webDir: 'dist/public'
  // Removed server config - APK will work standalone
};

export default config;
