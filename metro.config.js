const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const path = require('path');

const config = {
  resolver: {
    extraNodeModules: {
      'fs': path.resolve(__dirname, 'node_modules/react-native/Libraries/Blob/File.js'),
      'net': path.resolve(__dirname, 'empty-module.js'),
      'tls': path.resolve(__dirname, 'empty-module.js'),
      'buffer': path.resolve(__dirname, 'node_modules/buffer'),
      'global': path.resolve(__dirname, 'shim.js'),
    },
  },
  transformer: {
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: false,
        inlineRequires: true,
      },
    }),
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);