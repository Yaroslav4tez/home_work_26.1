const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = {
  entry: './src/index.jsx',
  output: {
    path: path.resolve(__dirname, 'docs'),
    filename: 'bundle.[contenthash].js',
    clean: true,
    publicPath: '',
  },
  mode: 'development',
  devtool: 'source-map',
  devServer: {
    port: 5500,
    static: { directory: path.resolve(__dirname, 'client') },
    devMiddleware: { writeToDisk: true },
    open: true,
    hot: true,
    client: { overlay: true },
  },
  resolve: { extensions: ['.js', '.jsx'] },
  module: {
    rules: [
      { test: /\.(js|jsx)$/, exclude: /node_modules/, use: 'babel-loader' },
      { test: /\.css$/, use: [MiniCssExtractPlugin.loader, 'css-loader'] },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({ template: './src/index.html', filename: 'index.html' }),
    new MiniCssExtractPlugin({ filename: 'styles.[contenthash].css' }),
    new CopyWebpackPlugin({
      patterns: [{ from: 'src/smile', to: 'smile' }], 
    }),
  ],
};


