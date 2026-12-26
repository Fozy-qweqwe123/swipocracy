// Для сборки в Android/iOS через Capacitor:
// 1. npm install @capacitor/core @capacitor/cli @capacitor/haptics @capacitor/status-bar
// 2. npm run build && npx cap add android (или ios) && npx cap sync
const config = {
  appId: 'com.swipocracy.app',
  appName: 'Свайпократия',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
