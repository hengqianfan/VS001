<template>
    <div class="xFoot-all">
        <div class="xFoot-linkIcons">

            <a href="https://www.google.com.hk/search?q=weixin" class="xFoot-linkIcon" target="_blank">
                <i class="iconfont icon-weixin"></i>
            </a>

            <a href="https://www.google.com.hk/search?q=qq" class="xFoot-linkIcon" target="_blank">
                <i class="iconfont icon-qq"></i>
            </a>


            <a href="https://www.google.com.hk/search?q=weibo" class="xFoot-linkIcon" target="_blank">
                <i class="iconfont icon-weibo"></i>
            </a>

            <a href="https://www.bilibili.com/" class="xFoot-linkIcon" target="_blank">
                <i class="iconfont icon-bilibili"></i>
            </a>


            <a href="https://www.google.com.hk/search?q=weibo" class="xFoot-linkIcon" target="_blank">
                <i class="iconfont icon-redbook"></i>
            </a>


        </div>

        <hr />

        <div class="xFoot-contack">
            <div class="xFoot-contack-item"><i class="iconfont icon-dizhi"></i> 云南·大理 </div>
            <div class="xFoot-contack-item"><i class="iconfont icon-tel"></i> 18521949847 </div>

            <div class="xFoot-contack-item"><i class="iconfont icon-mail"></i> alex_m@sensezens.com </div>

        </div>

        <div class="xFoot-corporateName">© 2025 {{ webConfig.siteTitle }} 版权所有</div>
    </div>
</template>

<script lang="ts" setup>
import { webConfig } from '@/config/config'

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

    .xFoot-linkIcons {
        display: flex;
        flex-direction: row;
        margin: 0 auto;

        .xFoot-linkIcon {
            margin: 0 10px;
            text-decoration: none;
            color: black;
            transition: all 0.45s ease;
        }

        .xFoot-linkIcon:hover {

            transform: scale(1.5);


            color: rgb(194, 58, 58);
        }

    }

    .xFoot-corporateName {
        font-size: 15px;
        margin: 0 auto;
        margin-top: 18px;
        color: #312d2d;
    }

    .xFoot-corporateName:hover {
        color: rgb(81, 81, 168);
    }

    .xFoot-contack {
        font-size: 14px;
        margin: 10px auto;
        color: #777373;
        display: flex;
        flex-direction: column;
        align-items: center;

        .xFoot-contack-item {
            margin: 3px 0;
        }


    }

}
</style>