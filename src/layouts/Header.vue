<template>
    <div>
        <div class="header">
            <div class="header-left">
                <img src="../assets/logo.png" alt="logo"></img>
                <span class="logo-text">{{ logo }}</span>
            </div>
            <div class="header-center">
                HMI AutoCode 可视化代码生成工具
            </div>
            <div class="header-right">
                {{ newTime.toLocaleString() }}
            </div>
        </div>
    </div>
</template>

<script setup name="Header">

const newTime = new Date();

</script>

<style scoped>
.header {
    display: flex;
    width: 100%;
    height: 60px;
    background-color: #aaa;
    color: white;
    align-items: center;
    flex-shrink: 0;
}

.header-left {
    width: 30%;
    padding: 0 20px;
    display: flex;
    align-items: center;
}

.header-left img {
    height: 40px;
    margin-right: 10px;
}

.logo-text {
    font-size: 18px;
    font-weight: bold;
}

.header-center {
    width: 40%;
    text-align: center;
    font-size: 20px;
    font-weight: bold;
}

.header-right {
    width: 30%;
    text-align: right;
    padding-right: 20px;
    font-size: 14px;
}
</style>