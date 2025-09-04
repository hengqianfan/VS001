<template>
    <div class="xFoot-all">
        <div class="xFoot-corporateName">© 2025 {{ metaData.siteTitle }} 版权所有</div>
        <div class="xFoot-phoneNumber">联系方式：18884506688</div>
    </div>
</template>

<script lang="ts" setup>
import { metaData } from '@/data/main';

</script>

<style lang="scss" scoped>
.xFoot-all {
    width: 50%;
    margin: 100px auto;
    min-height: 60px;
    background-color: white;
    display: flex;
    flex-direction: column;
    padding: 20px;


    box-shadow: 5px 5px 12px #dedede,
        -5px -5px 12px #f3f1f1;

    .xFoot-corporateName {
        font-size: 18px;
        margin: 0 auto;
        color: #777373;
    }

    .xFoot-corporateName:hover {
        color: rgb(81, 81, 168);
    }

    .xFoot-phoneNumber {
        font-size: 14px;
        margin: 10px auto;
        color: #777373;


    }

}
</style>