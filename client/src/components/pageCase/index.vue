<template>
    <div class="case-all">
        <div class="case-title">{{ `案例展示` }}</div>

        <div class="case-title2">{{ `Cases` }}</div>
        <div class="case-main">
            <div class="case-card" v-for="it in 12">

            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
</script>

<style lang="scss" scoped>
.case-all {
    width: 100%;
    margin: 30px auto;

    .case-title {
        font-size: 25px;
        font-weight: 600;
        text-align: center;

    }

    .case-title2 {
        font-size: 16px;
        text-align: center;
        margin: 10px 0;
        margin-bottom: 30px;
        color: #545151;
        font-weight: 600;

    }


    .case-main {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-around;

        .case-card {
            width: 300px;
            height: 200px;
            background-color: white;
            margin: 10px 5px;

            box-shadow: 3px 3px 8px #dedede,
                -3px -3px 8px #f3f1f1;
        }

    }
}
</style>