<template>
    <div class="nav-all">
        <div class="nav-info">
            <img src="@/asset/logo.png" class="nav-logo">

            <div class="nav-siteTitle">{{ metaData.siteTitle }}</div>
        </div>

        <div class="nav-menu">
            <div :class="[`nav-menu-item`, { active: nowNavMenuItemIndex == index }]"
                v-for="(item, index) in metaData.navList" @click="changeIndex(index)">{{ item.name }} {{ item.icon }}
            </div>



        </div>
    </div>
</template>

<script lang="ts" setup>
import { metaData } from '@/data/main'
import { ref } from 'vue';
const nowNavMenuItemIndex = ref<number>(2)
const changeIndex = (index: number) => {
    nowNavMenuItemIndex.value = index
}
</script>

<style lang="scss" scoped>
@use '../../styles/frosted-dark' as *;

.nav-all {
    width: 90%;
    height: 60px;


    display: flex;
    justify-content: space-between;

    padding: 0 40px;

    border-radius: 0 0 15px 15px;

    // 定位使元素脱离文档，margin 会失效，用 left 属性控制居中
    position: fixed;
    left: 5%;

    // 毛玻璃特效
    background-color: rgba(255, 255, 255, 0.5);
    // background-color: rgba(21, 17, 17, 0.5);

    -webkit-backdrop-filter: blur(20px);
    backdrop-filter: blur(5px);

    box-shadow: 5px 5px 12px #dedede,
        -5px -5px 12px #ffffff;


    z-index: 1000;

    .nav-info {
        display: flex;
        flex-direction: row;
        // background-color: rebeccapurple;
        align-items: center;

        .nav-logo {
            width: 30px;
            height: 30px;
            border-radius: 10px;

        }

        .nav-siteTitle {
            margin-left: 20px;
            font-family: '优设标题黑';
            color: rgb(34, 30, 30);
        }
    }

    .nav-menu {
        // background-color: yellow;
        display: flex;
        flex-direction: row;
        align-items: center;

        .nav-menu-item {
            min-width: 60px;
            height: 40px;
            margin: 0 20px;
            // background-color: green;
            display: flex;
            align-items: center;
            // padding-bottom: 5px;
            justify-content: center;
            font-family: '宋体';
            color: rgb(23, 21, 21);
            font-size: 15px;
            font-weight: 800;


        }

        .active {
            // border-bottom: 2px solid #15485b !important;
            color: #3e76be;
            // font-size: 18px;
            // transition: all 0.5s ease-in;

        }
    }
}
</style>