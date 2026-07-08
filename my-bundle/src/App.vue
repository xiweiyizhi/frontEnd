<template>
  <div id="app">
    {{ message }}
  <div class="demo-sass">人人人</div>
  <div class="demo-stylus" ref="target"></div>
  </div>
  
</template>
<script>
import myJson from './main.json';
import icon from '../public/icon_refresh.png'
import './b.scss';
import './c.sass';
import './a.less';
import './d.stylus';
import { cube } from "./math.js";
export default {
  data(){
    return {
      message: 'heelo'
    }
  },
  created() {
    this.message = cube(10,15)+'!!!'
    console.log('message:', this.message);
    console.log('myJosn========', myJson, typeof myJson);
    let myIcon = new Image();
    myIcon.src = icon;
    console.log('refs', this.$refs);
  }
}
</script>
<style scoped lang="stylus">
// $background-color = lightblue
// add (a, b = a)a = unit(a, px)b = unit(b, px)a + b.list-item
// #app
//   background-color: $background-color
//   margin: add(10)padding: add(10, 5)
</style>


