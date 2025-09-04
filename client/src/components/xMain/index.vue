<template>
    <div class="xMain-all">
        <!-- <div class="xBanner"> </div> -->
        <div class="card-one">
            文本、文本、文本
        </div>

        <div class="card-one">
        </div>

        <div class="card-one">
        </div>

        <div class="card-one">
        </div>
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

    .card-one {
        width: 80%;
        margin: 20px auto;
        height: 500px;
        background-color: white;
        font-size: 40px;
        text-align: center;


        box-shadow: 5px 5px 12px #dedede,
            -5px -5px 12px #f3f1f1;

    }
}
</style>