const { getDefaultConfig } = require('expo/metro-config');
const { withUnistylesConfig } = require('react-native-unistyles/metro');

const config = withUnistylesConfig(getDefaultConfig(__dirname));

module.exports = config;