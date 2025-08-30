// app.config.js
import 'dotenv/config';

export default ({ config }) => {
  const ROLE = process.env.ROLE || 'controller';
  const isController = ROLE === 'controller';

  // Firebase env’lerini oku
  const FB = {
    FIREBASE_API_KEY: process.env.FIREBASE_API_KEY,
    FIREBASE_AUTH_DOMAIN: process.env.FIREBASE_AUTH_DOMAIN,
    FIREBASE_DB_URL: process.env.FIREBASE_DB_URL,
    FIREBASE_PROJECT_ID: process.env.FIREBASE_PROJECT_ID,
    FIREBASE_STORAGE_BUCKET: process.env.FIREBASE_STORAGE_BUCKET,
    FIREBASE_MESSAGING_SENDER_ID: process.env.FIREBASE_MESSAGING_SENDER_ID,
    FIREBASE_APP_ID: process.env.FIREBASE_APP_ID,
  };

  return {
    ...config,
    name: isController ? 'Boşanma Sayacı – Controller' : 'Boşanma Sayacı – Display',
    slug: isController ? 'bosanma-sayaci-controller' : 'bosanma-sayaci-display',
    scheme: isController ? 'dsc-controller' : 'dsc-display',
    ios: { bundleIdentifier: isController ? 'com.akfasoft.dsc.controller' : 'com.akfasoft.dsc.display' },
    android: {
      package: isController ? 'com.akfasoft.dsc.controller' : 'com.akfasoft.dsc.display',
      adaptiveIcon: {
        foregroundImage: `./assets/${isController ? 'icon-controller' : 'icon-display'}.png`,
        backgroundColor: '#ffffff'
      }
    },
    extra: {
      ROLE,
      ...FB,
      eas: {
        // EAS'nin verdiği ID'yi buraya koy
        projectId: '12e63dce-d192-43cd-b150-72d7b35a3020'
        // İstersen ENV ile de besleyebilirsin: process.env.EAS_PROJECT_ID
      }
    },
    updates: { url: '' }
  };
};
