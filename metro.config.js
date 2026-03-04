const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const path = require('path');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  watchFolders: [
    // Watch the local module directory for changes
    path.resolve(__dirname, 'local_modules/realtime-audio-analysis-module'),
  ],
  resolver: {
    // Ensure Metro can resolve modules from the local module directory
    extraNodeModules: {
      'react-native-realtime-audio-analysis': path.resolve(
        __dirname,
        'local_modules/realtime-audio-analysis-module'
      ),
    },
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
