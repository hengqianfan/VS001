<template>
    <div class="contack-all">
        <div class="contack-title">{{ `联系我们` }}</div>

        <div class="contack-title2">{{ `Contack` }}</div>
        <div class="contack-main">
            <div class="contack-card">
                <img src="../../asset//contack/weixin.png" alt="">
            </div>

            <div class="contack-card">
                <img src="../../asset/contack/qq.png" alt="">
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
</script>

<style lang="scss" scoped>
.contack-all {
    width: 100%;
    margin: 30px auto;

    .contack-title {
        font-size: 25px;
        font-weight: 600;
        text-align: center;

    }

    .contack-title2 {
        font-size: 16px;
        text-align: center;
        margin: 10px 0;
        margin-bottom: 30px;
        color: #545151;
        font-weight: 600;

    }

    .contack-main {
        display: flex;
        justify-content: center;

        .contack-card {
            width: 300px;
            height: 300px;
            margin: 20px;
            background-color: white;

            box-shadow: 3px 3px 8px #dedede,
                -3px -3px 8px #f3f1f1;

            transition: all 0.45s ease;

            img {
                width: 100%;
                height: 100%;
            }
        }

        .contack-card:hover {
            transform: scale(0.8);
            transition: all 0.45s ease;

            img {
                width: 100%;
                height: 100%;
            }
        }
    }
}
</style>