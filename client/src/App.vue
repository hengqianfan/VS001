<script setup lang="ts">
import xNav from './components/xNav/index.vue'
import xMain from './components/xMain/index.vue'
import xFoot from './components/xFoot/index.vue'


</script>

<template>
  <div class="app-all">
    <xNav />

    <xMain />
    <xFoot />


    <!-- <div class="app-main">


      <div class="xTestCard-all" v-for="item in 10">我是测试卡片</div>

    </div> -->





  </div>
</template>

<style lang="scss" scoped>
.app-all {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;



  // $lineColor: #f5f0f0;
  $lineColor: #dcebec;
  background-image: linear-gradient($lineColor 1px, transparent 1px),
    linear-gradient(to right, $lineColor 1px, transparent 1px);
  background-size: 100% 30px,
    30px 100%;
  background-position: 0 0;

  // background: url(https://raw.githubusercontent.com/hengqianfan/nCover/refs/heads/main/repo/ncover3.png);

  .app-main {

    // margin-top: 100px;
    width: 100%;


  }



}
</style>
