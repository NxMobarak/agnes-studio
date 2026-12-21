
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.mobarak.agnesstudio',
  appName: 'Agnes Studio',
  webDir: 'dist',
  server: {
    url: 'https://video.lichuanyang.top/studio',
    cleartext: false
  }
};

export default config;
