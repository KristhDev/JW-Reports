const { withUnistylesConfig } = require('react-native-unistyles/metro');
const { getSentryExpoConfig } = require('@sentry/react-native/metro');

const config = withUnistylesConfig(getSentryExpoConfig(__dirname));

module.exports = config;