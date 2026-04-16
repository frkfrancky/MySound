module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // Note : react-native-reanimated/plugin n'est nécessaire que si vous
    // utilisez des worklets Reanimated (useAnimatedStyle, etc.).
    // On utilise uniquement Animated de react-native → plugin retiré.
  };
};
