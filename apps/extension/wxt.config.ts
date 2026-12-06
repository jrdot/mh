import { defineConfig } from 'wxt';
import preact from '@preact/preset-vite';

export default defineConfig({
  srcDir: '.',
  vite: () => ({
    plugins: [preact()],
  }),
  manifest: {
    name: '__MSG_appName__',
    description: '__MSG_appDescription__',
    default_locale: 'ko',
    permissions: [
      'storage',
      'unlimitedStorage',
      'alarms',
      'notifications',
      'downloads',
      'identity',
      'sidePanel',
    ],
    // 1차 쇼핑몰(쿠팡)과 연동 API. 이미지 CDN은 recon(A6) 후 추가함
    host_permissions: [
      'https://*.coupang.com/*',
      'https://api.notion.com/*',
      'https://sheets.googleapis.com/*',
      'https://www.googleapis.com/*',
    ],
    optional_host_permissions: [],
    side_panel: { default_path: 'sidepanel.html' },
  },
});
