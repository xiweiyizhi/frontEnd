const path = require('path');
const { VueLoaderPlugin } = require('vue-loader');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CleanWebPackPlugin = require('clean-webpack-plugin');
const packageName = require('webpack');
module.exports = {
  entry: {
    app: "./src/index.js",
    // anotherModule : './src/another-module.js'
  },
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: 'webpack-numbers.js',
    // chunkFilename: '[name].chunk.js'
  },
  externals: {
    // lodash: {
    //   name: 'lodash',
    //   global: '_',
    //   path: 'lodash/lodash-4.17.21.min.js'
    // }
  },
  // optimization: {
  //   splitChunks: {
  //     chunks: 'all'
  //   }
  // },
  module: {
    rules: [
      {
        test: /\.xml$/,
        use: ['xml-loader']

      },
      {
        test: /\.(png|jpg|jpeg)$/,
        use: ['file-loader']
      },
      {
        test: /\.vue$/,
        loader: 'vue-loader'
      },
      {
        test: /\.s[ca]ss$/,
        use: [
          'vue-style-loader',
          'css-loader',
          'postcss-loader',
          {
            loader:'sass-loader',
          }
        ]
      },
      {
        test: /\.less$/,
        use: [
          //minicss loader取代style-loader，作用：提取js中的css成单独文件，而非style标签引入
          MiniCssExtractPlugin.loader,
          'css-loader',
          'less-loader'
        ]
      },
      {
        test: /\.stylus$/,
        use: [
          'vue-style-loader',
          'css-loader',
          'stylus-loader'
        ]
      },
      // 它会应用到普通的 `.js` 文件
      // 以及 `.vue` 文件中的 `<script>` 块
      {
        test: /\.js$/,
        loader: 'babel-loader'
      },
      // 它会应用到普通的 `.css` 文件
      // 以及 `.vue` 文件中的 `<style>` 块
      // {
      //   test: /\.css$/,
      //   use: [
      //     'vue-style-loader',
      //     'css-loader'
      //   ]
      // }
    ]
  },
  plugins: [
    // 请确保引入这个插件来施展魔法
    new VueLoaderPlugin(),
    new MiniCssExtractPlugin({
      filename: "main.css"
    }),
    new CleanWebPackPlugin(['dist']),
    new HtmlWebpackPlugin({template: './public/index.html'})
  ]
}