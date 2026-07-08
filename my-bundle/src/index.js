// const Vue  = require('vue');
// const App = require('./App.vue');
import Vue from 'vue';
import data from './data.xml'
import App from './App.vue';
import _ from 'lodash';
console.log('data:::::::;', data);
 function component() {
 var element = document.createElement('div');
  // const _ = await import(/* webpackChunkName: "lodash" */ 'lodash');
   var button = document.createElement('button');
   var br = document.createElement('br');
   button.innerHTML = 'Click me and look at the console!';
 element.innerHTML = _.join(['Hello', 'webpack'], ' ');
   element.appendChild(br);
   element.appendChild(button);

   // Note that because a network request is involved, some indication
   // of loading would need to be shown in a production-level site/app.
   button.onclick = e => import(/* webpackChunkName: "print" */ './print').then(module => {
     var print = module.default;
     import(/* webpackPrefetch: true */ "./prefetch.js").then(() => {
      console.log('加载预取js成功');
    });
     print();
   });

  return element;
}
new Vue({
  render: h => h(App),
  created() {
    document.body.appendChild(component());
  }
}).$mount('#app')