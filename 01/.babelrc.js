
// File: 01/.babelrc.js
module.exports = function (api) {
  console.log('ssssssssssss',api.version,api.cache);
  
  api.cache(true); // Cache the returned value forever and don't call this function again.
  const presets = [
    [
      "@babel/preset-env",
      {
        "targets": {
          "edge": "11",
          "firefox": "60",
          "chrome": "37",
          "safari": "11.1"
        },
      }
    ]
  ];
  const plugins = [];
//   if(process.env['env'] === 'test'){
//     plugins.push("transform-es2015-modules-commonjs");
//   }; // Simulate the test environment for this Babel
  

  return {
    presets,
    plugins
  };
}