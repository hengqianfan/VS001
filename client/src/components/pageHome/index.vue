<template>
    <div class="card-intro-container">

        <div class="card-intro">
            <div class="card-intro-title">{{ `PROGRESSIVE BUSINESSES NEED` }}</div>
            <div class="card-intro-title2">{{ `提供企业数字化转型、软件开发、云计算服务等全方位的技术方案` }}</div>
            <div class="card-intro-buttons">
                <div class="card-intro-button">
                    <router-link to="/case">{{ `项目案例` }}</router-link>
                </div>
                <div class="card-intro-button">
                    <router-link to="/contact">{{ `联系我们` }}</router-link>
                </div>

            </div>
        </div>

    </div>

    <div class="card-content-container">
        <div class="card-content">
            <div class="card-content-title">{{ `全领域的定制化服务` }}</div>
            <div class="card-content-title2">{{ `Customized services` }}</div>
            <div class="card-content-main">
                <div class="card-content-main-item">
                    <div class="card-content-main-item-icon">
                        icon
                    </div>
                    <div class="card-content-main-item-title">
                        软件定制开发
                    </div>
                    <div class="card-content-main-item-intro">
                        根据企业需求定制开发各类管理软件、业务系统、移动应用等
                    </div>
                </div>
                <div class="card-content-main-item">
                    <div class="card-content-main-item-icon">
                        icon
                    </div>
                    <div class="card-content-main-item-title">
                        网站开发
                    </div>
                    <div class="card-content-main-item-intro">
                        响应式网站设计、H5页面开发、用户体验优化等
                    </div>
                </div>
                <div class="card-content-main-item">
                    <div class="card-content-main-item-icon">
                        icon
                    </div>
                    <div class="card-content-main-item-title">
                        小程序开发
                    </div>
                    <div class="card-content-main-item-intro">
                        微信小程序、支付宝小程序、抖音小程序等各类小程序开发
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="card-intro-container2">

        预留？
    </div>
    <!-- <div class="card-one" v-for="it in 3">
        文本、文本、文本
    </div> -->

</template>

<script lang="ts" setup>

</script>

<style lang="scss" scoped>
.card-intro-container {
    width: 80%;
    margin: 10px auto;
    height: 500px;
    padding: 10px;
    background-color: whitesmoke;
    box-shadow: 5px 5px 12px #e1dddd,
        -5px -5px 12px #e3e0e0;
    border-radius: 10px;


    .card-intro {

        height: 100%;
        background-image: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('../../asset/cover/cover01.jpg');
        // 宽度拉满，高度自动
        background-size: 100% auto;
        // background-size: cover;
        background-repeat: no-repeat;
        // background-position: center;
        font-size: 40px;
        text-align: center;

        border: 1px solid transparent;
        border-radius: 5px;

        .card-intro-title {
            margin-top: 100px;
            font-size: 60px;
            color: white;
            font-weight: 800px;
        }

        .card-intro-title2 {
            margin-top: 40px;
            font-size: 30px;
            color: white;
            font-weight: 800px;
        }

        .card-intro-buttons {
            margin: 0 auto;
            margin-top: 60px;

            width: 50%;
            // background-color: rebeccapurple;
            display: flex;
            justify-content: center;
            text-decoration: none;

            div {
                width: 100px;
                margin: 0 20px;
                opacity: 0.5;
                background-color: white;
                height: 36px;
                font-size: 16px;
                display: flex;
                justify-content: center;
                align-items: center;
                font-family: '优设标题黑';
                border-radius: 10px;

            }

            div:hover {
                opacity: 0.8;

                border-radius: 15px;

                transition: all 0.45s ease;


            }

            a {
                color: black;
                text-decoration: none;
            }
        }
    }

}

.card-content-container {
    width: 80%;
    margin: 30px auto;
    height: 500px;
    padding: 10px;
    background-color: white;
    box-shadow: 5px 5px 12px #e1dddd,
        -5px -5px 12px #e3e0e0;
    border-radius: 10px;

    .card-content {
        width: 100%;
        margin: 0 auto;

        .card-content-title {
            width: 50%;
            text-align: center;
            margin: 0 auto;
            margin-top: 30px;
            font-size: 20px;
            // font-family: '宋体';

            font-weight: 600;




            // background: linear-gradient(45deg, #1d7e76, #6eb0ca, #5464b3, #3a2d8a, #432768, #b0339d);
            // -webkit-background-clip: text;
            // background-clip: text;
            // color: transparent;
            // transition: background 0.5s;
            // font-weight: 800;
        }

        .card-content-title2 {
            width: 50%;
            text-align: center;
            margin: 0 auto;
            margin-top: 10px;
            font-size: 14px;

            font-weight: 600;
            color: #625d5d;


        }

        .card-content-main {
            margin-top: 50px;
            display: flex;
            justify-content: center;

            .card-content-main-item {
                margin: 0 20px;
                min-height: 200px;
                width: 240px;

                display: flex;
                flex-direction: column;
                padding: 20px;
                border-radius: 10px;

                box-shadow: 2px 2px 3px #f3efef,
                    -2px -2px 3px #eae9e9;




                .card-content-main-item-icon {
                    margin: 0 auto;
                    width: 50px;
                    height: 50px;
                    background-color: rgb(196, 192, 186);
                    color: white;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    border-radius: 10px;

                }

                .card-content-main-item-title {
                    margin: 10px auto;
                    min-width: 100px;
                    height: 30px;

                    // font-weight: 600;
                    font-size: 16px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    color: #0a0a45;
                    color: rgb(21, 20, 20);
                    font-family: '优设标题黑';

                    transition: all 0.45s ease;


                }

                .card-content-main-item-title:hover {
                    background: linear-gradient(45deg, #1d7e76, #6eb0ca, #5464b3, #3a2d8a, #432768, #b0339d);
                    -webkit-background-clip: text;
                    background-clip: text;
                    color: transparent;
                    transition: background 0.5s;

                }




                .card-content-main-item-intro {
                    margin: 10px auto;
                    min-width: 100px;
                    height: 30px;

                    display: flex;
                    justify-content: center;
                    align-items: center;

                    font-size: 14px;
                    line-height: 18px;
                    color: #7f7a7a;
                }
            }
        }
    }
}

.card-intro-container2 {
    width: 80%;
    margin: 100px auto;
    height: 500px;
    padding: 10px;
    background-color: whitesmoke;
    box-shadow: 5px 5px 12px #e1dddd,
        -5px -5px 12px #e3e0e0;
    border-radius: 10px;
    display: flex;
    justify-content: center;
    align-items: center;



}

// .card-one {
//     width: 80%;
//     margin: 20px auto;
//     height: 500px;
//     background-color: white;
//     font-size: 40px;
//     text-align: center;

//     box-shadow: 5px 5px 12px #dedede,
//         -5px -5px 12px #f3f1f1;

// }</style>