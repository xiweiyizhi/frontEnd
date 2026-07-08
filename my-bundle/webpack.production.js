const baseConfig = require('./webpack.base');
const merge = require('webpack-merge');
module.exports = merge(baseConfig,{
  mode: 'production',
  devtool: 'source-map',
  // chainWebpack: config => {
  //   console.log('打印环境变量', process.env.NODE_ENV);
  // }

})