const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');
const pak = require('../package.json');

const root = path.resolve(__dirname, '..');
const modules = Object.keys({ ...pak.peerDependencies });

const escape = (value) => value.replace(/[|\\{}()[\]^$+*?.]/g, '\\$&');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Watch the library source in the parent directory
config.watchFolders = [...new Set([...config.watchFolders, root])];

// Make sure only one version of each peer dependency is loaded:
// block the copies installed in the library root and
// resolve them from the example's node_modules instead.
config.resolver.blockList = [
  ...[].concat(config.resolver.blockList ?? []),
  ...modules.map(
    (m) => new RegExp(`^${escape(path.join(root, 'node_modules', m))}\\/.*$`)
  ),
];

config.resolver.extraNodeModules = modules.reduce((acc, name) => {
  acc[name] = path.join(__dirname, 'node_modules', name);
  return acc;
}, {});

module.exports = config;
