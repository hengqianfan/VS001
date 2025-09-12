<template>
    <div class="xMain-all">

        <RouterView />

        <!-- <div class="xBanner"> </div> -->

    </div>
</template>

<script lang="ts" setup>
</script>

<style lang="scss" scoped>
.xMain-all {
    margin-top: 90px;
    min-height: 80vh;
    width: 100%;
    // background-color: rebeccapurple;

    .xBanner {
        width: 100%;
        height: 55vh;

        background-image: url('https://raw.githubusercontent.com/hengqianfan/nCover/refs/heads/main/repo/ncover3.png');

        background-size: 100% auto;

        background-repeat: no-repeat;

    }

}
</style>