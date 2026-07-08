import * as babel from "@babel/core";

const code = `
[1,3].map(n => n+1);
`;

const result = babel.transformSync(code, {
  presets: ["@babel/preset-env"]
});

console.log(result.code);