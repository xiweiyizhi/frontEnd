const baseConfig = require('./webpack.base');
const merge  = require('webpack-merge');
module.exports = merge(baseConfig,{
  mode: 'development',
  devtool: 'inline-source-map',
  devServer: {
    port: '8080',
    static: './dist',

  },
  optimization: {
    // runtimeChunk: 'single',
    splitChunks: {
      cacheGroups: {
        vendor: {
          test: /[\\/]node_modules[\\/]/,
          name: 'vendor',
          chunks: 'all'
        }
      }
    },
    usedExports: true
  }
})