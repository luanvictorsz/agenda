import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.agendahacker.app',
  appName: 'AGENDA.SYS',
  webDir: 'build',
  server: {
    androidScheme: 'https',
  },
};

export default config;
