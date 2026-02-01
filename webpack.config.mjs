import * as path from 'path';
import { fileURLToPath } from 'url';
const THIS_PATH = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('webpack').Configuration} */
const config = {
  mode: 'development',
  devtool: 'inline-source-map',
  entry: './src/index.mjs',
  output: {
    path: path.resolve(THIS_PATH, 'dist'),
    filename: 'index.js',
  },
  module: {
    rules: [
      {
        test: /\.svg$/i,
        use: {
          loader: '@svgr/webpack',
          options: {
            jsxRuntime: 'classic-preact',
          }
        }
      }
    ]
  }
};
export default config;
