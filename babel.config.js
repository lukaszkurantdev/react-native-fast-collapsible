module.exports = {
  overrides: [
    {
      exclude: /\/node_modules\//,
      presets: ['module:react-native-builder-bob/babel-preset'],
    },
    {
      include: /\/node_modules\//,
      presets: ['module:@react-native/babel-preset'],
    },
  ],
  env: {
    // Worklets need to be transformed when running Reanimated in Jest.
    // The library build must not include it - the plugin is applied
    // by the babel config of the app consuming the library.
    test: {
      plugins: ['react-native-worklets/plugin'],
    },
  },
};
